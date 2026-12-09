# SubprocRadar — Enterprise n8n Creator Hub Workflow Templates

Two production-grade, 18+ node n8n workflows built to official **n8n Creator Hub** standards (native `Google Sheets`, `Slack`, `Gmail`, `Split In Batches` + `Merge`, `If`/`Switch`, `Set`, `httpHeaderAuth` with zero tokens in URLs, `onError: "continueErrorOutput"` fault-tolerant branches, zero fake credential IDs, and non-overlapping color-coded `Sticky Notes`).

Powered by the **SubprocRadar** verified index (539+ B2B SaaS & AI companies, including 31 SPA Trust Centers such as Anthropic, Cursor, Mistral AI, ElevenLabs, and Pinecone).

## Workflows Included

1. **`01-gdpr-fourth-party-portfolio-risk-auditor.json`** — **GDPR 4th-Party Portfolio Risk Auditor (20 nodes: 15 operational + 5 Sticky Notes)**
   - Reads your vendor portfolio from **Google Sheets** (`Vendors` tab), deduplicates domains, and iterates 1 vendor at a time via **Split In Batches**.
   - Queries SubprocRadar's public MCP endpoint (`/mcp` -> `get_company_backend_stack`, zero API key required) with `onError: "continueErrorOutput"` error isolation and a native **Merge** node unifying success/error rows cleanly before updating **Google Sheets** (`RoPA_Audit` tab).
   - Scores every vendor for **Shadow AI**, **US-Only data transfer exposure**, and **cloud concentration**, and dispatches executive alerts via **Slack** and **Gmail** (HTML).

2. **`02-vendor-stack-change-monitor-slack.json`** — **GDPR Subprocessor & Shadow AI Change Monitor (18 nodes: 13 operational + 5 Sticky Notes)**
   - Polls `GET https://subproc-radar.pages.dev/api/v1/alerts?limit=50&watchlist=mine` on a daily schedule using native `httpHeaderAuth` (`Authorization: Bearer spr_live_...`, zero tokens in query URLs) with a dedicated API outage Slack branch.
   - Deduplicates diff IDs via `$getWorkflowStaticData('global')`, classifies each change into `CRITICAL` (new `ai_ml` subprocessor or US-only shift), `HIGH` (`cloud_infra`, `database_data`, `observability`, `auth_security`), or `INFO`, and routes alerts via **Switch** to **Slack**, **Gmail** (HTML DPO incident brief), and **Set -> Google Sheets** (`Subprocessor_Diff_Log` clean 10-column audit log).

---

## n8n Creator Hub Submission Copy

### Template 1
- **Title:** Audit SaaS vendor portfolios for GDPR 4th-party, Shadow AI & US-Only risk
- **Categories:** `SecOps`, `IT Ops`, `AI`
- **Summary (short):** Read SaaS vendors from Google Sheets, score Shadow AI and US-Only subprocessor exposure via SubprocRadar, update your RoPA sheet, and alert Slack/Gmail.
- **Description:**
  Automate GDPR Article 28, DORA, and SOC 2 fourth-party vendor audits. This workflow reads your SaaS vendor list from Google Sheets, queries SubprocRadar's verified public subprocessor index (539+ companies including Anthropic, Cursor, Mistral AI, Stripe, Vercel, and Linear — no API key required), calculates Shadow AI and US-Only transfer risk scores, merges error and audited rows cleanly into an audit-ready RoPA matrix in Google Sheets, and notifies your DPO/SecOps team in Slack and Gmail whenever High-Risk vendors are found.
- **Setup steps:**
  1. Import `01-gdpr-fourth-party-portfolio-risk-auditor.json` into n8n.
  2. Connect **Google Sheets OAuth2** and create the `Vendors` input tab (`domain`, `owner`, `tier`) and `RoPA_Audit` output tab (16 columns listed in the Overview Sticky Note).
  3. Connect **Slack OAuth2** and **Gmail OAuth2**, pick your Slack channel, and enter your DPO email recipient.
  4. Click **Test workflow** or activate the Monday 07:00 UTC schedule.

### Template 2
- **Title:** Monitor SaaS subprocessor & Shadow AI changes daily with Slack, Gmail & Sheets
- **Categories:** `SecOps`, `Compliance`, `Engineering`
- **Summary (short):** Poll your SubprocRadar Watchlist `/api/v1/alerts?watchlist=mine` with Bearer header auth, classify Shadow AI and US-Only shifts, and route alerts to Slack, Gmail, and Google Sheets.
- **Description:**
  Never miss when a critical SaaS vendor silently adds OpenAI, Anthropic, or shifts data residency to US-Only. This workflow polls your authenticated SubprocRadar Watchlist API (`?watchlist=mine`) using native HTTP Header Auth, deduplicates diff events automatically, classifies severity (`CRITICAL` / `HIGH` / `INFO`), sends immediate Slack + HTML Gmail incident alerts for Shadow AI or transfer-risk changes, and appends clean structured rows to Google Sheets.
- **Setup steps:**
  1. Import `02-vendor-stack-change-monitor-slack.json` into n8n.
  2. Create an **HTTP Header Auth** credential (`Name: Authorization`, `Value: Bearer spr_live_...` from `https://subproc-radar.pages.dev/watchlist/`).
  3. Connect **Slack OAuth2**, **Gmail OAuth2**, and **Google Sheets OAuth2**, pick your channel/sheet/DPO email, then activate the daily 08:00 UTC schedule.
