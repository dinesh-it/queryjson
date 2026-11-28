<p align="center"><img src="static/images/android-chrome-192x192.png" width="80" alt="QueryJSON logo"></p>

<h1 align="center">QueryJSON</h1>

<p align="center"><b>Built for privacy. Made for easy access.</b></p>

<p align="center">
  <a href="https://www.queryjson.com"><img src="https://img.shields.io/badge/Open_QueryJSON-queryjson.com-0a6fc2?style=for-the-badge" alt="Open QueryJSON"></a>
</p>

<p align="center">
  <a href="https://github.com/sponsors/dinesh-it"><img src="https://img.shields.io/badge/Sponsor-GitHub-db61a2?style=for-the-badge&logo=githubsponsors&logoColor=white" alt="Sponsor on GitHub"></a>
  <a href="https://www.buymeacoffee.com/dineshd"><img src="https://img.shields.io/badge/Buy_me_a_coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a>
</p>

**QueryJSON** lets you query and convert JSON, XML and CSV right in your browser. Paste your data, run real PostgreSQL on it, and export the result as CSV, JSON or a Markdown table. Nothing is uploaded: the database runs inside your browser tab.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/dinesh-it/queryjson?style=social)](https://github.com/dinesh-it/queryjson/stargazers)

![QueryJSON running a SQL query on a nested API response](docs/screenshots/queryjson-app.png)

---

## Table of Contents

- [✨ Why QueryJSON?](#-why-queryjson)
- [🛠 Features](#-features)
  - [Load your data](#load-your-data)
  - [Query](#query)
  - [Explore](#explore)
  - [Convert and export](#convert-and-export)
- [💡 Examples](#-examples)
- [🔒 Privacy](#-privacy)
- [🚀 Getting Started](#-getting-started)
  - [Use it online](#use-it-online)
  - [Run locally](#run-locally)
  - [Development setup](#development-setup)
- [🧰 Tech Stack](#-tech-stack)
- [🗺 Roadmap](#-roadmap)
- [🤝 Contributing](#-contributing)
- [⭐ Stargazers over time](#-stargazers-over-time)
- [🙏 Special Thanks](#-special-thanks)
- [📄 License](#-license)
- [💖 Support](#-support)

---

## ✨ Why QueryJSON?

- **Privacy first**: your data is never uploaded. Parsing, filtering and SQL all run in your browser tab.
- **Real SQL**: full PostgreSQL via [PGlite](https://pglite.dev), not a lookalike query language.
- **Easy access**: open the page and paste. No install, no account, no database to set up.
- **Free and open source**: MIT licensed, no ads, no limits.

---

## 🛠 Features

### Load your data

| Feature | Description |
| :--- | :--- |
| **JSON** | Objects, arrays and deeply nested structures |
| **XML** | Converted to JSON automatically, one row per repeated element |
| **CSV** | Comma, semicolon or tab delimited; numbers are detected automatically |
| **Paste or open a file** | The format is detected for you |
| **Sample data and examples** | Load a sample dataset or a ready-made example in one click |

### Query

| Feature | Description |
| :--- | :--- |
| **SQL (PostgreSQL)** | Query the `json_data` table with `WHERE`, `GROUP BY`, `JOIN`, window functions and more |
| **Multiple tables** | Nested data with several arrays becomes parent and child tables you can `JOIN` |
| **JSONPath** | Pull values out of the original JSON at any depth, e.g. `$..variants[?(@.stock == 0)]` |
| **Keyboard shortcut** | `Ctrl+Enter` (`⌘+Enter` on Mac) runs the query |

### Explore

| Feature | Description |
| :--- | :--- |
| **Table view** | Nested JSON is flattened into rows and columns |
| **Columns** | Show, hide and drag columns into the order you want |
| **Filters** | Contains, equals, greater or less than, regex and more, combined with AND |
| **Search and sort** | Search across every column, sort by any column |

### Convert and export

| From | To |
| :--- | :--- |
| **JSON, XML or CSV** | **CSV** download (opens in Excel or Google Sheets) |
| | **JSON** download or copy |
| | **Markdown** table copied to the clipboard, for GitHub, Jira or docs |

Only the columns and rows you've selected are exported. Query results export the same way.

---

## 💡 Examples

Each example opens the app with the data loaded and the query already run.

| Example | What it shows | Try it |
| :--- | :--- | :--- |
| **Nested API response** | Group by a nested field like `"customer.name"` | [Run](https://www.queryjson.com/app/?example=api-orders) |
| **CSV export** | Revenue by region with `sum()` | [Run](https://www.queryjson.com/app/?example=csv-sales) |
| **JSON logs** | Errors per service with `count(*) FILTER (...)` | [Run](https://www.queryjson.com/app/?example=json-logs) |
| **XML feed** | Turn XML into a table, cast text with `::numeric` | [Run](https://www.queryjson.com/app/?example=xml-catalog) |
| **JSONPath** | Find out-of-stock items at any depth | [Run](https://www.queryjson.com/app/?example=jsonpath-stock) |

<details>
<summary><b>Walkthrough: who are my best customers?</b></summary>

**1. Paste a nested API response:**

```json
{
  "orders": [
    { "id": "A-1001", "status": "paid", "total": 129.90, "customer": { "name": "Priya Shah", "country": "IN" } },
    { "id": "A-1003", "status": "paid", "total": 240.50, "customer": { "name": "Priya Shah", "country": "IN" } },
    { "id": "A-1004", "status": "paid", "total": 75.25, "customer": { "name": "Lena Ortiz", "country": "ES" } }
  ]
}
```

**2. Click Parse.** Nested fields become columns such as `customer.name`.

**3. Run a query.** Column names with dots need double quotes:

```sql
SELECT "customer.name" AS customer,
       count(*)        AS orders,
       sum(total)      AS spent
FROM json_data
WHERE status = 'paid'
GROUP BY "customer.name"
ORDER BY spent DESC;
```

**4. Export** the result as CSV or JSON, or copy it as a Markdown table.

</details>

---

## 🔒 Privacy

QueryJSON has no backend that could receive your data. The PostgreSQL engine is loaded into the page as WebAssembly, your data lives in the tab's memory, and it's gone when you close the tab. There are no analytics, cookies or tracking.

> [!TIP]
> Check it yourself: open your browser's developer tools, go to the **Network** tab, paste your data and run a query. No request carries your data anywhere.

> [!NOTE]
> The app needs a connection on first load to fetch the database engine. After that, queries run locally.

---

## 🚀 Getting Started

### Use it online

Open **[queryjson.com](https://www.queryjson.com)** and click **Open QueryJSON**, or go straight to the app at [queryjson.com/app](https://www.queryjson.com/app/).

### Run locally

QueryJSON is a static site, so any web server works:

```bash
git clone https://github.com/dinesh-it/queryjson.git
cd queryjson
python3 -m http.server 8000
# or: npx http-server -p 8000
```

Open http://localhost:8000 for the home page and http://localhost:8000/app/ for the app.

### Development setup

<details>
<summary><b>Build, test and project layout</b></summary>

```bash
npm install
npm run build      # minify JS and CSS, update cache-busting hashes in app/index.html
npm test           # Playwright tests (starts a local server on port 8000)
```

The app loads the minified `static/js/app.min.js` and `static/css/styles.min.css`, so run `npm run build` after editing `app.js` or `styles.css`. CI builds and tests every push to `main`.

```
index.html          Home page
app/index.html      The app
static/js/app.js    App logic (source)
static/css/         App styles (source and minified)
tests/              Playwright tests
```

</details>

---

## 🧰 Tech Stack

- **Vanilla JavaScript, HTML and CSS**: no framework
- **[PGlite](https://pglite.dev)**: PostgreSQL compiled to WebAssembly
- **[jsonpath](https://github.com/dchester/jsonpath)**: JSONPath queries
- **[Playwright](https://playwright.dev)**: end-to-end tests

Works in current versions of Chrome, Firefox, Safari and Edge. WebAssembly is required.

---

## 🗺 Roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md) for what's planned. Ideas are welcome in [Issues](https://github.com/dinesh-it/queryjson/issues).

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create a branch**: `git checkout -b feature/your-feature`
3. **Make your change** and run `npm test`
4. **Commit** and push to your fork
5. **Open a pull request**

Found a bug or have an idea? [Open an issue](https://github.com/dinesh-it/queryjson/issues). See [CONTRIBUTING.md](CONTRIBUTING.md) for code standards.

---

## ⭐ Stargazers over time

[![Star History Chart](https://api.star-history.com/svg?repos=dinesh-it/queryjson&type=Date)](https://star-history.com/#dinesh-it/queryjson&Date)

---

## 🙏 Special Thanks

- **[PGlite](https://pglite.dev)** by ElectricSQL: PostgreSQL in the browser, the engine behind every SQL query
- **[jsonpath](https://github.com/dchester/jsonpath)**: JSONPath query support
- **[Lucide](https://lucide.dev)**: the coffee icon

---

## 📄 License

MIT. See [LICENSE](LICENSE).

---

## 💖 Support

If QueryJSON saves you time:

- ⭐ Star the project on GitHub
- 💖 [Sponsor on GitHub](https://github.com/sponsors/dinesh-it)
- ☕ [Buy me a coffee](https://www.buymeacoffee.com/dineshd)
- 📣 Share it with someone who works with JSON

<p align="center">Made by <a href="https://github.com/dinesh-it">Dinesh D</a> · <a href="#queryjson">Back to top</a></p>
