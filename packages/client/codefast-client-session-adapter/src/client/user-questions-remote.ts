/** The Workers Host cannot claim a desktop question, pause its deadline or answer it. */
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-user-questions/remote'
import { RemoteError, type RemoteStreamHandle } from '@deepseek-ai/dsh-typert-protocol'

const error = () => new RemoteError('gateway/endpoint-unavailable', 'User questions are unavailable on this Host.', { capability: 'userQuestions' })
const refuse = async () => ({ ok: false as const, error: error() })

// An empty opening delegates the foreground request to the next official listener.
// No deadline, accepted wait or synthetic timer is published.
function closedStream(): RemoteStreamHandle<never, never> {
  return {
    async *[Symbol.asyncIterator]() {},
    send() { throw error() },
    end() {},
    dispose() {},
  }
}

export const unavailableUserQuestions = {
  attachWait: closedStream,
  watchTimeout: closedStream,
  answer: refuse,
  holdTimeout: refuse,
} satisfies Context['remote']['userQuestions']
