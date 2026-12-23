/* =========================================================
   ★ 简体中文 (중국 본토)
   · 구조는 ko.js 와 같습니다. 따옴표 안 글자만 바꾸세요.
   · [입력 필요: …] 는 사장님 확인용 표시라 일부러 한국어로 두었습니다.
   ========================================================= */
window.LANG = window.LANG || {};
window.LANG["zh-CN"] = {

  langName: "简体中文",

  ui: {
    tabs: { home: "首页", guide: "入住指南", market: "周边", contact: "联系我们" },
    secretNote: "密码请查看您的预订消息",
    copied: "已复制",
    tapToCopy: "点击复制 ID",
    openGoogle: "Google 地图",
    openNaver: "Naver 地图",
    walk: "步行约 {n} 分钟",
    samplePhoto: "示意照片",
    photoCredits: "照片来源",
    photoCropped: "所有照片均裁剪为正方形。",
    all: "全部",
    close: "关闭",
    today: "今天",
    tomorrow: "明天",
    weatherNow: "现在",
    weatherPlace: "钟路",
    weatherError: "无法加载天气信息，请检查网络连接。",
    weather: { clear: "晴", partly: "多云", cloudy: "阴", fog: "雾", rain: "雨", snow: "雪", storm: "雷雨" }
  },

  floors: {
    "4": "4F 青瓷 Celadon",
    "5": "5F 白瓷 White"
  },

  start: {
    tagline: "广藏市场旁，整层独享的首尔之家",
    chooseMode: "您现在的情况是？",
    before: { title: "入住前", desc: "房型介绍 · 交通路线 · 入住方式" },
    during: { title: "入住中", desc: "电器使用 · 住宿守则 · 联系方式" }
  },

  rooms: {
    title: "房型介绍",
    intro: "每组客人独享一整层楼。请确认您预订的楼层。",
    list: [
      {
        name: "青瓷 Celadon · 4楼",
        facts: ["3 间房", "4 张床", "2 间浴室", "最多 8 人"],
        desc: "我们最宽敞的空间——整个 4 楼都属于您，有宽敞的客厅和大餐桌，最适合家庭与朋友结伴旅行。",
        photos: ["room-4f-01", "room-4f-02", "room-4f-03"]
      },
      {
        name: "白瓷 White · 5楼",
        facts: ["2 间房", "3 张床", "2 间浴室", "最多 6 人"],
        desc: "宁静的 5 楼整层，由您独享。",
        highlight: "🌿 户外设有宽敞阳台与桌椅，早晨喝咖啡、晚上小酌都很惬意。",
        photos: ["room-5f-01", "room-5f-02", "room-5f-03"]
      }
    ]
  },

  home: {
    bandTitle: "欢迎来到 CELADON · WHITE",
    bandText: "钟路5街站5号出口正前方、广藏市场旁。一组客人独享一整层。",
    arrivalTitle: "交通路线",
    arrivalIntro: "从钟路5街站5号出口步行仅需1分钟。",
    steps: [
      {
        title: "从钟路5街站5号出口出站",
        text: "乘坐地铁1号线至钟路5街站，从 **5号出口** 出站。\n[입력 필요: 출구에서 보이는 표지물 (예: 오른쪽에 ○○ 가게)]",
        photo: "arrival-01-exit"
      },
      {
        title: "找到大楼入口",
        text: "出口正前方的大楼就是我们的住宿。地址：钟路 224\n[입력 필요: 건물 입구 위치·간판 설명]",
        photo: "arrival-02-entrance"
      },
      {
        title: "乘电梯到您预订的楼层",
        text: "Celadon 请按 **4楼** · White 请按 **5楼**\n[입력 필요: 엘리베이터 위치 (예: 입구 들어와 왼쪽)]",
        photo: "arrival-03-elevator"
      },
      {
        title: "打开门锁",
        text: "用手掌轻触门锁面板，数字就会亮起。输入密码后，按 * 或 # 完成。\n[입력 필요: 도어락 사용 순서 확인]",
        photo: "arrival-04-doorlock",
        secret: true
      }
    ],
    weatherTitle: "今日首尔天气",
    quickTitle: "常用信息",
    quick: [
      "退房时间：**{checkoutTime}**",
      "安静时段：**{quietHours}**",
      "Wi-Fi 名称和密码请查看预订消息",
      "有任何问题，请在「联系我们」页面随时咨询"
    ]
  },

  guide: {
    title: "入住指南",
    intro: "点击项目即可查看详细内容。",
    sections: [
      {
        icon: "🗝",
        title: "入住 · 退房",
        info: [
          ["入住", "{checkinTime} 之后"],
          ["退房", "{checkoutTime} 之前"],
          ["行李寄存", "{luggageUntil}"],
          ["延迟退房", "{lateCheckoutFee} · 请提前咨询"]
        ],
        list: [
          "本店为自助入住，到达后可直接上楼进房。",
          "退房时：关闭空调和暖气 → 关窗 → 垃圾分类 → 确认门已锁好",
          "用过的毛巾请集中放在 [입력 필요: 수건 두는 곳]。",
          "如领取了钥匙或卡片，请放回 [입력 필요: 반납 위치]。"
        ],
        secret: true
      },
      {
        icon: "🔥",
        title: "暖气 · 热水（锅炉）",
        steps: [
          { floor: 4, title: "控制器位置", text: "[입력 필요: 4층 보일러 조절기 위치]", photo: "guide-boiler-4f" },
          { floor: 5, title: "控制器位置", text: "[입력 필요: 5층 보일러 조절기 위치]", photo: "guide-boiler-5f" },
          { title: "开启暖气", text: "按下电源键，用 ▲▼ 调节温度。地板变暖约需 20～30 分钟。\n[입력 필요: 실제 버튼 이름 확인]" },
          { title: "外出时", text: "按下「外出」键，可防止水管结冰并节约能源。" }
        ],
        note: "没有热水时，请先确认锅炉电源是否打开。"
      },
      {
        icon: "❄️",
        title: "空调",
        steps: [
          { floor: 4, title: "遥控器位置", text: "[입력 필요: 4층 에어컨 리모컨 위치]", photo: "guide-aircon-4f" },
          { floor: 5, title: "遥控器位置", text: "[입력 필요: 5층 에어컨 리모컨 위치]", photo: "guide-aircon-5f" },
          { title: "开 · 关", text: "按下遥控器电源键。可用「模式」切换制冷／制热。\n[입력 필요: 실제 버튼 이름 확인]" },
          { title: "建议温度", text: "夏季 24～26℃ · 冬季 20～22℃" }
        ],
        note: "开着窗户时空调效果会变差。外出时请关闭。"
      },
      {
        icon: "🧺",
        title: "洗衣机",
        steps: [
          { floor: 4, title: "洗衣机位置", text: "[입력 필요: 4층 세탁기 위치]", photo: "guide-washer-4f" },
          { floor: 5, title: "洗衣机位置", text: "[입력 필요: 5층 세탁기 위치]", photo: "guide-washer-5f" },
          { title: "放入洗衣液", text: "洗衣液放在 [입력 필요: 세제 위치]。每次请勿超过一杯。" },
          { title: "开始洗衣", text: "电源 →「标准」程序 → 开始。约需 1 小时。\n[입력 필요: 실제 버튼 이름 확인]" },
          { title: "烘干", text: "[입력 필요: 건조기 유무 / 빨래 건조대 위치]" }
        ]
      },
      {
        icon: "♻️",
        title: "垃圾分类",
        list: [
          "**一般垃圾**：放入房内一般垃圾桶（专用垃圾袋）",
          "**厨余垃圾**：沥干水分后放入厨余桶（骨头、贝壳、茶包属于一般垃圾）",
          "**塑料 · 易拉罐 · 玻璃瓶**：倒空、冲洗后放入回收箱",
          "**纸类 · 纸箱**：压平后另外放置",
          "退房时请将垃圾放在 [입력 필요: 쓰레기를 두는 장소]"
        ],
        photo: "guide-trash-room",
        note: "韩国的垃圾分类规定很严格，感谢您的配合 🙏"
      },
      {
        icon: "📜",
        title: "住宿守则",
        list: [
          "室内、阳台及楼梯间 **全面禁烟**（包括电子烟）。",
          "**{quietHours}** 请保持安静，以免打扰邻居。",
          "预订人数以外的访客不得进入（最多人数：Celadon 8 人 · White 6 人）。",
          "禁止举办派对、拍摄或活动。",
          "宠物：[입력 필요: 반려동물 가능 여부]",
          "如有物品损坏，请立即告诉我们，我们会一起处理。",
          "外出时请关好窗户，并确认门已锁好。"
        ]
      },
      {
        icon: "📶",
        title: "Wi-Fi",
        list: [
          "Wi-Fi 名称和密码会通过预订消息发送给您。",
          "无法连接时，请关闭路由器电源，1 分钟后再打开。[입력 필요: 공유기 위치]"
        ],
        secret: true
      }
    ]
  },

  market: {
    title: "周边美食 · 景点",
    intro: "所有时间均以 **钟路5街站** 为起点。🚶 步行 · 🚇 乘地铁（地铁时间含候车）",
    categories: { food: "美食", sights: "景点", cafe: "咖啡馆", shop: "购物", store: "便利店", airport: "前往机场" },
    tip: "💡 部分摊位只收现金。美食街每天约 9:00–23:00；一般商店周一至周六 9:00–18:00；古着商场周一至周六 10:00–19:00（周日休息）。各店时间可能不同。所需时间仅供参考。\n📍 使用中国手机卡漫游时 Google 地图可能无法打开，请使用 Naver 地图。"
  },

  contact: {
    title: "联系我们",
    intro: "有任何问题或不便之处，欢迎随时联系我们。",
    line: "用 LINE 咨询",
    wechat: "用微信咨询",
    whatsapp: "用 WhatsApp 咨询",
    phone: "拨打电话",
    hours: "回复时间：[입력 필요: 예) 09:00 – 22:00]  ·  紧急情况请随时来电。",
    qrTitle: "扫描二维码加好友",
    taxiTitle: "出租车卡",
    taxiDesc: "请将此页面出示给出租车司机",
    taxiOpen: "放大给司机看",
    copyAddress: "复制地址",
    emergencyTitle: "紧急电话",
    emergency: [
      { number: "112", label: "警察" },
      { number: "119", label: "火警 · 急救" },
      { number: "1330", label: "旅游咨询（多语言）" }
    ]
  }
};
