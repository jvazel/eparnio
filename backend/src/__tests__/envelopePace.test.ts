import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { BudgetPeriodModel } from '../models/BudgetPeriod.model';
import { EnvelopeModel } from '../models/Envelope.model';
import { TransactionModel } from '../models/Transaction.model';
import { computeEnvelopePaceComparison } from '../services/envelopePace.service';

let mongoServer: MongoMemoryServer;

describe('computeEnvelopePaceComparison', () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    await mongoose.connection.dropDatabase();
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer?.stop();
  });

  it('compare les dépenses cumulées à la même date du cycle (J+11) en tenant compte des remboursements', async () => {
    const budgetId = new mongoose.Types.ObjectId();
    const userId = new mongoose.Types.ObjectId();

    const prevPeriod = await BudgetPeriodModel.create({
      budgetId,
      year: 2026,
      month: 11,
      label: 'Novembre 2026',
      startDate: new Date('2026-11-01T00:00:00.000Z'),
      endDate: new Date('2026-11-30T23:59:59.999Z')
    });

    const currentPeriod = await BudgetPeriodModel.create({
      budgetId,
      year: 2026,
      month: 12,
      label: 'Décembre 2026',
      startDate: new Date('2026-12-01T00:00:00.000Z'),
      endDate: new Date('2026-12-31T23:59:59.999Z')
    });

    const prevEnv = await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: prevPeriod._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      allocatedAmount: 400,
      spentOrPaidAmount: 260
    });

    const currentEnv = await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: currentPeriod._id,
      pillar: 'variable_envelope',
      name: 'Courses',
      allocatedAmount: 400,
      spentOrPaidAmount: 142,
      previousEnvelopeId: prevEnv._id
    });

    // Dépenses en novembre avant J+11 (100 + 80 - 20 remboursés = 160)
    await TransactionModel.create([
      {
        budgetId,
        budgetPeriodId: prevPeriod._id,
        envelopeId: prevEnv._id,
        authorId: userId,
        paidByUserId: userId,
        amount: 100,
        label: 'Supermarché 1',
        date: new Date('2026-11-03T12:00:00.000Z'),
        type: 'expense'
      },
      {
        budgetId,
        budgetPeriodId: prevPeriod._id,
        envelopeId: prevEnv._id,
        authorId: userId,
        paidByUserId: userId,
        amount: 80,
        reimbursedAmount: 20,
        label: 'Supermarché 2',
        date: new Date('2026-11-10T12:00:00.000Z'),
        type: 'expense'
      },
      // Dépense après J+11 -> ne doit pas être comptée
      {
        budgetId,
        budgetPeriodId: prevPeriod._id,
        envelopeId: prevEnv._id,
        authorId: userId,
        paidByUserId: userId,
        amount: 100,
        label: 'Fin de mois',
        date: new Date('2026-11-25T12:00:00.000Z'),
        type: 'expense'
      }
    ]);

    const result = await computeEnvelopePaceComparison(
      currentPeriod,
      currentEnv,
      new Date('2026-12-11T15:00:00.000Z')
    );

    expect(result.hasComparison).toBe(true);
    expect(result.dayOffset).toBe(11);
    expect(result.isFullPeriod).toBe(false);
    expect(result.currentSpent).toBe(142);
    expect(result.previousSpent).toBe(160);
    expect(result.delta).toBe(-18);
  });

  it('retourne hasComparison: false si aucune enveloppe précédente n’existe', async () => {
    const budgetId = new mongoose.Types.ObjectId();
    const currentPeriod = await BudgetPeriodModel.create({
      budgetId,
      year: 2026,
      month: 12,
      label: 'Décembre 2026',
      startDate: new Date('2026-12-01T00:00:00.000Z'),
      endDate: new Date('2026-12-31T23:59:59.999Z')
    });
    const currentEnv = await EnvelopeModel.create({
      budgetId,
      budgetPeriodId: currentPeriod._id,
      pillar: 'variable_envelope',
      name: 'Nouvelle Enveloppe',
      allocatedAmount: 100,
      spentOrPaidAmount: 25
    });

    const result = await computeEnvelopePaceComparison(
      currentPeriod,
      currentEnv,
      new Date('2026-12-11T15:00:00.000Z')
    );

    expect(result.hasComparison).toBe(false);
  });
});
