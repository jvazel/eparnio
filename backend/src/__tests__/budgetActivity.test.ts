import { describe, expect, it } from 'vitest';
import { mapEventTypeToActivityAction } from '../services/activity.service';

describe('activity.service — Fil d’activité Budget Commun (Étape 80)', () => {
  it('mappe correctement les types d’événements SSE vers BudgetActivityActionType', () => {
    expect(mapEventTypeToActivityAction('transaction.created')).toBe('transaction_added');
    expect(mapEventTypeToActivityAction('transaction.updated')).toBe('transaction_updated');
    expect(mapEventTypeToActivityAction('transaction.deleted')).toBe('transaction_deleted');
    expect(mapEventTypeToActivityAction('envelope.created')).toBe('envelope_created');
    expect(mapEventTypeToActivityAction('envelope.updated')).toBe('envelope_updated');
    expect(mapEventTypeToActivityAction('envelope.paid_toggled')).toBe('envelope_paid_toggled');
    expect(mapEventTypeToActivityAction('envelope.rebalanced')).toBe('envelope_rebalanced');
    expect(mapEventTypeToActivityAction('goal.contributed')).toBe('goal_contributed');
    expect(mapEventTypeToActivityAction('member.joined')).toBe('member_joined');
    expect(mapEventTypeToActivityAction('unknown.event')).toBe('other');
  });
});
