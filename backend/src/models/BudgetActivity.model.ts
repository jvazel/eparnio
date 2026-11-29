import mongoose, { Schema, type Document, type Types } from 'mongoose';

export type BudgetActivityActionType =
  | 'transaction_added'
  | 'transaction_updated'
  | 'transaction_deleted'
  | 'envelope_created'
  | 'envelope_updated'
  | 'envelope_paid_toggled'
  | 'envelope_rebalanced'
  | 'goal_contributed'
  | 'member_joined'
  | 'other';

export interface BudgetActivityMetadata {
  amount?: number;
  label?: string;
  envelopeName?: string;
  envelopeEmoji?: string;
  targetEnvelopeName?: string;
  isPaid?: boolean;
}

export interface IBudgetActivity extends Document {
  _id: Types.ObjectId;
  budgetId: Types.ObjectId;
  actorUserId: Types.ObjectId;
  actorName: string;
  actionType: BudgetActivityActionType;
  summary: string;
  metadata?: BudgetActivityMetadata;
  createdAt: Date;
}

export interface BudgetActivityResponse {
  id: string;
  budgetId: string;
  actorUserId: string;
  actorName: string;
  actionType: BudgetActivityActionType;
  summary: string;
  metadata?: BudgetActivityMetadata;
  createdAt: string;
}

const NINETY_DAYS_SECONDS = 90 * 24 * 60 * 60;

const budgetActivitySchema = new Schema<IBudgetActivity>(
  {
    budgetId: { type: Schema.Types.ObjectId, ref: 'Budget', required: true },
    actorUserId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    actorName: { type: String, required: true, trim: true, maxlength: 80 },
    actionType: {
      type: String,
      enum: [
        'transaction_added',
        'transaction_updated',
        'transaction_deleted',
        'envelope_created',
        'envelope_updated',
        'envelope_paid_toggled',
        'envelope_rebalanced',
        'goal_contributed',
        'member_joined',
        'other'
      ],
      default: 'other'
    },
    summary: { type: String, required: true, trim: true, maxlength: 240 },
    metadata: {
      type: Schema.Types.Mixed,
      default: undefined
    },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

budgetActivitySchema.index({ budgetId: 1, createdAt: -1 });
budgetActivitySchema.index({ createdAt: 1 }, { expireAfterSeconds: NINETY_DAYS_SECONDS });

export const BudgetActivityModel = mongoose.model<IBudgetActivity>(
  'BudgetActivity',
  budgetActivitySchema
);

export type BudgetActivityLean = Pick<
  IBudgetActivity,
  '_id' | 'budgetId' | 'actorUserId' | 'actorName' | 'actionType' | 'summary' | 'metadata' | 'createdAt'
>;

export function toBudgetActivityResponse(doc: BudgetActivityLean): BudgetActivityResponse {
  return {
    id: doc._id.toString(),
    budgetId: doc.budgetId.toString(),
    actorUserId: doc.actorUserId.toString(),
    actorName: doc.actorName,
    actionType: doc.actionType,
    summary: doc.summary,
    ...(doc.metadata ? { metadata: doc.metadata } : {}),
    createdAt: doc.createdAt.toISOString()
  };
}
