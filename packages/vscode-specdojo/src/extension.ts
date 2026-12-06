import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";
import { formatMarkdownTable } from "./markdown-table";
import { extendChatMarkdownIt } from "./chat-preview";
import { loadRepoConfig, type RepoConfig } from "./repo-config";
import { DEFAULT_LAYOUT, missingRepoMessage, resolveIndexLocation } from "./repo-path";

interface DocIndex {
  version: number;
  entries: Record<string, string>;
}

const INDEX_REL = ".specdojo/doc-index.json";
const CONFIG_GLOB = "**/.specdojo/specdojo{,.local}.config.json";
const SHOW_UNRESOLVED_COMMAND = "specdojo.showUnresolvedLocation";

// [[id]] / [[id|alt]] / [[id\|alt]] in any file — group1=id, group2=separator
// (`|` or table-escaped `\|`, undefined when absent), group3=alt (undefined when absent).
// The separator is captured so its length can offset the alt's start position.
const WIKILINK_RE = /\[\[([a-z][a-z0-9:_-]+)(?:(\\?\|)([^\]]*))?\]\]/g;

// YAML single-value keys where the value is a document ID
const YAML_SINGLE_KEY_RE = /^(\s*(?:rulebook|viewpoint):\s+)([a-z][a-z0-9:_-]+)(\s*)$/gm;

// YAML list items that look like namespaced IDs (e.g. prj-0001:pm-roles) or vp-* IDs
const YAML_LIST_ITEM_RE =
  /^(\s*-\s+)((?:[a-z][a-z0-9-]+:[a-z][a-z0-9-]+|vp-[a-z][a-z0-9-]+))(\s*)$/gm;

// Module-level shared state — used by both the link provider and extendMarkdownIt
let _wsUri: vscode.Uri | undefined; // full workspace URI (correct for remote/devcontainer)
let _workspaceRoot = ""; // fsPath — used only for fs operations
let _index: Record<string, string> = {};
let _repoConfig: RepoConfig = { repos: new Map(), layout: DEFAULT_LAYOUT };

function loadIndex(): void {
  if (!_workspaceRoot) return;
  _repoConfig = loadRepoConfig(_workspaceRoot);
  const indexPath = path.join(_workspaceRoot, INDEX_REL);
  if (!fs.existsSync(indexPath)) return;
  try {
    const data = JSON.parse(fs.readFileSync(indexPath, "utf8")) as DocIndex;
    _index = data.entries;
  } catch {
    _index = {};
  }
}

type EntryTarget =
  { ok: true; uri: vscode.Uri; fsPath: string; line: number } | { ok: false; message: string };

function absoluteUri(fsPath: string): vscode.Uri {
  return _wsUri && _wsUri.scheme !== "file"
    ? _wsUri.with({ path: fsPath })
    : vscode.Uri.file(fsPath);
}

// Resolve a doc-index entry (`<path>`, `<path>:<line>`, `<repo>:<path>[:<line>]`) to the file to
// open, or to a message naming the repository and config files when it cannot be resolved.
function resolveEntryTarget(entry: string): EntryTarget | undefined {
  if (!_wsUri) return undefined;
  const resolved = resolveIndexLocation(entry, _repoConfig.repos, _repoConfig.layout);
  if (!resolved.ok) return { ok: false, message: resolved.message };
  const toFsPath = (value: string) =>
    resolved.absolute ? value : path.join(_workspaceRoot, value);
  if (resolved.repo !== undefined && resolved.repoRoot !== undefined) {
    const repoRoot = toFsPath(resolved.repoRoot);
    if (!fs.existsSync(repoRoot)) {
      return { ok: false, message: missingRepoMessage(resolved.repo, entry, repoRoot) };
    }
  }
  const uri = resolved.absolute
    ? absoluteUri(resolved.path)
    : vscode.Uri.joinPath(_wsUri, resolved.path);
  return { ok: true, uri, fsPath: toFsPath(resolved.path), line: resolved.line ?? 1 };
}

// Link target of an entry: the file (with `#L<line>` for YAML items), or a command link that
// shows why the entry cannot be opened.
function entryToUri(entry: string): vscode.Uri | undefined {
  const target = resolveEntryTarget(entry);
  if (!target) return undefined;
  if (!target.ok) {
    const args = encodeURIComponent(JSON.stringify([target.message]));
    return vscode.Uri.parse(`command:${SHOW_UNRESOLVED_COMMAND}?${args}`);
  }
  return target.line > 1 ? target.uri.with({ fragment: `L${target.line}` }) : target.uri;
}

