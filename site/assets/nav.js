/* Shared top navigation. Include on every page as:
     <script src="{path-to-assets}/nav.js" data-active="home" data-lang="en" data-root=""></script>
   data-active: home | datasets | prices | crossborder | stablecoins | illicit | validation | coindesk | coingecko | tokenterminal | allium | chainalysis | learn | glossary | faq | about
   data-lang:   en | ko
   data-root:   path from the page to its LANGUAGE root (web/ for en, web/ko/ for ko): "" or "../"
*/
(function () {
  var s = document.currentScript;
  var active = s.getAttribute("data-active") || "";
  var lang = s.getAttribute("data-lang") || "en";
  var root = s.getAttribute("data-root") || "";

  var pages = {
    home: "index.html", datasets: "datasets.html", learn: "learn.html",
    glossary: "glossary.html", faq: "faq.html", about: "about.html",
    coindesk: "sources/coindesk.html", coingecko: "sources/coingecko.html",
    tokenterminal: "sources/tokenterminal.html", allium: "sources/allium.html",
    chainalysis: "sources/chainalysis.html",
    crossborder: "usecases/cross-border-flows.html",
    stablecoins: "usecases/stablecoin-composition.html",
    illicit: "usecases/illicit-exposure.html",
    validation: "usecases/validation.html",
    prices: "prices.html"
  };

  var L = lang === "ko" ? {
    brand: "크립토 데이터 카탈로그", tag: "· 애널리스트 · 이코노미스트용",
    home: "홈", datasets: "데이터셋", sources: "데이터 소스", usecases: "유스케이스", prices: "가격",
    learn: "학습", glossary: "용어집", faq: "FAQ", about: "소개"
  } : {
    brand: "Crypto Data Catalog", tag: "· for analysts & economists",
    home: "Home", datasets: "Datasets", sources: "Sources", usecases: "Use cases", prices: "Prices",
    learn: "Learn", glossary: "Glossary", faq: "FAQ", about: "About"
  };

  var siteRoot = lang === "ko" ? root + "../" : root;
  /* Pages outside the language folders (English only). Paths are from the site root. */
  var apps = { boxa: ["apps/paper171-box-a/index.html"] };
  var here = pages[active] || "index.html";
  var enHref = lang === "en" ? root + here : siteRoot + here;
  var koHref = lang === "ko" ? root + here : siteRoot + "ko/" + here;

  function item(key, label) {
    return '<a class="item' + (active === key ? " active" : "") + '" href="' + root + pages[key] + '">' + label + "</a>";
  }

  var srcKeys = ["coindesk", "coingecko", "tokenterminal", "allium", "chainalysis"];
  var srcLabels = { coindesk: "CoinDesk Data", coingecko: "CoinGecko", tokenterminal: "Token Terminal", allium: "Allium", chainalysis: "Chainalysis" };

  /* Use cases are entry points by research question, not by vendor. Adding one is
     a line in ucKeys plus a label - the nav rebuilds itself on every page. */
  var ucKeys = ["crossborder", "stablecoins", "illicit", "validation", "boxa"];
  var ucLabels = lang === "ko"
    ? { crossborder: "크로스보더 자금 흐름", stablecoins: "스테이블코인 시장 구성", illicit: "불법 & 제재 익스포저", validation: "크로스보더 데이터 검증", boxa: "Box A 대시보드 (EN)" }
    : { crossborder: "Cross-border flows", stablecoins: "Stablecoin composition", illicit: "Illicit & sanctioned exposure", validation: "Cross Border data validation", boxa: "Box A dashboards" };
  /* the source that anchors each use case - drives the dot colour */
  var ucDot = { crossborder: "chainalysis", stablecoins: "chainalysis", illicit: "chainalysis", validation: "chainalysis", boxa: "allium" };

  function dropdown(keys, labels, title, dotFor) {
    var on = keys.indexOf(active) !== -1;
    return '<div class="dropdown">' +
      '<a class="item dd-toggle' + (on ? " active src-" + (dotFor[active] || active) : "") + '" href="#" onclick="event.preventDefault()">' +
        (on ? labels[active] : title) + ' <span class="caret">▾</span></a>' +
      '<div class="dd-menu">' +
        keys.map(function (k) {
          var href = apps[k] ? siteRoot + apps[k][0] : root + pages[k];
          return '<a class="dd-item' + (active === k ? " on" : "") + '" href="' + href + '">' +
            '<span class="sdot sdot-' + (dotFor[k] || k) + '"></span>' + labels[k] + "</a>";
        }).join("") +
      "</div>" +
    "</div>";
  }

  var ucDd = dropdown(ucKeys, ucLabels, L.usecases, ucDot);
  var dd = dropdown(srcKeys, srcLabels, L.sources, {});

  var html =
    '<nav class="top"><div class="nav-inner">' +
      '<a class="brand" href="' + root + 'index.html">' + L.brand + ' <span class="tag">' + L.tag + "</span></a>" +
      item("home", L.home) +
      item("datasets", L.datasets) +
      ucDd +
      dd +
      item("prices", L.prices) +
      item("learn", L.learn) +
      item("glossary", L.glossary) +
      item("faq", L.faq) +
      item("about", L.about) +
      '<span class="lang">' +
        '<a' + (lang === "en" ? ' class="on"' : "") + ' href="' + enHref + '">EN</a>' +
        '<span class="sep">|</span>' +
        '<a' + (lang === "ko" ? ' class="on"' : "") + ' href="' + koHref + '">한국어</a>' +
      "</span>" +
    "</div></nav>";

  s.insertAdjacentHTML("beforebegin", html);
})();
