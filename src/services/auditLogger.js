const STORAGE_KEY = "auditLogs";

const readLogs = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
};

const writeLogs = (logs) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  } catch (error) {
    // no-op
  }
};

export const logAuditEvent = ({
  actor = "Legal Counselor",
  action,
  entity,
  details = ""
}) => {
  const logs = readLogs();
  const entry = {
    id: `audit-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString(),
    actor,
    action,
    entity,
    details
  };
  logs.unshift(entry);
  writeLogs(logs);
  return entry;
};

export const getAuditEvents = (limit = 20) => {
  const logs = readLogs();
  return logs.slice(0, limit);
};
