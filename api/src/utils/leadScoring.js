import { HIGH_DEAL_VALUE } from '../constants.js';

export function calculateLeadScore(stage, estimatedDealValue = 0) {
  const value = Number(estimatedDealValue) || 0;

  if ((stage === 'Proposal' || stage === 'Won') && value >= HIGH_DEAL_VALUE) {
    return 'Hot';
  }

  if (stage === 'Qualified' || stage === 'Proposal') {
    return 'Warm';
  }

  return 'Cold';
}
