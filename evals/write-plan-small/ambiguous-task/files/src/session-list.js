export function sessionList(sessions) {
  return sessions.map(session => `${session.device} (last seen ${session.lastSeenAt})`);
}
