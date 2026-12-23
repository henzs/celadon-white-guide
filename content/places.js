/* =========================================================
   ★ 주변 맛집 · 놀거리 목록  (모든 시간은 "종로5가역 5번 출구" 기준)
   ---------------------------------------------------------
   장소 하나 = { … } 한 덩어리. 새 장소는 덩어리 하나를 통째로 복사해서
   붙여넣고 내용만 바꾸면 됩니다. (덩어리 사이 쉼표 , 잊지 마세요)

   category : food(맛집) / sights(놀거리) / cafe(카페) / shop(쇼핑) / store(편의점) / airport(공항)
   name, description, transit : 언어별 글. 모르는 언어는 지워도 됩니다(영어로 대신 표시)
   walkMinutes : 종로5가역에서 걸어서 몇 분 (0이면 표시 안 함)
   transit     : 지하철로 가는 방법·시간 (없으면 지워도 됨)
   photo       : photos 폴더의 사진 이름 (photos.js 에도 한 줄 추가)
   mapQuery    : 지도 검색어 (한국어 이름이 가장 정확)
   googleMapUrl / naverMapUrl : 정확한 지도 링크가 있으면 넣기 (없으면 mapQuery로 검색)
   ---------------------------------------------------------
   시간을 어떻게 정했나 (2026-12-15 확인)
   · 도보   : OpenStreetMap 보행 경로 거리 ÷ 1분에 67m (시속 4km)
              박가네·마약김밥·칼국수·구제상가·한복은 시장 안이라 시장 중심까지의 거리로 추정
   · 지하철 : 서울시 공식 역간 소요시간 + 타러 가기·기다리기 약 5분(환승 시 추가) + 내려서 걷기
   · 공항버스: 6002번 서울시 버스 노선의 정류장 번호와 위치
   ========================================================= */
