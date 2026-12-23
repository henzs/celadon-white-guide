/* =========================================================
   ★ 사진 목록
   ---------------------------------------------------------
   · photos 폴더에 "이름.jpg" 로 사진을 넣으면 회색 칸이 자동으로 사진으로 바뀝니다.
     (jpg, jpeg, png, webp 모두 됩니다)
   · label = 사진이 없을 때 회색 칸에 보이는 설명
   · shape = 가로 / 세로 / 정사각  (칸 모양)
   · 새 사진 자리를 만들고 싶으면 아래에 한 줄 추가하고,
     언어 파일에서 photo: "새이름" 으로 연결하면 됩니다.
   · credit = 무료 사진의 출처 표시 (라이선스 조건이라 지우면 안 됩니다)
     sample: true = "참고 사진" 꼬리표
     → 직접 찍은 사진으로 바꾸면 그 줄의 credit 과 sample 을 지워 주세요.
   ========================================================= */
window.PHOTOS = {

  // ----- 홈: 객실 소개 (옆으로 넘겨 보는 사진) -----
  "room-4f-01":            { label: "4층 청온 대표 사진",            shape: "가로" },
  "room-4f-02":            { label: "4층 청온 사진 2",               shape: "가로" },
  "room-4f-03":            { label: "4층 청온 사진 3",               shape: "가로" },
  "room-5f-01":            { label: "5층 백온 대표 사진",            shape: "가로" },
  "room-5f-02":            { label: "5층 백온 사진 2",               shape: "가로" },
  "room-5f-03":            { label: "5층 백온 발코니·테이블",        shape: "가로" },

  // ----- 홈: 오시는 길 -----
  "arrival-01-exit":       { label: "종로5가역 5번 출구",            shape: "가로" },
  "arrival-02-entrance":   { label: "건물 입구 (간판이 보이게)",      shape: "세로" },
  "arrival-03-elevator":   { label: "엘리베이터와 층 버튼",           shape: "세로" },
  "arrival-04-doorlock":   { label: "현관 도어락 (번호는 가리기)",    shape: "세로" },

  // ----- 가이드 -----
  "guide-checkin-luggage": { label: "짐 보관 위치",                  shape: "가로" },
  "guide-boiler-4f":       { label: "4층 보일러 조절기",              shape: "세로" },
  "guide-boiler-5f":       { label: "5층 보일러 조절기",              shape: "세로" },
  "guide-aircon-4f":       { label: "4층 에어컨 리모컨",              shape: "세로" },
  "guide-aircon-5f":       { label: "5층 에어컨 리모컨",              shape: "세로" },
  "guide-washer-4f":       { label: "4층 세탁기 버튼",                shape: "가로" },
  "guide-washer-5f":       { label: "5층 세탁기 버튼",                shape: "가로" },
  "guide-trash-room":      { label: "객실 안 분리수거함",             shape: "가로" },
  "guide-trash-outside":   { label: "쓰레기 내놓는 곳",               shape: "가로" },

  // ----- 광장시장 (장소 카드) -----
  "place-bindaetteok-1":   { label: "빈대떡 가게 1",                  shape: "정사각",
      credit: { by: "Jocelyndurrey", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
                source: "https://commons.wikimedia.org/wiki/File:Gwangjangmarket_stores.jpg" } },
  "place-bindaetteok-2":   { label: "빈대떡 가게 2",                  shape: "정사각", sample: true,
      credit: { by: "Korea.net / Korean Culture and Information Service", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
                source: "https://commons.wikimedia.org/wiki/File:Korea_GwangjangMarket_Eats_11_Bindaetteok.jpg" } },
  "place-mayak-gimbap":    { label: "마약김밥",                       shape: "정사각", sample: true,
      credit: { by: "bryan... from Taipei, Taiwan", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
                source: "https://commons.wikimedia.org/wiki/File:Mayak-gimbap_(31896881761).jpg" } },
  "place-yukhoe":          { label: "육회 가게",                      shape: "정사각",
      credit: { by: "Choi2451", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
                source: "https://commons.wikimedia.org/wiki/File:Yukhoe_in_Gwangjang_Market,_Seoul.jpg" } },
  "place-kalguksu":        { label: "칼국수 골목",                    shape: "정사각", sample: true,
      credit: { by: "jslander", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0",
                source: "https://commons.wikimedia.org/wiki/File:Korean.noodle-Kalguksu-01.jpg" } },
  "place-cafe-1":          { label: "카페 1",                         shape: "정사각" },
  "place-vintage":         { label: "구제(빈티지) 상가",              shape: "정사각",
      credit: { by: "Jocelyndurrey", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
                source: "https://commons.wikimedia.org/wiki/File:Gwangjangmarket_mainentrance.jpg" } },
  "place-hanbok":          { label: "한복·원단 상가",                 shape: "정사각", sample: true,
      credit: { by: "Choi Kwang-mo", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
                source: "https://commons.wikimedia.org/wiki/File:2020-05-01_11.37.26_hanbok_store_in_Dongdaemun_Shopping_Complex.jpg" } },
  "place-cvs":             { label: "가까운 편의점",                  shape: "정사각", sample: true,
      credit: { by: "LERK", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
                source: "https://commons.wikimedia.org/wiki/File:7-Eleven_store_Oedae_shop_20180914_090312.jpg" } },
  "place-arex":            { label: "공항철도 서울역",                shape: "정사각",
      credit: { by: "Takeshi Aida from Hong Kong, Hong Kong", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
                source: "https://commons.wikimedia.org/wiki/File:AREX_2000,_Gyeyang_(20240407)_(54219624992).jpg" } },
  "place-airport-bus":     { label: "공항버스 정류장",                shape: "정사각", sample: true,
      credit: { by: "Wikiwater2020", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
                source: "https://commons.wikimedia.org/wiki/File:Airport_Bus_6012.jpg" } },
  "place-gwangjang":       { label: "광장시장 입구",                  shape: "정사각",
      credit: { by: "Bgag", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
                source: "https://commons.wikimedia.org/wiki/File:Gwangjang_Market,_Seoul_02.jpg" } },
  "place-cheonggyecheon":  { label: "청계천",                         shape: "정사각",
      credit: { by: "kallerna", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
                source: "https://commons.wikimedia.org/wiki/File:Cheonggyecheon_evening_4.jpg" } },
  "place-ikseondong":      { label: "익선동 한옥거리",                shape: "정사각",
      credit: { by: "S h y numis", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
                source: "https://commons.wikimedia.org/wiki/File:Ikseon-dong_%EC%9D%B5%EC%84%A0%EB%8F%99_October_1_2020_1.jpg" } },
  "place-pojangmacha":     { label: "종로 포장마차 거리",             shape: "정사각", sample: true,
      credit: { by: "LinasD", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
                source: "https://commons.wikimedia.org/wiki/File:Seoul_street_food_2011_march_20.jpg" } },
  "place-insadong":        { label: "인사동",                         shape: "정사각",
      credit: { by: "Epicgenius", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
                source: "https://commons.wikimedia.org/wiki/File:Insadong-gil_Mar_2025_03.jpg" } },
  "place-jogyesa":         { label: "조계사",                         shape: "정사각",
      credit: { by: "Iscream icecream", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
                source: "https://commons.wikimedia.org/wiki/File:Jogyesa_Lanterns.jpg" } },
  "place-bosingak":        { label: "보신각",                         shape: "정사각",
      credit: { by: "Seoul Tourism Organization", license: "KOGL Type 1", licenseUrl: "https://www.kogl.or.kr/info/licenseType1.do",
                source: "https://commons.wikimedia.org/wiki/File:View_of_Bosingak_and_Jongno_Tower.jpg" } },
  "place-gyeongbokgung":   { label: "광화문광장·경복궁",              shape: "정사각",
      credit: { by: "Tristan Surtel", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
                source: "https://commons.wikimedia.org/wiki/File:Gwanghwamun,_Gyeongbokgung.jpg" } },
  "place-insadong-tea":    { label: "인사동 전통찻집",                shape: "정사각",
      credit: { by: "LWY at flickr", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0",
                source: "https://commons.wikimedia.org/wiki/File:Korea-Seoul-Insadong-Tradition_tea-01.jpg" } },
  "place-ikseon-cafe":     { label: "익선동 한옥카페",                shape: "정사각",
      credit: { by: "S h y numis", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
                source: "https://commons.wikimedia.org/wiki/File:Ikseon-dong_%EC%9D%B5%EC%84%A0%EB%8F%99_October_1_2020_7.jpg" } },

  // ----- 연락하기 -----
  "contact-line-qr":       { label: "LINE QR코드",                    shape: "정사각" },
  "contact-wechat-qr":     { label: "WeChat QR코드",                  shape: "정사각" }
};
