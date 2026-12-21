# FlowTrack — Business Financial Management

FlowTrack is a lightweight browser-based financial management dashboard built as an Information Systems student portfolio project. It helps a small business or student-run venture record income and expenses, monitor cash balance, and review basic cash-flow patterns.

## Problem addressed
Small businesses and student-run projects may record transactions in scattered notes or spreadsheets. FlowTrack demonstrates how a simple information system can centralize transaction records and turn them into a basic financial overview.

## Features
- Record income and expense transactions.
- Categorize transactions and set transaction dates.
- Automatically calculate total balance, income, and expenses.
- View monthly cash flow in a chart.
- View expense categories in a doughnut chart.
- Delete incorrect transaction records.
- Persist records in browser `localStorage`.

## Technology
- HTML5
- CSS3
- Vanilla JavaScript
- Chart.js (loaded from jsDelivr CDN)
- Browser localStorage

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Add, edit by deleting and re-entering, or remove transactions.

No backend or database server is required. The demo data is stored in the browser where the app is opened.

## Important limitations
This is an educational prototype, not production accounting software. Data is stored only in the current browser and is not synchronized across devices. It does not provide authentication, multi-user access, tax calculations, or audited financial statements. Do not enter sensitive real financial information.

## Possible future improvements
- Add user authentication and role-based access.
- Replace localStorage with a relational database and API.
- Export reports to CSV or PDF.
- Add monthly budgets and budget-versus-actual analysis.
- Add automated backups and multi-user collaboration.

## Portfolio context
This project demonstrates introductory skills in requirements thinking, process digitization, data categorization, dashboard design, and translating business information needs into a working prototype.

**Project status:** Student portfolio prototype.
