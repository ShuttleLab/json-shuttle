import type { Metadata } from "next";
import Link from "next/link";
import { JsonSort } from "@/components";

export const metadata: Metadata = {
  title: "Sort JSON Online — Free Browser-Based JSON Key Sorter | JSON Shuttle",
  description:
    "Reorder JSON object keys alphabetically, ascending or descending, recursively through nested objects. Runs entirely in your browser — your data never leaves your device. Free, no signup.",
  alternates: { canonical: "/tools/sort" },
  openGraph: {
    title: "Sort JSON Online — Free, Private, Instant",
    description:
      "Reorder JSON object keys A-Z or Z-A, recursively. All processing happens locally in your browser.",
    type: "article",
  },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to sort JSON keys online with JSON Shuttle",
  description:
    "Reorder the keys of a JSON object alphabetically, ascending or descending, without changing the data itself.",
  totalTime: "PT10S",
  tool: { "@type": "HowToTool", name: "Web browser" },
  step: [
    { "@type": "HowToStep", position: 1, name: "Paste JSON", text: "Paste your JSON into the input box on JSON Shuttle." },
    { "@type": "HowToStep", position: 2, name: "Click Ascending or Descending", text: "Click 'Ascending' to sort keys A-Z, or 'Descending' to sort Z-A. Nested objects are sorted recursively." },
    { "@type": "HowToStep", position: 3, name: "Copy or apply the result", text: "Copy the sorted JSON, or click 'Apply' to load it back into the input box." },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is the JSON key sorter free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. JSON Shuttle's sort tool is completely free with no signup, ads, or usage limits. It runs entirely in your browser.",
      },
    },
    {
      "@type": "Question",
      name: "Does sorting send my JSON to a server?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Sorting happens entirely client-side in JavaScript. Your JSON is never uploaded anywhere, which makes it safe to use on API responses, config files, or any data containing sensitive information.",
      },
    },
    {
      "@type": "Question",
      name: "Does sorting reorder array elements too?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Array order is often meaningful (a list of steps, a time series, a priority queue), so arrays keep their original element order. Only object keys are sorted — including the keys of any objects nested inside arrays.",
      },
    },
    {
      "@type": "Question",
      name: "Will sorting change the meaning of my JSON?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. JSON objects are unordered by specification (RFC 8259) — any compliant parser treats {\"a\":1,\"b\":2} and {\"b\":2,\"a\":1} identically. Sorting only changes the order keys appear in the text, not the data itself.",
      },
    },
    {
      "@type": "Question",
      name: "Can I undo a sort?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sorting shows the result in a separate panel first — your input is untouched until you click 'Apply'. If you already applied it and want the original back, use Ctrl+Z / Cmd+Z in the input box, or re-paste your original JSON.",
      },
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "Sort JSON Online — Free Browser-Based JSON Key Sorter",
  description:
    "Complete guide to sorting JSON object keys in your browser: what key order means in JSON, why you'd want to normalize it, and how to do it safely without uploading sensitive data.",
  author: { "@type": "Organization", name: "ShuttleLab" },
  publisher: { "@type": "Organization", name: "ShuttleLab", url: "https://shuttlelab.org" },
  url: "https://json.shuttlelab.org/tools/sort",
};

