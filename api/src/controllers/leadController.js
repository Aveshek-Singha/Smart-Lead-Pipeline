import { getDashboardMetrics } from '../services/dashboardService.js';
import {
  deleteLead,
  getLead,
  listLeads,
  updateLead,
  updateLeadStage,
  upsertLead
} from '../services/leadService.js';

function handleError(res, error) {
  res.status(error.status || 500).json({ message: error.message || 'Something went wrong.' });
}

export async function index(req, res) {
  try {
    res.json(await listLeads(req.user, req.query));
  } catch (error) {
    handleError(res, error);
  }
}

export async function show(req, res) {
  try {
    res.json(await getLead(req.user, req.params.id));
  } catch (error) {
    handleError(res, error);
  }
}

export async function create(req, res) {
  try {
    const result = await upsertLead(req.user, req.body);
    res.status(result.message.startsWith('Existing') ? 200 : 201).json(result);
  } catch (error) {
    handleError(res, error);
  }
}

export async function update(req, res) {
  try {
    const lead = await updateLead(req.user, req.params.id, req.body);
    res.json({ lead, message: 'Lead updated successfully.' });
  } catch (error) {
    handleError(res, error);
  }
}

export async function updateStage(req, res) {
  try {
    const lead = await updateLeadStage(req.user, req.params.id, req.body.stage);
    res.json({ lead, message: 'Lead stage updated.' });
  } catch (error) {
    handleError(res, error);
  }
}

export async function destroy(req, res) {
  try {
    await deleteLead(req.user, req.params.id);
    res.json({ message: 'Lead deleted successfully.' });
  } catch (error) {
    handleError(res, error);
  }
}

export async function dashboard(req, res) {
  try {
    res.json(await getDashboardMetrics(req.user));
  } catch (error) {
    handleError(res, error);
  }
}
