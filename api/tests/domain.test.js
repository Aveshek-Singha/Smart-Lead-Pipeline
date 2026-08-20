import { describe, expect, it } from 'vitest';
import { calculateLeadScore } from '../src/utils/leadScoring.js';
import { validateLeadInput } from '../src/utils/validators.js';
import { canAccessLead, canDeleteLead } from '../src/utils/permissions.js';

describe('lead scoring', () => {
  it('classifies proposal leads worth at least 5000 as hot', () => {
    expect(calculateLeadScore('Proposal', 5000)).toBe('Hot');
    expect(calculateLeadScore('Proposal', 9000)).toBe('Hot');
  });

  it('classifies qualified and lower-value proposal leads as warm', () => {
    expect(calculateLeadScore('Qualified', 1000)).toBe('Warm');
    expect(calculateLeadScore('Proposal', 4999)).toBe('Warm');
  });

  it('classifies new low-value leads as cold', () => {
    expect(calculateLeadScore('New', 400)).toBe('Cold');
  });
});

describe('lead validation', () => {
  it('requires name, email, phone, source, stage, and a non-negative deal value', () => {
    const result = validateLeadInput({
      name: '',
      email: 'bad-email',
      phone: '',
      source: 'TikTok',
      stage: 'Maybe',
      estimatedDealValue: -1
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual(
      expect.arrayContaining([
        'Name is required.',
        'Valid email is required.',
        'Phone is required.',
        'Source must be Website, Facebook, Phone, or Other.',
        'Stage must be New, Qualified, Proposal, Won, or Lost.',
        'Estimated deal value must be zero or more.'
      ])
    );
  });
});

describe('lead permissions', () => {
  it('lets admins access and delete any lead', () => {
    const admin = { id: 'admin-1', role: 'admin' };
    const lead = { assignedTo: 'sales-1' };

    expect(canAccessLead(admin, lead)).toBe(true);
    expect(canDeleteLead(admin)).toBe(true);
  });

  it('limits sales users to assigned leads and blocks deleting', () => {
    const sales = { id: 'sales-1', role: 'sales' };

    expect(canAccessLead(sales, { assignedTo: 'sales-1' })).toBe(true);
    expect(canAccessLead(sales, { assignedTo: 'sales-2' })).toBe(false);
    expect(canDeleteLead(sales)).toBe(false);
  });
});
