/** Reading marks last for one mounted client. The Worker does not persist turn receipts. */
import { SessionReadFollower } from "@deepseek-ai/dsh-client-ui-session-status/src/feed.ts";
import type { SessionReadAction, SessionReadFrame, SessionReadState } from "@deepseek-ai/dsh-client-ui-session-status/types";
import type { SessionId } from "@deepseek-ai/dsh-session/types";

export function createClientSessionStatus() {
  const records = new Map<SessionId, SessionReadState>();
  const followers = new Set<SessionReadFollower>();
  return {
    async *follow(signal: AbortSignal): AsyncIterable<SessionReadFrame> {
      signal.throwIfAborted();
      const follower = new SessionReadFollower();
      followers.add(follower);
      try {
        yield { type: "baseline", items: [...records.values()] };
        yield* follower.read(signal);
      } finally {
        followers.delete(follower);
        follower.close();
      }
    },
    async mark(sessionId: SessionId, action: SessionReadAction) {
      const prev = records.get(sessionId) ?? { sessionId, completedTurn: 0, failed: false, readTurn: 0, manualUnread: false };
      const next = {
        ...prev,
        manualUnread: action.type === "acknowledge" ? prev.manualUnread : action.type === "unread",
        readTurn: action.type === "unread" ? prev.readTurn : Math.max(prev.readTurn, action.throughTurn),
      };
      if (next.manualUnread !== prev.manualUnread || next.readTurn !== prev.readTurn) {
        records.set(sessionId, next);
        for (const listener of followers) listener.push({ type: "changed", state: next });
      }
      return { ok: true as const, value: undefined };
    },
  };
}
