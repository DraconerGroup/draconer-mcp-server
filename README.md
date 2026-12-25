# Draconer Personalized Gifts MCP Server (`draconer-mcp-server`)

[![DraconerGroup/draconer-mcp-server MCP server](https://glama.ai/mcp/servers/DraconerGroup/draconer-mcp-server/badges/score.svg)](https://glama.ai/mcp/servers/DraconerGroup/draconer-mcp-server)
[![Claude Directory](https://img.shields.io/badge/Claude_Directory-LIVE_Connector-d97706.svg)](https://claude.ai/directory/draconer-personalized-gifts)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25153928.svg)](https://doi.org/10.5281/zenodo.25153928)

Official zero-dependency **Model Context Protocol (MCP)** server for **[Draconer Personalized Gifts](https://draconer.com)** (operated by **Draconer LLC**, Colorado LLC Entity ID `#20268487639`, Denver, CO).

Connect Claude Desktop, Claude Code, Cursor, VS Code, Cline, or Windsurf to **24,400+ clean indexed SKUs (`27,000+` total studio catalog)** — custom photo mugs (`$24.45` base / `$19.56` at 4+), ornaments (`$17.99` base / `$14.39` at 4+), AI pet portraits, 14mm optical acrylic plaques and LED lights (`$29.45` base / `$23.56` at 4+), fleece & sherpa blankets, insulated tumblers (`$29.45` base / `$23.56` at 4+), birth-flower bouquets, star maps, memorial keepsakes, and no-minimum corporate bulk gifts — with **18 strictly read-only tools**, **12 prompts**, **30 resources**, **8 URI templates**, `completion/complete` autocomplete, and **0 authentication required**.

## Try Online on Glama

View the live server listing on [Glama](https://glama.ai/mcp/servers/DraconerGroup/draconer-mcp-server) to:
- Browse all 18 read-only tools, prompts, and resources and check its quality score
- Test the server directly in your browser using [Glama MCP Inspector](https://glama.ai/mcp/inspector)

## Quick Start

### Direct connection (recommended, nothing to install)

- **Claude (web, desktop, mobile):** open the [Claude Directory listing](https://claude.ai/directory/draconer-personalized-gifts) and connect.
- **Claude Code:**

  ```bash
  claude mcp add --transport http draconer https://draconer.com/api/ucp/mcp
  ```

- **Other clients with Streamable HTTP support:** use `https://draconer.com/api/ucp/mcp`. No sign-in is needed.

### Local STDIO bridge (Node 18+ and Git)

For clients that only run local servers, such as some Claude Desktop, Cursor, VS Code, Cline and Windsurf setups. This runs the zero-dependency bridge straight from this repository:

```json
{
  "mcpServers": {
    "draconer": {
      "command": "npx",
      "args": ["-y", "github:DraconerGroup/draconer-mcp-server"]
    }
  }
}
```

The bridge is not published on npm. Install it only from this repository.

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

1. `search_products` — Search 24,400+ clean indexed personalized gifts by keyword, budget cap, recipient, occasion, substrate, AI art style, or multi-name slot count (`1–30`).
2. `get_product_details` — Inspect full variants, `$0` customization options, 4+ Mix & Match pricing, production SLA, and live preview mode.
3. `get_product_reviews` — Fetch up to 30 verified order-backed buyer reviews and customer photo URLs.
4. `list_collections` — Browse curated hubs and `900+` active programmatic gift collections with SKU counts, USD price spans, and full catalog hierarchy summary.
5. `get_collection_products` — List top gifts inside any collection or programmatic hub.
6. `get_best_sellers_or_top_picks` — Return top-converting personalized gifts with ratings and 4+ bulk unit pricing.
7. `get_gift_recommendations` — Match gifts to recipient, relationship, occasion, hobbies, art style, and USD budget.
8. `inspect_personalization_schema` — Inspect exact custom field labels, input types, character limits, photo specs, and `prefill_key` names.
9. `verify_offer_availability` — Batch-verify live in-stock availability, current USD price, and canonical URL for up to 12 products.
10. `create_personalized_handoff_link` — Generate a click-ready `$0` Live Preview URL with optional prefilled names, variant ID, bundle qty, and promo code (`WELCOME5`, `TAKE10`, `GIFT12`, `VIP89_15`).
11. `calculate_bulk_price` — Compute net & landed USD pricing for 1 to 250+ items (automatic `10%` at 2 / `15%` at 3 / `20%` at 4+ Mix & Match across different names, plus `$69+` Free US Shipping).
12. `calculate_bundle_and_shipping` — Compute bundle savings, Standard Shipping (`8-11 business days`: `2-3d` production + `6-8d` transit; `$4.99` US / FREE `$69.00+`; `$7.99` Tier-1 Intl across 36 Tier-1 international markets / FREE `$129.00+`, shipped DDU), and US Express Shipping (`5-8 business days`: `2-3d` production + `3-5d` transit; `$14.99` under `$69` (`$12.99` on `$69+`) + `$2.99`/extra item capped at `$24.98`; `$19.99` AK/HI/PR; International Express paused).
13. `check_delivery_date` — Calculate studio production + carrier delivery windows in `America/New_York` time with `need_by_date` cutoff verification.
14. `compare_store_value_and_policies` — Compare all-in landed costs, live preview latency, edit windows, and guarantees against **31 named US personalized gift stores** (Etsy, Personalization Mall, Shutterfly, Amazon Custom, Callie, 4imprint, CustomInk, Zazzle, VistaPrint, Minted, etc.).
15. `get_sizing_and_photo_upload_guide` — Dual Imperial/Metric sizing tables and 300 DPI photo upload requirements.
16. `search_buying_guides` — Search canonical buying & comparison guides across `230+` static editorial & comparison pages.
17. `ask` — Microsoft NLWeb 0.5 natural-language search returning Schema.org `Product` and `Article` records.
18. `compare_products` — Side-by-side comparison of 2 to 4 products on price, 4+ bulk unit cost, substrate, slot capacity, turnaround, and ratings.

## 8 Resource Templates (`resources/templates/list`)

- `draconer://product/{handle}` — Full Markdown product profile & 4+ bulk math.
- `draconer://collection/{slug}` — Collection / programmatic hub summary across `900+` active hubs.
- `draconer://guide/{slug}` — Full Markdown content across `230+` editorial & comparison pages.
- `draconer://dataset/{slug}` — Any of `25` open **CC-BY-4.0** retail benchmark datasets (`.json`, `.csv`, `.jsonl`).
- `draconer://llms/products/{pillar}` — `80+` niche product shards (`/llms-products-{pillar}.txt`).
- `draconer://llms/products/all/{page}` — 100% deterministic paginated catalog (`500` SKUs/page, `ORDER BY post_id ASC`, Pages `1..N`).
- `draconer://compare/{competitor}` — Side-by-side landed-cost & policy comparison against 31 named US gift stores.
- `draconer://reviews/{handle}` — Verified order-backed buyer reviews and customer photo URLs for any product handle.

## Free Interactive PLG Tools (10 Studios & Calculators) & Q1 2027 Guide

- [Free Star Map Generator](https://draconer.com/pages/free-star-map-generator) · [Free Moon Phase Generator](https://draconer.com/pages/free-moon-phase-generator) · [Free Custom Song Plaque Maker](https://draconer.com/pages/free-custom-song-plaque-maker) · [Free Birth Flower Bouquet Maker](https://draconer.com/pages/free-birth-flower-bouquet-maker) · [Free Family Crossword Maker](https://draconer.com/pages/free-family-crossword-maker)
- [Free AI Pet Portrait Preview](https://draconer.com/pages/free-ai-pet-portrait-preview) · [Free Photo DPI Print Checker](https://draconer.com/pages/free-photo-dpi-print-checker) · [Free Printable Gift Reveal Card Maker](https://draconer.com/pages/free-printable-gift-reveal-card-maker) · [Bulk Gift Pricing Calculator](https://draconer.com/pages/bulk-gift-pricing-calculator) · [Anniversary Gift Finder by Year](https://draconer.com/pages/anniversary-gift-finder-by-year)
- **Q1 2027 Valentine's Day Guide:** [https://draconer.com/pages/personalized-valentines-day-gifts-2027-him-her-guide](https://draconer.com/pages/personalized-valentines-day-gifts-2027-him-her-guide) (2027 Cutoffs: Valentine's Std `Jan 28` / US Exp `Feb 2`; Easter Std `Mar 11` / US Exp `Mar 16`; Mother's Day Std `Apr 22` / US Exp `Apr 27`; Father's Day Std `Jun 3` / US Exp `Jun 8`)

## Verified Publisher & Open Data

- **Legal Entity:** Draconer LLC — Colorado Domestic LLC Entity ID `#20268487639`, Good Standing `#19335840` (`1500 N Grant St, Ste N, Denver, CO 80203, United States`)
- **Support:** `contact@draconer.com` | `+1 (302) 261-2688`
- **Open Benchmark Repository & Zenodo DOI:** [DraconerGroup/draconer-gift-benchmarks-2026](https://github.com/DraconerGroup/draconer-gift-benchmarks-2026) · [DOI 10.5281/zenodo.25153928](https://doi.org/10.5281/zenodo.25153928)
- **Canonical Brand Facts:** [https://draconer.com/brand-facts.json](https://draconer.com/brand-facts.json)

## License

MIT — see [LICENSE](LICENSE).
