import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { isChatFence, parseChatMessages, renderChat, resolveSpeakerSide } from "../src/chat";
import { extendChatMarkdownIt } from "../src/chat-preview";

// docs-site のレンダラーとの一致は、両者が同じ期待出力の fixture と一致することで確かめる。この fixture は
// root の tests/fixtures/chat/renderer-parity.json の写しで、ずれないことは root のテストが確かめる。
interface ParityFixture {
  infos: string[];
  cases: Array<{
    code: string;
    messages: ReturnType<typeof parseChatMessages>;
    html: Record<string, string>;
  }>;
}

const parity = JSON.parse(
  readFileSync(
    path.resolve(__dirname, "..", "..", "test", "fixtures", "chat", "renderer-parity.json"),
    "utf8",
  ),
) as ParityFixture;

describe("vscode chat renderer", () => {
  describe("parity fixture", () => {
    parity.cases.forEach((entry, index) => {
      it(`parses and renders case ${index} exactly as the fixture`, () => {
        assert.deepEqual(parseChatMessages(entry.code), entry.messages);
        for (const info of parity.infos) {
          assert.equal(renderChat(entry.code, info), entry.html[info]);
        }
      });
    });
  });

  describe("resolveSpeakerSide", () => {
    it("recognizes standard user keywords as user side", () => {
      for (const speaker of [
        "あなた",
        "利用者",
        "ユーザー",
        "ユーザ",
        "user",
        "User",
        "YOU",
        "human",
        "client",
      ]) {
        assert.equal(resolveSpeakerSide(speaker), "user", speaker);
      }
    });

    it("treats orchestrator and other arbitrary speakers as bot side", () => {
      for (const speaker of [
        "オーケストレーター",
        "orchestrator",
        "AI",
        "sol-executor",
        "BA",
        "レビュー担当",
      ]) {
        assert.equal(resolveSpeakerSide(speaker), "bot", speaker);
      }
    });
  });

  describe("parseChatMessages", () => {
    it("ignores empty and whitespace-only lines without ending a continuation", () => {
      const code =
        "\r\n \t\r\nあなた: 最初\r\n\r\n  続き: 内容\r\n  \t\r\n    さらに続き\r\n\r\n\r\nAI: 次\r\n\r\n";
      assert.deepEqual(parseChatMessages(code), [
        { speaker: "あなた", side: "user", lines: ["最初", "  続き: 内容", "    さらに続き"] },
        { speaker: "AI", side: "bot", lines: ["次"] },
      ]);
      assert.deepEqual(parseChatMessages("\n \t\n"), []);
      assert.deepEqual(parseChatMessages("あなた:\n\nAI: 次")[0].lines, []);
    });

    it("parses alternating dialogue and keeps indentation of continuation lines", () => {
      const code = [
        "あなた: 導入ができました。",
        "オーケストレーター: 初期化を確認しました。",
        "  ・項目 1: 詳細",
        "  ・項目 2: `specdojo.config.json`",
        "あなた: はい、お願いします。",
      ].join("\n");

      assert.deepEqual(parseChatMessages(code), [
        { speaker: "あなた", side: "user", lines: ["導入ができました。"] },
        {
          speaker: "オーケストレーター",
          side: "bot",
          lines: [
            "初期化を確認しました。",
            "  ・項目 1: 詳細",
            "  ・項目 2: `specdojo.config.json`",
          ],
        },
        { speaker: "あなた", side: "user", lines: ["はい、お願いします。"] },
      ]);
    });

    it("handles full-width colon and fallback when starting without speaker", () => {
      assert.deepEqual(parseChatMessages("最初の案内文\nあなた：了解しました。"), [
        { speaker: "オーケストレーター", side: "bot", lines: ["最初の案内文"] },
        { speaker: "あなた", side: "user", lines: ["了解しました。"] },
      ]);
    });
  });

  for (const info of ["chat", "chat tui"]) {
    it(`renders identical messages with or without blank separators in ${info}`, () => {
      const compact = "あなた: `command`\n  続き\n    箇条書き: 内容\nAI: 完了";
      const spaced = "\nあなた: `command`\n\n  続き\n  \n    箇条書き: 内容\n\nAI: 完了\n";
      assert.equal(renderChat(spaced, info), renderChat(compact, info));
    });

    it(`keeps HTML and Vue expressions literal in ${info}`, () => {
      const html = renderChat(
        'あなた: <script>alert("x")</script> & {{ secret }}\nレビュー<img>: `<img onerror="x">`',
        info,
      );
      assert.ok(html.includes(" v-pre>"));
      assert.ok(
        html.includes("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; {{ secret }}"),
      );
      assert.ok(html.includes("レビュー&lt;img&gt;"));
      assert.ok(html.includes("<code>&lt;img onerror=&quot;x&quot;&gt;</code>"));
      assert.ok(!html.includes("<script>"));
      assert.ok(!html.includes("<img"));
    });
  }

  describe("renderChat - bubble mode", () => {
    it("renders bubble layout with avatars and formatted inline code", () => {
      const code = [
        "あなた: 設定を確認したいです。",
        "オーケストレーター: `specdojo.config.json` の設定内容です:",
        "  ・<task-id> を指定してください",
      ].join("\n");

      const html = renderChat(code, "chat");

      for (const expected of [
        'class="specdojo-chat specdojo-chat-bubble"',
        "chat-item chat-item-user",
        "chat-item chat-item-bot",
        "chat-avatar",
        '<span class="chat-name">あなた</span>',
        '<span class="chat-name">オーケストレーター</span>',
        "<code>specdojo.config.json</code>",
        "&lt;task-id&gt;",
        "  ・&lt;task-id&gt; を指定してください",
      ]) {
        assert.ok(html.includes(expected), expected);
      }
    });
  });

  describe("renderChat - TUI mode", () => {
    it("renders TUI layout with > prompt for user and ● prompt for bot", () => {
      const code = [
        "あなた: 実行してください。",
        "オーケストレーター: コマンドを実行しました:",
        "  完了: `done`",
      ].join("\n");

      const html = renderChat(code, "chat tui");

      for (const expected of [
        'class="specdojo-chat specdojo-chat-tui"',
        "chat-tui-item chat-tui-user",
        "chat-tui-item chat-tui-bot",
        'class="chat-tui-marker chat-tui-marker-user" aria-hidden="true">&gt;</span>',
        'class="chat-tui-marker chat-tui-marker-bot" aria-hidden="true">●</span>',
        '<span class="chat-tui-speaker">あなた:</span>',
        '<span class="chat-tui-speaker">オーケストレーター:</span>',
        "  完了: <code>done</code>",
        '<pre class="chat-tui-item chat-tui-user"><span',
      ]) {
        assert.ok(html.includes(expected), expected);
      }
      assert.ok(!html.includes('chat-tui-user">\n'));
    });

    it("recognizes case-insensitive 'tui' modifier with whitespace", () => {
      assert.ok(renderChat("あなた: テスト", "chat   TUI  ").includes("specdojo-chat-tui"));
    });
  });

  describe("isChatFence", () => {
    it("correctly identifies chat language blocks and ignores other languages", () => {
      for (const info of ["chat", "chat tui", "chat bubble", "  chat  tui "]) {
        assert.equal(isChatFence(info), true, info);
      }
      for (const info of ["text", "typescript", "bash", "mermaid", "chatbot", ""]) {
        assert.equal(isChatFence(info), false, info);
      }
    });
  });

  describe("extendChatMarkdownIt", () => {
    type Token = { info: string; content: string };
    const self = { renderToken: () => "<fallback/>" };
    type FenceRule = (
      tokens: Token[],
      idx: number,
      options: unknown,
      env: unknown,
      renderer: typeof self,
    ) => string;

    it("intercepts only chat fences and delegates other languages to the default fence", () => {
      const md = {
        renderer: {
          rules: {
            fence: (tokens: Token[], idx: number) => `<default>${tokens[idx].info}</default>`,
          },
        },
      };
      extendChatMarkdownIt(md);
      const fence = md.renderer.rules.fence as unknown as FenceRule;
      const render = (info: string, content: string): string =>
        fence([{ info, content }], 0, {}, {}, self);

      assert.equal(render("text", "plain"), "<default>text</default>");
      assert.equal(render("typescript", "const a = 1;"), "<default>typescript</default>");
      assert.ok(
        render("chat", "あなた: こんにちは\n\nAI: はい\n  続き: `command`").includes(
          'class="specdojo-chat specdojo-chat-bubble"',
        ),
      );
      assert.ok(
        render("chat", "AI: x\n  続き: `command`").includes("  続き: <code>command</code>"),
      );
      const tui = render("chat tui", "USER: 実行\n\nAI: 完了");
      assert.ok(tui.includes('class="specdojo-chat specdojo-chat-tui"'));
      assert.ok(tui.includes('aria-hidden="true">&gt;</span>'));
      assert.ok(tui.includes('aria-hidden="true">●</span>'));
    });

    it("falls back to renderToken when no default fence rule exists", () => {
      const md: { renderer: { rules: { fence?: never } } } = { renderer: { rules: {} } };
      extendChatMarkdownIt(md);
      const rules = md.renderer.rules as unknown as { fence: FenceRule };

      assert.equal(rules.fence([{ info: "text", content: "x" }], 0, {}, {}, self), "<fallback/>");
    });
  });
});
