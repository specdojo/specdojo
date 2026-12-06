import * as vscodeChat from "../../../packages/vscode-specdojo/src/chat.js";
import { extendChatMarkdownIt } from "../../../packages/vscode-specdojo/src/chat-preview.js";
import { describeChatRenderer } from "../../helpers/chat-renderer-suite.js";

// docs-site のレンダラーとの一致は、両者が同じ fixture の期待出力と一致することで確かめる
// （docs-site 側は tests/packages/docs-site/chat.test.ts）。PJR-3EYP で拡張のリポジトリへ移る。
describeChatRenderer("vscode", vscodeChat, (md) => {
  extendChatMarkdownIt(md);
});
