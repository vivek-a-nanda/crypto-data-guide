/* Crypto Data Catalog — dataset registry (한국어판).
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
  1: "L1 · 블록체인",
  2: "L2 · 프로토콜",
  3: "L3 · 자산",
  4: "L4 · 시장",
  5: "L5 · 애플리케이션"
};

const COST_LABELS = { free: "무료", freemium: "프리미엄(무료+유료)", paid: "유료", enterprise: "엔터프라이즈", restricted: "🔒" };

const CATALOG = [
  /* ---------------- CoinDesk Data ---------------- */
  {
    id: "coindesk-index-ohlcv", source: "coindesk", level: 4,
    name: "지수 OHLCV (XBX, CD20, CADLI, 섹터 지수)",
    types: ["ohlcv", "index"],
    coverage: "전체 CoinDesk 지수; 일/시간/분 + 틱 메시지; 구성종목 가중치 공개",
    access: "REST /index/cc/v1/historical/{days|hours|minutes} · WebSocket 틱",
    freshness: "실시간(WS); 종가는 EOD",
    cost: "enterprise",
    note: "FCA 규제 벤치마크 — NAV/밸류에이션에 방어 가능한 기준 가격.",
    url: "https://developers.coindesk.com/"
  },
  {
    id: "coindesk-spot-ohlcv", source: "coindesk", level: 4,
    name: "현물 OHLCV &amp; 틱 체결 (거래소별/집계)",
    types: ["ohlcv", "tick"],
    coverage: "300+ 거래소, 1만+ 자산, 30만+ 페어; 2010년까지 히스토리",
    access: "REST /spot/v1/historical/… · WebSocket",
    freshness: "실시간",
    cost: "enterprise",
    note: "무결측 체결 복원 포함 틱 데이터; 연결 캔들 규약(OPEN = 직전 CLOSE) 주의.",
    url: "https://developers.coindesk.com/"
  },
  {
    id: "coindesk-orderbook", source: "coindesk", level: 4,
    name: "오더북 L2 스냅샷 &amp; 업데이트",
    types: ["orderbook"],
    coverage: "시장의 약 99.8% 커버 주장; 거래소별 오더북 리플레이",
    access: "REST + WebSocket",
    freshness: "실시간",
    cost: "enterprise",
    note: "시장 미시구조 연구: 뎁스, 스프레드, 임밸런스.",
    url: "https://data.coindesk.com/"
  },
  {
    id: "coindesk-derivatives", source: "coindesk", level: 4,
    name: "선물·옵션: OHLCV, 펀딩레이트, 미결제약정",
    types: ["derivatives"],
    coverage: "주요 파생 거래소; 분 단위 펀딩레이트 OHLC",
    access: "REST /futures/v1/… /options/v1/…",
    freshness: "실시간 / 분",
    cost: "enterprise",
    note: "베이시스, 캐리, 포지셔닝 분석.",
    url: "https://developers.coindesk.com/"
  },
  {
    id: "coindesk-news", source: "coindesk", level: 5,
    name: "디지털 자산 뉴스 피드(집계)",
    types: ["news"],
    coverage: "복수 매체 기사, 카테고리, 감성 메타데이터",
    access: "REST /news/v1/article/list",
    freshness: "상시",
    cost: "enterprise",
    note: "이벤트 스터디; 틱 데이터와 결합해 가격 반응 분석.",
    url: "https://developers.coindesk.com/"
  },
  {
    id: "coindesk-onchain", source: "coindesk", level: 1,
    name: "온체인 지표 (BTC/ETH) &amp; 온체인 DEX 데이터",
    types: ["onchain"],
    coverage: "비트코인·이더리움 네트워크 지표; 전문 온체인 벤더 대비 얕음",
    access: "REST",
    freshness: "일별 / 블록",
    cost: "enterprise",
    note: "CoinDesk 기존 고객이라면 편리; 깊이는 Allium이 우위.",
    url: "https://developers.coindesk.com/"
  },

  /* ---------------- CoinGecko ---------------- */
  {
    id: "coingecko-markets", source: "coingecko", level: 3,
    name: "시장 스냅샷 (/coins/markets)",
    types: ["price", "supply"],
    coverage: "약 1만 7천–1만 8천 자산: 가격, 시총, FDV, 거래량, 공급량, ATH/ATL, 600+ 카테고리",
    access: "REST /coins/markets",
    freshness: "약 30–60초 캐시",
    cost: "freemium",
    note: "스크리닝의 기본기; 무료 데모 티어 월 1만 콜.",
    url: "https://docs.coingecko.com/reference/coins-markets"
  },
  {
    id: "coingecko-history", source: "coingecko", level: 4,
    name: "가격/시총/거래량 히스토리 (market_chart)",
    types: ["ohlcv", "price"],
    coverage: "일별 2013년, 시간별 2018년부터(Analyst+); 무료/Basic은 1–2년; 5분봉은 Enterprise",
    access: "REST /coins/{id}/market_chart[,/range] · /coins/{id}/ohlc",
    freshness: "약 30–60초 캐시",
    cost: "freemium",
    note: "일별/시간별 백테스트용; 히스토리 깊이는 플랜에 따라 제한.",
    url: "https://docs.coingecko.com/reference/coins-id-market-chart"
  },
  {
    id: "coingecko-exchanges", source: "coingecko", level: 4,
    name: "거래소 거래량, 티커 &amp; 신뢰 점수",
    types: ["exchange"],
    coverage: "약 1,000+ 거래소; BTC 환산 거래량; 페어별 티커",
    access: "REST /exchanges, /exchanges/{id}/tickers",
    freshness: "약 60초 캐시",
    cost: "freemium",
    note: "거래 베뉴 선정과 거래량 품질 점검.",
    url: "https://docs.coingecko.com/reference/exchanges"
  },
  {
    id: "coingecko-derivatives", source: "coingecko", level: 4,
    name: "파생상품 티커 (무기한/선물)",
    types: ["derivatives"],
    coverage: "주요 파생 거래소: 가격, 미결제약정, 거래량",
    access: "REST /derivatives, /derivatives/exchanges",
    freshness: "약 60초 캐시",
    cost: "freemium",
    note: "포지셔닝 개관용; 펀딩레이트 히스토리 깊이는 CoinDesk가 우위.",
    url: "https://docs.coingecko.com/reference/derivatives-tickers"
  },
  {
    id: "coingecko-onchain-dex", source: "coingecko", level: 2,
    name: "온체인 DEX 풀 &amp; 토큰 (GeckoTerminal)",
    types: ["dex", "onchain"],
    coverage: "200+ 네트워크, 1,800+ DEX, 3,900만+ 토큰; 풀 OHLCV &amp; 체결",
    access: "REST /onchain/networks/…",
    freshness: "준실시간",
    cost: "freemium",
    note: "CEX 상장 전 롱테일 토큰 발굴.",
    url: "https://docs.coingecko.com/reference/endpoint-overview"
  },
  {
    id: "coingecko-global", source: "coingecko", level: 3,
    name: "글로벌 시장 통계, DeFi TVL, 스테이블코인 시총",
    types: ["macro"],
    coverage: "전체 시총, 도미넌스, DeFi TVL, 스테이블코인 포함 카테고리 집계",
    access: "REST /global, /global/decentralized_finance_defi",
    freshness: "약 10분",
    cost: "freemium",
    note: "리포트용 톱다운 시장 규모 산정.",
    url: "https://docs.coingecko.com/reference/crypto-global"
  },
  {
    id: "coingecko-nft", source: "coingecko", level: 3,
    name: "NFT 컬렉션 &amp; 바닥가",
    types: ["nft"],
    coverage: "주요 컬렉션; 바닥가, 거래량, 시총",
    access: "REST /nfts/{id} (마켓 목록은 Analyst+)",
    freshness: "약 분 단위",
    cost: "paid",
    note: "NFT 익스포저의 방향성 추적.",
    url: "https://docs.coingecko.com/reference/nfts-id"
  },

  /* ---------------- Token Terminal ---------------- */
  {
    id: "tokenterminal-metrics", source: "tokenterminal", level: 2,
    name: "표준화된 펀더멘털 시계열",
    types: ["fundamentals"],
    coverage: "100+ 체인, 1,200+ 앱: 수수료, 수익, 이익, TVL, 사용자, P/S, P/F; 전체 히스토리",
    access: "REST /v2/projects/{id}/metrics · Sheets/Excel · Snowflake/BigQuery",
    freshness: "일별",
    cost: "freemium",
    note: "프로토콜의 '손익계산서' — 주식 스타일의 프로토콜 간 비교.",
    url: "https://tokenterminal.com/docs/api-reference"
  },
  {
    id: "tokenterminal-financials", source: "tokenterminal", level: 2,
    name: "프로젝트 재무제표",
    types: ["fundamentals"],
    coverage: "프로젝트별 재무제표: 수익, 비용, 토큰 인센티브, 이익",
    access: "REST /v2/projects/{id}/financials · 웹 앱",
    freshness: "일별",
    cost: "freemium",
    note: "프로토콜 커버리지 노트용 분기 보고서 스타일 자료.",
    url: "https://tokenterminal.com/docs/api-reference"
  },
  {
    id: "tokenterminal-screener", source: "tokenterminal", level: 3,
    name: "스크리너, 코호트 &amp; 내부자 거래",
    types: ["fundamentals", "screener"],
    coverage: "프로젝트 횡단 지표 스크리닝, 코호트 분석, 트렌딩 컨트랙트",
    access: "REST /v2/metrics/… · 웹 앱",
    freshness: "일별",
    cost: "freemium",
    note: "아이디어 발굴: 1,200+ 프로토콜을 성장률/밸류에이션으로 필터링.",
    url: "https://tokenterminal.com/docs/llms.txt"
  },

  /* ---------------- Allium ---------------- */
  {
    id: "allium-raw", source: "allium", level: 1,
    name: "원시 체인 데이터: 블록, 트랜잭션, 로그, 트레이스",
    types: ["onchain", "raw"],
    coverage: "약 100–150 체인, 제네시스부터 전체 히스토리; 예: ethereum.raw.transactions",
    access: "SQL (Explorer) · Snowflake/BigQuery/Databricks 공유",
    freshness: "배치 약 1시간; Datastreams로 1–3초",
    cost: "enterprise",
    note: "지갑 주소 질문의 답: 어떤 주소든 전체 거래 내역을 필터링 조회.",
    url: "https://docs.allium.so/"
  },
  {
    id: "allium-decoded", source: "allium", level: 2,
    name: "디코딩된 컨트랙트 이벤트 &amp; 호출",
    types: ["onchain"],
    coverage: "1만+ 프로토콜을 사람이 읽을 수 있는 이벤트로 디코딩",
    access: "SQL · Datastreams",
    freshness: "배치 약 1시간; 스트리밍은 초 단위",
    cost: "enterprise",
    note: "ABI 디코더를 직접 만들지 않고 프로토콜 수준 분석.",
    url: "https://docs.allium.so/"
  },
  {
    id: "allium-dex-trades", source: "allium", level: 4,
    name: "가공된 DEX 체결 &amp; 유동성",
    types: ["dex", "ohlcv"],
    coverage: "체인별(ethereum.dex.trades) + 크로스체인; USD 금액 사전 계산",
    access: "SQL · API · Datastreams",
    freshness: "배치 약 1시간; 스트리밍 1–3초",
    cost: "enterprise",
    note: "온체인 시장 미시구조: 체결, 풀, 포지션.",
    url: "https://docs.allium.so/historical-verticals/dex-trades"
  },
  {
    id: "allium-transfers-balances", source: "allium", level: 3,
    name: "토큰 전송 &amp; 지갑 잔고",
    types: ["onchain", "balances"],
    coverage: "crosschain.assets.transfers (모든 대체가능 토큰 전송); 현재+과거 잔고",
    access: "SQL · API",
    freshness: "배치 약 1시간; 스트리밍 가능",
    cost: "enterprise",
    note: "보유자 분석, 거래소 준비금, 자금 흐름 추적.",
    url: "https://docs.allium.so/historical-verticals/token-transfers"
  },
  {
    id: "allium-stablecoin", source: "allium", level: 5,
    name: "스테이블코인 지표 (조정 볼륨)",
    types: ["stablecoin"],
    coverage: "발행/상환, 보유자 구성, 봇 필터링 '조정 볼륨'(Visa 방법론)",
    access: "SQL · 대시보드 (visaonchainanalytics.com 구동)",
    freshness: "일별 / 스트리밍",
    cost: "enterprise",
    note: "실질 스테이블코인 결제 활동의 기준 데이터셋.",
    url: "https://www.allium.so/blog/visa-x-allium-making-sense-of-stablecoins/"
  },
  {
    id: "allium-identity", source: "allium", level: 1,
    name: "신원 레이블 &amp; 지갑 클러스터링",
    types: ["identity"],
    coverage: "선별된 엔터티 레이블(거래소, 펀드, 트레저리) + 행동 기반 클러스터링",
    access: "SQL (identity 스키마) · Allium Terminal",
    freshness: "상시 큐레이션",
    cost: "enterprise",
    note: "공개 근거가 있는 범위에서 익명 주소를 엔터티에 매핑.",
    url: "https://docs.allium.so/historical-data/identity"
  },
  {
    id: "allium-datastreams", source: "allium", level: 1,
    name: "Datastreams (Kafka / Pub/Sub / SNS)",
    types: ["streaming", "raw"],
    coverage: "체인/스키마/엔터티별 원시 또는 가공 스트림",
    access: "Kafka, Google Pub/Sub, Amazon SNS, websockets",
    freshness: "블록 확정 후 약 1–3초",
    cost: "enterprise",
    note: "실시간 모니터링/알림(대형 이체, DEX 체결).",
    url: "https://docs.allium.so/datastreams/overview"
  },

  /* ---------------- Chainalysis ---------------- */
  {
    id: "chainalysis-restricted", source: "chainalysis", level: 5,
    name: "Chainalysis",
    types: [],
    coverage: "🔒", access: "🔒", freshness: "🔒", cost: "restricted",
    note: "🔒 이 공개판에서는 제한된 콘텐츠입니다.",
    url: "https://www.chainalysis.com/"
  }
];

/* ---------- 데이터셋 인덱스 렌더링 (ko/datasets.html에서 사용) ---------- */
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
  document.getElementById("ds-count").textContent = rows.length + " / " + CATALOG.length + "개 데이터셋";
}
