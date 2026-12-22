import mongoose, { type ClientSession } from 'mongoose';

function isStandaloneTransactionError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const maybeErr = err as { code?: number; codeName?: string; message?: string };
  if (maybeErr.code === 20 || maybeErr.codeName === 'IllegalOperation') {
    return true;
  }
  if (
    typeof maybeErr.message === 'string' &&
    (maybeErr.message.includes(
      'Transaction numbers are only allowed on a replica set member or mongos'
    ) ||
      maybeErr.message.includes('not support retryable writes') ||
      maybeErr.message.includes('transactions are not supported') ||
      maybeErr.message.includes('Standalone'))
  ) {
    return true;
  }
  return false;
}

function supportsTransactions(): boolean {
  try {
    const client = mongoose.connection.getClient() as
      | { topology?: { description?: { type?: string } } }
      | undefined;
    const topologyType = client?.topology?.description?.type;
    return (
      topologyType === 'ReplicaSetWithPrimary' ||
      topologyType === 'Sharded' ||
      topologyType === 'LoadBalanced'
    );
  } catch {
    return false;
  }
}

/**
 * Exécute une opération critique dans une transaction MongoDB multi-documents
 * (`session.withTransaction`) lorsque le serveur tourne en Replica Set / Atlas,
 * avec repli transparent sans transaction sur une instance standalone locale.
 */
export async function withOptionalTransaction<T>(
  work: (session: ClientSession | undefined) => Promise<T>
): Promise<T> {
  if (mongoose.connection.readyState !== 1 || !supportsTransactions()) {
    return work(undefined);
  }

  const session = await mongoose.startSession();
  try {
    let result!: T;
    await session.withTransaction(async () => {
      result = await work(session);
    });
    return result;
  } catch (err) {
    if (isStandaloneTransactionError(err)) {
      return work(undefined);
    }
    throw err;
  } finally {
    await session.endSession();
  }
}
