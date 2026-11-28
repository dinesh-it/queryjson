#!/usr/bin/env node

/**
 * Builds the focused tool pages (e.g. /json-to-csv/) from one template.
 * Styles are copied inline from the home page so every page is self-contained.
 * Run with: npm run build:pages   (output is committed)
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://www.queryjson.com';
const OG_IMAGE = `${SITE}/static/images/og-queryjson.png`;

const home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const homeStyles = home.match(/<style>([\s\S]*?)<\/style>/)[1];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => s.replace(/<[^>]+>/g, '');

const HEART = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="#db61a2" d="M7.655 14.916v-.001h-.002l-.006-.003-.018-.01a22.066 22.066 0 0 1-3.744-2.584C2.045 10.731 0 8.35 0 5.5 0 2.836 2.086 1 4.25 1 5.797 1 7.153 1.802 8 3.02 8.847 1.802 10.203 1 11.75 1 13.914 1 16 2.836 16 5.5c0 2.85-2.044 5.231-3.886 6.818a22.094 22.094 0 0 1-3.433 2.414 7.152 7.152 0 0 1-.31.17l-.018.01-.008.004a.75.75 0 0 1-.69 0Z"/></svg>';

const PRIVACY_NOTE = 'Everything runs in your browser tab. Your data is never uploaded, and it is gone when you close the tab.';

const PAGES = [
    {
        slug: 'json-to-csv',
        nav: 'JSON to CSV',
        title: 'JSON to CSV Converter, Private and In Your Browser | QueryJSON',
        description: 'Convert JSON to CSV for Excel or Google Sheets. Nested objects are flattened into columns automatically. Runs in your browser, nothing is uploaded.',
        h1: 'Convert JSON to CSV in your browser',
        lede: 'Paste JSON, including nested objects and arrays, and download a CSV that opens in Excel or Google Sheets. Nested fields become their own columns, and your data never leaves your device.',
        example: 'api-orders',
        input: { label: 'JSON', code: `{
  "orders": [
    { "id": "A-1001", "total": 129.9,
      "customer": { "name": "Priya Shah", "country": "IN" } },
    { "id": "A-1002", "total": 59, "coupon": "WELCOME",
      "customer": { "name": "Tom Becker", "country": "DE" } }
  ]
}` },
        output: { label: 'CSV', code: `"coupon","customer.country","customer.name","id","total"
"","IN","Priya Shah","A-1001","129.9"
"WELCOME","DE","Tom Becker","A-1002","59"` },
        steps: [
            ['Paste your JSON', 'Paste it into the input box or open a .json file, then click Parse.'],
            ['Pick your columns', 'Untick columns you don\'t need, such as the row number column <code>_Index</code>, and drag the rest into order. Add filters to keep only the rows you want.'],
            ['Download the CSV', 'Click <b>CSV</b> above the table. Only the columns and rows you selected are included.']
        ],
        notes: [
            'Nested objects become columns named with dots, like <code>customer.name</code>.',
            'An array of objects becomes one row per item.',
            'A field missing from some rows is left empty in those rows.',
            'Every value is quoted, so commas and quotes inside values are safe.'
        ],
        faq: [
            ['How are nested JSON objects converted to CSV?', 'Each nested field gets its own column named with its path, for example customer.name and customer.country. Arrays of objects become one row per item.'],
            ['Will the CSV open in Excel?', 'Yes. The file is a standard comma-separated CSV with every value quoted, so it opens in Excel, Google Sheets, Numbers and LibreOffice.'],
            ['Can I remove columns before converting?', 'Yes. Untick any column in Choose Columns, including the _Index row number column, and it is left out of the CSV.'],
            ['Is my JSON uploaded anywhere?', 'No. The conversion runs in your browser tab and nothing is sent to a server.']
        ],
        related: ['csv-to-json', 'json-to-markdown-table', 'query-json-with-sql']
    },
    {
        slug: 'xml-to-json',
        nav: 'XML to JSON',
        title: 'XML to JSON Converter, Private and In Your Browser | QueryJSON',
        description: 'Convert XML to JSON in your browser. Attributes become fields and repeated elements become arrays. Then query it with SQL or export it as CSV.',
        h1: 'Convert XML to JSON in your browser',
        lede: 'Paste an XML document and QueryJSON turns it into JSON you can read, query and export. Attributes become fields, repeated elements become arrays, and nothing is uploaded.',
        example: 'xml-catalog',
        input: { label: 'XML', code: `<catalog>
  <book id="b1"><title>Dune</title><price>9.99</price></book>
  <book id="b2"><title>Neuromancer</title><price>8.49</price></book>
</catalog>` },
        output: { label: 'JSON', code: `{
  "catalog": {
    "book": [
      { "id": "b1", "title": "Dune", "price": "9.99" },
      { "id": "b2", "title": "Neuromancer", "price": "8.49" }
    ]
  }
}` },
        steps: [
            ['Paste your XML', 'Paste it into the input box or open an .xml file, then click Parse.'],
            ['Copy the JSON', 'The converted JSON replaces the XML in the input box, keeping the original nesting. Copy it from there.'],
            ['Or work with it as a table', 'Each repeated element becomes a row. Filter it, run SQL on it, or download it as CSV or as flat JSON rows.']
        ],
        notes: [
            'Attributes, like <code>id="b1"</code>, become fields alongside child elements.',
            'Repeated elements with the same name become an array.',
            'XML values are text, so <code>"9.99"</code> stays a string. Cast it in SQL with <code>price::numeric</code> when you need a number.',
            'The JSON download gives flat rows, one per repeated element, with columns like <code>book.title</code>.'
        ],
        faq: [
            ['How are XML attributes converted?', 'Attributes become fields on the same object as the element\'s child elements, so <book id="b1"> becomes { "id": "b1", ... }.'],
            ['Why are numbers in quotes after converting XML?', 'XML stores every value as text, so values stay strings. You can cast them in SQL, for example "book.price"::numeric.'],
            ['Can I convert XML to CSV too?', 'Yes. After parsing, each repeated element is a row in the table, and the CSV button downloads it.'],
            ['Is my XML uploaded anywhere?', 'No. The conversion runs in your browser tab and nothing is sent to a server.']
        ],
        related: ['json-to-csv', 'query-json-with-sql', 'csv-to-json']
    },
    {
        slug: 'csv-to-json',
        nav: 'CSV to JSON',
        title: 'CSV to JSON Converter, Private and In Your Browser | QueryJSON',
        description: 'Convert CSV to JSON in your browser. Headers become keys, numbers are detected, and quoted values are handled. Nothing is uploaded.',
        h1: 'Convert CSV to JSON in your browser',
        lede: 'Paste a CSV export from a spreadsheet or database and get clean JSON: one object per row, keyed by the header row. Numbers are detected automatically, and your data stays on your device.',
        example: 'csv-sales',
        input: { label: 'CSV', code: `name,age,city
Alice,30,Berlin
Bob,25,"New York, NY"` },
        output: { label: 'JSON', code: `[
  { "name": "Alice", "age": 30, "city": "Berlin" },
  { "name": "Bob", "age": 25, "city": "New York, NY" }
]` },
        steps: [
            ['Paste your CSV', 'Paste it into the input box or open a .csv file, then click Parse. The first row is used as the header.'],
            ['Check the columns', 'Untick the row number column <code>_Index</code> if you don\'t want it, and filter out rows you don\'t need.'],
            ['Download or copy the JSON', 'Click <b>JSON</b> to download it, or <b>Copy JSON</b> to put it on your clipboard.']
        ],
        notes: [
            'Comma, semicolon and tab delimiters are detected automatically.',
            'Values in double quotes can contain commas, like <code>"New York, NY"</code>.',
            'Numbers become JSON numbers, so <code>30</code> is not exported as <code>"30"</code>.',
            'You can also run SQL on the CSV before exporting, for example to group or sum rows.'
        ],
        faq: [
            ['Does it detect semicolon or tab separated files?', 'Yes. The delimiter is detected from the data, so comma, semicolon and tab separated files all work.'],
            ['Are numbers converted to numbers?', 'Yes. Numeric values become JSON numbers rather than strings.'],
            ['What JSON structure do I get?', 'An array with one object per CSV row, using the header row as the keys.'],
            ['Is my CSV uploaded anywhere?', 'No. The conversion runs in your browser tab and nothing is sent to a server.']
        ],
        related: ['json-to-csv', 'query-json-with-sql', 'json-to-markdown-table']
    },
    {
        slug: 'json-to-markdown-table',
        nav: 'JSON to Markdown',
        title: 'JSON to Markdown Table Converter, In Your Browser | QueryJSON',
        description: 'Turn JSON, CSV or XML into a Markdown table for GitHub, Jira or docs. Copy it in one click. Runs in your browser, nothing is uploaded.',
        h1: 'Convert JSON to a Markdown table',
        lede: 'Paste JSON, CSV or XML and copy it as a GitHub-flavoured Markdown table, ready for a pull request, issue, wiki page or README. Pick the columns first, and nothing is uploaded.',
        example: 'api-orders',
        input: { label: 'JSON', code: `[
  { "id": "A-1001", "status": "paid", "total": 129.9 },
  { "id": "A-1002", "status": "refunded", "total": 59 }
]` },
        output: { label: 'Markdown', code: `| id | status | total |
| --- | --- | --- |
| A-1001 | paid | 129.9 |
| A-1002 | refunded | 59 |` },
        steps: [
            ['Paste your data', 'Paste JSON, CSV or XML, or open a file, then click Parse.'],
            ['Choose what to show', 'Untick columns you don\'t need, such as <code>_Index</code>, drag the rest into order, and filter the rows.'],
            ['Copy as Markdown', 'Click <b>Copy Markdown</b> and paste the table wherever Markdown is supported.']
        ],
        notes: [
            'Output is a GitHub-flavoured Markdown table, which also works in GitLab, Jira, Notion and most docs tools.',
            'Pipe characters inside values are escaped, so they don\'t break the table.',
            'Empty values stay empty instead of showing <code>null</code>.',
            'Query results can be copied as Markdown too, for example a summary from a <code>GROUP BY</code>.'
        ],
        faq: [
            ['Does the Markdown table work on GitHub?', 'Yes. The table uses GitHub-flavoured Markdown, so it renders in issues, pull requests, wikis and READMEs.'],
            ['Can I convert CSV to a Markdown table?', 'Yes. Paste CSV instead of JSON and use Copy Markdown in the same way.'],
            ['What happens to pipe characters in my data?', 'They are escaped so the table columns stay aligned.'],
            ['Is my data uploaded anywhere?', 'No. The conversion runs in your browser tab and nothing is sent to a server.']
        ],
        related: ['json-to-csv', 'csv-to-json', 'query-json-with-sql']
    },
    {
        slug: 'query-json-with-sql',
        nav: 'Query JSON with SQL',
        title: 'Query JSON with SQL (PostgreSQL) in Your Browser | QueryJSON',
        description: 'Run real PostgreSQL queries on JSON, CSV or XML in your browser. GROUP BY, JOIN and window functions, with no database to set up and nothing uploaded.',
        h1: 'Query JSON with SQL in your browser',
        lede: 'Paste JSON and run real PostgreSQL on it: filter, group, join and aggregate without installing a database. QueryJSON uses PGlite, PostgreSQL compiled to WebAssembly, so it all runs inside your browser tab.',
        example: 'api-orders',
        input: { label: 'SQL', code: `SELECT "customer.name" AS customer,
       count(*)        AS orders,
       sum(total)      AS spent
FROM json_data
WHERE status = 'paid'
GROUP BY "customer.name"
ORDER BY spent DESC;` },
        output: { label: 'Result', code: `customer     orders  spent
Priya Shah   2       370.4
Lena Ortiz   2       175.24` },
        steps: [
            ['Paste your JSON', 'Paste JSON, CSV or XML, or open a file, then click Parse. Your data is loaded into a table called <code>json_data</code>.'],
            ['Write a query', 'Use any PostgreSQL you know. The hint under the query box lists your tables and row counts.'],
            ['Run and export', 'Press <code>Ctrl+Enter</code> (<code>⌘+Enter</code> on Mac), then download the result as CSV or JSON, or copy it as Markdown.']
        ],
        notes: [
            'It is real PostgreSQL via <a href="https://pglite.dev" rel="noopener">PGlite</a>, so <code>FILTER</code>, window functions and CTEs all work.',
            'Nested fields become columns like <code>customer.name</code>. Wrap them in double quotes in SQL.',
            'JSON with several nested arrays becomes parent and child tables you can <code>JOIN</code>.',
            'For pulling values out of deeply nested JSON, JSONPath is also available.'
        ],
        faq: [
            ['Is this real PostgreSQL?', 'Yes. QueryJSON uses PGlite, which is PostgreSQL compiled to WebAssembly, running inside your browser tab.'],
            ['What is the table name?', 'Your data is loaded into a table called json_data. Nested data with several arrays creates extra tables, which are listed under the query box.'],
            ['Why do some column names need double quotes?', 'Nested fields are named with dots, like customer.name, and PostgreSQL needs double quotes around names that contain dots.'],
            ['Is my data uploaded anywhere?', 'No. The database runs in your browser tab and nothing is sent to a server.']
        ],
        related: ['json-to-csv', 'xml-to-json', 'json-to-markdown-table']
    }
];

const bySlug = Object.fromEntries(PAGES.map(p => [p.slug, p]));

function jsonLd(page) {
    const url = `${SITE}/${page.slug}/`;
    return [
        {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: `QueryJSON: ${page.nav}`,
            url,
            description: page.description,
            applicationCategory: 'DeveloperApplication',
            operatingSystem: 'Any (web browser)',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'QueryJSON', item: `${SITE}/` },
                { '@type': 'ListItem', position: 2, name: page.nav, item: url }
            ]
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: page.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
        }
    ].map(d => `    <script type="application/ld+json">\n${JSON.stringify(d, null, 2)}\n    </script>`).join('\n');
}

const PAGE_STYLES = `
        .crumbs { font-size: .9rem; color: var(--text-muted); margin: .5rem 0 0; }
        .crumbs a { color: var(--text-muted); }
        .tool-hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 3.5rem; align-items: start; padding: 2.5rem 0 4rem; }
        .tool-hero h1 { margin: 0 0 1.1rem; font-size: clamp(2rem, 4vw, 3rem); line-height: 1.08; letter-spacing: -0.02em; font-weight: 800; }
        .tool-hero .lede { margin: 0 0 2rem; color: #c8c8c8; font-size: 1.15rem; max-width: var(--measure); }
        .privacy-line { margin: 1.5rem 0 0; color: var(--teal); font-size: .95rem; }
        .notes { margin: 0; padding-left: 1.2rem; color: #c8c8c8; display: grid; gap: .6rem; max-width: 46rem; }
        .notes code, .steps code, .tool-hero code { font-family: var(--mono); font-size: .88em; background: var(--bg-raised); padding: .1em .35em; border-radius: 4px; color: var(--yellow); }
        .related { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: .6rem; }
        .related a { display: inline-block; padding: .55rem 1rem; border: 1px solid var(--line); border-radius: 999px; color: var(--text); text-decoration: none; }
        .related a:hover { border-color: var(--blue); color: var(--text); }
        @media (max-width: 900px) { .tool-hero { grid-template-columns: minmax(0, 1fr); gap: 2rem; padding-top: 1.5rem; } }
`;

function render(page) {
    const url = `${SITE}/${page.slug}/`;
    const related = page.related.map(s => `<li><a href="/${s}/">${esc(bySlug[s].nav)}</a></li>`).join('\n                ');
    const toolLinks = PAGES.map(p => `<a href="/${p.slug}/">${esc(p.nav)}</a>`).join('\n                ');
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <!-- Generated by scripts/build-pages.js. Edit the script, not this file. -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="${url}">

    <meta property="og:type" content="website">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${esc(page.h1)}">
    <meta property="og:description" content="${esc(page.description)}">
    <meta property="og:image" content="${OG_IMAGE}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:site_name" content="QueryJSON">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(page.h1)}">
    <meta name="twitter:description" content="${esc(page.description)}">
    <meta name="twitter:image" content="${OG_IMAGE}">

    <meta name="theme-color" content="#1e1e1e">
    <link rel="icon" type="image/x-icon" href="/static/images/favicon.ico">
    <link rel="icon" type="image/png" sizes="32x32" href="/static/images/favicon-32x32.png">
    <link rel="apple-touch-icon" sizes="180x180" href="/static/images/apple-touch-icon.png">

${jsonLd(page)}

    <style>${homeStyles}${PAGE_STYLES}    </style>
</head>
<body>
    <div class="wrap">
        <nav class="nav" aria-label="Main">
            <a class="brand" href="/"><img src="/static/images/favicon-32x32.png" alt=""> QueryJSON</a>
            <div class="nav-links">
                <a href="/#examples">Examples</a>
                <a href="/#privacy">Privacy</a>
                <a href="/#faq">FAQ</a>
                <a class="nav-sponsor" href="/#support">${HEART}Sponsor</a>
                <a class="nav-cta" href="/app/">Open app</a>
            </div>
        </nav>
        <p class="crumbs"><a href="/">QueryJSON</a> / ${esc(page.nav)}</p>

        <header class="tool-hero">
            <div>
                <h1>${esc(page.h1)}</h1>
                <p class="lede">${page.lede}</p>
                <div class="hero-actions">
                    <a class="btn btn-primary" href="/app/">Open the converter</a>
                    <a class="btn btn-quiet" href="/app/?example=${page.example}">Try it with sample data</a>
                </div>
                <p class="privacy-line">${PRIVACY_NOTE}</p>
            </div>
            <div class="demo" role="img" aria-label="Example ${esc(page.input.label)} input and the ${esc(page.output.label)} output">
                <div class="demo-pane"><span class="demo-tag">${esc(page.input.label)}</span>
<pre>${esc(page.input.code)}</pre></div>
                <div class="demo-pane"><span class="demo-tag">${esc(page.output.label)}</span>
<pre>${esc(page.output.code)}</pre></div>
            </div>
        </header>
    </div>

    <section class="block">
        <div class="wrap">
            <h2>How it works</h2>
            <ol class="steps">
${page.steps.map(([h, p]) => `                <li>\n                    <h3>${esc(h)}</h3>\n                    <p>${p}</p>\n                </li>`).join('\n')}
            </ol>
        </div>
    </section>

    <section class="block">
        <div class="wrap">
            <h2>Good to know</h2>
            <ul class="notes">
${page.notes.map(n => `                <li>${n}</li>`).join('\n')}
            </ul>
        </div>
    </section>

    <section class="block" id="faq">
        <div class="wrap">
            <h2>Frequently asked questions</h2>
            <div class="faq">
${page.faq.map(([q, a]) => `                <details>\n                    <summary>${esc(q)}</summary>\n                    <p>${esc(a)}</p>\n                </details>`).join('\n')}
            </div>
        </div>
    </section>

    <section class="block">
        <div class="wrap">
            <h2>More tools</h2>
            <ul class="related">
                ${related}
            </ul>
        </div>
    </section>

    <footer>
        <div class="wrap footer-row">
            <span>QueryJSON is free and open source, made by <a href="https://github.com/dinesh-it" rel="noopener">Dinesh D</a>.<br>SQL runs on <a href="https://pglite.dev" rel="noopener">PGlite</a> by ElectricSQL, PostgreSQL compiled to WebAssembly.</span>
            <nav class="footer-links" aria-label="Tools">
                ${toolLinks}
            </nav>
            <nav class="footer-links" aria-label="Footer">
                <a href="https://github.com/dinesh-it/queryjson" rel="noopener">GitHub</a>
                <a href="https://github.com/dinesh-it/queryjson/issues" rel="noopener">Report an issue</a>
                <a href="mailto:support@queryjson.com">Contact</a>
            </nav>
        </div>
    </footer>
</body>
</html>
`;
}

for (const page of PAGES) {
    const dir = path.join(ROOT, page.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), render(page), 'utf8');
    console.log(`✓ /${page.slug}/  (${strip(page.title).length} char title, ${page.description.length} char description)`);
}

module.exports = { PAGES };