// The namespace prefix of the containing document's own id (e.g. `prj-0001` from
// `prj-0001:xrr-prj-overview`). Used to expand a bare `[[id]]` to `<namespace>:<id>`.
// Reads the first top-level `id:` line, which covers both Markdown frontmatter and
// top-level YAML documents.
function documentNamespace(text: string): string | undefined {
  const match = text.match(/^id:[ \t]*(\S+)/m);
  if (!match) return undefined;
  const colon = match[1].indexOf(":");
  return colon > 0 ? match[1].slice(0, colon) : undefined;
}

// Resolve a wikilink id to an index entry. An exact match wins; otherwise, when the id
// has no namespace, retry with the containing document's namespace so a bare local id
// (e.g. `prj-overview`) resolves within the same project (`prj-0001:prj-overview`).
function resolveEntry(id: string, namespace: string | undefined): string | undefined {
  const exact = _index[id];
  if (exact) return exact;
  if (namespace && !id.includes(":")) return _index[`${namespace}:${id}`];
  return undefined;
}

function resolveToUri(id: string, namespace?: string): vscode.Uri | undefined {
  const entry = resolveEntry(id, namespace);
  if (!entry) return undefined;
  return entryToUri(entry);
}

class SpecdojoLinkProvider implements vscode.DocumentLinkProvider {
  constructor() {
    const folder = vscode.workspace.workspaceFolders?.[0];
    if (folder) {
      _wsUri = folder.uri;
      _workspaceRoot = folder.uri.fsPath;
      loadIndex();
    }
  }

  reloadIndex(): void {
    loadIndex();
  }

  provideDocumentLinks(document: vscode.TextDocument): vscode.DocumentLink[] {
    const links: vscode.DocumentLink[] = [];
    const text = document.getText();
    const namespace = documentNamespace(text);

    let m: RegExpExecArray | null;
    WIKILINK_RE.lastIndex = 0;
    while ((m = WIKILINK_RE.exec(text)) !== null) {
      const id = m[1];
      const separator = m[2];
      const alt = m[3];
      const target = resolveToUri(id, namespace);
      if (target) {
        // [[id|alt]] → alt をクリック可能領域にする。[[id]] → id をクリック可能領域にする
        const linkStart =
          alt !== undefined
            ? m.index + 2 + id.length + separator.length // skip past [[id| or [[id\|
            : m.index + 2;
        const linkText = alt !== undefined ? alt : id;
        const start = document.positionAt(linkStart);
        const end = document.positionAt(linkStart + linkText.length);
        links.push(new vscode.DocumentLink(new vscode.Range(start, end), target));
      }
    }

    if (document.languageId === "yaml") {
      YAML_SINGLE_KEY_RE.lastIndex = 0;
      while ((m = YAML_SINGLE_KEY_RE.exec(text)) !== null) {
        const id = m[2];
        const target = resolveToUri(id, namespace);
        if (target) {
          const idStart = m.index + m[1].length;
          const start = document.positionAt(idStart);
          const end = document.positionAt(idStart + id.length);
          links.push(new vscode.DocumentLink(new vscode.Range(start, end), target));
        }
      }

      YAML_LIST_ITEM_RE.lastIndex = 0;
      while ((m = YAML_LIST_ITEM_RE.exec(text)) !== null) {
        const id = m[2];
        const target = resolveToUri(id, namespace);
        if (target) {
          const idStart = m.index + m[1].length;
          const start = document.positionAt(idStart);
          const end = document.positionAt(idStart + id.length);
          links.push(new vscode.DocumentLink(new vscode.Range(start, end), target));
        }
      }
    }

    return links;
  }
}

