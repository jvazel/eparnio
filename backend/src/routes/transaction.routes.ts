import { Router } from 'express';
import {
  createTransaction,
  createTransactionBodySchema,
  deleteTransaction,
  dismissTransactionAnomaly,
  getPeriodAnomalies,
  importTransactions,
  importTransactionsBodySchema,
  listTransactions,
  listTransactionsQuerySchema,
  reconcileBalanceBodySchema,
  reconcilePeriodBalance,
  reimburseTransaction,
  reimburseTransactionBodySchema,
  splitTransaction,
  splitTransactionBodySchema,
  transactionItemParamsSchema,
  transactionPeriodParamsSchema,
  updateTransaction,
  updateTransactionBodySchema
} from '../controllers/transaction.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { requireOpenPeriod } from '../middlewares/periodLock.middleware';
import { validate } from '../middlewares/validate.middleware';

const transactionRouter = Router({ mergeParams: true });

transactionRouter.use(requireAuth);

transactionRouter.get(
  '/',
  validate({ params: transactionPeriodParamsSchema, query: listTransactionsQuerySchema }),
  listTransactions
);
transactionRouter.post(
  '/',
  requireOpenPeriod,
  validate({ params: transactionPeriodParamsSchema, body: createTransactionBodySchema }),
  createTransaction
);
transactionRouter.post(
  '/import',
  requireOpenPeriod,
  validate({ params: transactionPeriodParamsSchema, body: importTransactionsBodySchema }),
  importTransactions
);
transactionRouter.post(
  '/reconcile',
  requireOpenPeriod,
  validate({ params: transactionPeriodParamsSchema, body: reconcileBalanceBodySchema }),
  reconcilePeriodBalance
);
transactionRouter.post(
  '/split',
  requireOpenPeriod,
  validate({ params: transactionPeriodParamsSchema, body: splitTransactionBodySchema }),
  splitTransaction
);
transactionRouter.patch(
  '/:id',
  requireOpenPeriod,
  validate({ params: transactionItemParamsSchema, body: updateTransactionBodySchema }),
  updateTransaction
);
transactionRouter.delete(
  '/:id',
  requireOpenPeriod,
  validate({ params: transactionItemParamsSchema }),
  deleteTransaction
);

transactionRouter.get(
  '/anomalies',
  validate({ params: transactionPeriodParamsSchema }),
  getPeriodAnomalies
);
transactionRouter.patch(
  '/:id/dismiss-anomaly',
  validate({ params: transactionItemParamsSchema }),
  dismissTransactionAnomaly
);
transactionRouter.post(
  '/:id/reimburse',
  requireOpenPeriod,
  validate({ params: transactionItemParamsSchema, body: reimburseTransactionBodySchema }),
  reimburseTransaction
);

export { transactionRouter };