export default function SortJsonPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <header className="mb-8 sm:mb-12">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Sort JSON Online — Free, Private, Instant
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed sm:text-xl">
            Paste your JSON below and reorder its keys alphabetically —
            ascending or descending, recursively through nested objects.
            Runs entirely in your browser — your data never leaves your
            device.
          </p>
        </header>

        {/* Embedded tool */}
        <section className="mb-12">
          <JsonSort />
        </section>

        <section className="prose prose-base max-w-none space-y-12 text-foreground">
          <div>
            <h2 className="text-2xl font-bold mb-3">What does JSON key sorting do?</h2>
            <p className="text-muted-foreground leading-relaxed">
              JSON sorting rewrites an object so its keys appear in
              alphabetical order — either ascending (A→Z) or descending
              (Z→A) — while leaving every value untouched. The tool walks
              the whole document recursively, so keys inside nested objects
              are sorted too. Arrays are left in their original order, since
              the sequence of array elements is often meaningful, but any
              objects found inside an array still get their keys sorted.
              For example:
            </p>
            <pre className="bg-muted p-4 rounded mt-3 text-sm overflow-x-auto">
              {`{"c": 3, "a": 1, "b": {"z": 26, "y": 25}}`}
            </pre>
            <p className="text-muted-foreground leading-relaxed mt-3">
              sorted ascending becomes:
            </p>
            <pre className="bg-muted p-4 rounded mt-3 text-sm overflow-x-auto">
              {`{
  "a": 1,
  "b": {
    "y": 25,
    "z": 26
  },
  "c": 3
}`}
            </pre>
            <p className="text-muted-foreground leading-relaxed mt-3">
              Because JSON objects are unordered by specification, this is a
              purely cosmetic transformation — the data means exactly the
              same thing before and after. What changes is how easy the
              document is for a human to scan.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-3">When do you need to sort JSON keys?</h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground leading-relaxed">
              <li>
                <strong>Diffing config or fixture files</strong> — two JSON
                files with the same content but different key order produce
                a noisy git diff. Sorting both files first makes the diff
                show only the actual changes.
              </li>
              <li>
                <strong>Comparing API responses</strong> — some backends
                don&apos;t guarantee stable key order between requests.
                Sorting both payloads before comparing makes it obvious
                whether the data actually changed.
              </li>
              <li>
                <strong>Normalizing exported data</strong> — data exported
                from different tools (databases, spreadsheets, CMSs) often
                orders keys differently. Sorting gives you one consistent
                shape across sources.
              </li>
              <li>
                <strong>Code review readability</strong> — a consistent,
                alphabetical key order makes it faster to find a specific
                field in a large config or translation file.
              </li>
              <li>
                <strong>Deterministic hashing or caching</strong> — if you
                hash a JSON string for a cache key or checksum, sorting keys
                first ensures logically identical objects always produce the
                same string.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-3">
              How to sort JSON with JSON Shuttle
            </h2>
            <ol className="list-decimal list-inside space-y-3 text-muted-foreground leading-relaxed">
              <li>
                <strong>Paste your JSON</strong> into the input box at the
                top of this page.
              </li>
              <li>
                <strong>Click &ldquo;Ascending&rdquo; or &ldquo;Descending&rdquo;</strong>.
                JSON Shuttle parses your input and rebuilds it with keys
                sorted A→Z or Z→A at every level of nesting.
              </li>
              <li>
                <strong>Copy or apply the result</strong>. Copy the sorted
                JSON from the output area, or click &ldquo;Apply&rdquo; to
                load it back into the input box for further edits.
              </li>
            </ol>
            <p className="mt-3 text-muted-foreground leading-relaxed text-sm">
              If your JSON has syntax errors, sorting will show the same
              parse error you&apos;d get from the validator. Use{" "}
              <Link href="/" className="text-primary underline">
                repair mode
              </Link>{" "}
              to auto-fix common issues like trailing commas or unquoted keys
              first.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-3">
              Ascending vs. descending — which should I use?
            </h2>
            <dl className="space-y-4">
              <div>
                <dt className="font-semibold mb-1">Ascending (A→Z)</dt>
                <dd className="text-muted-foreground leading-relaxed text-sm">
                  The conventional choice for readability, diffs, and
                  documentation — most style guides and formatters (e.g.
                  Python&apos;s <code>json.dumps(sort_keys=True)</code>)
                  default to ascending order.
                </dd>
              </div>
              <div>
                <dt className="font-semibold mb-1">Descending (Z→A)</dt>
                <dd className="text-muted-foreground leading-relaxed text-sm">
                  Useful when you want the opposite convention for a
                  specific comparison, or simply want to eyeball a document
                  from a different angle to spot inconsistencies.
                </dd>
              </div>
              <div>
                <dt className="font-semibold mb-1">Key order and value types</dt>
                <dd className="text-muted-foreground leading-relaxed text-sm">
                  Sorting compares keys as plain strings (case-sensitive,
                  code-point order), the same comparison JavaScript&apos;s{" "}
                  <code>String.prototype.localeCompare</code> uses. Numbers,
                  booleans, strings, and null values are left exactly as
                  they are — only their position in the object changes.
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-3">Frequently Asked Questions</h2>
            <dl className="space-y-6">
              {faqSchema.mainEntity.map((q) => (
                <div key={q.name}>
                  <dt className="font-semibold mb-2">{q.name}</dt>
                  <dd className="text-muted-foreground leading-relaxed">
                    {q.acceptedAnswer.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="border-t border-border pt-8">
            <h2 className="text-xl font-bold mb-3">Related JSON tools</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/tools/format" className="text-primary underline">
                  JSON Formatter
                </Link>{" "}
                — beautify or minify JSON
              </li>
              <li>
                <Link href="/" className="text-primary underline">
                  JSON Validator
                </Link>{" "}
                — check if your JSON is well-formed
              </li>
              <li>
                <Link href="/" className="text-primary underline">
                  JSON Repair
                </Link>{" "}
                — auto-fix common syntax errors
              </li>
              <li>
                <Link href="/" className="text-primary underline">
                  JSON Escape / Unescape
                </Link>{" "}
                — escape strings for embedding inside other JSON
              </li>
              <li>
                <Link href="/about" className="text-primary underline">
                  About JSON Shuttle
                </Link>{" "}
                — privacy, use cases, full FAQ
              </li>
            </ul>
          </div>
        </section>
      </article>
    </>
  );
}
