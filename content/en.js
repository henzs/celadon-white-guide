/* =========================================================
   ★ English  (번역본 — 구조는 ko.js 와 같습니다. 따옴표 안 글자만 바꾸세요)
   · [입력 필요: …] 는 사장님 확인용 표시라 일부러 한국어로 두었습니다.
     내용이 정해지면 영어 문장으로 바꿔 주세요.
   ========================================================= */
window.LANG = window.LANG || {};
window.LANG["en"] = {

  langName: "English",

  ui: {
    tabs: { home: "Home", guide: "Guide", market: "Nearby", contact: "Contact" },
    secretNote: "Please find the passcode in your booking message",
    copied: "Copied",
    tapToCopy: "Tap to copy ID",
    openGoogle: "Google Maps",
    openNaver: "Naver Map",
    walk: "About {n} min walk",
    samplePhoto: "Sample photo",
    photoCredits: "Photo credits",
    photoCropped: "All photos were cropped to a square.",
    all: "All",
    close: "Close",
    today: "Today",
    tomorrow: "Tomorrow",
    weatherNow: "Now",
    weatherPlace: "Jongno",
    weatherError: "Couldn't load the weather. Please check your connection.",
    weather: { clear: "Clear", partly: "Partly cloudy", cloudy: "Cloudy", fog: "Fog", rain: "Rain", snow: "Snow", storm: "Thunderstorm" }
  },

  floors: {
    "4": "4F Celadon",
    "5": "5F White"
  },

  start: {
    tagline: "A whole floor to yourselves, next to Gwangjang Market",
    chooseMode: "Where are you now?",
    before: { title: "Before check-in", desc: "Rooms · Directions · How to check in" },
    during: { title: "During my stay", desc: "Appliances · House rules · Contact" }
  },

  rooms: {
    title: "Your Rooms",
    intro: "Each group has an entire floor to itself. Please check which floor you booked.",
    list: [
      {
        name: "Celadon · 4th floor",
        facts: ["3 rooms", "4 beds", "2 bathrooms", "Up to 8 guests"],
        desc: "Our largest space — the whole 4th floor is yours, with a spacious living room and a big dining table. Perfect for families and groups of friends.",
        photos: ["room-4f-01", "room-4f-02", "room-4f-03"]
      },
      {
        name: "White · 5th floor",
        facts: ["2 rooms", "3 beds", "2 bathrooms", "Up to 6 guests"],
        desc: "A calm, private 5th floor all to yourselves.",
        highlight: "🌿 A large outdoor balcony with a table — great for morning coffee or an evening drink.",
        photos: ["room-5f-01", "room-5f-02", "room-5f-03"]
      }
    ]
  },

  home: {
    bandTitle: "Welcome to CELADON · WHITE",
    bandText: "Right outside Exit 5 of Jongno 5-ga Station, next to Gwangjang Market. One group, one whole floor.",
    arrivalTitle: "Getting here",
    arrivalIntro: "Just a 1-minute walk from Exit 5 of Jongno 5-ga Station.",
    steps: [
      {
        title: "Come out of Exit 5, Jongno 5-ga Station",
        text: "Take Subway Line 1 to Jongno 5-ga Station and leave through **Exit 5**.\n[입력 필요: 출구에서 보이는 표지물 (예: 오른쪽에 ○○ 가게)]",
        photo: "arrival-01-exit"
      },
      {
        title: "Find the building entrance",
        text: "Our building is right in front of the exit. Address: 224 Jong-ro\n[입력 필요: 건물 입구 위치·간판 설명]",
        photo: "arrival-02-entrance"
      },
      {
        title: "Take the elevator to your floor",
        text: "Celadon: press **4** · White: press **5**\n[입력 필요: 엘리베이터 위치 (예: 입구 들어와 왼쪽)]",
        photo: "arrival-03-elevator"
      },
      {
        title: "Open the door lock",
        text: "Touch the keypad with your palm to light up the numbers. Enter the passcode, then press * or # to finish.\n[입력 필요: 도어락 사용 순서 확인]",
        photo: "arrival-04-doorlock",
        secret: true
      }
    ],
    weatherTitle: "Seoul weather today",
    quickTitle: "Quick info",
    quick: [
      "Check-out: **{checkoutTime}**",
      "Quiet hours: **{quietHours}**",
      "Wi-Fi name and password are in your booking message",
      "Questions? Reach us anytime in the 'Contact' tab"
    ]
  },

  guide: {
    title: "House guide",
    intro: "Tap a topic to see the details.",
    sections: [
      {
        icon: "🗝",
        title: "Check-in · Check-out",
        info: [
          ["Check-in", "From {checkinTime}"],
          ["Check-out", "By {checkoutTime}"],
          ["Luggage storage", "{luggageUntil}"],
          ["Late check-out", "{lateCheckoutFee} · Please ask in advance"]
        ],
        list: [
          "Self check-in. Head straight up to your floor when you arrive.",
          "Before you leave: turn off the A/C and heating → close the windows → sort your trash → make sure the door is locked",
          "Please leave used towels at [입력 필요: 수건 두는 곳].",
          "If you received a key or card, please leave it at [입력 필요: 반납 위치]."
        ],
        secret: true
      },
      {
        icon: "🔥",
        title: "Heating & hot water (boiler)",
        steps: [
          { floor: 4, title: "Where the controller is", text: "[입력 필요: 4층 보일러 조절기 위치]", photo: "guide-boiler-4f" },
          { floor: 5, title: "Where the controller is", text: "[입력 필요: 5층 보일러 조절기 위치]", photo: "guide-boiler-5f" },
          { title: "Turn on the heating", text: "Press the power button and set the temperature with ▲▼. The floor takes 20–30 minutes to warm up.\n[입력 필요: 실제 버튼 이름 확인]" },
          { title: "When you go out", text: "Press the 'Away' button to keep the pipes from freezing and save energy." }
        ],
        note: "No hot water? First check that the boiler is switched on."
      },
      {
        icon: "❄️",
        title: "Air conditioner",
        steps: [
          { floor: 4, title: "Where the remote is", text: "[입력 필요: 4층 에어컨 리모컨 위치]", photo: "guide-aircon-4f" },
          { floor: 5, title: "Where the remote is", text: "[입력 필요: 5층 에어컨 리모컨 위치]", photo: "guide-aircon-5f" },
          { title: "On · Off", text: "Press the power button on the remote. Use 'Mode' to switch between cooling and heating.\n[입력 필요: 실제 버튼 이름 확인]" },
          { title: "Recommended temperature", text: "Summer 24–26℃ · Winter 20–22℃" }
        ],
        note: "The A/C won't work well with the windows open. Please turn it off when you go out."
      },
      {
        icon: "🧺",
        title: "Washing machine",
        steps: [
          { floor: 4, title: "Where it is", text: "[입력 필요: 4층 세탁기 위치]", photo: "guide-washer-4f" },
          { floor: 5, title: "Where it is", text: "[입력 필요: 5층 세탁기 위치]", photo: "guide-washer-5f" },
          { title: "Add detergent", text: "Detergent is at [입력 필요: 세제 위치]. Please use no more than one cup per load." },
          { title: "Start washing", text: "Power → 'Standard' course → Start. Takes about 1 hour.\n[입력 필요: 실제 버튼 이름 확인]" },
          { title: "Drying", text: "[입력 필요: 건조기 유무 / 빨래 건조대 위치]" }
        ]
      },
      {
        icon: "♻️",
        title: "Trash & recycling",
        list: [
          "**General waste**: the general trash bin in your room (designated bag)",
          "**Food waste**: drain it and put it in the food waste bin (bones, shells and tea bags go in general waste)",
          "**Plastic · Cans · Glass**: empty, rinse and put in the recycling bin",
          "**Paper · Boxes**: flatten and keep them separate",
          "At check-out, please leave the trash at [입력 필요: 쓰레기를 두는 장소]"
        ],
        photo: "guide-trash-room",
        note: "Korea has strict recycling rules. Thank you for helping 🙏"
      },
      {
        icon: "📜",
        title: "House rules",
        list: [
          "**No smoking** anywhere inside, on the balcony or in the stairwell (including e-cigarettes).",
          "Please keep quiet during **{quietHours}** for our neighbors.",
          "No visitors beyond the booked guests (maximum: Celadon 8 · White 6).",
          "No parties, shoots or events.",
          "Pets: [입력 필요: 반려동물 가능 여부]",
          "If something breaks, just let us know right away — we'll sort it out together.",
          "When you go out, close the windows and make sure the door is locked."
        ]
      },
      {
        icon: "📶",
        title: "Wi-Fi",
        list: [
          "We send the Wi-Fi name and password in your booking message.",
          "Can't connect? Turn the router off, wait 1 minute and turn it back on. [입력 필요: 공유기 위치]"
        ],
        secret: true
      }
    ]
  },

  market: {
    title: "Eat & explore nearby",
    intro: "All times are from **Jongno 5-ga Station**. 🚶 on foot · 🚇 by subway. Subway times include waiting.",
    categories: { food: "Eat", sights: "Sights", cafe: "Cafés", shop: "Shopping", store: "Convenience", airport: "To the airport" },
    tip: "💡 Some market stalls take cash only. The food alley opens daily around 9:00–23:00. Regular shops open Mon–Sat 9:00–18:00 and the vintage arcade Mon–Sat 10:00–19:00 (closed Sundays). Hours vary by shop. Travel times are approximate."
  },

  contact: {
    title: "Contact us",
    intro: "Questions or anything not right? Message us anytime.",
    line: "Message on LINE",
    wechat: "Message on WeChat",
    whatsapp: "Message on WhatsApp",
    phone: "Call us",
    hours: "Reply hours: [입력 필요: 예) 09:00 – 22:00]  ·  For emergencies, call anytime.",
    qrTitle: "Add us by QR code",
    taxiTitle: "Taxi card",
    taxiDesc: "Show this screen to your taxi driver",
    taxiOpen: "Show it big to the driver",
    copyAddress: "Copy address",
    emergencyTitle: "Emergency numbers",
    emergency: [
      { number: "112", label: "Police" },
      { number: "119", label: "Fire · Ambulance" },
      { number: "1330", label: "Tourist helpline (multilingual)" }
    ]
  }
};
