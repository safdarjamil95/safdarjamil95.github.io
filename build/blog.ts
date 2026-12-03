import { existsSync, globSync, readFileSync, realpathSync } from "node:fs";
import { isAbsolute, posix, relative, resolve, sep } from "node:path";
import MarkdownIt from "markdown-it";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Plugin } from "vite";
import { parse } from "yaml";
import { Layout } from "../src/components/Layout";

type Post = {
  source: string;
  path: string;
  title: string;
  description: string;
  date: string;
  markdown: string;
};

type BlogPage = Pick<Post, "path" | "title" | "description"> & { html: string };

const blogPath = "blog/";
const blogDescription = "Notes by Safdar Jamil on storage systems and systems engineering.";
const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});
const markdown = new MarkdownIt({ html: false });
const escape = markdown.utils.escapeHtml;

function rootPathFor(path: string) {
  return "../".repeat(path.split("/").filter(Boolean).length);
}

function contentFile(root: string, name: string) {
  const file = realpathSync(resolve(root, name));
  const local = relative(root, file);
  if (isAbsolute(local) || local === ".." || local.startsWith(".." + sep)) {
    throw new Error("Blog file is outside the content folder: " + name);
  }
  return file;
}

function readPost(root: string, source: string): Post {
  const file = readFileSync(contentFile(root, source), "utf-8").replace(/^\uFEFF/, "");
  const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(file);
  if (!header) throw new Error("Missing YAML front matter in " + source);

  const { title, description = "", date } = (parse(header[1]) ?? {}) as Record<string, unknown>;
  if (typeof title !== "string" || !title.trim() || typeof description !== "string" ||
      typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
    throw new Error("Blog posts require a title and a valid YYYY-MM-DD date: " + source);
  }

  const slug = source.replace(/\.md$/, "").replace(/\/index$/, "");
  if (slug === "index" || !/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(slug)) {
    throw new Error("Use lowercase letters, numbers, and hyphens in blog paths: " + source);
  }

  return {
    source,
    path: blogPath + slug + "/",
    title,
    description,
    date,
    markdown: file.slice(header[0].length).trim(),
  };
}

function localReference(source: string, url: string) {
  return posix.normalize(posix.join(posix.dirname(source), decodeURIComponent(url)));
}

