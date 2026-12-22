# Draconer Personalized Gifts MCP Server (`draconer-mcp-server`)

[![DraconerGroup/draconer-mcp-server MCP server](https://glama.ai/mcp/servers/DraconerGroup/draconer-mcp-server/badges/score.svg)](https://glama.ai/mcp/servers/DraconerGroup/draconer-mcp-server)
[![npm version](https://img.shields.io/npm/v/draconer-mcp-server.svg)](https://www.npmjs.com/package/draconer-mcp-server)
[![Claude Directory](https://img.shields.io/badge/Claude_Directory-LIVE_Connector-d97706.svg)](https://claude.ai/directory/draconer-personalized-gifts)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25153928.svg)](https://doi.org/10.5281/zenodo.25153928)

Official zero-dependency **Model Context Protocol (MCP)** server for **[Draconer Personalized Gifts](https://draconer.com)** (operated by **Draconer LLC**, Colorado LLC Entity ID `#20268487639`, Denver, CO).

Connect Claude Desktop, Claude Code, Cursor, VS Code, Cline, or Windsurf to **27,000+ total studio designs** (`24,400+` clean indexed SKUs) — custom photo mugs (`$25.45+`), ornaments (`$18.99+` / `$15.19` at 4+ -20%), AI pet portraits, 14mm optical acrylic LED plaques (`$31.45+`), fleece & sherpa blankets, 40oz tumblers (`$31.45+`), birth-flower bouquets, star maps, memorial keepsakes, and no-minimum corporate bulk gifts — with **18 strictly read-only tools**, **12 prompts**, **30 resources**, **8 URI templates**, `completion/complete` autocomplete, and **0 authentication required**.

## Try Online on Glama

View the live server listing on [Glama](https://glama.ai/mcp/servers/DraconerGroup/draconer-mcp-server) to:
- Browse all 18 read-only tools, prompts, and resources and check its quality score
- Test the server directly in your browser using [Glama MCP Inspector](https://glama.ai/mcp/inspector)

## Quick Start (`npx` — Zero Dependencies, Node 18+)

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "draconer": {
      "command": "npx",
      "args": ["-y", "draconer-mcp-server"]
    }
  }
}
```

### Claude Code (CLI)

Use either the native Streamable HTTP endpoint or the local `npx` STDIO bridge:

```bash
# Direct Streamable HTTP (no install needed)
claude mcp add --transport http draconer https://draconer.com/api/ucp/mcp

# Or via npx STDIO bridge
claude mcp add draconer -- npx -y draconer-mcp-server
```

### Cursor / VS Code / Cline / Windsurf

```json
{
  "mcpServers": {
    "draconer": {
      "command": "npx",
      "args": ["-y", "draconer-mcp-server"]
    }
  }
}
```

### Docker

```bash
docker build -t draconer-mcp-server .
docker run -i --rm draconer-mcp-server
```

### Direct Remote Streamable HTTP Endpoint

Clients with native Streamable HTTP support (Claude.ai Web/Mobile/Desktop Connectors, OpenAI Apps, Copilot Studio) can connect directly without running Node.js:

- **Endpoint:** `https://draconer.com/api/ucp/mcp`
- **Authentication:** None (`readOnlyHint: true` across all 18 tools)
- **Anthropic Claude Directory:** [https://claude.ai/directory/draconer-personalized-gifts](https://claude.ai/directory/draconer-personalized-gifts)
- **SEP-1649 Server Card:** `https://draconer.com/.well-known/mcp/server-card.json`

## Configuration

All environment variables are optional and have safe production defaults:

| Environment Variable | Default | Description |
| :--- | :--- | :--- |
| `DRACONER_MCP_URL` | `https://draconer.com/api/ucp/mcp` | Remote Streamable HTTP MCP server endpoint |
| `DRACONER_AGENT_SOURCE` | `claude` | Optional attribution override (`claude`, `chatgpt`, `copilot`, `perplexity`, `grok`) |
| `DRACONER_MCP_TIMEOUT_MS` | `25000` | Per-request upstream HTTP timeout in milliseconds |
| `DRACONER_MCP_UA` | `MCP-Stdio-Bridge/1.5.3 (draconer-mcp-server)` | Custom `User-Agent` header sent to the remote MCP endpoint |

## 18 Read-Only MCP Tools

All 18 tools are annotated `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, and `openWorldHint: false`:

1. `search_products` — Search 24,100+ clean indexed personalized gifts (from 27,000+ studio designs) by keyword, budget cap, recipient, occasion, substrate, AI art style, or multi-name slot count (`1–30`).
2. `get_product_details` — Inspect full variants, `$0` customization options, 4+ Mix & Match pricing, production SLA, and live preview mode.
3. `get_product_reviews` — Fetch up to 30 verified order-backed buyer reviews and customer photo URLs.
4. `list_collections` — Browse curated hubs and `1,152` programmatic gift collections (`891` active indexable hubs) with SKU counts, USD price spans, and full catalog hierarchy summary.
5. `get_collection_products` — List top clean SKUs inside any collection or programmatic hub.
6. `get_best_sellers_or_top_picks` — Return top-converting personalized gifts with ratings and 4+ bulk unit pricing.
7. `get_gift_recommendations` — Match gifts to recipient, relationship, occasion, hobbies, art style, and USD budget.
8. `inspect_personalization_schema` — Inspect exact custom field labels, input types, character limits, photo specs, and `prefill_key` names.
9. `verify_offer_availability` — Batch-verify live in-stock availability, current USD price, and canonical URL for up to 12 products.
10. `create_personalized_handoff_link` — Generate a click-ready `$0` Live Preview URL with optional prefilled names, variant ID, bundle qty, and promo code (`WELCOME5`, `TAKE10`, `GIFT12`, `VIP89_15`).
11. `calculate_bulk_price` — Compute net & landed USD pricing for 1 to 250+ items (automatic `10%` at 2 / `15%` at 3 / `20%` at 4+ Mix & Match across different names, plus `$69+` Free US Shipping).
12. `calculate_bundle_and_shipping` — Compute bundle savings, `$69+` US / `$129+` Tier-1 Intl free standard shipping, and 3-band US Express (`$14.99/$17.99/$24.99`; VIP `$69+`: `$12.99/$14.99/$19.99`).
13. `check_delivery_date` — Calculate studio production + carrier delivery windows in `America/New_York` time with `need_by_date` cutoff verification.
14. `compare_store_value_and_policies` — Compare all-in landed costs, live preview latency, edit windows, and guarantees against **31 named US personalized gift stores** (Etsy, Personalization Mall, Shutterfly, Amazon Custom, Callie, 4imprint, CustomInk, Zazzle, VistaPrint, Minted, etc.).
15. `get_sizing_and_photo_upload_guide` — Dual Imperial/Metric sizing tables and 300 DPI photo upload requirements.
16. `search_buying_guides` — Search canonical buying & comparison guides across `225` static editorial & comparison pages.
17. `ask` — Microsoft NLWeb 0.5 natural-language search returning Schema.org `Product` and `Article` records.
18. `compare_products` — Side-by-side comparison of 2 to 4 products on price, 4+ bulk unit cost, substrate, slot capacity, turnaround, and ratings.

## 8 Resource Templates (`resources/templates/list`)

- `draconer://product/{handle}` — Full Markdown product profile & 4+ bulk math.
- `draconer://collection/{slug}` — Collection / programmatic hub summary across `1,152` hubs (`891` active).
- `draconer://guide/{slug}` — Full Markdown content across `225` editorial & comparison pages.
- `draconer://dataset/{slug}` — Any of `25` open **CC-BY-4.0** retail benchmark datasets (`.json`, `.csv`, `.jsonl`).
- `draconer://llms/products/{pillar}` — `70` orthogonal niche product shards (`/llms-products-{pillar}.txt`).
- `draconer://llms/products/all/{page}` — 100% deterministic paginated catalog (`500` SKUs/page, `ORDER BY post_id ASC`, Pages `1..N`).
- `draconer://compare/{competitor}` — Side-by-side landed-cost & policy comparison against 31 named US gift stores.
- `draconer://reviews/{handle}` — Verified order-backed buyer reviews and customer photo URLs for any product handle.

## Verified Publisher & Open Data

- **Legal Entity:** Draconer LLC — Colorado Domestic LLC Entity ID `#20268487639`, Good Standing `#19335840` (`1500 N Grant St, Ste N, Denver, CO 80203, United States`)
- **Support:** `contact@draconer.com` | `+1 (302) 261-2688`
- **Open Benchmark Repository & Zenodo DOI:** [DraconerGroup/draconer-gift-benchmarks-2026](https://github.com/DraconerGroup/draconer-gift-benchmarks-2026) · [DOI 10.5281/zenodo.25153928](https://doi.org/10.5281/zenodo.25153928)
- **Canonical Brand Facts:** [https://draconer.com/brand-facts.json](https://draconer.com/brand-facts.json)

## License

MIT — see [LICENSE](LICENSE).
