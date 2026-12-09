import { appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export async function runDiffMonitor(params = {}) {
  const fetchImpl = params.fetchImpl ?? fetch;
  const baseUrl = String(params.baseUrl ?? process.env.INPUT_API_BASE_URL ?? 'https://subproc-radar.pages.dev').replace(/\/$/, '');
  const companiesRaw = String(params.companies ?? process.env.INPUT_COMPANIES ?? '');
  const category = String(params.category ?? process.env.INPUT_CATEGORY ?? '').trim();
  const apiKey = String(params.apiKey ?? process.env.INPUT_API_KEY ?? '').trim();
  const sinceDays = Math.max(1, Number.parseInt(String(params.sinceDays ?? process.env.INPUT_SINCE_DAYS ?? '7'), 10) || 7);
  const nowMs = params.nowMs ?? Date.now();
  const cutoffIso = new Date(nowMs - sinceDays * 86_400_000).toISOString();

  const url = new URL(`${baseUrl}/api/v1/alerts`);
  url.searchParams.set('format', 'json');
  url.searchParams.set('limit', '100');
  if (category) url.searchParams.set('category', category);
  url.searchParams.set('since', cutoffIso);

  const headers = {
    Accept: 'application/json',
    'User-Agent': 'SubprocRadar-GitHub-Action/1.1',
    ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
  };

  const res = await fetchImpl(url.toString(), { headers });
  if (!res.ok) {
    throw new Error(`SubprocRadar API error: HTTP ${res.status}`);
  }
  const data = await res.json();
  const events = Array.isArray(data?.events)
    ? data.events
    : Array.isArray(data?.alerts)
      ? data.alerts
      : [];

  const companyFilter = new Set(
    companiesRaw
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  );

  const matched =
    companyFilter.size > 0
      ? events.filter(
          (a) =>
            companyFilter.has(String(a.company_slug ?? '').toLowerCase()) ||
            companyFilter.has(String(a.company_domain ?? '').toLowerCase())
        )
      : events;

  const lines = [
    `## SubprocRadar Stack Diff Monitor (last ${sinceDays}d)`,
    '',
    `Found **${matched.length}** verified GDPR subprocessor diff event(s).`,
    '',
  ];

  if (matched.length > 0) {
    lines.push('| Company | Event | Vendor | Details / Region | Detected |');
    lines.push('|---|---|---|---|---|');
    for (const ev of matched.slice(0, 30)) {
      const vendorLabel = ev.vendor_display_name ?? ev.vendor_name ?? '-';
      const detailLabel = String(ev.current_value ?? ev.previous_value ?? ev.region_group ?? '-')
        .replace(/\|/g, '\\|')
        .slice(0, 90);
      const detectedLabel = String(ev.detected_at ?? '-').slice(0, 10);
      lines.push(
        `| ${ev.company_name ?? ev.company_slug} | \`${ev.event_type}\` | ${vendorLabel} | ${detailLabel} | ${detectedLabel} |`
      );
    }
  }

  return {
    changesCount: matched.length,
    hasChanges: matched.length > 0,
    matched,
    markdownSummary: lines.join('\n'),
  };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const result = await runDiffMonitor();
  console.log(result.markdownSummary);

  const outFile = process.env.GITHUB_OUTPUT;
  if (outFile) {
    appendFileSync(outFile, `changes_count=${result.changesCount}\nhas_changes=${result.hasChanges}\n`);
  }
  const summaryFile = process.env.GITHUB_STEP_SUMMARY;
  if (summaryFile) {
    appendFileSync(summaryFile, `${result.markdownSummary}\n`);
  }
}
