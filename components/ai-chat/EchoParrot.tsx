import { AiChat, type AiRespondContext } from "march/app"

// A parrot that repeats what you say: the creative, minimal use of AiChat.
// AiChat is only the conversation screen. It never talks to a model itself: you give it `respond`, a function that
// gets the conversation and returns the answer. Here the "model" is ten lines of our own code, so the example runs
// offline and makes no network call.
//
// `respond` may return a string, a Promise of one, or stream pieces: an async generator that `yield`s text arrives
// word by word, with the new words fading in behind a soft caret. `signal` is aborted when the person presses Stop
// (or Escape), so a well-behaved respond stops too.

// The parrot: the last message, said twice, a little slower each word.
async function* parrot({ messages, signal }: AiRespondContext) {
  const said = messages[messages.length - 1]?.content ?? ""
  for (const word of `🦜 ${said}… ${said}!`.split(/(?<=\s)/)) {
    if (signal.aborted) return
    yield word
    await new Promise((r) => setTimeout(r, 60))
  }
}

export function EchoParrot() {
  // The chat fills its parent's height: give the box a height of its own.
  return <div style={{ blockSize: "22rem" }}>
    {/* name: the assistant's name above its answers; suggestions: starter prompts of the empty chat (a click sends). */}
    <AiChat respond={parrot} name="Papağan Paco" suggestions={["Merhaba!", "Bugün hava güzel"]}
      texts={{ greeting: "Bir şey söyle, tekrar edeyim", placeholder: "Papağana bir şey söyle" }} />
  </div>
}
