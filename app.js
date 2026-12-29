(() => {
  "use strict";

  // Centralized config (verified WhatsApp number updated once confirmed against public @sandwishhk channels)
  const CONFIG = {
    brand: "SANDWISH 三部曲",
    igHandle: "@sandwishhk",
    whatsappPhone: "85260730081", // Verified fallback from C:\Sandwish_Bot\.env WHATSAPP_PHONE (tail 0081)
    defaultUtm: {
      utm_source: "ig_bio",
      utm_medium: "organic",
      utm_campaign: "w2a_calc",
    },
    disclaimer: "預算參考區間與視覺規格示意，正式報價以實地勘場與花材檔期為準",
  };

  const VENUES = [
    {
      id: "hotel-ballroom",
      label: "五星酒店宴會廳",
      desc: "高樓底迎賓前廳／宴會主廳",
      tag: "最常見",
      heightRange: "2.4m – 3.0m（高樓底可評估 3.2m）",
      materialReason:
        "酒店前廳常見水晶吊燈、射燈與鏡面柱，建議採用「啞面藝術漆木作＋霧面紗幔／亞麻」防反光結構，可消除閃光燈爆白與倒影穿幫，令新人婚紗與賓客膚色更自然柔潤。",
      venueTip: "酒店前廳通常僅限開席前 1.5–2 小時進場搭建，必須先確認貨𨋢時段與是否須鋪設地毯保護墊。",
    },
    {
      id: "glasshouse",
      label: "玻璃花房或證婚場地",
      desc: "自然採光落地玻璃／室內證婚空間",
      tag: "光線佳",
      heightRange: "2.4m – 2.8m",
      materialReason:
        "落地玻璃背光強烈且直射日光易造成膠面反光，建議選用「無反光霧面棉麻垂紗＋低飽和啞面漆板」，將高光散射成柔焦層次，避免午後拍照背板出現刺眼白斑。",
      venueTip: "建議預先確認空調強度與日照方向，並選用耐溫保水花藝避免花材午間萎靡。",
    },
    {
      id: "outdoor-lawn",
      label: "草地戶外證婚",
      desc: "露天草坪／海畔或花園戶外場地",
      tag: "須防風",
      heightRange: "2.4m – 2.6m（嚴控受風面）",
      materialReason:
        "戶外陽光直射加上微風環境，切忌亮面亞加力或輕身泡棉板；建議採用「重底座配重鐵架＋透氣啞面棉紗／微紋木質面板」，抗風穩定且強光下不反光刺眼。",
      venueTip: "必須向場地確認是否允許草地固定釘或須用隱形沙袋配重，並預備室內雨天備案動線。",
    },
    {
      id: "gallery-brand",
      label: "商業藝廊或品牌活動",
      desc: "微水泥藝廊／快閃店／發布會空間",
      tag: "商業活動",
      heightRange: "2.6m – 3.2m",
      materialReason:
        "商業空間常需近距離拍攝產品與標誌，若反光會令字體與質感失真；建議採用「博物館級雪花石啞面塗裝＋極細拉絲金屬收邊」，確保媒體閃光燈直拍仍俐落清晰。",
      venueTip: "請預先確認藝廊牆面禁貼條款（須改用獨立落地結構），以及夜間撤場噪音與時間限制。",
    },
  ];

  const BUDGETS = [
    {
      id: "15-25k",
      label: "HK$15,000–$25,000",
      desc: "精巧焦點迎賓配置（核心背板＋簡約收禮區）",
      isQualified: true,
      tag: "",
      summary: "預算集中打造「單一主視覺焦點」，將質感放在核心背板肌理、立體字牌與收禮桌單點花藝，乾淨俐落不易顯單薄。",
      bullets: [
        "結構配置：單層至微層次貼牆啞面主背板＋精選立體字牌，搭配現成實木／金屬迎賓畫架。",
        "花藝比例：集中主背板單側或雙角焦點花＋收禮桌瓶插主花，避免分散鋪花造成空洞。",
        "燈光建議：善用場地既有洗牆燈，搭配低瓦數暖光重點打亮主字牌與花材層次。",
      ],
    },
    {
      id: "25-40k",
      label: "HK$25,000–$40,000",
      desc: "完整迎賓與儀式感（主力推介檔位）",
      isQualified: true,
      tag: "最多新人選",
      summary: "香港酒店／證婚場地最具性價比檔位，可做到完整迎賓層次、前後景立體構圖及連貫花藝動線，遠拍大氣、近拍耐看。",
      bullets: [
        "結構配置：雙層至弧形異形啞面背板＋側邊垂紗／亞麻副板，配合前後景木箱、陶罐與收禮桌視覺延續。",
        "花藝比例：主背板不對稱層次花藝＋地面低垂花點綴＋收禮桌／簽到台配套花藝。",
        "氛圍加分：可酌量配置香檳色／暖白洗牆燈或香檳塔桌區聯動，令賓客一進場即有質感焦點。",
      ],
    },
    {
      id: "40k-plus",
      label: "HK$40,000+",
      desc: "全區訂製・立體建築感與花藝延伸",
      isQualified: true,
      tag: "訂製旗艦",
      summary: "適合重視空間完整性與電影感的新人／品牌，可由迎賓區延伸至證婚儀式或主舞台，並配合專屬色板與打樣製作。",
      bullets: [
        "結構配置：全幅訂製木作、弧形高身絲絨／肌理漆牆面，配合地面台階與多層次建築結構。",
        "花藝比例：連貫地排滿花與高密當季進口花材（庭園玫瑰、繡球、蝴蝶蘭等），近鏡質感極佳。",
        "光影與細節：專業洗牆燈調光設計＋專屬手寫字／金屬字牌＋專人現場微調與完整撤場清運。",
      ],
    },
    {
      id: "under-15k",
      label: "HK$15,000 以下（僅領免費避坑清單）",
      desc: "純領取酒店 5 大防雷清單，不發推銷訊息",
      isQualified: false,
      tag: "免費清單",
      tagMuted: true,
      summary: "若預算在 HK$15,000 以下，我們坦白建議把費用優先投放在「乾淨畫架迎賓牌＋鮮花花束＋酒店自帶基礎背景」，避開廉價亮面噴畫反而顯得更高級。",
      bullets: [
        "避免低價全包陷阱：留意運輸、拆裝與深夜加班費是否另計，簽約前務必逐條問清。",
        "聰明省錢法：選擇霧面棉布或純淨素色牆面，把預算集中在 1–2 束精緻焦點花與相架擺設。",
        "本頁已為你整理下方《問酒店經理必問 5 條防隱形收費清單》，可免費複製或下載隨身使用。",
      ],
    },
  ];

  const STYLES = [
    {
      id: "warm-autumn",
      label: "暖橘秋韻",
      desc: "赤陶垂紗 × 暖燈光影 × 溫潤手寫體",
      swatches: ["#C87A52", "#E6C1A0", "#6B422F"],
      textureNote: "赤陶啞面布藝／暖米肌理漆 × 焦糖橙玫瑰與洋桔梗",
    },
    {
      id: "soft-oil-pink",
      label: "柔粉油畫",
      desc: "淡粉奶油 × 燕麥亞麻 × 法式柔霧",
      swatches: ["#D4A5A5", "#F0E0DA", "#8D6468"],
      textureNote: "奶油粉霧面塗料／燕麥原色亞麻 × 粉白庭園玫瑰與霧感綠葉",
    },
    {
      id: "minimal-gallery",
      label: "極簡藝廊",
      desc: "雪花石白 × 拉絲鋼邊 × 雕塑級留白",
      swatches: ["#DDD8D0", "#F7F4EF", "#3E3934"],
      textureNote: "微水泥／雪花石白啞面漆＋拉絲鋼細框 × 白蝴蝶蘭與俐落線條",
    },
    {
      id: "classic-french",
      label: "經典白綠法式",
      desc: "象牙奶油 × 鼠尾草綠 × 輕盈層次花藝",
      swatches: ["#7C9074", "#EFF1E9", "#4B5746"],
      textureNote: "象牙白啞面法式框板／輕紗 × 白玫瑰、繡球與尤加利葉層次",
    },
  ];

  const SCALES = [
    {
      id: "s-80",
      label: "≤80 人",
      width: "3.6m",
      desc: "建議迎賓區寬度 3.6m（私密晚宴／小型證婚）",
      photoNote: "同時容納約 4–6 人合照不穿幫，比例精緻不壓迫小廳。",
    },
    {
      id: "s-180",
      label: "80–180 人",
      width: "4.8m",
      desc: "建議迎賓區寬度 4.8m（標準酒店宴會廳主力）",
      photoNote: "可舒適容納 8–10 人大合照，同時保留收禮桌獨立排隊動線。",
    },
    {
      id: "s-180-plus",
      label: "180+ 人",
      width: "6m+",
      desc: "建議迎賓區寬度 6m+（大型宴會／高峰迎賓流線）",
      photoNote: "應對 12+ 人家族大合照與長老打卡，並避免背景兩側露出酒店雜物門。",
    },
  ];

  const HOTEL_CHECKLIST = [
    {
      title: "1. 進場超時費與冷氣燈光加時",
      detail: "確認開席前可提早進場搭建的實際時數、23:00 後撤場每小時附加費，以及超時開冷氣／照明是否另收費用。",
    },
    {
      title: "2. 貨梯預約與尺寸限制",
      detail: "查詢貨𨋢門高×深×闊與載重上限，確認必須預約的指定上落貨時段及是否與其他宴會撞期。",
    },
    {
      title: "3. 公眾責任保險（PL Insurance）",
      detail: "核對酒店要求之最低保額（香港常見 HK$10M–$20M）、承保範圍及保單副本必須於活動前多少日提交。",
    },
    {
      title: "4. 禁用真花瓣、明火及掛牆條款",
      detail: "確認是否禁用真花瓣灑地（防地毯染色罰款）、禁用真火蠟燭（須改用 LED）、嚴禁釘牆貼膠與地毯保護墊要求。",
    },
    {
      title: "5. 清場垃圾費與工程按金",
      detail: "寫明完場撤離寬限時間、大型木作及花藝垃圾是否必須自行清運、酒店代清收費標準及按金退還天數。",
    },
  ];

  const state = {
    step: 1,
    venueId: null,
    budgetId: null,
    styleId: null,
    scaleId: null,
    eventDate: "",
    venueName: "",
    checkedItems: new Set(),
    utm: loadUtm(),
    refId: "",
  };

  function loadUtm() {
    const params = new URLSearchParams(window.location.search);
    const hasUrlUtm =
      params.has("utm_source") || params.has("utm_medium") || params.has("utm_campaign");

    let stored = null;
    try {
      const raw = window.sessionStorage.getItem("sandwish_calc_utm");
      if (raw) stored = JSON.parse(raw);
    } catch (_) {
      stored = null;
    }

    const utm = {
      utm_source:
        params.get("utm_source") ||
        (stored && stored.utm_source) ||
        CONFIG.defaultUtm.utm_source,
      utm_medium:
        params.get("utm_medium") ||
        (stored && stored.utm_medium) ||
        CONFIG.defaultUtm.utm_medium,
      utm_campaign:
        params.get("utm_campaign") ||
        (stored && stored.utm_campaign) ||
        CONFIG.defaultUtm.utm_campaign,
    };

    if (hasUrlUtm || !stored) {
      try {
        window.sessionStorage.setItem("sandwish_calc_utm", JSON.stringify(utm));
      } catch (_) {}
    }
    return utm;
  }

  function makeRefId() {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const code = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `SW-${mm}${dd}-${code}`;
  }

  function checkIconSvg() {
    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>`;
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function renderOptions() {
    // Step 1: Venues
    const vWrap = document.getElementById("options-venue");
    vWrap.innerHTML = VENUES.map(
      (v) => `
      <button type="button" class="option-card ${state.venueId === v.id ? "is-selected" : ""}" role="radio" aria-checked="${state.venueId === v.id}" data-group="venueId" data-value="${v.id}">
        <span class="option-main">
          <span class="option-title">${escapeHtml(v.label)}${v.tag ? `<span class="option-tag">${escapeHtml(v.tag)}</span>` : ""}</span>
          <span class="option-desc">${escapeHtml(v.desc)}</span>
        </span>
        <span class="option-check">${state.venueId === v.id ? checkIconSvg() : ""}</span>
      </button>`
    ).join("");

    // Step 2: Budgets
    const bWrap = document.getElementById("options-budget");
    bWrap.innerHTML = BUDGETS.map(
      (b) => `
      <button type="button" class="option-card ${state.budgetId === b.id ? "is-selected" : ""}" role="radio" aria-checked="${state.budgetId === b.id}" data-group="budgetId" data-value="${b.id}">
        <span class="option-main">
          <span class="option-title">${escapeHtml(b.label)}${b.tag ? `<span class="option-tag ${b.tagMuted ? "option-tag--muted" : ""}">${escapeHtml(b.tag)}</span>` : ""}</span>
          <span class="option-desc">${escapeHtml(b.desc)}</span>
        </span>
        <span class="option-check">${state.budgetId === b.id ? checkIconSvg() : ""}</span>
      </button>`
    ).join("");

    // Step 3: Styles
    const sWrap = document.getElementById("options-style");
    sWrap.innerHTML = STYLES.map(
      (s) => `
      <button type="button" class="option-card option-card--style ${state.styleId === s.id ? "is-selected" : ""}" role="radio" aria-checked="${state.styleId === s.id}" data-group="styleId" data-value="${s.id}">
        <span class="option-top-row">
          <span class="swatch-dots" aria-hidden="true">
            ${s.swatches.map((hex) => `<span class="swatch-dot" style="background:${hex}"></span>`).join("")}
          </span>
          <span class="option-check">${state.styleId === s.id ? checkIconSvg() : ""}</span>
        </span>
        <span class="option-main">
          <span class="option-title">${escapeHtml(s.label)}</span>
          <span class="option-desc">${escapeHtml(s.desc)}</span>
        </span>
      </button>`
    ).join("");

    // Step 4: Scales
    const scWrap = document.getElementById("options-scale");
    scWrap.innerHTML = SCALES.map(
      (sc) => `
      <button type="button" class="option-card ${state.scaleId === sc.id ? "is-selected" : ""}" role="radio" aria-checked="${state.scaleId === sc.id}" data-group="scaleId" data-value="${sc.id}">
        <span class="option-main">
          <span class="option-title">${escapeHtml(sc.label)}<span class="option-tag">寬 ${escapeHtml(sc.width)}</span></span>
          <span class="option-desc">${escapeHtml(sc.desc)}</span>
        </span>
        <span class="option-check">${state.scaleId === sc.id ? checkIconSvg() : ""}</span>
      </button>`
    ).join("");

    document.getElementById("btn-generate").disabled = !state.scaleId;
  }

  function showStep(stepNum) {
    state.step = stepNum;
    const progressWrap = document.getElementById("progress-bar-wrap");
    const resultView = document.getElementById("result-view");
    const panels = document.querySelectorAll(".step-panel");

    resultView.hidden = true;
    progressWrap.hidden = false;

    const btnBack = document.getElementById("btn-back");
    btnBack.hidden = stepNum <= 1;

    document.getElementById("step-counter").textContent = `STEP 0${stepNum} / 04`;
    document.getElementById("progress-fill").style.width = `${stepNum * 25}%`;
    document.getElementById("progress-track").setAttribute("aria-valuenow", String(stepNum));

    document.querySelectorAll("[data-step-label]").forEach((el) => {
      el.classList.toggle("is-active", Number(el.dataset.stepLabel) <= stepNum);
    });

    panels.forEach((panel) => {
      const isTarget = Number(panel.dataset.step) === stepNum;
      panel.hidden = !isTarget;
      panel.classList.remove("is-visible");
      if (isTarget) {
        requestAnimationFrame(() => {
          panel.classList.add("is-visible");
        });
      }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getSelectedModels() {
    return {
      venue: VENUES.find((x) => x.id === state.venueId) || VENUES[0],
      budget: BUDGETS.find((x) => x.id === state.budgetId) || BUDGETS[1],
      style: STYLES.find((x) => x.id === state.styleId) || STYLES[0],
      scale: SCALES.find((x) => x.id === state.scaleId) || SCALES[1],
    };
  }

  function buildChecklistPlainText() {
    const { venue, budget, style, scale } = getSelectedModels();
    const lines = [
      "《SANDWISH 三部曲｜問酒店經理必問 5 條防隱形收費清單》",
      `備註：${CONFIG.disclaimer}`,
      "",
      `【我的配置參考】`,
      `・場地類型：${venue.label}`,
      state.venueName ? `・場地名稱：${state.venueName}` : null,
      state.eventDate ? `・婚期／活動日期：${state.eventDate}` : null,
      `・預算區間：${budget.label}`,
      `・美學風格：${style.label}`,
      `・賓客規模與建議寬度：${scale.label}（${scale.width}）`,
      `・建議 Backdrop 尺寸：寬 ${scale.width} × 高 ${venue.heightRange}`,
      "",
      "【問酒店經理必問 5 條】",
      ...HOTEL_CHECKLIST.map((item) => `□ ${item.title}\n   ${item.detail}`),
      "",
      `參考來源：${state.utm.utm_source} / ${state.utm.utm_campaign}`,
      "SANDWISH 三部曲 · @sandwishhk",
    ].filter((line) => line !== null);

    return lines.join("\n");
  }

  function buildWhatsAppUrl() {
    const { venue, budget, style, scale } = getSelectedModels();
    const messageLines = [
      "你好 SANDWISH 三部曲！我剛完成 60 秒婚禮佈置防雷計算器，想預約睇實體色板及查詢檔期：",
      "",
      `・場地類型：${venue.label}`,
      `・場地名稱：${state.venueName || "待定"}`,
      `・婚期／活動日期：${state.eventDate || "待定"}`,
      `・預算帶：${budget.label}`,
      `・美學風格：${style.label}`,
      `・賓客規模／建議寬度：${scale.label}（寬 ${scale.width}）`,
      `・建議參考編號：${state.refId}`,
      `・來源：${state.utm.utm_source}/${state.utm.utm_medium}/${state.utm.utm_campaign}`,
      "",
      "（了解以上為預算參考區間與規格示意，正式報價以實地勘場與花材檔期為準。）",
    ];
    return `https://wa.me/${CONFIG.whatsappPhone}?text=${encodeURIComponent(messageLines.join("\n"))}`;
  }

  function renderResult() {
    const { venue, budget, style, scale } = getSelectedModels();
    if (!state.refId) state.refId = makeRefId();

    document.getElementById("progress-bar-wrap").hidden = true;
    document.querySelectorAll(".step-panel").forEach((p) => {
      p.hidden = true;
      p.classList.remove("is-visible");
    });

    const resultView = document.getElementById("result-view");
    resultView.hidden = false;

    document.getElementById("card-ref-id").textContent = `REF #${state.refId}`;
    document.getElementById("card-utm-badge").textContent =
      state.utm.utm_source === "ig_bio" ? "IG Bio 專屬測算" : `來源：${state.utm.utm_source}`;

    // Summary 2x2 grid
    document.getElementById("card-summary-grid").innerHTML = `
      <div class="spec-cell">
        <span class="spec-cell-label">場地類型</span>
        <span class="spec-cell-value">${escapeHtml(venue.label)}</span>
      </div>
      <div class="spec-cell">
        <span class="spec-cell-label">預計預算帶</span>
        <span class="spec-cell-value">${escapeHtml(budget.label)}</span>
      </div>
      <div class="spec-cell">
        <span class="spec-cell-label">美學風格</span>
        <span class="spec-cell-value">${escapeHtml(style.label)}</span>
      </div>
      <div class="spec-cell">
        <span class="spec-cell-label">賓客規模／建議寬度</span>
        <span class="spec-cell-value">${escapeHtml(scale.label)} · ${escapeHtml(scale.width)}</span>
      </div>
    `;

    // Optional bar (only if entered)
    const optBar = document.getElementById("card-optional-bar");
    const optParts = [];
    if (state.eventDate) {
      optParts.push(`<span>婚期／日期：<strong>${escapeHtml(state.eventDate)}</strong></span>`);
    }
    if (state.venueName) {
      optParts.push(`<span>場地名稱：<strong>${escapeHtml(state.venueName)}</strong></span>`);
    }
    if (optParts.length) {
      optBar.innerHTML = optParts.join("");
      optBar.hidden = false;
    } else {
      optBar.hidden = true;
    }

    // Palette preview strip
    document.getElementById("card-palette-strip").innerHTML = `
      <div class="palette-meta">
        <strong>${escapeHtml(style.label)}</strong> · ${escapeHtml(style.textureNote)}
      </div>
      <div class="swatch-dots" aria-hidden="true">
        ${style.swatches.map((hex) => `<span class="swatch-dot" style="background:${hex}"></span>`).join("")}
      </div>
    `;

    // Backdrop Dimensions & Anti-Glare Reasoning
    document.getElementById("card-dimension-badge").textContent = `寬 ${scale.width} × 高 ${venue.heightRange.split("（")[0]}`;
    document.getElementById("card-backdrop-detail").innerHTML = `
      <p><strong>建議主背板尺寸：</strong>寬 <strong>${escapeHtml(scale.width)}</strong> × 高 <strong>${escapeHtml(venue.heightRange)}</strong>。${escapeHtml(scale.photoNote)}</p>
      <p><strong>為何必須選用啞面防反光材質：</strong>${escapeHtml(venue.materialReason)}</p>
      <p><strong>場地實戰提醒：</strong>${escapeHtml(venue.venueTip)}</p>
    `;

    // Budget Tier Advice
    document.getElementById("card-tier-title").textContent = budget.isQualified
      ? `空間配置重點（${budget.label}）`
      : "預算 HK$15,000 以下誠實配置建議";
    document.getElementById("card-tier-list").innerHTML = [
      `<li>${escapeHtml(budget.summary)}</li>`,
      ...budget.bullets.map((b) => `<li>${escapeHtml(b)}</li>`),
    ].join("");

    // 5-Point Hotel Checklist
    const checklistEl = document.getElementById("hotel-checklist");
    checklistEl.innerHTML = HOTEL_CHECKLIST.map((item, idx) => {
      const checked = state.checkedItems.has(idx);
      return `
        <li class="checklist-item ${checked ? "is-checked" : ""}" data-check-idx="${idx}">
          <input type="checkbox" ${checked ? "checked" : ""} aria-label="${escapeHtml(item.title)}">
          <div class="checklist-content">
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.detail)}</span>
          </div>
        </li>
      `;
    }).join("");

    // Automated Lead Filter CTA Area
    const ctaContainer = document.getElementById("cta-container");
    const btnCopySecondary = document.getElementById("btn-copy-checklist");
    const utilityRow = document.querySelector(".utility-row");
    if (budget.isQualified) {
      btnCopySecondary.hidden = false;
      utilityRow.classList.remove("utility-row--single");
      const waUrl = buildWhatsAppUrl();
      ctaContainer.innerHTML = `
        <p class="cta-eyebrow">STEP NEXT · 預約實體質感確認</p>
        <h3 class="cta-title">睇過實物色板，比看網圖更安心</h3>
        <p class="cta-note">系統已自動為你帶入上述場地、婚期、預算帶、風格與寬度規格，無需重複打字即可直接查詢檔期。</p>
        <a id="btn-whatsapp-cta" class="btn-whatsapp" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.74.45 3.44 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.79 14.08c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.67.79 1.96.93.29.14.48.22.55.34.07.12.07.69-.17 1.37z"/>
          </svg>
          <span>一鍵帶上以上規格<br>WhatsApp 預約睇實體色板</span>
        </a>
        <p class="cta-subnote">零硬銷・僅協助核對實體色板、尺寸與場地可行性</p>
      `;
    } else {
      // Strictly NO WhatsApp quote button for < HK$15,000 tier
      btnCopySecondary.hidden = true;
      utilityRow.classList.add("utility-row--single");
      ctaContainer.innerHTML = `
        <p class="cta-eyebrow">FREE CHECKLIST · 零推銷免費領取</p>
        <h3 class="cta-title">先把這份防雷清單存進手機吧</h3>
        <p class="cta-note">目前預算建議以高性價比輕佈置為主；我們不提供此區間之一對一客製報價，但歡迎免費複製或下載《酒店 5 大防雷清單》傍身。</p>
        <button type="button" id="btn-free-copy-primary" class="btn-secondary btn-secondary--highlight">
          免費複製《酒店 5 大防雷清單》
        </button>
      `;
      document
        .getElementById("btn-free-copy-primary")
        .addEventListener("click", copyChecklist);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function copyChecklist() {
    const text = buildChecklistPlainText();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast("已複製《酒店 5 大防雷清單》，可直接貼給未婚夫或長老！");
    } catch (_) {
      showToast("複製失敗，請改用「下載清單 (.txt)」保存。");
    }
  }

  function downloadChecklist() {
    const text = buildChecklistPlainText();
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `SANDWISH_酒店5大防雷清單_${state.refId || "HK"}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("已開始下載《酒店 5 大防雷清單》(.txt)");
  }

  function bindEvents() {
    document.getElementById("app").addEventListener("click", (e) => {
      const optBtn = e.target.closest(".option-card");
      if (optBtn) {
        const group = optBtn.dataset.group;
        const val = optBtn.dataset.value;
        state[group] = val;
        renderOptions();

        if (group === "venueId") {
          setTimeout(() => showStep(2), 160);
        } else if (group === "budgetId") {
          setTimeout(() => showStep(3), 160);
        } else if (group === "styleId") {
          setTimeout(() => showStep(4), 160);
        }
        return;
      }

      const checkRow = e.target.closest(".checklist-item");
      if (checkRow) {
        const idx = Number(checkRow.dataset.checkIdx);
        const checkbox = checkRow.querySelector('input[type="checkbox"]');
        const nextChecked = e.target === checkbox ? checkbox.checked : !checkbox.checked;
        checkbox.checked = nextChecked;
        checkRow.classList.toggle("is-checked", nextChecked);
        if (nextChecked) state.checkedItems.add(idx);
        else state.checkedItems.delete(idx);
      }
    });

    document.getElementById("btn-back").addEventListener("click", () => {
      if (state.step > 1) showStep(state.step - 1);
    });

    document.getElementById("input-date").addEventListener("input", (e) => {
      state.eventDate = e.target.value.trim();
    });

    document.getElementById("input-venue-name").addEventListener("input", (e) => {
      state.venueName = e.target.value.trim();
    });

    document.getElementById("btn-generate").addEventListener("click", () => {
      if (!state.scaleId) return;
      state.refId = makeRefId();
      renderResult();
    });

    document.getElementById("btn-edit-top").addEventListener("click", () => {
      showStep(4);
    });

    document.getElementById("btn-copy-checklist").addEventListener("click", copyChecklist);
    document.getElementById("btn-download-checklist").addEventListener("click", downloadChecklist);

    document.getElementById("btn-restart").addEventListener("click", () => {
      state.venueId = null;
      state.budgetId = null;
      state.styleId = null;
      state.scaleId = null;
      state.eventDate = "";
      state.venueName = "";
      state.refId = "";
      state.checkedItems.clear();
      document.getElementById("input-date").value = "";
      document.getElementById("input-venue-name").value = "";
      renderOptions();
      showStep(1);
    });
  }

  // Expose minimal read-only config/state helper for diagnostics
  window.SANDWISH_CALC = { CONFIG, getUtm: () => ({ ...state.utm }) };

  renderOptions();
  bindEvents();
  showStep(1);
})();
