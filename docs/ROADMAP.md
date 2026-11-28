# QueryJSON Roadmap

QueryJSON lets you query and convert JSON, XML and CSV entirely in your browser. Every item on this roadmap has to keep that promise: **no uploads, no accounts, no tracking**. Anything that would send your data to a server is listed under [Not planned](#-not-planned).

There are no fixed dates. QueryJSON is maintained in spare time, and priorities follow what users ask for in [GitHub Issues](https://github.com/dinesh-it/queryjson/issues).

---

## ✅ Done

### Load
- [x] JSON, including deeply nested objects and arrays
- [x] XML, converted to JSON automatically
- [x] CSV with comma, semicolon or tab delimiters and automatic number detection
- [x] Paste or open a file, with the format detected automatically
- [x] Opens empty by default, with **Load sample data** and an **examples** picker

### Query
- [x] SQL with real PostgreSQL via [PGlite](https://pglite.dev), on the `json_data` table
- [x] Parent and child tables for nested data with several arrays, ready to `JOIN`
- [x] JSONPath queries on the original JSON
- [x] One-line hint under the query box with table names, row counts and the run shortcut (`Ctrl+Enter` / `⌘+Enter`)

### Explore
- [x] Table view with nested objects flattened into columns
- [x] Show, hide and drag-to-reorder columns
- [x] Filters: contains, equals, not equals, starts/ends with, greater/less than, regex, null and not null (combined with AND)
- [x] Search across all columns and sort by any column
- [x] Row, column and filtered-row counts

### Convert and export
- [x] Download as CSV or JSON
- [x] Copy as JSON or as a Markdown table
- [x] Export query results the same way
- [x] Only the selected columns and filtered rows are exported

### Site
- [x] Home page explaining the tool, with runnable examples, privacy details and an FAQ
- [x] App moved to `/app/`
- [x] One-click example links (`/app/?example=<name>`)
- [x] Service worker and cache busting so updates reach users
- [x] Playwright end-to-end tests that run in CI before every deploy

---

## 🔜 Next

Small, high-value items, roughly in priority order.

- [ ] **Pin the PGlite version.** It currently loads the latest release from the CDN, so a new PGlite release could break the app without notice.
- [ ] **Parse automatically after opening a file.** Today a file only fills the input box and you still have to click Parse.
- [ ] **Friendlier column names for nested fields.** For example, offer `customer_name` instead of `"customer.name"`, which needs double quotes in SQL.
- [ ] **Number detection for XML values.** XML values arrive as text today, so they need `::numeric` before maths.
- [ ] **Copy as CSV** and copy single cells or rows.
- [ ] **Clearer parse errors.** Point to the line and character where JSON, XML or CSV fails to parse.
- [ ] **CI upkeep.** Upgrade Playwright so CI can move off the pinned `ubuntu-24.04` runner, and move the GitHub Actions to Node 24 versions.

---

## 🧭 Later

Bigger features, all running locally in the browser.

### Query
- [ ] Query history kept in the browser (opt-in, never sent anywhere)
- [ ] Date-range filters with a date picker
- [ ] Computed columns (maths, string joins, date formatting)

### Export
- [ ] Excel (`.xlsx`) export
- [ ] SQL `INSERT` statements with a custom table name
- [ ] Standalone HTML table export

### Explore
- [ ] JSON tree view as an alternative to the table
- [ ] Schema view: the structure of your data with types and sample values
- [ ] Quick charts (bar, line, pie) from a query result
- [ ] Compare two JSON documents side by side

### Data quality
- [ ] JSON Schema validation
- [ ] Find duplicates, missing values and empty columns
- [ ] Format JSON (indentation, sort keys) and clean data (trim, remove nulls)

### Usability
- [ ] Light theme
- [ ] Keyboard shortcut cheat sheet
- [ ] Bundle PGlite with the app, so it can be self-hosted with no CDN and work fully offline
- [ ] Faster handling of very large datasets (Web Workers, virtual scrolling)

---

## 🚫 Not planned

These would mean sending your data or queries to a server, which goes against what QueryJSON is for.

- Server-side sharing of datasets or queries
- Connecting to remote databases
- AI or LLM features that send your data to a third-party service
- Analytics, tracking or accounts

---

## 💡 Have an idea?

[Open an issue](https://github.com/dinesh-it/queryjson/issues) or email support@queryjson.com. Feature requests with a real example of the data you're working with are the easiest to act on.

**Last updated:** November 2026