export function activate(context: vscode.ExtensionContext) {
  const provider = new SpecdojoLinkProvider();

  context.subscriptions.push(
    vscode.languages.registerDocumentLinkProvider(
      [{ language: "markdown" }, { language: "yaml" }],
      provider,
    ),
  );

  // Reload when the index or the repos[] of either config changes.
  for (const glob of [`**/${INDEX_REL}`, CONFIG_GLOB]) {
    const watcher = vscode.workspace.createFileSystemWatcher(glob);
    context.subscriptions.push(
      watcher,
      watcher.onDidChange(() => provider.reloadIndex()),
      watcher.onDidCreate(() => provider.reloadIndex()),
      watcher.onDidDelete(() => provider.reloadIndex()),
    );
  }

  context.subscriptions.push(
    vscode.commands.registerCommand(SHOW_UNRESOLVED_COMMAND, (message: string) => {
      vscode.window.showWarningMessage(message);
    }),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("specdojo.openById", async () => {
      const id = await vscode.window.showInputBox({
        prompt: "Enter a SpecDojo document ID",
        placeHolder: "e.g. specdojo:prj-overview-rulebook or prj-0001:pm-roles",
      });
      if (!id) return;

      if (!_wsUri || Object.keys(_index).length === 0) {
        vscode.window.showWarningMessage("SpecDojo index not found. Run: specdojo index build");
        return;
      }
      const entry = _index[id];
      if (!entry) {
        vscode.window.showWarningMessage(`ID not found: ${id}`);
        return;
      }
      const target = resolveEntryTarget(entry);
      if (!target) return;
      if (!target.ok) {
        vscode.window.showWarningMessage(target.message);
        return;
      }
      const lineNumber = target.line - 1;
      const doc = await vscode.workspace.openTextDocument(target.uri);
      await vscode.window.showTextDocument(doc, {
        selection: new vscode.Range(lineNumber, 0, lineNumber, 0),
      });
    }),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("specdojo.formatMarkdownTable", async () => {
      // Command variables in tasks.json require a string result. The returned no-op command lets
      // the legacy task delegate formatting here without retaining the old CLI implementation.
      const taskCompletionCommand = "echo";
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        vscode.window.showWarningMessage("Open a Markdown document before formatting a table.");
        return taskCompletionCommand;
      }

      const document = editor.document;
      const input = document.getText();
      const output = formatMarkdownTable(input, editor.selection.active.line + 1);
      if (output === input) return taskCompletionCommand;

      const applied = await editor.edit((editBuilder) => {
        editBuilder.replace(
          new vscode.Range(document.positionAt(0), document.positionAt(input.length)),
          output,
        );
        editBuilder.setEndOfLine(vscode.EndOfLine.LF);
      });
      if (!applied) {
        vscode.window.showWarningMessage("Could not format the Markdown table.");
      }
      return taskCompletionCommand;
    }),
  );

  // Return the API so VSCode's markdown extension can call extendMarkdownIt
  return { extendMarkdownIt };
}

export function deactivate(): void {}

// Markdown preview support: chat fences and clickable [[id]] wikilinks.
export function extendMarkdownIt(md: any): any {
  extendChatMarkdownIt(md);
  // VS Code calls md.parse() directly (not md.render()).
  // Wrapping md.parse lets us identify the source document before inline rules fire.
  let _currentRenderFsPath = "";
  let _currentNamespace: string | undefined;
  const origParse = md.parse.bind(md);
  md.parse = (src: string, env: any) => {
    _currentRenderFsPath = "";
    // Namespace of the document being rendered, so a bare [[id]] expands to <namespace>:<id>.
    _currentNamespace = documentNamespace(src);
    for (const doc of vscode.workspace.textDocuments) {
      if (doc.languageId === "markdown" && doc.getText() === src) {
        _currentRenderFsPath = doc.uri.fsPath;
        break;
      }
    }
    return origParse(src, env);
  };

  // Use an inline rule so [[id]] is intercepted before markdown-it's link parser
  // splits the brackets into separate tokens.
  md.inline.ruler.before("link", "specdojo_wikilink", (state: any, silent: boolean) => {
    const pos = state.pos;

    // Must start with [[
    if (state.src.charCodeAt(pos) !== 0x5b || state.src.charCodeAt(pos + 1) !== 0x5b) return false;

    // Find closing ]]
    const closeIndex = state.src.indexOf("]]", pos + 2);
    if (closeIndex === -1 || closeIndex > state.posMax) return false;

    const inner = state.src.slice(pos + 2, closeIndex);
    const pipeIdx = inner.indexOf("|");
    const id = pipeIdx === -1 ? inner : inner.slice(0, pipeIdx);
    const displayText = pipeIdx === -1 ? id : inner.slice(pipeIdx + 1);
    if (!/^[a-z][a-z0-9:_-]+$/.test(id)) return false;

    if (!silent) {
      const entry = _wsUri ? resolveEntry(id, _currentNamespace) : undefined;

      const target = entry ? resolveEntryTarget(entry) : undefined;

      if (target?.ok) {
        // Compute relative path from current document to target.
        // VS Code's preview resolves hrefs relative to the current document's directory.
        let href: string;
        if (_currentRenderFsPath && _workspaceRoot) {
          const currentDir = path.dirname(_currentRenderFsPath);
          href = path.relative(currentDir, target.fsPath).replace(/\\/g, "/");
          if (!href.startsWith(".") && !path.isAbsolute(href)) href = "./" + href;
        } else {
          href = target.uri.toString();
        }
        let token = state.push("link_open", "a", 1);
        token.attrSet("href", href);

        token = state.push("text", "", 0);
        token.content = displayText;

        state.push("link_close", "a", -1);
      } else if (target) {
        // The preview does not run command links, so show the reason as a tooltip instead.
        let token = state.push("span_open", "span", 1);
        token.attrSet("title", target.message);
        token.attrSet("class", "specdojo-unresolved");

        token = state.push("text", "", 0);
        token.content = `[[${inner}]]`;

        state.push("span_close", "span", -1);
      } else {
        const token = state.push("text", "", 0);
        token.content = `[[${inner}]]`;
      }
    }

    state.pos = closeIndex + 2;
    return true;
  });

  return md;
}
