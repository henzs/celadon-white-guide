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
    before: { title: "Before check-in", desc: "Directions · How to check in" },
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
    arrivalTitle: "Getting here",
    arrivalIntro: "Just a 1-minute walk from Exit 5 of Jongno 5-ga Station.",
    steps: [
      {
        title: "Come out of Exit 5, Jongno 5-ga Station",
        text: "Take Subway Line 1 to Jongno 5-ga Station and leave through **Exit 5**.",
        photo: "arrival-01-exit"
      },
      {
        title: "Find the building entrance",
        text: "Our building is right in front of the exit. Address: 224 Jong-ro",
        photo: ["arrival-02-entrance", "arrival-02-street"]
      },
      {
        title: "Walk up to your floor",
        text: "Celadon is on the **4th floor**, White is on the **5th floor**.\nAt the end of the 2nd floor, take the stairs up on your right.",
        photo: "arrival-03-stairs"
      },
      {
        title: "Open the door lock",
        text: "Touch the keypad with your palm to light up the numbers. Enter the 4-digit passcode, then press the * button and the door will open.",
        photo: ["arrival-04-door", "arrival-04-keypad"],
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
          ["Luggage storage", "Available until {luggageUntil}"]
        ],
        list: [
          "Self check-in. Head straight up to your floor when you arrive.",
          "Before you leave: turn off the A/C and heating → close the windows → sort your trash → make sure the door is locked",
          "Please leave used towels in the towel basket."
        ],
        secret: true
      },
      {
        icon: "🔥/❄️",
        title: "Heater, Air conditioner",
        steps: [
          { title: "Turn on the controller on the living room wall.", photo: "guide-controller" },
          { title: "Power on and set the temperature", text: "Press the power button, then set the temperature you want with the + and − buttons." },
          { title: "How to switch between heating and cooling", text: "To switch from heating to cooling, open the front cover of the controller and press the '모드' (Mode) button to the right of the power button. Choose '난방' (heating) or '냉방' (cooling).", photo: "guide-controller-mode" }
        ]
      },
      {
        icon: "🧺",
        title: "Washing machine",
        steps: [
          { title: "Add detergent", text: "The detergent is **inside the shoe cabinet** on 4F, and **in the cabinet to the right of the washer** on 5F. Pour it into the compartment marked with a red V.", photo: "guide-washer-detergent" },
          { title: "How to wash", text: "Hold the power button at the far right of the washer's front panel for 2 seconds to turn it on. Turn the dial to **'스피드워시' (Speed Wash)**, marked 1 in the photo, then hold the play button (▷||) on the black display to the right for 2 seconds to start washing.", photo: "guide-washer-panel" },
          { title: "How to dry", text: "If you'd like to use the dryer instead of the drying rack, wait until the wash is finished, turn the dial to **'표준건조' (Standard Dry)**, marked 2 in the photo above, then hold the play button (▷||) on the black display to the right for 2 seconds to start drying." },
          { title: "When the cycle is finished, please leave the washer door open." }
        ]
      },
      {
        icon: "♻️",
        title: "Trash & recycling",
        list: [
          "**General waste**: the general trash bin in your room (designated bag)",
          "**Food waste**: drain it and put it in the food waste bin (bones, shells and tea bags go in general waste)",
          "**(Plastic), (Cans, Glass)**: empty, rinse with water and put in the recycling bins. The recycling bins are in the hallway."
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
          "If anyone else will be staying beyond your booked number of guests, please let us know. (Maximum: Celadon 8, White 6)",
          "If anything gets damaged, please let us know right away.",
          "Please sort general waste, plastic and food waste into their separate bins."
        ]
      },
      {
        icon: "📶",
        title: "Wi-Fi",
        list: [
          "We send the Wi-Fi name and password in your booking message.",
          { floor: 4, text: "The Wi-Fi QR code is above the light switches next to the sink.", photo: "guide-wifi-4f-place" },
          { floor: 5, text: "The Wi-Fi QR code is on the wall next to the door of the large bedroom.", photo: "guide-wifi-5f-place" }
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
    intro: "Questions or problems? Just send us a message in the **Airbnb chat**.",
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
