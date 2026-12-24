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
    before: { title: "入住前", desc: "交通路線 · 入住方式" },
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
    arrivalTitle: "交通路線",
    arrivalIntro: "從鍾路5街站5號出口步行只要1分鐘。",
    steps: [
      {
        title: "從鍾路5街站5號出口出站",
        text: "搭乘地鐵1號線至鍾路5街站，從 **5號出口** 出站。",
        photo: "arrival-01-exit"
      },
      {
        title: "找到建築物入口",
        text: "出口正前方的建築就是我們的住宿。地址：鍾路 224",
        photo: ["arrival-02-entrance", "arrival-02-street"]
      },
      {
        title: "走樓梯到您預訂的樓層",
        text: "Celadon 在 **4樓**，White 在 **5樓**，請走樓梯上樓。\n走到2樓盡頭後，請從右側樓梯上樓。",
        photo: "arrival-03-stairs"
      },
      {
        title: "打開門鎖",
        text: "用手掌輕觸門鎖面板，數字就會亮起。輸入4位數密碼後，按 * 鍵，門就會打開。",
        photo: ["arrival-04-door", "arrival-04-keypad"],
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
          ["行李寄放", "可寄放至 {luggageUntil}"]
        ],
        list: [
          "本館為自助入住，抵達後可直接上樓進房。",
          "退房時：關閉冷氣與暖氣 → 關窗 → 垃圾分類 → 確認門已上鎖",
          "使用過的毛巾請集中放入毛巾籃。"
        ],
        secret: true
      },
      {
        icon: "🔥/❄️",
        title: "暖氣、冷氣",
        steps: [
          { title: "打開客廳牆上的控制器。", photo: "guide-controller" },
          { title: "開機並調整溫度", text: "按下電源鍵，再用 +、− 鍵調整到想要的溫度。" },
          { title: "暖氣與冷氣的切換方法", text: "若想從暖氣切換為冷氣，請打開控制器的前蓋，按下電源鍵右側的「모드」（模式）鍵，切換為「난방」（暖氣）或「냉방」（冷氣）。", photo: "guide-controller-mode" }
        ]
      },
      {
        icon: "🧺",
        title: "洗衣機",
        steps: [
          { title: "放入洗衣精", text: "洗衣精在 4 樓的**鞋櫃內**、5 樓的**洗衣機右側收納櫃**。請倒入標有紅色 V 的格子。", photo: "guide-washer-detergent" },
          { title: "洗衣方法", text: "長按洗衣機正面最右側的電源鍵 2 秒開機，將旋鈕轉到照片中標示 1 的 **「스피드워시」（快速洗衣）**，再長按右側黑色螢幕上的播放鍵（▷||）2 秒，即開始洗衣。", photo: "guide-washer-panel" },
          { title: "烘乾方法", text: "若想使用烘乾功能而不用曬衣架，請在洗衣完成後，將旋鈕轉到上方照片中標示 2 的 **「표준건조」（標準烘乾）**，再長按右側黑色螢幕上的播放鍵（▷||）2 秒，即開始烘乾。" },
          { title: "運轉結束後，請讓洗衣機的門保持打開。" }
        ]
      },
      {
        icon: "♻️",
        title: "垃圾分類",
        list: [
          "**一般垃圾**：放入房內一般垃圾桶（專用垃圾袋）",
          "**廚餘**：瀝乾水分後放入廚餘桶（骨頭、貝殼、茶包屬於一般垃圾）",
          "**（塑膠）、（鐵鋁罐、玻璃）**：倒空並用水沖洗後，請放入回收箱。回收箱在走廊。"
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
          "如住宿人數會超過訂房人數，請告知我們。（最多人數：Celadon 8 人、White 6 人）",
          "如有物品損壞，請立即告知我們。",
          "一般垃圾、塑膠與廚餘，請分別丟入對應的垃圾桶。"
        ]
      },
      {
        icon: "📶",
        title: "Wi-Fi",
        list: [
          "Wi-Fi 名稱與密碼會透過訂房訊息傳送給您。",
          { floor: 4, text: "洗手台旁的開關上方有 Wi-Fi QR 碼。", photo: "guide-wifi-4f-place" },
          { floor: 5, text: "大房間的門旁有 Wi-Fi QR 碼。", photo: "guide-wifi-5f-place" }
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
    intro: "如有任何問題或不便，請透過 **Airbnb 聊天** 傳訊息給我們。",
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
