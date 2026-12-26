import GithubSlugger from "github-slugger";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";
import { toString } from "mdast-util-to-string";
import { visit } from "unist-util-visit";
import { parse as parseYaml } from "yaml";
import type { Root } from "mdast";

const sources = import.meta.glob<string>("/content/posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const FILE_RE = /\/\d{4}-\d{2}-\d{2}-([^/]+)\.md$/;
const FRONT_MATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;
const EXCERPT_LENGTH = 220;

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  categories: string[];
  excerpt: string;
}

export interface Heading {
  id: string;
  text: string;
  depth: number;
}

export interface Post extends PostMeta {
  html: string;
  headings: Heading[];
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const parser = unified().use(remarkParse).use(remarkGfm).use(remarkMath);

const renderer = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeKatex)
  .use(rehypeHighlight)
  .use(rehypeStringify);

function readPost(file: string, source: string) {
  const slug = FILE_RE.exec(file)?.[1];
  if (!slug) throw new Error(`Post filename must be YYYY-MM-DD-slug.md: ${file}`);
  const match = FRONT_MATTER_RE.exec(source);
  if (!match) throw new Error(`Post is missing front matter: ${file}`);
  const data = parseYaml(match[1]) as Record<string, unknown>;
  const content = source.slice(match[0].length);
  const rawDate = String(data.date);
  const date = new Date(rawDate.includes(":") ? `${rawDate.replace(" ", "T")}Z` : `${rawDate}T00:00:00Z`).toISOString();
  const meta = {
    slug,
    title: String(data.title),
    date,
    categories: ((data.categories ?? []) as unknown[]).map(String),
  };
  return { meta, content, tree: parser.parse(content) as Root };
}

function excerptOf(tree: Root): string {
  for (const node of tree.children) {
    if (node.type !== "paragraph" && node.type !== "blockquote") continue;
    const text = toString(node).replace(/\s+/g, " ").trim();
    if (!text || text.startsWith("Last updated")) continue;
    return text.length > EXCERPT_LENGTH ? `${text.slice(0, EXCERPT_LENGTH).trimEnd()}…` : text;
  }
  return "";
}

function headingsOf(tree: Root): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  visit(tree, "heading", (node) => {
    const text = toString(node);
    const id = slugger.slug(text);
    if (node.depth === 2 || node.depth === 3) headings.push({ id, text, depth: node.depth });
  });
  return headings;
}

export function getAllPosts(): PostMeta[] {
  return Object.entries(sources)
    .map(([file, source]) => {
      const { meta, tree } = readPost(file, source);
      return { ...meta, excerpt: excerptOf(tree) };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  const entry = Object.entries(sources).find(([file]) => FILE_RE.exec(file)?.[1] === slug);
  if (!entry) return undefined;
  const { meta, content, tree } = readPost(...entry);
  const html = String(await renderer.process(content));
  return { ...meta, excerpt: excerptOf(tree), html, headings: headingsOf(tree) };
}

export function getCategories(): { name: string; slug: string; posts: PostMeta[] }[] {
  const byCategory = new Map<string, PostMeta[]>();
  for (const post of getAllPosts()) {
    for (const name of post.categories) {
      byCategory.set(name, [...(byCategory.get(name) ?? []), post]);
    }
  }
  return [...byCategory]
    .map(([name, posts]) => ({ name, slug: slugify(name), posts }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