function isRelative(url: string) {
  return !/^(?:[/#]|[a-z][a-z0-9+.-]*:)/i.test(url);
}

type MarkdownContext = {
  root: string;
  post: Post;
  posts: Map<string, Post>;
  images: Map<string, Uint8Array>;
  development: boolean;
};

markdown.renderer.rules.link_open = (tokens, index, options, context: MarkdownContext, renderer) => {
  const token = tokens[index];
  const href = token.attrGet("href") ?? "";
  const link = /^([^?#]+\.md)([?#].*)?$/i.exec(href);
  if (link && isRelative(href)) {
    const target = context.posts.get(localReference(context.post.source, link[1]));
    if (!target) throw new Error("Unknown blog link in " + context.post.source + ": " + href);
    token.attrSet("href", rootPathFor(context.post.path) + target.path + (link[2] ?? ""));
  }
  return renderer.renderToken(tokens, index, options);
};

const renderImage = markdown.renderer.rules.image!;
markdown.renderer.rules.image = (tokens, index, options, context: MarkdownContext, renderer) => {
  const token = tokens[index];
  const src = token.attrGet("src") ?? "";
  if (src && isRelative(src)) {
    const name = localReference(context.post.source, src);
    if (!/\.(?:svg|png|jpe?g|gif|webp|avif)$/i.test(name)) {
      throw new Error("Unsupported blog image in " + context.post.source + ": " + src);
    }
    const path = context.development ? "blogposts/" + name : "blog/media/" + name;
    if (!context.images.has(path)) context.images.set(path, readFileSync(contentFile(context.root, name)));
    token.attrSet("src", rootPathFor(context.post.path) + path.split("/").map(encodeURIComponent).join("/"));
  }
  token.attrSet("loading", "lazy");
  return renderImage(tokens, index, options, context, renderer);
};

markdown.renderer.rules.table_open = (tokens, index, options, _context, renderer) =>
  '<div class="blog-table" tabindex="0" role="region" aria-label="Table">' +
  renderer.renderToken(tokens, index, options);
markdown.renderer.rules.table_close = (tokens, index, options, _context, renderer) =>
  renderer.renderToken(tokens, index, options) + "</div>\n";

// Keep Markdown inside the series' expandable sections without enabling arbitrary HTML.
markdown.block.ruler.before("html_block", "blog_details", (state, start, end, silent) => {
  const line = (index: number) => state.src.slice(state.bMarks[index] + state.tShift[index], state.eMarks[index]).trim();
  if (start + 2 >= end || !/^<details(?: markdown="1")?>$/.test(line(start))) return false;
  const summary = /^<summary>(?:<strong>)?([^<]+)(?:<\/strong>)?<\/summary>$/.exec(line(start + 1));
  if (!summary) return false;

  let close = start + 2;
  while (close < end && line(close) !== "</details>") close++;
  if (close === end) return false;
  if (silent) return true;

  state.push("details_open", "details", 1).block = true;
  state.push("summary_open", "summary", 1);
  const text = state.push("inline", "", 0);
  text.content = summary[1];
  text.children = [];
  state.push("summary_close", "summary", -1);
  state.md.block.tokenize(state, start + 2, close);
  state.push("details_close", "details", -1).block = true;
  state.line = close + 1;
  return true;
});

function timeElement(date: string) {
  return '<time datetime="' + date + '">' + dateFormat.format(new Date(date)) + "</time>";
}

function blogContent(projectRoot: string, development = false) {
  const folder = resolve(projectRoot, "blogposts");
  const hasContent = existsSync(folder);
  const root = hasContent ? realpathSync(folder) : folder;
  const sources = hasContent ? globSync("**/*.md", {
    cwd: root,
    exclude: ["**/drafts/**", "**/PUBLISHING-NOTES.md"],
  }).map((source) => source.split(sep).join("/")) : [];
  const posts = sources.map((source) => readPost(root, source));
  const bySource = new Map(posts.map((post) => [post.source, post]));
  if (new Set(posts.map((post) => post.path)).size !== posts.length) {
    throw new Error("Two Markdown files share the same published blog path.");
  }
  const images = new Map<string, Uint8Array>();
  const pages: BlogPage[] = posts.map((post) => ({
    path: post.path,
    title: post.title,
    description: post.description,
    html: '<a class="blog-back" href="' + rootPathFor(post.path) + blogPath + '">Blog</a>' +
      '<article><header class="blog-post-heading"><h1 class="page-title">' + escape(post.title) +
      "</h1>" + timeElement(post.date) + '</header><div class="blog-prose">' +
      markdown.render(post.markdown, { root, post, posts: bySource, images, development }) + "</div></article>",
  }));
  const series = new Set(posts.filter((post) => post.source.endsWith("/index.md")).map((post) => posix.dirname(post.source)));
  const listings = posts
    .filter((post) => post.source.endsWith("/index.md") || !series.has(posix.dirname(post.source)))
    .sort((left, right) => right.date.localeCompare(left.date) || left.title.localeCompare(right.title));
  const entries = listings.map((post) =>
    '<li><h2><a href="../' + post.path + '">' + escape(post.title) + "</a></h2>" +
    (post.description ? "<p>" + escape(post.description) + "</p>" : "") +
    timeElement(post.date) + "</li>",
  ).join("");
  pages.unshift({
    path: blogPath,
    title: "Blog",
    description: blogDescription,
    html: '<h1 class="page-title">Blog</h1>' +
      (entries ? '<ul class="blog-list">' + entries + "</ul>" : "<p>Posts will appear here once published.</p>"),
  });
  return { pages, images };
}

function renderPage(template: string, page: BlogPage) {
  const rootPath = rootPathFor(page.path);
  const layout = renderToStaticMarkup(createElement(Layout, {
    page: "blog",
    rootPath,
    children: createElement("div", {
      className: "content-page blog-page",
      dangerouslySetInnerHTML: { __html: page.html },
    }),
  }));
  return template
    .replace(/<title>[^<]*<\/title>/, () => "<title>" + escape(page.title) + " | Safdar Jamil, Ph.D.</title>")
    .replace(/<meta name="description" content="[^"]*" ?\/?>/, () =>
      '<meta name="description" content="' + escape(page.description || blogDescription) + '" />')
    .replace(/((?:src|href)=")\.\.\/assets\//g, (_match, prefix) => prefix + rootPath + "assets/")
    .replace('<div id="blog-content"></div>', () => layout);
}

export function blogPages(): Plugin {
  let projectRoot = process.cwd();
  return {
    name: "portfolio-blog-pages",
    configResolved(config) {
      projectRoot = config.root;
    },

    configureServer(server) {
      const root = server.config.root;
      server.middlewares.use((request, response, next) => {
        if (!request.url || !["GET", "HEAD"].includes(request.method ?? "")) return next();
        const pathname = new URL(request.url, "http://localhost").pathname;
        const route = pathname.replace(/^\//, "").replace(/index\.html$/, "").replace(/\/?$/, "/");
        if (!route.startsWith(blogPath)) return next();

        try {
          const page = blogContent(root, true).pages.find(({ path }) => path === route);
          if (!page) return next();
          if (!pathname.endsWith("/") && !pathname.endsWith("/index.html")) {
            response.writeHead(302, { Location: "/" + route });
            return response.end();
          }

          const template = readFileSync(resolve(root, "blog/index.html"), "utf-8");
          server.transformIndexHtml(pathname, renderPage(template, page)).then((html) => {
            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(html);
          }).catch(next);
        } catch (error) {
          next(error);
        }
      });
    },

    generateBundle: {
      order: "post",
      handler(_output, bundle) {
        const index = bundle["blog/index.html"];
        if (!index || index.type !== "asset") throw new Error("The blog HTML entry was not built.");
        const template = String(index.source);
        const { pages, images } = blogContent(projectRoot);
        for (const page of pages) {
          const html = renderPage(template, page);
          if (page.path === blogPath) index.source = html;
          else this.emitFile({ type: "asset", fileName: page.path + "index.html", source: html });
        }
        for (const [fileName, source] of images) this.emitFile({ type: "asset", fileName, source });
      },
    },
  };
}
