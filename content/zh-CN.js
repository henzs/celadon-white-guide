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
    before: { title: "入住前", desc: "交通路线 · 入住方式" },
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
    arrivalTitle: "交通路线",
    arrivalIntro: "从钟路5街站5号出口步行仅需1分钟。",
    steps: [
      {
        title: "从钟路5街站5号出口出站",
        text: "乘坐地铁1号线至钟路5街站，从 **5号出口** 出站。",
        photo: "arrival-01-exit"
      },
      {
        title: "找到大楼入口",
        text: "出口正前方的大楼就是我们的住宿。地址：钟路 224",
        photo: ["arrival-02-entrance", "arrival-02-street"]
      },
      {
        title: "走楼梯到您预订的楼层",
        text: "Celadon 在 **4楼**，White 在 **5楼**，请走楼梯上楼。\n走到2楼尽头后，请从右侧楼梯上楼。",
        photo: "arrival-03-stairs"
      },
      {
        title: "打开门锁",
        text: "用手掌轻触门锁面板，数字就会亮起。输入4位数密码后，按 * 键，门就会打开。",
        photo: ["arrival-04-door", "arrival-04-keypad"],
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
          ["行李寄存", "可寄存至 {luggageUntil}"]
        ],
        list: [
          "本店为自助入住，到达后可直接上楼进房。",
          "退房时：关闭空调和暖气 → 关窗 → 垃圾分类 → 确认门已锁好",
          "用过的毛巾请集中放入毛巾篮。"
        ],
        secret: true
      },
      {
        icon: "🔥/❄️",
        title: "暖气、空调",
        steps: [
          { title: "打开客厅墙上的控制器。", photo: "guide-controller" },
          { title: "开机并调节温度", text: "按下电源键，再用 +、− 键调节到想要的温度。" },
          { title: "暖气与冷气的切换方法", text: "如果想从暖气切换为冷气，请打开控制器的前盖，按下电源键右侧的「모드」（模式）键，切换为「난방」（暖气）或「냉방」（冷气）。", photo: "guide-controller-mode" }
        ]
      },
      {
        icon: "🧺",
        title: "洗衣机",
        steps: [
          { title: "放入洗衣液", text: "洗衣液在 4 楼的**鞋柜内**、5 楼的**洗衣机右侧收纳柜**。请倒入标有红色 V 的格子。", photo: "guide-washer-detergent" },
          { title: "洗衣方法", text: "长按洗衣机正面最右侧的电源键 2 秒开机，将旋钮转到照片中标示 1 的 **“스피드워시”（快速洗）**，再长按右侧黑色屏幕上的播放键（▷||）2 秒，即开始洗衣。", photo: "guide-washer-panel" },
          { title: "烘干方法", text: "如果想使用烘干功能而不用晾衣架，请在洗衣完成后，将旋钮转到上方照片中标示 2 的 **“표준건조”（标准烘干）**，再长按右侧黑色屏幕上的播放键（▷||）2 秒，即开始烘干。" },
          { title: "运转结束后，请让洗衣机的门保持打开。" }
        ]
      },
      {
        icon: "♻️",
        title: "垃圾分类",
        list: [
          "**一般垃圾**：放入房内一般垃圾桶（专用垃圾袋）",
          "**厨余垃圾**：沥干水分后放入厨余桶（骨头、贝壳、茶包属于一般垃圾）",
          "**（塑料）、（易拉罐、玻璃）**：倒空并用水冲洗后，请放入回收箱。回收箱在走廊。"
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
          "如住宿人数会超过预订人数，请告知我们。（最多人数：Celadon 8 人、White 6 人）",
          "如有物品损坏，请立即告知我们。",
          "一般垃圾、塑料和厨余垃圾，请分别投入对应的垃圾桶。"
        ]
      },
      {
        icon: "📶",
        title: "Wi-Fi",
        list: [
          "Wi-Fi 名称和密码会通过预订消息发送给您。",
          { floor: 4, text: "洗手台旁的开关上方有 Wi-Fi 二维码。", photo: "guide-wifi-4f-place" },
          { floor: 5, text: "大房间的门旁有 Wi-Fi 二维码。", photo: "guide-wifi-5f-place" }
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
    intro: "如有任何问题或不便，请通过**爱彼迎（Airbnb）聊天**给我们发消息。",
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
