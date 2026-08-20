import { Lead } from '../models/Lead.js';
import { User } from '../models/User.js';
import { connectDb } from '../db.js';
import { calculateLeadScore } from '../utils/leadScoring.js';
import { canAccessLead, canDeleteLead } from '../utils/permissions.js';
import { normalizeEmail, validateLeadInput } from '../utils/validators.js';

const populateAssignedTo = { path: 'assignedTo', select: 'name email role' };

function leadPayload(input, user) {
  const assignedTo = user.role === 'admin' && input.assignedTo ? input.assignedTo : user._id;
  const stage = input.stage || 'New';

  return {
    name: input.name?.trim(),
    email: normalizeEmail(input.email),
    phone: input.phone?.trim(),
    source: input.source,
    estimatedDealValue: Number(input.estimatedDealValue),
    stage,
    leadScore: calculateLeadScore(stage, input.estimatedDealValue),
    assignedTo
  };
}

async function assertAssignedUserExists(assignedTo) {
  const user = await User.findById(assignedTo);
  if (!user || user.role !== 'sales') {
    throw Object.assign(new Error('Assigned user must be a sales user.'), { status: 400 });
  }
}

export async function listLeads(user, filters = {}) {
  await connectDb();
  const query = user.role === 'admin' ? {} : { assignedTo: user._id };

  if (filters.stage) query.stage = filters.stage;
  if (filters.source) query.source = filters.source;
  if (filters.score) query.leadScore = filters.score;
  if (user.role === 'admin' && filters.assignedTo) query.assignedTo = filters.assignedTo;
  if (filters.search) {
    const search = new RegExp(filters.search, 'i');
    query.$or = [{ name: search }, { email: search }, { phone: search }];
  }

  return Lead.find(query).sort({ updatedAt: -1 }).populate(populateAssignedTo);
}

export async function getLead(user, id) {
  await connectDb();
  const lead = await Lead.findById(id).populate(populateAssignedTo);
  if (!lead) throw Object.assign(new Error('Lead not found.'), { status: 404 });
  if (!canAccessLead(user, lead)) throw Object.assign(new Error('You cannot access this lead.'), { status: 403 });
  return lead;
}

export async function upsertLead(user, input) {
  await connectDb();
  const validation = validateLeadInput({ ...input, stage: input.stage || 'New' });
  if (!validation.valid) {
    throw Object.assign(new Error(validation.errors.join(' ')), { status: 400 });
  }

  const payload = leadPayload(input, user);
  await assertAssignedUserExists(payload.assignedTo);

  const existing = await Lead.findOne({ email: payload.email });
  if (existing) {
    if (!canAccessLead(user, existing)) {
      throw Object.assign(new Error('Lead already exists and is not assigned to you.'), { status: 403 });
    }
    Object.assign(existing, payload);
    await existing.save();
    return {
      lead: await existing.populate(populateAssignedTo),
      message: 'Existing lead found. Lead information updated.'
    };
  }

  const lead = await Lead.create(payload);
  return { lead: await lead.populate(populateAssignedTo), message: 'Lead created successfully.' };
}

export async function updateLead(user, id, input) {
  await connectDb();
  const lead = await Lead.findById(id);
  if (!lead) throw Object.assign(new Error('Lead not found.'), { status: 404 });
  if (!canAccessLead(user, lead)) throw Object.assign(new Error('You cannot update this lead.'), { status: 403 });

  const next = {
    name: input.name ?? lead.name,
    email: input.email ?? lead.email,
    phone: input.phone ?? lead.phone,
    source: input.source ?? lead.source,
    estimatedDealValue: input.estimatedDealValue ?? lead.estimatedDealValue,
    stage: input.stage ?? lead.stage
  };
  const validation = validateLeadInput(next);
  if (!validation.valid) throw Object.assign(new Error(validation.errors.join(' ')), { status: 400 });

  if (user.role === 'admin' && input.assignedTo) {
    await assertAssignedUserExists(input.assignedTo);
    lead.assignedTo = input.assignedTo;
  }

  lead.name = next.name.trim();
  lead.email = normalizeEmail(next.email);
  lead.phone = next.phone.trim();
  lead.source = next.source;
  lead.estimatedDealValue = Number(next.estimatedDealValue);
  lead.stage = next.stage;
  lead.leadScore = calculateLeadScore(next.stage, next.estimatedDealValue);

  await lead.save();
  return lead.populate(populateAssignedTo);
}

export async function updateLeadStage(user, id, stage) {
  return updateLead(user, id, { stage });
}

export async function deleteLead(user, id) {
  await connectDb();
  if (!canDeleteLead(user)) throw Object.assign(new Error('Only admins can delete leads.'), { status: 403 });
  const lead = await Lead.findByIdAndDelete(id);
  if (!lead) throw Object.assign(new Error('Lead not found.'), { status: 404 });
  return lead;
}
