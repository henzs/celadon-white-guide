/* =========================================================
   ★ 繁體中文 (대만·홍콩 — 기본 언어)
   · 구조는 ko.js 와 같습니다. 따옴표 안 글자만 바꾸세요.
   · [입력 필요: …] 는 사장님 확인용 표시라 일부러 한국어로 두었습니다.
   ========================================================= */
window.LANG = window.LANG || {};
window.LANG["zh-TW"] = {

  langName: "繁體中文",

  ui: {
    tabs: { home: "首頁", guide: "入住指南", market: "周邊", contact: "聯絡我們" },
    secretNote: "密碼請查看您的訂房訊息",
    copied: "已複製",
    tapToCopy: "點擊複製 ID",
    openGoogle: "Google 地圖",
    openNaver: "Naver 地圖",
    walk: "步行約 {n} 分鐘",
    samplePhoto: "示意照片",
    photoCredits: "照片來源",
    photoCropped: "所有照片皆裁切為正方形。",
    all: "全部",
    close: "關閉",
    today: "今天",
    tomorrow: "明天",
    weatherNow: "現在",
    weatherPlace: "鍾路",
    weatherError: "無法載入天氣資訊，請確認網路連線。",
    weather: { clear: "晴", partly: "晴時多雲", cloudy: "陰", fog: "霧", rain: "雨", snow: "雪", storm: "雷雨" }
  },

  floors: {
    "4": "4F 青瓷 Celadon",
    "5": "5F 白瓷 White"
  },

  start: {
    tagline: "廣藏市場旁，整層獨享的首爾之家",
    chooseMode: "您現在的狀況是？",
    before: { title: "入住前", desc: "房型介紹 · 交通路線 · 入住方式" },
    during: { title: "入住中", desc: "家電使用 · 住宿守則 · 聯絡方式" }
  },

  rooms: {
    title: "房型介紹",
    intro: "每組客人獨享一整層樓。請確認您預訂的樓層。",
    list: [
      {
        name: "青瓷 Celadon · 4樓",
        facts: ["3 間房", "4 張床", "2 間浴室", "最多 8 人"],
        desc: "我們最寬敞的空間——整個 4 樓都屬於您，有寬敞的客廳和大餐桌，最適合家庭與朋友結伴旅行。",
        photos: ["room-4f-01", "room-4f-02", "room-4f-03"]
      },
      {
        name: "白瓷 White · 5樓",
        facts: ["2 間房", "3 張床", "2 間浴室", "最多 6 人"],
        desc: "寧靜的 5 樓整層，由您獨享。",
        highlight: "🌿 戶外設有寬敞陽台與桌椅，早晨喝咖啡、晚上小酌都很愜意。",
        photos: ["room-5f-01", "room-5f-02", "room-5f-03"]
      }
    ]
  },

  home: {
    bandTitle: "歡迎來到 CELADON · WHITE",
    bandText: "鍾路5街站5號出口正前方、廣藏市場旁。一組客人獨享一整層。",
    arrivalTitle: "交通路線",
    arrivalIntro: "從鍾路5街站5號出口步行只要1分鐘。",
    steps: [
      {
        title: "從鍾路5街站5號出口出站",
        text: "搭乘地鐵1號線至鍾路5街站，從 **5號出口** 出站。\n[입력 필요: 출구에서 보이는 표지물 (예: 오른쪽에 ○○ 가게)]",
        photo: "arrival-01-exit"
      },
      {
        title: "找到建築物入口",
        text: "出口正前方的建築就是我們的住宿。地址：鍾路 224\n[입력 필요: 건물 입구 위치·간판 설명]",
        photo: "arrival-02-entrance"
      },
      {
        title: "搭電梯到您預訂的樓層",
        text: "Celadon 請按 **4樓** · White 請按 **5樓**\n[입력 필요: 엘리베이터 위치 (예: 입구 들어와 왼쪽)]",
        photo: "arrival-03-elevator"
      },
      {
        title: "打開門鎖",
        text: "用手掌輕觸門鎖面板，數字就會亮起。輸入密碼後，按 * 或 # 完成。\n[입력 필요: 도어락 사용 순서 확인]",
        photo: "arrival-04-doorlock",
        secret: true
      }
    ],
    weatherTitle: "今日首爾天氣",
    quickTitle: "常用資訊",
    quick: [
      "退房時間：**{checkoutTime}**",
      "安靜時段：**{quietHours}**",
      "Wi-Fi 名稱與密碼請查看訂房訊息",
      "有任何問題，請在「聯絡我們」分頁隨時詢問"
    ]
  },

  guide: {
    title: "入住指南",
    intro: "點選項目即可查看詳細內容。",
    sections: [
      {
        icon: "🗝",
        title: "入住 · 退房",
        info: [
          ["入住", "{checkinTime} 之後"],
          ["退房", "{checkoutTime} 之前"],
          ["行李寄放", "{luggageUntil}"],
          ["延遲退房", "{lateCheckoutFee} · 請事先詢問"]
        ],
        list: [
          "本館為自助入住，抵達後可直接上樓進房。",
          "退房時：關閉冷氣與暖氣 → 關窗 → 垃圾分類 → 確認門已上鎖",
          "使用過的毛巾請集中放在 [입력 필요: 수건 두는 곳]。",
          "若有領取鑰匙或卡片，請放回 [입력 필요: 반납 위치]。"
        ],
        secret: true
      },
      {
        icon: "🔥",
        title: "暖氣 · 熱水（鍋爐）",
        steps: [
          { floor: 4, title: "控制器位置", text: "[입력 필요: 4층 보일러 조절기 위치]", photo: "guide-boiler-4f" },
          { floor: 5, title: "控制器位置", text: "[입력 필요: 5층 보일러 조절기 위치]", photo: "guide-boiler-5f" },
          { title: "開啟暖氣", text: "按下電源鍵，用 ▲▼ 調整溫度。地板變暖約需 20～30 分鐘。\n[입력 필요: 실제 버튼 이름 확인]" },
          { title: "外出時", text: "按下「外出」鍵，可防止水管結凍並節省能源。" }
        ],
        note: "沒有熱水時，請先確認鍋爐電源是否開啟。"
      },
      {
        icon: "❄️",
        title: "冷氣",
        steps: [
          { floor: 4, title: "遙控器位置", text: "[입력 필요: 4층 에어컨 리모컨 위치]", photo: "guide-aircon-4f" },
          { floor: 5, title: "遙控器位置", text: "[입력 필요: 5층 에어컨 리모컨 위치]", photo: "guide-aircon-5f" },
          { title: "開 · 關", text: "按下遙控器電源鍵。可用「模式」切換冷氣／暖氣。\n[입력 필요: 실제 버튼 이름 확인]" },
          { title: "建議溫度", text: "夏季 24～26℃ · 冬季 20～22℃" }
        ],
        note: "開著窗戶時冷氣效果會變差。外出時請關閉。"
      },
      {
        icon: "🧺",
        title: "洗衣機",
        steps: [
          { floor: 4, title: "洗衣機位置", text: "[입력 필요: 4층 세탁기 위치]", photo: "guide-washer-4f" },
          { floor: 5, title: "洗衣機位置", text: "[입력 필요: 5층 세탁기 위치]", photo: "guide-washer-5f" },
          { title: "放入洗衣精", text: "洗衣精放在 [입력 필요: 세제 위치]。每次請勿超過一杯。" },
          { title: "開始洗衣", text: "電源 →「標準」行程 → 開始。約需 1 小時。\n[입력 필요: 실제 버튼 이름 확인]" },
          { title: "烘乾", text: "[입력 필요: 건조기 유무 / 빨래 건조대 위치]" }
        ]
      },
      {
        icon: "♻️",
        title: "垃圾分類",
        list: [
          "**一般垃圾**：放入房內一般垃圾桶（專用垃圾袋）",
          "**廚餘**：瀝乾水分後放入廚餘桶（骨頭、貝殼、茶包屬於一般垃圾）",
          "**塑膠 · 鐵鋁罐 · 玻璃瓶**：倒空、沖洗後放入回收箱",
          "**紙類 · 紙箱**：壓平後另外放置",
          "退房時請將垃圾放在 [입력 필요: 쓰레기를 두는 장소]"
        ],
        photo: "guide-trash-room",
        note: "韓國的垃圾分類規定很嚴格，感謝您的配合 🙏"
      },
      {
        icon: "📜",
        title: "住宿守則",
        list: [
          "室內、陽台及樓梯間 **全面禁菸**（包含電子菸）。",
          "**{quietHours}** 請保持安靜，以免打擾鄰居。",
          "訂房人數以外的訪客不得進入（最多人數：Celadon 8 人 · White 6 人）。",
          "禁止舉辦派對、拍攝或活動。",
          "寵物：[입력 필요: 반려동물 가능 여부]",
          "如有物品損壞，請立即告訴我們，我們會一起處理。",
          "外出時請關好窗戶，並確認門已上鎖。"
        ]
      },
      {
        icon: "📶",
        title: "Wi-Fi",
        list: [
          "Wi-Fi 名稱與密碼會透過訂房訊息傳送給您。",
          "無法連線時，請關閉路由器電源，1 分鐘後再開啟。[입력 필요: 공유기 위치]"
        ],
        secret: true
      }
    ]
  },

  market: {
    title: "周邊美食 · 景點",
    intro: "所有時間皆以 **鍾路5街站** 為起點。🚶 步行 · 🚇 搭地鐵（地鐵時間含候車）",
    categories: { food: "美食", sights: "景點", cafe: "咖啡廳", shop: "購物", store: "便利商店", airport: "前往機場" },
    tip: "💡 部分攤販只收現金。美食街每天約 9:00–23:00；一般商店週一至週六 9:00–18:00；古著商場週一至週六 10:00–19:00（週日公休）。各店時間可能不同。所需時間僅供參考。"
  },

  contact: {
    title: "聯絡我們",
    intro: "有任何問題或不便之處，歡迎隨時聯絡我們。",
    line: "用 LINE 詢問",
    wechat: "用 WeChat 詢問",
    whatsapp: "用 WhatsApp 詢問",
    phone: "撥打電話",
    hours: "回覆時間：[입력 필요: 예) 09:00 – 22:00]  ·  緊急狀況請隨時來電。",
    qrTitle: "掃描 QR Code 加好友",
    taxiTitle: "計程車卡",
    taxiDesc: "請將此畫面出示給計程車司機",
    taxiOpen: "放大給司機看",
    copyAddress: "複製地址",
    emergencyTitle: "緊急電話",
    emergency: [
      { number: "112", label: "警察" },
      { number: "119", label: "火警 · 救護" },
      { number: "1330", label: "觀光諮詢（多語）" }
    ]
  }
};
