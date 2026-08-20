import { Lead } from '../models/Lead.js';
import { connectDb } from '../db.js';

export async function getDashboardMetrics(user) {
  await connectDb();
  const query = user.role === 'admin' ? {} : { assignedTo: user._id };
  const leads = await Lead.find(query);

  const byStage = {
    New: 0,
    Qualified: 0,
    Proposal: 0,
    Won: 0,
    Lost: 0
  };
  let totalWonDealValue = 0;

  for (const lead of leads) {
    byStage[lead.stage] += 1;
    if (lead.stage === 'Won') totalWonDealValue += lead.estimatedDealValue;
  }

  const totalLeads = leads.length;
  const conversionRate = totalLeads ? (byStage.Won / totalLeads) * 100 : 0;

  return {
    totalLeads,
    newLeads: byStage.New,
    qualifiedLeads: byStage.Qualified,
    proposalLeads: byStage.Proposal,
    wonLeads: byStage.Won,
    lostLeads: byStage.Lost,
    totalWonDealValue,
    conversionRate,
    byStage
  };
}
