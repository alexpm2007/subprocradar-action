# SubprocRadar Action & n8n Templates

Public companion repo for [SubprocRadar](https://subproc-radar.pages.dev): monitor GDPR Art. 28 subprocessor, AI/LLM and data-residency changes of B2B SaaS vendors.

## GitHub Action

Copy-paste workflow (`.github/workflows/subprocessor-watch.yml`):

```yaml
name: Subprocessor watch
on:
  schedule:
    - cron: '0 7 * * 1'
  workflow_dispatch:
jobs:
  watch:
    runs-on: ubuntu-latest
    steps:
      - id: radar
        uses: alexpm2007/subprocradar-action@v1.0.0
        with:
          companies: 'openai,anthropic,stripe'
          category: 'ai_ml'
          since_days: '7'
      - if: steps.radar.outputs.has_changes == 'true'
        run: echo "${{ steps.radar.outputs.changes_count }} subprocessor changes found"
```

Inputs: `companies`, `category`, `since_days`, `api_base_url`, `api_key` (optional `spr_live_...` for real-time watchlist alerts).
Outputs: `changes_count`, `has_changes`.

## n8n templates

See [workflows/n8n](workflows/n8n).