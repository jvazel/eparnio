import mongoose, { type Document, Schema, type Types } from 'mongoose';

export type EnvelopePillar = 'income' | 'fixed_charge' | 'variable_envelope' | 'savings';
export type RolloverMode = 'positive_only' | 'both';
export type RecurrenceFrequency = 'monthly' | 'quarterly' | 'semiannual' | 'yearly';

export interface IEnvelope extends Document {
  budgetId: Types.ObjectId;
  budgetPeriodId: Types.ObjectId;
  pillar: EnvelopePillar;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  spentOrPaidAmount: number;
  rolloverEnabled: boolean;
  rolloverMode: RolloverMode;
  rolloverAmount: number;
  previousEnvelopeId?: Types.ObjectId;
  date: Date;
  isRecurring: boolean;
  isSubscription?: boolean;
  recurrenceFrequency: RecurrenceFrequency;
  recurrenceEndDate?: Date;
  recurrenceRemainingCount?: number;
  isPaid: boolean;
  memberId?: Types.ObjectId;
  linkedGoalId?: Types.ObjectId;
  order: number;
  lastDueAlertSentAt?: Date;
  lastThresholdAlertLevel?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface EnvelopeResponse {
  id: string;
  budgetId: string;
  budgetPeriodId: string;
  pillar: EnvelopePillar;
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  spentOrPaidAmount: number;
  rolloverEnabled: boolean;
  rolloverMode: RolloverMode;
  rolloverAmount: number;
  previousEnvelopeId?: string;
  date: string;
  isRecurring: boolean;
  isSubscription?: boolean;
  recurrenceFrequency: RecurrenceFrequency;
  recurrenceEndDate?: string;
  recurrenceRemainingCount?: number;
  isPaid: boolean;
  memberId?: string;
  linkedGoalId?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

const envelopeSchema = new Schema<IEnvelope>(
  {
    budgetId: {
      type: Schema.Types.ObjectId,
      ref: 'Budget',
      required: true
    },
    budgetPeriodId: {
      type: Schema.Types.ObjectId,
      ref: 'BudgetPeriod',
      required: true
    },
    pillar: {
      type: String,
      enum: ['income', 'fixed_charge', 'variable_envelope', 'savings'],
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    icon: {
      type: String,
      default: '💡',
      trim: true
    },
    color: {
      type: String,
      default: '#38BDF8',
      trim: true
    },
    allocatedAmount: {
      type: Number,
      required: true,
      min: 0
    },
    spentOrPaidAmount: {
      type: Number,
      default: 0
    },
    rolloverEnabled: {
      type: Boolean,
      default: false
    },
    rolloverMode: {
      type: String,
      enum: ['positive_only', 'both'],
      default: 'positive_only'
    },
    rolloverAmount: {
      type: Number,
      default: 0
    },
    previousEnvelopeId: {
      type: Schema.Types.ObjectId,
      ref: 'Envelope'
    },
    date: {
      type: Date,
      default: Date.now
    },
    isRecurring: {
      type: Boolean,
      default: false
    },
    isSubscription: {
      type: Boolean,
      default: false
    },
    recurrenceFrequency: {
      type: String,
      enum: ['monthly', 'quarterly', 'semiannual', 'yearly'],
      default: 'monthly'
    },
    recurrenceEndDate: {
      type: Date
    },
    recurrenceRemainingCount: {
      type: Number,
      min: 1
    },
    isPaid: {
      type: Boolean,
      default: false
    },
    memberId: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    },
    linkedGoalId: {
      type: Schema.Types.ObjectId,
      ref: 'SavingsGoal'
    },
    order: {
      type: Number,
      default: 0
    },
    lastDueAlertSentAt: {
      type: Date,
      required: false
    },
    lastThresholdAlertLevel: {
      type: Number,
      required: false
    }
  },
  {
    timestamps: true
  }
);

envelopeSchema.index({ budgetPeriodId: 1, pillar: 1, order: 1 });
envelopeSchema.index({ budgetId: 1, date: -1 });
envelopeSchema.index({ budgetId: 1, pillar: 1, linkedGoalId: 1 });
envelopeSchema.index({ previousEnvelopeId: 1 }, { sparse: true });

/**
 * Sérialise une enveloppe ou ligne budgétaire Mongoose pour la réponse JSON de l'API.
 */
export function toEnvelopeResponse(envelope: IEnvelope): EnvelopeResponse {
  return {
    id: envelope._id.toString(),
    budgetId: envelope.budgetId.toString(),
    budgetPeriodId: envelope.budgetPeriodId.toString(),
    pillar: envelope.pillar,
    name: envelope.name,
    icon: envelope.icon,
    color: envelope.color,
    allocatedAmount: envelope.allocatedAmount,
    spentOrPaidAmount: envelope.spentOrPaidAmount,
    rolloverEnabled: envelope.rolloverEnabled ?? false,
    rolloverMode: envelope.rolloverMode ?? 'positive_only',
    rolloverAmount: envelope.rolloverAmount ?? 0,
    ...(envelope.previousEnvelopeId
      ? { previousEnvelopeId: envelope.previousEnvelopeId.toString() }
      : {}),
    date: envelope.date.toISOString(),
    isRecurring: envelope.isRecurring,
    isSubscription: envelope.isSubscription ?? false,
    recurrenceFrequency: envelope.recurrenceFrequency ?? 'monthly',
    ...(envelope.recurrenceEndDate
      ? { recurrenceEndDate: envelope.recurrenceEndDate.toISOString() }
      : {}),
    ...(typeof envelope.recurrenceRemainingCount === 'number'
      ? { recurrenceRemainingCount: envelope.recurrenceRemainingCount }
      : {}),
    isPaid: envelope.isPaid,
    ...(envelope.memberId ? { memberId: envelope.memberId.toString() } : {}),
    ...(envelope.linkedGoalId ? { linkedGoalId: envelope.linkedGoalId.toString() } : {}),
    order: envelope.order,
    createdAt: envelope.createdAt.toISOString(),
    updatedAt: envelope.updatedAt.toISOString()
  };
}

export const EnvelopeModel = mongoose.model<IEnvelope>('Envelope', envelopeSchema);