window.PLACES = [

  // ===================== 맛집 =====================
  {
    category: "food",
    name: {
      ko: "광장시장", en: "Gwangjang Market", "zh-TW": "廣藏市場", "zh-CN": "广藏市场",
      ja: "広蔵市場", th: "ตลาดควังจัง"
    },
    description: {
      ko: "1905년에 문을 연 서울 대표 먹거리 시장. 먹거리 골목은 오전 9시쯤부터 열어 김밥·빈대떡으로 현지식 아침을 먹기 좋아요.",
      en: "Seoul's most famous food market, open since 1905. The food alley opens around 9 am — gimbap and hot bindaetteok make a great local breakfast.",
      "zh-TW": "1905 年開業的首爾代表性美食市場。美食街約上午 9 點開始營業，飯捲、綠豆煎餅最適合當一頓道地早餐。",
      "zh-CN": "1905 年开业的首尔代表性美食市场。美食街约上午 9 点开始营业，紫菜包饭、绿豆煎饼最适合当一顿地道早餐。",
      ja: "1905年創業、ソウルを代表するグルメ市場。屋台通りは朝9時ごろから。キンパやビンデトックで地元流の朝ごはんを。",
      th: "ตลาดอาหารชื่อดังที่สุดของโซล เปิดตั้งแต่ปี 1905 โซนอาหารเปิดราว 9 โมงเช้า คิมบับและพินแดต็อกเหมาะเป็นมื้อเช้าสไตล์ท้องถิ่น"
    },
    walkMinutes: 4,
    photo: "place-gwangjang",
    mapQuery: "광장시장"
  },
  {
    category: "food",
    name: {
      ko: "박가네 빈대떡", en: "Bakkane Bindaetteok", "zh-TW": "朴家綠豆煎餅", "zh-CN": "朴家绿豆煎饼",
      ja: "パッカネ ビンデトック", th: "พินแดต็อก ร้านพัคกาเน"
    },
    description: {
      ko: "맷돌에 간 녹두로 바로 부쳐 주는 빈대떡. 막걸리와 함께 추천.",
      en: "Crispy mung bean pancakes, ground and fried on the spot. Great with makgeolli.",
      "zh-TW": "現磨綠豆現煎的韓式綠豆煎餅，推薦搭配馬格利酒。",
      "zh-CN": "现磨绿豆现煎的韩式绿豆煎饼，推荐搭配马格利酒。",
      ja: "石臼で挽いた緑豆をその場で焼くビンデトック。マッコリと一緒にどうぞ。",
      th: "แพนเค้กถั่วเขียวทอดกรอบ บดสดและทอดตรงหน้า เข้ากันดีกับมักกอลลี"
    },
    walkMinutes: 4,
    photo: "place-bindaetteok-1",
    mapQuery: "박가네 빈대떡 광장시장"
  },
  {
    category: "food",
    name: {
      ko: "순희네 빈대떡", en: "Sunhee-ne Bindaetteok", "zh-TW": "順姬家綠豆煎餅", "zh-CN": "顺姬家绿豆煎饼",
      ja: "スニネ ビンデトック", th: "พินแดต็อก ร้านซุนฮีเน"
    },
    description: {
      ko: "줄 서서 먹는 빈대떡 명소. 고기완자전도 인기.",
      en: "A famous spot with long lines. Try the meatball jeon too.",
      "zh-TW": "排隊名店，肉丸煎餅也很受歡迎。",
      "zh-CN": "排队名店，肉丸煎饼也很受欢迎。",
      ja: "行列ができる人気店。肉団子のチヂミもおすすめ。",
      th: "ร้านดังที่คนต่อคิวยาว ลองจอนลูกชิ้นเนื้อด้วย"
    },
    walkMinutes: 3,
    photo: "place-bindaetteok-2",
    mapQuery: "순희네 빈대떡 광장시장"
  },
  {
    category: "food",
    name: {
      ko: "마약김밥", en: "Mayak Gimbap (mini gimbap)", "zh-TW": "麻藥飯捲", "zh-CN": "麻药紫菜包饭",
      ja: "麻薬キンパ", th: "มายักคิมบับ (คิมบับจิ๋ว)"
    },
    description: {
      ko: "한입 크기 꼬마김밥을 겨자 소스에 찍어 먹는 시장 간식.",
      en: "Bite-sized gimbap rolls dipped in mustard sauce. An addictive market snack.",
      "zh-TW": "一口大小的迷你飯捲，沾芥末醬吃，越吃越涮嘴。",
      "zh-CN": "一口大小的迷你紫菜包饭，蘸芥末酱吃，越吃越上瘾。",
      ja: "一口サイズのミニキンパ。からしソースにつけて食べる市場の名物。",
      th: "คิมบับคำเล็กจิ้มซอสมัสตาร์ด ของว่างในตลาดที่กินแล้วหยุดไม่ได้"
    },
    walkMinutes: 4,
    photo: "place-mayak-gimbap",
    mapQuery: "광장시장 마약김밥"
  },
  {
    category: "food",
    name: {
      ko: "육회 골목", en: "Yukhoe Alley (beef tartare)", "zh-TW": "生拌牛肉街", "zh-CN": "生拌牛肉街",
      ja: "ユッケ通り", th: "ตรอกยุกฮเว (เนื้อดิบปรุงรส)"
    },
    description: {
      ko: "신선한 한우 육회. 광장시장 동쪽 골목에 가게가 모여 있어요.",
      en: "Fresh Korean beef tartare. Several shops line the alley on the east side of the market.",
      "zh-TW": "新鮮韓牛生拌牛肉，店家集中在市場東側巷子。",
      "zh-CN": "新鲜韩牛生拌牛肉，店家集中在市场东侧巷子。",
      ja: "新鮮な韓牛ユッケ。市場東側の路地にお店が集まっています。",
      th: "ยุกฮเวเนื้อวัวเกาหลีสด ร้านรวมกันอยู่ในตรอกฝั่งตะวันออกของตลาด"
    },
    walkMinutes: 5,
    photo: "place-yukhoe",
    mapQuery: "광장시장 육회골목"
  },
  {
    category: "food",
    name: {
      ko: "칼국수 골목", en: "Kalguksu Stalls (noodles)", "zh-TW": "刀削麵攤", "zh-CN": "刀切面摊",
      ja: "カルグクス屋台", th: "แผงคัลกุกซู (ก๋วยเตี๋ยวเส้นสด)"
    },
    description: {
      ko: "손으로 썬 칼국수와 만두. 시장 한가운데 노점에 앉아 먹는 경험.",
      en: "Hand-cut noodle soup and dumplings, eaten at the stalls in the heart of the market.",
      "zh-TW": "手切麵條與餃子，坐在市場中央的攤位吃最有氣氛。",
      "zh-CN": "手切面条与饺子，坐在市场中央的摊位吃最有氛围。",
      ja: "手切りのカルグクスと餃子。市場の真ん中の屋台で食べる体験を。",
      th: "ก๋วยเตี๋ยวเส้นตัดมือกับเกี๊ยว นั่งกินที่แผงกลางตลาด"
    },
    walkMinutes: 4,
    photo: "place-kalguksu",
    mapQuery: "광장시장 칼국수"
  },
  {
    category: "food",
    name: {
      ko: "종로 포장마차 거리", en: "Jongno Pojangmacha Street", "zh-TW": "鍾路布帳馬車街", "zh-CN": "钟路布帐马车街",
      ja: "鍾路 屋台通り（ポジャンマチャ）", th: "ถนนโพจังมาชา จงโน"
    },
    description: {
      ko: "해가 지면 종로 거리에 포장마차가 들어서요. 플라스틱 의자에 앉아 서울의 밤을 가장 가까이서 느껴 보세요.",
      en: "After dark, tented street stalls set up along Jongno. Pull up a plastic stool for the most local night out in Seoul.",
      "zh-TW": "天黑後，鍾路一帶會架起一排排帳篷小吃攤。坐在塑膠椅上，體驗最道地的首爾夜晚。",
      "zh-CN": "天黑后，钟路一带会支起一排排帐篷小吃摊。坐在塑料凳上，体验最地道的首尔夜晚。",
      ja: "日が暮れると鍾路の通りに屋台が並びます。プラスチックの椅子に座って、いちばんローカルなソウルの夜を。",
      th: "หลังพระอาทิตย์ตก ร้านเต็นท์จะตั้งเรียงรายตามถนนจงโน นั่งเก้าอี้พลาสติกสัมผัสค่ำคืนแบบท้องถิ่นที่สุดของโซล"
    },
    walkMinutes: 19,
    transit: {
      ko: "1호선 1정거장 → 종로3가역 5·6번 출구, 도보 3분 (총 약 12분)",
      en: "Line 1, 1 stop → Jongno 3-ga Exits 5 & 6, then 3 min walk (about 12 min in total)",
      "zh-TW": "地鐵1號線 1站 → 鍾路3街站 5·6號出口，步行3分鐘（全程約12分鐘）",
      "zh-CN": "地铁1号线 1站 → 钟路3街站 5·6号出口，步行3分钟（全程约12分钟）",
      ja: "地下鉄1号線で1駅 → 鍾路3街駅 5·6番出口から徒歩3分（合計約12分）",
      th: "รถไฟใต้ดินสาย 1 ไป 1 สถานี → สถานีจงโน 3-กา ทางออก 5 และ 6 แล้วเดิน 3 นาที (รวมประมาณ 12 นาที)"
    },
    photo: "place-pojangmacha",
    mapQuery: "종로3가 포장마차거리"
  },

  // ===================== 놀거리 =====================
  {
    category: "sights",
    name: {
      ko: "청계천", en: "Cheonggyecheon Stream", "zh-TW": "清溪川", "zh-CN": "清溪川",
      ja: "清渓川（チョンゲチョン）", th: "คลองชองกเยชอน"
    },
    description: {
      ko: "도심 한가운데를 흐르는 산책로. 광장시장 바로 남쪽이라 저녁 산책에 좋고, 조명이 켜지면 특히 아름다워요.",
      en: "A stream-side promenade through downtown Seoul, just south of Gwangjang Market. Lovely in the evening when the lights come on.",
      "zh-TW": "穿過首爾市中心的溪邊步道，就在廣藏市場南側。傍晚燈光亮起時特別美。",
      "zh-CN": "穿过首尔市中心的溪边步道，就在广藏市场南侧。傍晚灯光亮起时特别美。",
      ja: "都心を流れる散歩道。広蔵市場のすぐ南で、ライトアップされる夕方は特にきれいです。",
      th: "ทางเดินเลียบคลองใจกลางโซล อยู่ทางใต้ของตลาดควังจังพอดี ยามเย็นเมื่อเปิดไฟสวยเป็นพิเศษ"
    },
    walkMinutes: 3,
    photo: "place-cheonggyecheon",
    mapQuery: "청계천 광장시장"
  },
  {
    category: "sights",
    name: {
      ko: "익선동 한옥거리", en: "Ikseon-dong Hanok Alleys", "zh-TW": "益善洞韓屋街", "zh-CN": "益善洞韩屋街",
      ja: "益善洞（イクソンドン）韓屋通り", th: "ตรอกฮันอก อิกซอนดง"
    },
    description: {
      ko: "한옥을 개조한 카페·식당·작은 가게들이 좁은 골목마다 숨어 있는 동네.",
      en: "Narrow lanes of renovated hanok houses turned into cafés, restaurants and tiny shops.",
      "zh-TW": "由韓屋改建的咖啡廳、餐廳和小店，藏在一條條窄巷裡。",
      "zh-CN": "由韩屋改建的咖啡馆、餐厅和小店，藏在一条条窄巷里。",
      ja: "韓屋を改装したカフェやレストラン、小さなお店が路地に並ぶエリア。",
      th: "ตรอกแคบ ๆ ที่บ้านฮันอกถูกปรับเป็นคาเฟ่ ร้านอาหาร และร้านเล็ก ๆ"
    },
    walkMinutes: 22,
    transit: {
      ko: "1호선 1정거장 → 종로3가역 4번 출구, 도보 2분 (총 약 14분)",
      en: "Line 1, 1 stop → Jongno 3-ga Exit 4, then 2 min walk (about 14 min in total)",
      "zh-TW": "地鐵1號線 1站 → 鍾路3街站 4號出口，步行2分鐘（全程約14分鐘）",
      "zh-CN": "地铁1号线 1站 → 钟路3街站 4号出口，步行2分钟（全程约14分钟）",
      ja: "地下鉄1号線で1駅 → 鍾路3街駅 4番出口から徒歩2分（合計約14分）",
      th: "รถไฟใต้ดินสาย 1 ไป 1 สถานี → สถานีจงโน 3-กา ทางออก 4 แล้วเดิน 2 นาที (รวมประมาณ 14 นาที)"
    },
    photo: "place-ikseondong",
    mapQuery: "익선동 한옥거리"
  },
  {
    category: "sights",
    name: {
      ko: "인사동", en: "Insadong", "zh-TW": "仁寺洞", "zh-CN": "仁寺洞",
      ja: "仁寺洞（インサドン）", th: "อินซาดง"
    },
    description: {
      ko: "전통 찻집, 공예품 가게, 갤러리가 모인 서울의 문화 거리.",
      en: "Seoul's culture street — traditional teahouses, craft shops and galleries.",
      "zh-TW": "首爾的文化街，傳統茶館、工藝品店和畫廊林立。",
      "zh-CN": "首尔的文化街，传统茶馆、工艺品店和画廊林立。",
      ja: "伝統茶房、工芸品店、ギャラリーが集まるソウルの文化通り。",
      th: "ถนนสายวัฒนธรรมของโซล มีร้านน้ำชาแบบดั้งเดิม ร้านหัตถกรรม และแกลเลอรี"
    },
    walkMinutes: 26,
    transit: {
      ko: "1호선 1정거장 → 종로3가역 5번 출구, 도보 5분 (총 약 17분)",
      en: "Line 1, 1 stop → Jongno 3-ga Exit 5, then 5 min walk (about 17 min in total)",
      "zh-TW": "地鐵1號線 1站 → 鍾路3街站 5號出口，步行5分鐘（全程約17分鐘）",
      "zh-CN": "地铁1号线 1站 → 钟路3街站 5号出口，步行5分钟（全程约17分钟）",
      ja: "地下鉄1号線で1駅 → 鍾路3街駅 5番出口から徒歩5分（合計約17分）",
      th: "รถไฟใต้ดินสาย 1 ไป 1 สถานี → สถานีจงโน 3-กา ทางออก 5 แล้วเดิน 5 นาที (รวมประมาณ 17 นาที)"
    },
    photo: "place-insadong",
    mapQuery: "인사동"
  },
  {
    category: "sights",
    name: {
      ko: "조계사", en: "Jogyesa Temple", "zh-TW": "曹溪寺", "zh-CN": "曹溪寺",
      ja: "曹渓寺（チョゲサ）", th: "วัดโจกเยซา"
    },
    description: {
      ko: "연등이 아름다운 도심 속 사찰. 인사동 산책과 함께 둘러보기 좋아요.",
      en: "A peaceful Buddhist temple in the middle of the city, known for its colorful lanterns. Pairs well with an Insadong stroll.",
      "zh-TW": "市中心寧靜的佛寺，以繽紛的燈籠聞名，適合與仁寺洞一起逛。",
      "zh-CN": "市中心宁静的佛寺，以缤纷的灯笼闻名，适合与仁寺洞一起逛。",
      ja: "色とりどりの提灯で知られる都心の静かなお寺。仁寺洞散策と一緒にどうぞ。",
      th: "วัดพุทธอันเงียบสงบใจกลางเมือง มีชื่อเสียงเรื่องโคมไฟหลากสี เที่ยวคู่กับอินซาดงได้ดี"
    },
    walkMinutes: 31,
    transit: {
      ko: "1호선 2정거장 → 종각역 2번 출구, 도보 9분 (총 약 20분)",
      en: "Line 1, 2 stops → Jonggak Exit 2, then 9 min walk (about 20 min in total)",
      "zh-TW": "地鐵1號線 2站 → 鐘閣站 2號出口，步行9分鐘（全程約20分鐘）",
      "zh-CN": "地铁1号线 2站 → 钟阁站 2号出口，步行9分钟（全程约20分钟）",
      ja: "地下鉄1号線で2駅 → 鐘閣駅 2番出口から徒歩9分（合計約20分）",
      th: "รถไฟใต้ดินสาย 1 ไป 2 สถานี → สถานีจงกัก ทางออก 2 แล้วเดิน 9 นาที (รวมประมาณ 20 นาที)"
    },
    photo: "place-jogyesa",
    mapQuery: "조계사"
  },
  {
    category: "sights",
    name: {
      ko: "보신각", en: "Bosingak Belfry", "zh-TW": "普信閣", "zh-CN": "普信阁",
      ja: "普信閣（ポシンガク）", th: "หอระฆังโพชินกัก"
    },
    description: {
      ko: "종각역 4번 출구 바로 앞의 역사적인 종루. 매년 12월 31일 제야의 종 타종 행사가 열리는 곳이에요.",
      en: "The historic bell pavilion right outside Jonggak Station Exit 4 — where Seoul rings in the New Year every December 31.",
      "zh-TW": "位於鐘閣站4號出口正前方的歷史鐘樓，每年12月31日跨年敲鐘儀式就在這裡舉行。",
      "zh-CN": "位于钟阁站4号出口正前方的历史钟楼，每年12月31日跨年敲钟仪式就在这里举行。",
      ja: "鐘閣駅4番出口のすぐ前にある歴史ある鐘楼。毎年12月31日には除夜の鐘のイベントが行われます。",
      th: "หอระฆังประวัติศาสตร์ตรงหน้าทางออก 4 สถานีจงกัก ที่นี่มีพิธีตีระฆังส่งท้ายปีทุกวันที่ 31 ธันวาคม"
    },
    walkMinutes: 28,
    transit: {
      ko: "1호선 2정거장 → 종각역 4번 출구 바로 앞 (총 약 11분)",
      en: "Line 1, 2 stops → Jonggak Exit 4, right outside (about 11 min in total)",
      "zh-TW": "地鐵1號線 2站 → 鐘閣站 4號出口旁（全程約11分鐘）",
      "zh-CN": "地铁1号线 2站 → 钟阁站 4号出口旁（全程约11分钟）",
      ja: "地下鉄1号線で2駅 → 鐘閣駅 4番出口すぐ（合計約11分）",
      th: "รถไฟใต้ดินสาย 1 ไป 2 สถานี → สถานีจงกัก ทางออก 4 ติดทางออก (รวมประมาณ 11 นาที)"
    },
    photo: "place-bosingak",
    mapQuery: "보신각"
  },
  {
    category: "sights",
    name: {
      ko: "광화문광장 · 경복궁", en: "Gwanghwamun Square & Gyeongbokgung", "zh-TW": "光化門廣場 · 景福宮", "zh-CN": "光化门广场 · 景福宫",
      ja: "光化門広場 · 景福宮", th: "จัตุรัสควังฮวามุน · พระราชวังคยองบกกุง"
    },
    description: {
      ko: "서울의 대표 광장에서 조선 최대 궁궐인 경복궁의 정문, 광화문으로 이어지는 코스.",
      en: "Seoul's grand plaza leading to the main gate of Gyeongbokgung, the largest palace of the Joseon dynasty.",
      "zh-TW": "從首爾代表性廣場一路走到朝鮮王朝最大宮殿——景福宮的正門光化門。",
      "zh-CN": "从首尔代表性广场一路走到朝鲜王朝最大宫殿——景福宫的正门光化门。",
      ja: "ソウルを代表する広場から、朝鮮王朝最大の宮殿・景福宮の正門、光化門へと続くコース。",
      th: "จัตุรัสใหญ่ของโซลที่นำไปสู่ประตูหลักของพระราชวังคยองบกกุง พระราชวังที่ใหญ่ที่สุดของราชวงศ์โชซอน"
    },
    walkMinutes: 47,
    transit: {
      ko: "1호선 1정거장 → 종로3가역에서 3호선으로 환승, 2정거장 → 경복궁역, 도보 4분 (총 약 25분)",
      en: "Line 1, 1 stop → change to Line 3 at Jongno 3-ga, 2 stops → Gyeongbokgung Station, then 4 min walk (about 25 min in total)",
      "zh-TW": "地鐵1號線 1站 → 鍾路3街站轉3號線 2站 → 景福宮站，步行4分鐘（全程約25分鐘）",
      "zh-CN": "地铁1号线 1站 → 钟路3街站换乘3号线 2站 → 景福宫站，步行4分钟（全程约25分钟）",
      ja: "地下鉄1号線で1駅 → 鍾路3街駅で3号線に乗り換え2駅 → 景福宮駅から徒歩4分（合計約25分）",
      th: "รถไฟใต้ดินสาย 1 ไป 1 สถานี → เปลี่ยนเป็นสาย 3 ที่จงโน 3-กา ไป 2 สถานี → สถานีคยองบกกุง แล้วเดิน 4 นาที (รวมประมาณ 25 นาที)"
    },
    photo: "place-gyeongbokgung",
    mapQuery: "경복궁"
  },

  // ===================== 카페 =====================
  {
    category: "cafe",
    name: {
      ko: "익선동 한옥카페", en: "Hanok Cafés in Ikseon-dong", "zh-TW": "益善洞韓屋咖啡廳", "zh-CN": "益善洞韩屋咖啡馆",
      ja: "益善洞の韓屋カフェ", th: "คาเฟ่ฮันอก อิกซอนดง"
    },
    description: {
      ko: "한옥 마당과 기와지붕 아래에서 커피 한잔. 골목마다 개성 있는 카페가 많아요.",
      en: "Coffee under tiled roofs in traditional hanok courtyards. Every lane has a café with its own character.",
      "zh-TW": "在韓屋庭院和瓦屋頂下喝杯咖啡，每條巷子都有風格獨特的咖啡廳。",
      "zh-CN": "在韩屋庭院和瓦屋顶下喝杯咖啡，每条巷子都有风格独特的咖啡馆。",
      ja: "韓屋の中庭と瓦屋根の下でコーヒーを。路地ごとに個性的なカフェがあります。",
      th: "จิบกาแฟใต้หลังคากระเบื้องในลานบ้านฮันอก ทุกตรอกมีคาเฟ่ที่มีเอกลักษณ์"
    },
    walkMinutes: 22,
    transit: {
      ko: "1호선 1정거장 → 종로3가역 4번 출구, 도보 2분 (총 약 14분)",
      en: "Line 1, 1 stop → Jongno 3-ga Exit 4, then 2 min walk (about 14 min in total)",
      "zh-TW": "地鐵1號線 1站 → 鍾路3街站 4號出口，步行2分鐘（全程約14分鐘）",
      "zh-CN": "地铁1号线 1站 → 钟路3街站 4号出口，步行2分钟（全程约14分钟）",
      ja: "地下鉄1号線で1駅 → 鍾路3街駅 4番出口から徒歩2分（合計約14分）",
      th: "รถไฟใต้ดินสาย 1 ไป 1 สถานี → สถานีจงโน 3-กา ทางออก 4 แล้วเดิน 2 นาที (รวมประมาณ 14 นาที)"
    },
    photo: "place-ikseon-cafe",
    mapQuery: "익선동 카페"
  },
  {
    category: "cafe",
    name: {
      ko: "인사동 전통찻집 · 베이커리", en: "Insadong Teahouses & Bakeries", "zh-TW": "仁寺洞傳統茶館 · 麵包店", "zh-CN": "仁寺洞传统茶馆 · 面包店",
      ja: "仁寺洞の伝統茶房 · ベーカリー", th: "ร้านน้ำชาและเบเกอรี่ อินซาดง"
    },
    description: {
      ko: "전통차와 떡, 갓 구운 빵으로 여유로운 아침이나 오후를 보내기 좋아요.",
      en: "Traditional tea, rice cakes and fresh bread for a slow, quiet morning or afternoon.",
      "zh-TW": "傳統茶、年糕和現烤麵包，適合悠閒的早晨或午後。",
      "zh-CN": "传统茶、年糕和现烤面包，适合悠闲的早晨或午后。",
      ja: "伝統茶やお餅、焼きたてパンで、のんびりした朝や午後を。",
      th: "ชาแบบดั้งเดิม ต็อก และขนมปังอบใหม่ สำหรับเช้าหรือบ่ายที่ไม่เร่งรีบ"
    },
    walkMinutes: 26,
    transit: {
      ko: "1호선 1정거장 → 종로3가역 5번 출구, 도보 5분 (총 약 17분)",
      en: "Line 1, 1 stop → Jongno 3-ga Exit 5, then 5 min walk (about 17 min in total)",
      "zh-TW": "地鐵1號線 1站 → 鍾路3街站 5號出口，步行5分鐘（全程約17分鐘）",
      "zh-CN": "地铁1号线 1站 → 钟路3街站 5号出口，步行5分钟（全程约17分钟）",
      ja: "地下鉄1号線で1駅 → 鍾路3街駅 5番出口から徒歩5分（合計約17分）",
      th: "รถไฟใต้ดินสาย 1 ไป 1 สถานี → สถานีจงโน 3-กา ทางออก 5 แล้วเดิน 5 นาที (รวมประมาณ 17 นาที)"
    },
    photo: "place-insadong-tea",
    mapQuery: "인사동 전통찻집"
  },
  {
    category: "cafe",
    name: { ko: "[입력 필요: 숙소 바로 근처 추천 카페 이름]" },
    description: { ko: "[입력 필요: 한 줄 소개]" },
    walkMinutes: 0,
    photo: "place-cafe-1",
    mapQuery: ""
  },

  // ===================== 쇼핑 =====================
  {
    category: "shop",
    name: {
      ko: "광장시장 구제상가", en: "Gwangjang Vintage Market", "zh-TW": "廣藏市場古著商場", "zh-CN": "广藏市场古着商场",
      ja: "広蔵市場 古着商店街", th: "ตลาดเสื้อผ้าวินเทจ ควังจัง"
    },
    description: {
      ko: "시장 2층의 빈티지 옷 상가. 보물찾기하듯 둘러보기 좋아요.",
      en: "Vintage clothing floor upstairs in the market. Perfect for treasure hunting.",
      "zh-TW": "市場二樓的古著區，像尋寶一樣好逛。",
      "zh-CN": "市场二楼的古着区，像寻宝一样好逛。",
      ja: "市場2階の古着エリア。宝探し気分で楽しめます。",
      th: "โซนเสื้อผ้าวินเทจชั้น 2 ของตลาด เดินเลือกเหมือนล่าสมบัติ"
    },
    walkMinutes: 5,
    photo: "place-vintage",
    mapQuery: "광장시장 구제상가"
  },
  {
    category: "shop",
    name: {
      ko: "한복 · 원단 상가", en: "Hanbok & Fabric Arcade", "zh-TW": "韓服 · 布料商場", "zh-CN": "韩服 · 布料商场",
      ja: "韓服 · 生地商店街", th: "ร้านฮันบกและผ้า"
    },
    description: {
      ko: "한복, 비단, 이불 원단 가게가 모인 곳. 기념품용 소품도 있어요.",
      en: "Shops for hanbok, silk and bedding fabric. Small souvenirs too.",
      "zh-TW": "韓服、絲綢、寢具布料店聚集，也有適合當紀念品的小物。",
      "zh-CN": "韩服、丝绸、寝具布料店聚集，也有适合当纪念品的小物。",
      ja: "韓服・シルク・布団生地のお店が集まるエリア。おみやげ小物も。",
      th: "รวมร้านฮันบก ผ้าไหม และผ้าเครื่องนอน มีของที่ระลึกชิ้นเล็กด้วย"
    },
    walkMinutes: 5,
    photo: "place-hanbok",
    mapQuery: "광장시장 한복"
  },

  // ===================== 편의점 =====================
  {
    category: "store",
    name: {
      ko: "세븐일레븐 (종로 210)",
      en: "7-Eleven (210 Jong-ro)",
      "zh-TW": "7-Eleven（鍾路210號）",
      "zh-CN": "7-Eleven（钟路210号）",
      ja: "セブン-イレブン（鍾路210）",
      th: "7-Eleven (210 จงโน)"
    },
    description: {
      ko: "숙소와 같은 쪽 큰길에 있는 가까운 편의점. 물, 간식, 생필품을 살 수 있어요.",
      en: "A nearby convenience store on the same side of the main road. Water, snacks and everyday basics.",
      "zh-TW": "位於住宿同側大馬路上的便利商店，可買水、零食與日用品。",
      "zh-CN": "位于住宿同侧大马路上的便利店，可买水、零食与日用品。",
      ja: "宿と同じ側の大通り沿いにある近くのコンビニ。水・お菓子・日用品が買えます。",
      th: "ร้านสะดวกซื้อใกล้ที่พัก อยู่ฝั่งเดียวกันบนถนนใหญ่ มีน้ำ ขนม และของใช้ประจำวัน"
    },
    walkMinutes: 2,
    photo: "place-cvs",
    mapQuery: "세븐일레븐 종로 210"
  },

  // ===================== 공항 가는 길 =====================
  {
    category: "airport",
    name: {
      ko: "공항철도 + 1호선", en: "AREX Airport Railroad + Line 1", "zh-TW": "機場快線 + 地鐵1號線", "zh-CN": "机场快线 + 地铁1号线",
      ja: "空港鉄道 A'REX + 地下鉄1号線", th: "รถไฟสนามบิน AREX + สาย 1"
    },
    description: {
      ko: "인천공항 ↔ 서울역은 공항철도(일반열차 약 1시간). 서울역에서 1호선으로 갈아타면 종로5가역까지 4정거장이에요.",
      en: "AREX runs between Incheon Airport and Seoul Station (about 1 hour on the all-stop train). At Seoul Station, switch to Line 1 — Jongno 5-ga is 4 stops away.",
      "zh-TW": "仁川機場 ↔ 首爾站搭機場快線（普通列車約1小時）。在首爾站轉乘1號線，到鍾路5街站只要4站。",
      "zh-CN": "仁川机场 ↔ 首尔站乘机场快线（普通列车约1小时）。在首尔站换乘1号线，到钟路5街站只要4站。",
      ja: "仁川空港 ↔ ソウル駅は空港鉄道（一般列車で約1時間）。ソウル駅で1号線に乗り換えれば鍾路5街駅まで4駅です。",
      th: "รถไฟสนามบิน AREX วิ่งระหว่างสนามบินอินชอน ↔ สถานีโซล (รถธรรมดาประมาณ 1 ชั่วโมง) ที่สถานีโซลเปลี่ยนเป็นสาย 1 อีก 4 สถานีถึงจงโน 5-กา"
    },
    transit: {
      ko: "서울역 → 1호선 4정거장 → 종로5가역 (승차 시간 7분)",
      en: "Seoul Station → Line 1, 4 stops → Jongno 5-ga (7 min ride)",
      "zh-TW": "首爾站 → 1號線 4站 → 鍾路5街站（乘車7分鐘）",
      "zh-CN": "首尔站 → 1号线 4站 → 钟路5街站（乘车7分钟）",
      ja: "ソウル駅 → 1号線で4駅 → 鍾路5街駅（乗車7分）",
      th: "สถานีโซล → สาย 1 จำนวน 4 สถานี → จงโน 5-กา (นั่งรถ 7 นาที)"
    },
    walkMinutes: 0,
    photo: "place-arex",
    mapQuery: "서울역 공항철도"
  },
  {
    category: "airport",
    name: {
      ko: "공항 리무진 버스", en: "Airport Limousine Bus", "zh-TW": "機場巴士", "zh-CN": "机场巴士",
      ja: "空港リムジンバス", th: "รถบัสลีมูซีนสนามบิน"
    },
    description: {
      ko: "**6002번** 공항버스로 환승 없이 올 수 있어요.\n**공항에서 올 때:** '동대문종합시장.종로6가'(정류장 번호 01771)에서 내려 도보 2분.\n**공항으로 갈 때:** 길 건너편 '동대문종합시장'(01702)에서 타세요. 도보 6분.\n요금·시간표는 바뀔 수 있으니 타기 전에 확인해 주세요.",
      en: "Bus **No. 6002** runs to and from Incheon Airport with no transfers.\n**From the airport:** get off at Dongdaemun Shopping Complex · Jongno 6-ga (동대문종합시장.종로6가, stop 01771), 2 min walk.\n**To the airport:** board across the road at Dongdaemun Shopping Complex (동대문종합시장, stop 01702), 6 min walk.\nFares and timetables can change, so please check before you ride.",
      "zh-TW": "搭乘機場巴士 **6002路** 可免轉乘往返仁川機場。\n**從機場來：** 在「東大門綜合市場·鍾路6街」（동대문종합시장.종로6가，站牌01771）下車，步行2分鐘。\n**去機場：** 在馬路對面的「東大門綜合市場」（동대문종합시장，站牌01702）上車，步行6分鐘。\n票價與時刻表可能變動，搭乘前請先確認。",
      "zh-CN": "乘坐机场巴士 **6002路** 可免换乘往返仁川机场。\n**从机场来：** 在“东大门综合市场·钟路6街”（동대문종합시장.종로6가，站牌01771）下车，步行2分钟。\n**去机场：** 在马路对面的“东大门综合市场”（동대문종합시장，站牌01702）上车，步行6分钟。\n票价和时刻表可能变动，乘坐前请先确认。",
      ja: "空港バス **6002番** なら仁川空港から乗り換えなしです。\n**空港から：** 「東大門総合市場・鍾路6街」（동대문종합시장.종로6가、停留所番号01771）で下車、徒歩2分。\n**空港へ：** 道の向かい側の「東大門総合市場」（동대문종합시장、01702）から乗車、徒歩6分。\n料金・時刻表は変わることがあるので、乗車前にご確認ください。",
      th: "รถบัสสนามบิน **สาย 6002** ไป-กลับสนามบินอินชอนโดยไม่ต้องต่อรถ\n**จากสนามบิน:** ลงป้าย Dongdaemun Shopping Complex · Jongno 6-ga (동대문종합시장.종로6가 ป้าย 01771) เดิน 2 นาที\n**ไปสนามบิน:** ขึ้นฝั่งตรงข้ามที่ป้าย Dongdaemun Shopping Complex (동대문종합시장 ป้าย 01702) เดิน 6 นาที\nค่าโดยสารและตารางเวลาอาจเปลี่ยน กรุณาตรวจสอบก่อนขึ้นรถ"
    },
    walkMinutes: 2,
    photo: "place-airport-bus",
    mapQuery: "동대문종합시장.종로6가 정류장"
  }
];
