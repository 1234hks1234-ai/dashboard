
import { auditLogs, getNextId } from '../data/store';

export async function getLogs() {
  return [...auditLogs].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
}

export async function addLog(
  adminId,
  targetUserId,
  action,
  oldValue = null,
  newValue = null
) {
  const log = {
    id: getNextId(auditLogs),
    userId: Number(adminId),
    targetUserId: Number(targetUserId),
    action,
    oldValue,
    newValue,
    createdAt: new Date().toISOString()
  };

  auditLogs.push(log);

  return log;
}
