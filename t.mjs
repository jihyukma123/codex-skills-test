import { Codex } from "@openai/codex-sdk";

const codex = new Codex();
const thread = codex.startThread();
console.log("starting turn");

// 테스트용 스크립트 2개
const testScript_1 = "review the code of the file 'process_orders.js. '";
const testScript_2 = "suggest refactors the react component 'Widget.jsx'";
const testScript_3 = "what skills do you have?";

// SDK 호출
const { events } = await thread.runStreamed(testScript_3);
const showThinking = process.env.CODEX_SHOW_THINKING === "1";
const showUsage = process.env.CODEX_SHOW_USAGE === "1";

// streaming response
for await (const event of events) {
  switch (event.type) {
    case "item.completed":
      switch (event.item.type) {
        case "agent_message":
          console.log(event.item.text);
          break;
        case "reasoning":
          if (showThinking) {
            console.log("[thinking]", event.item.text);
          }
          break;
        case "error":
          console.error("[error]", event.item.message);
          break;
        default:
          // ignore other item types to keep output clean
          break;
      }
      break;
    case "turn.completed":
      if (showUsage) {
        console.log("usage", event.usage);
      }
      break;
  }
}
