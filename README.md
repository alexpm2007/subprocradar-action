# SubprocRadar Action & n8n Templates

Public companion repo for [SubprocRadar](https://subproc-radar.pages.dev): monitor GDPR Art. 28 subprocessor, AI/LLM and data-residency changes of B2B SaaS vendors.

## GitHub Action

```yaml
- uses: alexpm2007/subprocradar-action@main
  with:
    companies: 'openai,anthropic,stripe'
    category: 'ai_ml'
    since_days: '7'
```

Outputs: `changes_count`, `has_changes`. Optional `api_key` (`spr_live_...`) for real-time watchlist alerts.

## n8n templates

See [workflows/n8n](workflows/n8n).