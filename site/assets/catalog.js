/* Crypto Data Catalog — dataset registry.
   Loaded as a plain script, so the pages need no server-side code.
   Facts checked 2026-08-13 against vendor documentation. */

const SOURCE_META = {
  coindesk:      { label: "CoinDesk Data",  cls: "coindesk",      page: "sources/coindesk.html" },
  coingecko:     { label: "CoinGecko",      cls: "coingecko",     page: "sources/coingecko.html" },
  tokenterminal: { label: "Token Terminal", cls: "tokenterminal", page: "sources/tokenterminal.html" },
  allium:        { label: "Allium",         cls: "allium",        page: "sources/allium.html" },
  chainalysis:   { label: "Chainalysis",    cls: "chainalysis",   page: "sources/chainalysis.html" }
};


const LEVEL_LABELS = {
  1: "L1 · Blockchain",
  2: "L2 · Protocol",
  3: "L3 · Asset",
  4: "L4 · Market",
  5: "L5 · Application"
};

const COST_LABELS = { free: "Free", freemium: "Freemium", paid: "Paid", enterprise: "Enterprise", restricted: "🔒" };

const CATALOG = [
  /* ---------------- CoinDesk Data ---------------- */
  {
    id: "coindesk-index-ohlcv", source: "coindesk", level: 4,
    name: "Index OHLCV (XBX, CD20, CADLI, sector indices)",
    types: ["ohlcv", "index"],
    coverage: "All CoinDesk indices; day/hour/minute + tick messages; constituent weights",
    access: "REST /index/cc/v1/historical/{days|hours|minutes} · WebSocket ticks",
    freshness: "Real-time (WS); EOD closes",
    cost: "enterprise",
    note: "FCA-regulated benchmarks — the defensible price for NAV/valuation work.",
    url: "https://developers.coindesk.com/"
  },
  {
    id: "coindesk-spot-ohlcv", source: "coindesk", level: 4,
    name: "Spot OHLCV & tick trades (per exchange / aggregated)",
    types: ["ohlcv", "tick"],
    coverage: "300+ exchanges, 10,000+ assets, 300,000+ pairs; history to 2010",
    access: "REST /spot/v1/historical/… · WebSocket",
    freshness: "Real-time",
    cost: "enterprise",
    note: "Tick-level with gapless trade reconstruction; linked-candle convention (OPEN = prior CLOSE).",
    url: "https://developers.coindesk.com/"
  },
  {
    id: "coindesk-orderbook", source: "coindesk", level: 4,
    name: "Order book L2 snapshots & updates",
    types: ["orderbook"],
    coverage: "Claimed ~99.8% market coverage; per-exchange replay",
    access: "REST + WebSocket",
    freshness: "Real-time",
    cost: "enterprise",
    note: "Microstructure research: depth, spreads, imbalance.",
    url: "https://data.coindesk.com/"
  },
  {
    id: "coindesk-derivatives", source: "coindesk", level: 4,
    name: "Futures & options: OHLCV, funding rates, open interest",
    types: ["derivatives"],
    coverage: "Major derivatives venues; minute-level funding-rate OHLC",
    access: "REST /futures/v1/… /options/v1/…",
    freshness: "Real-time / minute",
    cost: "enterprise",
    note: "Basis, carry, and positioning analysis.",
    url: "https://developers.coindesk.com/"
  },
  {
    id: "coindesk-news", source: "coindesk", level: 5,
    name: "Aggregated digital-asset news feed",
    types: ["news"],
    coverage: "Multi-source articles, categories, sentiment metadata",
    access: "REST /news/v1/article/list",
    freshness: "Continuous",
    cost: "enterprise",
    note: "Event studies; pairs with tick data for reaction analysis.",
    url: "https://developers.coindesk.com/"
  },
  {
    id: "coindesk-onchain", source: "coindesk", level: 1,
    name: "On-chain metrics (BTC/ETH) & on-chain DEX data",
    types: ["onchain"],
    coverage: "Bitcoin & Ethereum network metrics; thinner than dedicated onchain vendors",
    access: "REST",
    freshness: "Daily / block",
    cost: "enterprise",
    note: "Convenience if already a CoinDesk customer; Allium is deeper here.",
    url: "https://developers.coindesk.com/"
  },

  /* ---------------- CoinGecko ---------------- */
  {
    id: "coingecko-markets", source: "coingecko", level: 3,
    name: "Market snapshot (/coins/markets)",
    types: ["price", "supply"],
    coverage: "~17–18k assets: price, market cap, FDV, volume, supply, ATH/ATL, 600+ categories",
    access: "REST /coins/markets",
    freshness: "~30–60s cache",
    cost: "freemium",
    note: "The screening workhorse; free demo tier 10k calls/mo.",
    url: "https://docs.coingecko.com/reference/coins-markets"
  },
  {
    id: "coingecko-history", source: "coingecko", level: 4,
    name: "Price / market-cap / volume history (market_chart)",
    types: ["ohlcv", "price"],
    coverage: "Daily to 2013, hourly to 2018 (Analyst+); 1–2yr on free/Basic; 5-min Enterprise",
    access: "REST /coins/{id}/market_chart[,/range] · /coins/{id}/ohlc",
    freshness: "~30–60s cache",
    cost: "freemium",
    note: "Backtesting at daily/hourly granularity; history depth is plan-gated.",
    url: "https://docs.coingecko.com/reference/coins-id-market-chart"
  },
  {
    id: "coingecko-exchanges", source: "coingecko", level: 4,
    name: "Exchange volumes, tickers & trust scores",
    types: ["exchange"],
    coverage: "~1,000+ exchanges; BTC-normalized volume; per-pair tickers",
    access: "REST /exchanges, /exchanges/{id}/tickers",
    freshness: "~60s cache",
    cost: "freemium",
    note: "Venue selection and volume-quality checks.",
    url: "https://docs.coingecko.com/reference/exchanges"
  },
  {
    id: "coingecko-derivatives", source: "coingecko", level: 4,
    name: "Derivatives tickers (perps/futures)",
    types: ["derivatives"],
    coverage: "Major derivatives exchanges: price, open interest, volume",
    access: "REST /derivatives, /derivatives/exchanges",
    freshness: "~60s cache",
    cost: "freemium",
    note: "Positioning overview; not funding-rate history depth like CoinDesk.",
    url: "https://docs.coingecko.com/reference/derivatives-tickers"
  },
  {
    id: "coingecko-onchain-dex", source: "coingecko", level: 2,
    name: "Onchain DEX pools & tokens (GeckoTerminal)",
    types: ["dex", "onchain"],
    coverage: "200+ networks, 1,800+ DEXes, 39M+ tokens; pool OHLCV & trades",
    access: "REST /onchain/networks/…",
    freshness: "Near real-time",
    cost: "freemium",
    note: "Long-tail token discovery before CEX listing.",
    url: "https://docs.coingecko.com/reference/endpoint-overview"
  },
  {
    id: "coingecko-global", source: "coingecko", level: 3,
    name: "Global market stats, DeFi TVL, stablecoin caps",
    types: ["macro"],
    coverage: "Total market cap, dominance, DeFi TVL, category aggregates incl. stablecoins",
    access: "REST /global, /global/decentralized_finance_defi",
    freshness: "~10 min",
    cost: "freemium",
    note: "Top-down market sizing for reports.",
    url: "https://docs.coingecko.com/reference/crypto-global"
  },
  {
    id: "coingecko-nft", source: "coingecko", level: 3,
    name: "NFT collections & floor prices",
    types: ["nft"],
    coverage: "Major collections; floor price, volume, market cap",
    access: "REST /nfts/{id} (markets list: Analyst+)",
    freshness: "~min",
    cost: "paid",
    note: "Directional NFT exposure tracking.",
    url: "https://docs.coingecko.com/reference/nfts-id"
  },

  /* ---------------- Token Terminal ---------------- */
  {
    id: "tokenterminal-metrics", source: "tokenterminal", level: 2,
    name: "Standardized fundamentals time series",
    types: ["fundamentals"],
    coverage: "100+ chains, 1,200+ apps: fees, revenue, earnings, TVL, users, P/S, P/F; full history",
    access: "REST /v2/projects/{id}/metrics · Sheets/Excel · Snowflake/BigQuery",
    freshness: "Daily",
    cost: "freemium",
    note: "The 'income statement' view — equity-style comparison across protocols.",
    url: "https://tokenterminal.com/docs/api-reference"
  },
  {
    id: "tokenterminal-financials", source: "tokenterminal", level: 2,
    name: "Project financial statements",
    types: ["fundamentals"],
    coverage: "Per-project statements: revenue, expenses, token incentives, earnings",
    access: "REST /v2/projects/{id}/financials · web app",
    freshness: "Daily",
    cost: "freemium",
    note: "Ready-made quarterly-style reporting for protocol coverage notes.",
    url: "https://tokenterminal.com/docs/api-reference"
  },
  {
    id: "tokenterminal-screener", source: "tokenterminal", level: 3,
    name: "Screener, cohorts & insider transactions",
    types: ["fundamentals", "screener"],
    coverage: "Cross-project metric screens, cohort analysis, trending contracts",
    access: "REST /v2/metrics/… · web app",
    freshness: "Daily",
    cost: "freemium",
    note: "Idea generation: filter 1,200+ protocols by growth/valuation.",
    url: "https://tokenterminal.com/docs/llms.txt"
  },

  /* ---------------- Allium ---------------- */
  {
    id: "allium-raw", source: "allium", level: 1,
    name: "Raw chain data: blocks, transactions, logs, traces",
    types: ["onchain", "raw"],
    coverage: "~100–150 chains, full history from genesis; e.g. ethereum.raw.transactions",
    access: "SQL (Explorer) · Snowflake/BigQuery/Databricks shares",
    freshness: "~1h batch; 1–3s via Datastreams",
    cost: "enterprise",
    note: "Answers wallet-address questions: filter any address's full transaction history.",
    url: "https://docs.allium.so/"
  },
  {
    id: "allium-decoded", source: "allium", level: 2,
    name: "Decoded contract events & calls",
    types: ["onchain"],
    coverage: "10,000+ protocols decoded to human-readable events",
    access: "SQL · Datastreams",
    freshness: "~1h batch; seconds streaming",
    cost: "enterprise",
    note: "Protocol-level analysis without writing ABI decoders.",
    url: "https://docs.allium.so/"
  },
  {
    id: "allium-dex-trades", source: "allium", level: 4,
    name: "Enriched DEX trades & liquidity",
    types: ["dex", "ohlcv"],
    coverage: "Per-chain (ethereum.dex.trades) + crosschain; USD amounts precomputed",
    access: "SQL · API · Datastreams",
    freshness: "~1h batch; 1–3s streaming",
    cost: "enterprise",
    note: "Onchain market microstructure: trades, pools, positions.",
    url: "https://docs.allium.so/historical-verticals/dex-trades"
  },
  {
    id: "allium-transfers-balances", source: "allium", level: 3,
    name: "Token transfers & wallet balances",
    types: ["onchain", "balances"],
    coverage: "crosschain.assets.transfers (all fungible transfers); current + historical balances",
    access: "SQL · API",
    freshness: "~1h batch; streaming available",
    cost: "enterprise",
    note: "Holder analysis, exchange reserves, flow-of-funds tracing.",
    url: "https://docs.allium.so/historical-verticals/token-transfers"
  },
  {
    id: "allium-stablecoin", source: "allium", level: 5,
    name: "Stablecoin metrics (adjusted volume)",
    types: ["stablecoin"],
    coverage: "Issuance, redemptions, holder mix, bot-filtered 'adjusted volume' (Visa methodology)",
    access: "SQL · dashboards (powers visaonchainanalytics.com)",
    freshness: "Daily / streaming",
    cost: "enterprise",
    note: "The reference dataset for real stablecoin payment activity.",
    url: "https://www.allium.so/blog/visa-x-allium-making-sense-of-stablecoins/"
  },
  {
    id: "allium-identity", source: "allium", level: 1,
    name: "Identity labels & wallet clustering",
    types: ["identity"],
    coverage: "Curated entity labels (exchanges, funds, treasuries) + behavioral clustering",
    access: "SQL (identity schemas) · Allium Terminal",
    freshness: "Continuously curated",
    cost: "enterprise",
    note: "Maps pseudonymous addresses to entities where public evidence exists.",
    url: "https://docs.allium.so/historical-data/identity"
  },
  {
    id: "allium-datastreams", source: "allium", level: 1,
    name: "Datastreams (Kafka / Pub/Sub / SNS)",
    types: ["streaming", "raw"],
    coverage: "Raw or enriched streams by chain/schema/entity",
    access: "Kafka, Google Pub/Sub, Amazon SNS, websockets",
    freshness: "~1–3s after block confirmation",
    cost: "enterprise",
    note: "Real-time monitoring/alerting (large transfers, DEX prints).",
    url: "https://docs.allium.so/datastreams/overview"
  },

  /* ---------------- Chainalysis ---------------- */
  {
    id: "chainalysis-restricted", source: "chainalysis", level: 5,
    name: "Chainalysis",
    types: [],
    coverage: "🔒", access: "🔒", freshness: "🔒", cost: "restricted",
    note: "🔒 Restricted in this public edition.",
    url: "https://www.chainalysis.com/"
  }
];

