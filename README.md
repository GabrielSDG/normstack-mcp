# NormStack MCP Server — Deterministic Web Compliance Auditor

[![NormStack Compliance Score](https://normstack.io/api/badge/normstack.io.svg)](https://normstack.io/site/normstack.io)
[![Remote MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP-10b981)](https://normstack.io/mcp-server)
[![Free Endpoint](https://img.shields.io/badge/Auth-Zero%20Auth%20Required-0ea5e9)](https://normstack.io/.well-known/mcp.json)
[![Languages](https://img.shields.io/badge/Platform-24%20Languages%20%2B%20RTL-6366f1)](https://normstack.io)

Official public **Remote Model Context Protocol (MCP) Server** for **[NormStack](https://normstack.io)** — audit any public website in ~3 seconds across **4 mandatory legal & security pillars** directly inside **Claude Desktop, Cursor, Antigravity, Windsurf, or VS Code** with zero LLM hallucination and zero API key required.

## 4 Deterministic Compliance Pillars

1. **Accessibility** — WCAG 2.2 AA · European Accessibility Act (EAA / EN 301 549) · US DOJ ADA Title II (April 2027)
2. **AI Transparency** — EU AI Act Article 50 (Active Aug 2, 2026) · AI Chatbot Disclosures · TDM `robots.txt` · `llms.txt`
3. **Privacy & Trackers** — GDPR · ePrivacy · Brazil LGPD · CCPA · Pre-Consent Meta/GA4/TikTok Pixel Detection · Google Consent Mode v2
4. **Security Posture** — OWASP Headers (HSTS, CSP, X-Frame-Options, nosniff) · Mixed Content · RFC 9116 `security.txt`

## Instant Setup (Remote Streamable HTTP)

- **Endpoint:** `https://normstack.io/mcp`
- **Discovery Card:** `https://normstack.io/.well-known/mcp.json`
- **Documentation:** [https://normstack.io/mcp-server](https://normstack.io/mcp-server)

```json
{
  "mcpServers": {
    "normstack": {
      "url": "https://normstack.io/mcp",
      "transport": "streamable-http"
    }
  }
}
```

## Available MCP Tools

| Tool | Description |
| :--- | :--- |
| `audit_website_compliance` | Deterministic 4-pillar audit of any public URL → returns score (`0–100`), Grade (`A+`–`F`), ranked code fixes, shareable live report URL, 7-file Fix Kit link, and live SVG trust badge. |
| `crawl_site_compliance` | Multi-page crawl (1–5 high-value pages: home, pricing, privacy, checkout, docs) → site-wide compliance score & weakest pages. |
| `get_compliance_badge_and_checklist` | Live embeddable SVG Trust Badge (`Markdown` + `HTML`) + tailored compliance checklists for startups/new businesses, creators/influencers, web & advertising agencies, e-commerce, EU AI Act, ADA Title II, and GDPR/LGPD. |

## Quick Live Test (curl)

```bash
curl -sS -X POST https://normstack.io/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"audit_website_compliance","arguments":{"url":"https://normstack.io"}}}'
```

## Built For Everyone Building on the Web

- **Founders & New Businesses:** [2026 Startup Website Compliance Checklist](https://normstack.io/guides/new-business-website-compliance-checklist)
- **Creators & Influencers:** [Influencer & Personal Brand Legal/Privacy/AI Guide](https://normstack.io/guides/creator-influencer-website-compliance-lgpd-gdpr-ai)
- **Web & Advertising Agencies:** [Agency Retainer Playbook (Up to 100 Client Domains, White-Label)](https://normstack.io/guides/web-agency-compliance-retainer-playbook)
- **Continuous Monitoring & CI/CD Gates:** [NormStack Plans & Pricing](https://normstack.io/pricing) · [Live Public Benchmark Directory](https://normstack.io/directory)
