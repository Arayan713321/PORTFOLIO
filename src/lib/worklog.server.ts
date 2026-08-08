export type LogRecord = {
  id: string;
  name: string;
  company: string;
  role: string;
  category: string;
  link: string | null;
};

export type WorkLog = {
  summary: string | null;
  note: string | null;
  highlights: string[];
  records: LogRecord[];
  source: "google-doc";
} | null;

const DOC_ID = "17g92ZF2vU4C3xRwl1hDkKXwVl_ivkCHWPmY-hIdLM9s";

type DocParagraph = {
  paragraph?: {
    paragraphStyle?: { namedStyleType?: string };
    elements?: Array<{ textRun?: { content?: string; textStyle?: { link?: { url?: string } } } }>;
  };
  table?: {
    rows?: number;
    columns?: number;
    tableRows?: Array<{
      tableCells?: Array<{ content?: DocParagraph[] }>;
    }>;
  };
};

function textOf(el: DocParagraph): string {
  return (el.paragraph?.elements ?? [])
    .map((e) => e.textRun?.content ?? "")
    .join("")
    .replace(/\u000b/g, " ")
    .trim();
}

function cellText(cell: { content?: DocParagraph[] } | undefined): string {
  return (cell?.content ?? [])
    .map((block) => textOf(block))
    .filter(Boolean)
    .join(" ")
    .trim();
}

function cellLink(cell: { content?: DocParagraph[] } | undefined): string | null {
  for (const block of cell?.content ?? []) {
    for (const el of block.paragraph?.elements ?? []) {
      const url = el.textRun?.textStyle?.link?.url;
      if (url) return url;
    }
  }
  const text = cellText(cell);
  const match = text.match(/https?:\/\/\S+/);
  return match ? match[0] : null;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Reads live work log doc if GOOGLE_DOCS_API_KEY is present.
 * Gracefully returns null when external integration is unconfigured,
 * allowing the Work Log page to render standard fallbacks without SSR error.
 */
export async function fetchWorkLog(): Promise<WorkLog> {
  const apiKey = process.env["GOOGLE_DOCS_API_KEY"];
  if (!apiKey) return null;

  try {
    const res = await fetch(`https://docs.googleapis.com/v1/documents/${DOC_ID}?key=${apiKey}`, {
      headers: {
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      const body = await res.text();
      console.error(`Google Docs request failed [${res.status}]: ${body}`);
      return null;
    }

    const doc = (await res.json()) as { body?: { content?: DocParagraph[] } };
    const blocks = doc.body?.content ?? [];

    const highlights: string[] = [];
    const records: LogRecord[] = [];
    let summary: string | null = null;
    let note: string | null = null;

    for (const block of blocks) {
      if (block.paragraph) {
        const text = textOf(block);
        if (!text) continue;
        if (!summary && /full-stack|developer|experience/i.test(text) && text.length > 140) {
          summary = text;
        } else if (!note && /^note:/i.test(text)) {
          note = text.replace(/^note:\s*/i, "");
        }
        continue;
      }

      const rows = block.table?.tableRows ?? [];
      if (!rows.length) continue;
      const header = (rows[0]?.tableCells ?? []).map((c) => cellText(c).toLowerCase());

      const isLedger =
        header.length >= 3 &&
        header.some((h) => h.includes("name")) &&
        header.some((h) => h.includes("company") || h.includes("role")) &&
        header.some((h) => h.includes("link") || h.includes("category"));
      if (isLedger) {
        for (const row of rows.slice(1)) {
          const cells = row.tableCells ?? [];
          const name = cellText(cells[0]);
          if (!name) continue;
          records.push({
            id: slugify(name).slice(0, 60) || `record-${records.length + 1}`,
            name,
            company: cellText(cells[1]),
            role: cellText(cells[2]),
            category: cellText(cells[3]),
            link: cellLink(cells[4]),
          });
        }
        continue;
      }

      for (const row of rows) {
        for (const cell of row.tableCells ?? []) {
          const text = cellText(cell);
          if (text) highlights.push(text);
        }
      }
    }

    return { summary, note, highlights, records, source: "google-doc" };
  } catch (error) {
    console.error("Work log fetch error", error);
    return null;
  }
}