/* ---------- dataset index rendering (used by datasets.html) ---------- */
function badgeFor(sourceKey, prefix) {
  const m = SOURCE_META[sourceKey];
  return '<a class="badge b-' + m.cls + '" href="' + (prefix || "") + m.page + '">' + m.label + "</a>";
}

function renderCatalog() {
  const q = document.getElementById("f-search").value.trim().toLowerCase();
  const src = document.getElementById("f-source").value;
  const lvl = document.getElementById("f-level").value;
  const cost = document.getElementById("f-cost").value;

  const rows = CATALOG.filter(function (d) {
    if (src && d.source !== src) return false;
    if (lvl && String(d.level) !== lvl) return false;
    if (cost && d.cost !== cost) return false;
    if (q) {
      const hay = (d.name + " " + d.coverage + " " + d.note + " " + d.types.join(" ") + " " + SOURCE_META[d.source].label).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });

  const body = document.getElementById("ds-body");
  body.innerHTML = rows.map(function (d) {
    return '<tr class="ds-row">' +
      "<td>" + d.name + '<span class="ds-note">' + d.note + "</span></td>" +
      "<td>" + badgeFor(d.source) + "</td>" +
      '<td><span class="badge b-level">' + LEVEL_LABELS[d.level] + "</span></td>" +
      "<td>" + d.coverage + "</td>" +
      "<td>" + d.access + "</td>" +
      "<td>" + d.freshness + "</td>" +
      "<td>" + COST_LABELS[d.cost] + "</td>" +
      "</tr>";
  }).join("");
  document.getElementById("ds-count").textContent = rows.length + " of " + CATALOG.length + " datasets";
}
