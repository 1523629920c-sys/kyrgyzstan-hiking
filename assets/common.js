/* 全站共用内容：来源库、问路用语、装备、各地区怎么到。路线里用代号引用来源。 */
window.公共内容 = {
  求助: "112 救援（МЧС），103 急救，102 警察。在伊塞克湖州可以打旅游警察 +996 705 00 91 02，能说英语和俄语，也能用 WhatsApp。中国公民还可以打使馆 +996 555 581 664，奥什一带打总领馆 +996 220 943 818，外交部热线 +86 10 12308。没信号时，找最近的牧民或蒙古包营地帮忙。",
  求助源: ["fcdo", "kg-emb"],
  常用话: [
    ["请送我到这里（指着地名）", "Отвезите меня, пожалуйста, сюда.", "Please take me here."],
    ["这辆小巴去那里吗？", "Эта маршрутка идёт туда?", "Does this minibus go there?"],
    ["多少钱？", "Сколько стоит?", "How much is it?"],
    ["末班车几点？", "Во сколько последняя маршрутка?", "What time is the last minibus?"],
    ["请在这里停车", "Остановите здесь, пожалуйста.", "Please stop here."],
    ["前面的路能走吗？桥还在吗？", "Тропа проходима? Мост цел?", "Is the trail passable? Is the bridge still there?"],
    ["这里可以搭帐篷吗？", "Можно здесь поставить палатку?", "May I camp here?"],
    ["哪里有干净的水？", "Где можно набрать чистой воды?", "Where can I get clean water?"],
    ["请把狗拉住", "Придержите собаку, пожалуйста.", "Please hold your dog."],
    ["我迷路了", "Я заблудился / заблудилась.", "I am lost."],
    ["我有高原反应，要下山", "Мне плохо от высоты, нужно вниз.", "I have altitude sickness. I need to go down."],
    ["有人受伤，请叫救援", "Человек ранен, вызовите спасателей: 112.", "Someone is injured. Please call rescue: 112."]
  ],
  装备: {
    一日: { 必带: ["防风防雨外套", "保暖层和帽子", "抓地好的登山鞋", "1.5 升水和午餐", "手机离线地图和本页的轨迹文件", "防晒、头灯、充电宝", "索姆现金"] },
    多日: { 必带: ["防水外套和雨裤", "羽绒或抓绒、帽子、手套", "抓地好的登山鞋", "登山杖", "滤水器或净水片", "手机离线地图和本页的轨迹文件", "头灯、充电宝", "索姆现金"],
            露营加: ["帐篷、防潮垫", "零度以下能用的睡袋", "炉具和气罐（不能带上飞机，到当地买）"] },
    偏远: { 必带: ["防水外套和雨裤", "羽绒、帽子、手套", "抓地好的登山鞋", "登山杖", "滤水器或净水片", "两份离线地图和本页的轨迹文件", "头灯、大容量充电宝或太阳能板", "卫星通讯设备（如 Garmin inReach）", "包含山区救援的保险", "全程食物，再多带 1–2 天", "索姆现金"],
            露营加: ["四季或抗风帐篷、防潮垫", "零度以下能用的睡袋", "炉具和足够的气罐"] }
  },
  地区: {
    卡拉科尔: {
      名: ["卡拉科尔、吉尔加兰", "Каракол, Жыргалаң", "Karakol, Jyrgalan"],
      去: { 题: "比什凯克到卡拉科尔（Бишкек – Каракол）",
        说明: "先到比什凯克，再去东边约 400 公里的卡拉科尔。至少在卡拉科尔住一晚，适应海拔、买吃的、租装备。",
        表: [
          ["小巴（маршрутка）", "6–7 小时", "约 600 索姆", "新汽车站，早 7 点起，坐满就走，大约每小时一班", ["wv-karakol", "bwp-bus", "aot"]],
          ["夜班大巴（GoBus）", "6.5–8 小时", "600–1,000 索姆", "晚 9 点到 11 点之间发车，夏天要提前在 gobus.kg 订", ["bwp-bus", "aot"]],
          ["拼车（такси）", "5.5–6 小时", "12–15 美元", "在新汽车站等人坐满", ["aot"]],
          ["飞机", "约 1 小时", "45–85 美元", "每周 2–4 班，随季节变，以航空公司当天公布为准", ["bwp-bus", "aot"]],
          ["火车加小巴", "约 9 小时", "便宜，另付小巴 350 索姆", "只有夏天开。先坐火车到巴雷克奇（Балыкчы），再换 300 路小巴", ["bwp-bus", "aot"]]
        ],
        提醒: "网上很多攻略写的“西汽车站”（Западный автовокзал）已经关了，现在用城北的新汽车站（Бишкек автовокзал）。市中心坐 13 路公交过去，20 索姆。票在售票窗口买，别直接给司机。", 源: ["bwp-bus"] },
      租: { 文: "卡拉科尔有 EcoTrek 和 4Rent 两家租装备的店，都卖气罐。", 源: ["bwp"] }
    },
    伊塞克湖: {
      去: { 题: "到伊塞克湖南岸（Бөкөнбаев / Bokonbaevo）",
        说明: "南岸的中心是博孔巴耶沃（Бөкөнбаев），在比什凯克和卡拉科尔之间。",
        表: [
          ["从比什凯克坐小巴", "约 5 小时", "到站问价", "新汽车站，问走南岸（южный берег）的车。南线班次比北线少，尽量上午出发", ["bwp-bus", "tik-skazka"]],
          ["从卡拉科尔坐小巴", "约 2–2.5 小时", "到站问价", "南汽车站坐 310 或 315 路，终点就是博孔巴耶沃，沿途可以下车", ["jon21", "wv-karakol"]],
          ["火车加小巴", "半天以上", "便宜", "只有夏天开。先到巴雷克奇（Балыкчы），再换南岸小巴。南线小巴中午就收班，下午只能拼出租车", ["bwp-bus"]]
        ],
        提醒: "南岸公路上的小巴下午三四点后明显变少，回程要留足时间，或住在博孔巴耶沃。", 源: ["tik-skazka"] }
    },
    纳伦: {
      去: { 题: "比什凯克到科奇科尔、纳伦（Кочкор, Нарын）",
        说明: "颂湖一带以科奇科尔为中转，塔什拉巴特和科尔苏湖以纳伦为中转。都从比什凯克往南走。",
        表: [
          ["小巴到纳伦（Нарын）", "约 5 小时", "约 500 索姆", "新汽车站每天有车，坐满就走", ["jon-kel"]],
          ["小巴到科奇科尔（Кочкор）", "约 3–4 小时", "到站问价", "新汽车站，坐去科奇科尔或纳伦的车，中途下", ["jon-song"]],
          ["租四驱车自驾", "到科尔苏湖约 10 小时", "按天计", "偏远路段没有信号，车陷住很难救援", ["jon-kel"]]
        ],
        提醒: "纳伦和科奇科尔都有社区旅游（CBT）办公室，可以订蒙古包、请向导、找拼车。", 源: ["ah-song", "ah-aktash"] },
      租: { 文: "纳伦可以租到基本的露营装备，品种不如比什凯克和卡拉科尔。", 源: ["lp-best"] }
    },
    南部: {
      去: { 题: "到奥什（Ош），再去山里",
        说明: "南部路线以奥什为中转：往南去阿赖和列宁峰，往北经贾拉拉巴德去阿尔斯兰博布和萨雷切列克。",
        表: [
          ["比什凯克飞奥什", "约 45 分钟", "看航空公司", "班次多，最省时间。伊斯坦布尔、阿拉木图也有直飞奥什的航班", ["takali"]],
          ["比什凯克拼车到奥什", "约 11–12 小时", "约 1,200 索姆", "新汽车站，坐满就走。这条路没有大巴和小巴", ["jon-alay"]],
          ["比什凯克拼车到贾拉拉巴德", "约 9–10 小时", "约 800 索姆", "去阿尔斯兰博布和萨雷切列克更顺路", ["jon-arsl"]],
          ["奥什到萨雷莫戈尔（Сары-Могол）", "约 4 小时", "到站问价", "有小巴和拼车，一般上午发车", ["jon-alay", "takali"]]
        ],
        提醒: "村镇之间有小巴，但都不到步道起点，最后一段要提前包车。奥什的 CBT 和 Visit Alay 可以代订接送、蒙古包和向导。", 源: ["jon-alay"] },
      租: { 文: "奥什可以租帐篷、睡袋等装备，大超市里能买到大部分食物。", 源: ["lp-best", "takali"] }
    },
    比什凯克: {
      去: { 题: "先到比什凯克（Бишкек）",
        说明: "比什凯克周边的路线都可以当天从市区来回。玛纳斯国际机场（Манас）在城北约 25 公里。",
        表: [["新汽车站（Бишкек автовокзал）", "13 路公交", "20 索姆", "在城北，长途小巴在这里坐", ["bwp-bus"]], ["东汽车站（Восточный автовокзал）", "打车", "按表", "去凯格提、伊塞克阿塔方向的小巴在这里坐", ["ah-koltor-k", "ah-issykata"]], ["奥什市场（Ошский базар）", "市区公交", "20 索姆左右", "去索库卢克、卡什卡苏方向的小巴在这里坐", ["ah-belag", "ah-boirok"]]],
        提醒: "旧攻略里的“西汽车站”（Западный автовокзал）已经关了，从那里发的车现在多在新汽车站，出发前再问一次。周末也可以报本地徒步团，当天来回，一般 500 索姆起。", 源: ["bwp-bus", "ah-boirok"] },
      租: { 文: "比什凯克可以租到帐篷、睡袋和登山杖，Splav 店卖脱水食品和气罐。", 源: ["bwp", "lp-best"] }
    }
  },
  来源: {
    "osm-alakul": ["OpenStreetMap: Karakol Gorge – Ala-Kul – Altyn Arashan – Ak-Suu", "https://www.openstreetmap.org/relation/12350207", "开放街图上的整条步道"],
    "osm": ["OpenStreetMap", "https://www.openstreetmap.org/copyright", "开放街图，步道、营地、水源位置，2026 年 12 月 24 日的数据"],
    "wv-karakol": ["Wikivoyage: Karakol", "https://en.wikivoyage.org/wiki/Karakol", "维基导游，票价更新到 2026 年 5 月"],
    "jon": ["Journal of Nomads: Ala Kul Trek", "https://www.journalofnomads.com/ala-kul-trek/", "作者走过 12 次，2026 年版"],
    "bwp": ["Beyond Wild Places: Complete Guide to the Ala Kul Trek", "https://beyondwildplaces.com/guide-to-the-ala-kul-trek-kyrgyzstan/", "四天实走记录，2025 年 8 月"],
    "bwp-bus": ["Beyond Wild Places: How to Get from Bishkek to Karakol", "https://beyondwildplaces.com/how-to-get-from-bishkek-to-karakol-issyk-kul/", "2025 年"],
    "aot": ["Asia Odyssey Travel: Bishkek to Karakol", "https://www.asiaodysseytravel.com/kyrgyzstan/bishkek-to-karakol.html", "旅行社，2026 年版"],
    "kyrgyzlife": ["Kyrgyz Life: Yurt Camps", "https://kyrgyzlife.com/yurt-camps", "营地价目，2026 年 12 月查看"],
    "sputnik-park": ["Sputnik Кыргызстан: В природном парке Каракол установили экопост", "https://ru.sputnik.kg/20251102/karakol-park-ekopost-vezd-plata-1097585839.html", "2025 年 11 月 2 日"],
    "too-permit": ["Too.kg: Kyrgyzstan Border Permit 2026", "https://tours.too.kg/permit", "代办机构，2026 年 10 月更新"],
    "bt": ["Business Today: Ak-Suu Transverse yurt camps", "https://www.businesstoday.in/world/story/good-news-for-trekkers-kyrgyzstan-opens-up-remote-110-km-trek-with-yurt-camps-meals-and-overnight-stays-558993-2026-10-01", "2026 年 10 月 1 日"],
    "fcdo": ["GOV.UK: Getting help in Kyrgyzstan", "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/getting-help", "英国外交部，2026 年 12 月查看"],
    "jon21": ["Journal of Nomads: 21 best Jyrgalan and Karakol trekking trails", "https://www.journalofnomads.com/hiking-in-kyrgyzstan-jyrgalan-karakol/", "2023 年版"],
    "lp-best": ["Lonely Planet: 7 extraordinary mountain hikes in Kyrgyzstan", "https://www.lonelyplanet.com/articles/best-hikes-in-kyrgyzstan", "孤独星球"]
  }
};

Object.assign(window.公共内容.来源, {
 "ah-arboretum": [
  "Asia Hikes: Ak Suu Arboretum",
  "https://www.asia-hikes.com/ak-suu-arboretum/",
  "作者实走记录，2020 年更新"
 ],
 "ah-ast": [
  "Asia Hikes: Ak Suu Transverse Trek",
  "https://www.asia-hikes.com/kyrgyzstan-ak-suu-transverse-trek/",
  "作者实走记录，2023 年更新"
 ],
 "ah-alakol": [
  "Asia Hikes: Alakol Lake Trek",
  "https://www.asia-hikes.com/kyrgyzstan-alakol-lake-trek/",
  "作者实走记录，2024 年更新"
 ],
 "ah-boz": [
  "Asia Hikes: Boz Uchuk Lakes",
  "https://www.asia-hikes.com/kyrgyzstan-boz-uchuk-lakes/",
  "作者实走记录，2021 年更新"
 ],
 "ah-koltor-j": [
  "Asia Hikes: Kol-Tor (Lower Jergez)",
  "https://www.asia-hikes.com/kyrgyzstan-kol-tor-lower-jergez/",
  "作者实走记录，2024 年更新"
 ],
 "ah-kokj": [
  "Asia Hikes: Kok Jaiyk Waterfall (Jeti Oguz)",
  "https://www.asia-hikes.com/kyrgyzstan-kok-jaiyk-waterfall-jeti-oguz/",
  "作者实走记录，2025 年更新"
 ],
 "ah-tiorgen": [
  "Asia Hikes: Tiorgen Ak-Suu High Loop",
  "https://www.asia-hikes.com/kyrgyzstan-tiorgen-ak-suu-high-loop/",
  "作者实走记录，2025 年更新"
 ],
 "ah-merz": [
  "Asia Hikes: Merzbacher Lake and Enilchek",
  "https://www.asia-hikes.com/kyrgyzstan-merzbacher-lake-enilchek/",
  "作者实走记录，2024 年更新"
 ],
 "ah-atj": [
  "Asia Hikes: At Jailoo Lake",
  "https://www.asia-hikes.com/kyrgyzstan-at-jailoo-lake/",
  "作者实走记录，2024 年更新"
 ],
 "ah-shatyly": [
  "Asia Hikes: Shatyly Panorama",
  "https://www.asia-hikes.com/kyrgyzstan-shatyly-panorama/",
  "作者实走记录，2021 年更新"
 ],
 "ah-petro": [
  "Asia Hikes: Ak Sai Petroglyphs",
  "https://www.asia-hikes.com/kyrgyzstan-ak-sai-petroglyphs/",
  "作者实走记录，2024 年更新"
 ],
 "ah-aksai": [
  "Asia Hikes: Ak Sai Panorama",
  "https://www.asia-hikes.com/kyrgyzstan-ak-sai-panorama/",
  "作者实走记录，2023 年更新"
 ],
 "ah-choktal": [
  "Asia Hikes: Chok-Tal Valley",
  "https://www.asia-hikes.com/kyrgyzstan-chok-tal-valley/",
  "作者实走记录，2024 年更新"
 ],
 "ah-alaarcha": [
  "Asia Hikes: Ala-Archa Valley Trail",
  "https://www.asia-hikes.com/kyrgyzstan-ala-archa-trail/",
  "作者实走记录，2024 年更新"
 ],
 "ah-ratsek": [
  "Asia Hikes: Ratsek Hut",
  "https://www.asia-hikes.com/kyrgyzstan-ratsek-hut/",
  "作者实走记录，2021 年更新"
 ],
 "ah-adygene": [
  "Asia Hikes: Adygene Glacier Loop",
  "https://www.asia-hikes.com/kyrgyzstan-adygene-glacier-loop/",
  "作者实走记录，2024 年更新"
 ],
 "ah-issykata": [
  "Asia Hikes: Issyk-Ata Waterfall",
  "https://www.asia-hikes.com/kyrgyzstan-issyk-ata-waterfall/",
  "作者实走记录，2024 年更新"
 ],
 "ah-koltor-k": [
  "Asia Hikes: Kol Tor Lake (Kegety)",
  "https://www.asia-hikes.com/kyrgyzstan-kol-tor-lake-kegety/",
  "作者实走记录，2024 年更新"
 ],
 "ah-belag": [
  "Asia Hikes: Belagorka Waterfall",
  "https://www.asia-hikes.com/kyrgyzstan-belagorka-waterfall/",
  "作者实走记录，2024 年更新"
 ],
 "ah-boirok": [
  "Asia Hikes: Boirok Grove",
  "https://www.asia-hikes.com/kyrgyzstan-boirok-grove/",
  "作者实走记录，2024 年更新"
 ],
 "ah-suluu": [
  "Asia Hikes: Suluutor Lakes",
  "https://www.asia-hikes.com/kyrgyzstan-suluutor-lakes/",
  "作者实走记录，2025 年更新"
 ],
 "ah-song": [
  "Asia Hikes: Song Kol Lake from Kyzart Pass",
  "https://www.asia-hikes.com/kyrgyzstan-song-kol-lake-kyzart-pass/",
  "作者实走记录，2024 年更新"
 ],
 "ah-shaar": [
  "Asia Hikes: Shaar Waterfall (At-Bashi)",
  "https://www.asia-hikes.com/kyrgyzstan-shaar-waterfall-at-bashi/",
  "作者实走记录，2026 年更新"
 ],
 "ah-koltor-a": [
  "Asia Hikes: Kol Tor Lake (At Bashi)",
  "https://www.asia-hikes.com/kyrgyzstan-kol-tor-lake-at-bashi/",
  "作者实走记录，2024 年更新"
 ],
 "ah-aktash": [
  "Asia Hikes: Ak Tash (Naryn)",
  "https://www.asia-hikes.com/kyrgyzstan-ak-tash-naryn/",
  "作者实走记录，2024 年更新"
 ],
 "ah-sary": [
  "Asia Hikes: Sary-Chelek Lakes Loop",
  "https://www.asia-hikes.com/kyrgyzstan-sary-chelek-lakes-loop-jalalabad/",
  "作者实走记录，2025 年更新"
 ],
 "ah-arsl": [
  "Asia Hikes: Arslanbob Loop Walk",
  "https://www.asia-hikes.com/kyrgyzstan-arslanbob-loop-walk/",
  "作者实走记录，2025 年更新"
 ],
 "ah-tulpar": [
  "Asia Hikes: Tulpar-Köl Panorama",
  "https://www.asia-hikes.com/kyrgyzstan-tulpar-kol-panorama/",
  "作者实走记录，2025 年更新"
 ],
 "ah-kezh": [
  "Asia Hikes: Kezhige-Kol (Alay)",
  "https://www.asia-hikes.com/kyrgyzstan-kezhige-kol-alay/",
  "作者实走记录，2025 年更新"
 ],
 "ah-kaindy": [
  "Asia Hikes: Chon Kaindy Valley Trail",
  "https://www.asia-hikes.com/kyrgyzstan-chon-kaindy/",
  "作者实走记录，2020 年更新"
 ],
 "ns-day": [
  "NOMADasaurus: Day Hikes from Jyrgalan",
  "https://www.nomadasaurus.com/day-hikes-from-jyrgalan/",
  "当地步道标记者写的一日线指南"
 ],
 "ns-bulak": [
  "NOMADasaurus: Bulak-Ashuu Lakes Trek",
  "https://www.nomadasaurus.com/bulak-ashuu-lakes-trek-kyrgyzstan/",
  "2026 年版"
 ],
 "ns-kesk": [
  "NOMADasaurus: Keskenkija Loop Trek",
  "https://www.nomadasaurus.com/ultimate-guide-keskenkija-loop-trek-jyrgalan-kyrgyzstan/",
  "参与标记这条步道的人写的，2017 年走"
 ],
 "knt14": [
  "Kyrgyz Nomad Trail: Section 14 Karakol",
  "https://kyrgyznomadtrail.com/en/sections/karakol",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "jon-kel": [
  "Journal of Nomads: Kel Suu Lake",
  "https://www.journalofnomads.com/kel-suu-lake-kyrgyzstan/",
  "作者去过十多次"
 ],
 "jon-tash": [
  "Journal of Nomads: Tash Rabat Caravanserai",
  "https://www.journalofnomads.com/tash-rabat-caravanserai-kyrgyzstan/",
  "含熊猫垭口走法"
 ],
 "jon-song": [
  "Journal of Nomads: Hike to Song Kul independently",
  "https://www.journalofnomads.com/hiking-to-song-kul-lake-itineraries/",
  "两条自助走法"
 ],
 "wv-song": [
  "Wikivoyage: Song Kul",
  "https://en.wikivoyage.org/wiki/Song_Kul",
  "维基导游"
 ],
 "wv-naryn": [
  "Wikivoyage: Naryn",
  "https://en.wikivoyage.org/wiki/Naryn",
  "维基导游"
 ],
 "kt-jailoo": [
  "Kyrgyzstan-tourism.com: Jailoo Hopping, 9-Day Trek from Shamshy to Song-Kol",
  "https://kyrgyzstan-tourism.com/tours/jailoo-hopping-to-the-lake-song-kul-for-9-days/",
  "本地旅行社行程"
 ],
 "wander": [
  "Wanderlust: Issyk Köl Trail Network",
  "https://www.wanderlustmagazine.com/inspiration/hiking-issyk-kol-trail-kyrgyzstan/",
  "2017 年，2024 年更新"
 ],
 "wv-kochkor": [
  "Wikivoyage: Kochkor",
  "https://en.wikivoyage.org/wiki/Kochkor",
  "维基导游"
 ],
 "jon-alay": [
  "Journal of Nomads: Best hikes in the Alay Mountains",
  "https://www.journalofnomads.com/kyrgyzstan-hiking-osh-alay-mountains/",
  "作者走过其中大部分"
 ],
 "jon-arsl": [
  "Journal of Nomads: Arslanbob Travel Guide",
  "https://www.journalofnomads.com/arslanbob-kyrgyzstan-travel-guide/",
  "作者骑马走过圣湖"
 ],
 "jon-sary": [
  "Journal of Nomads: Sary Chelek Lake",
  "https://www.journalofnomads.com/sary-chelek-lake-kyrgyzstan/",
  "含门票和露营规定"
 ],
 "unc-alay": [
  "Uncornered Market: Trekking in the Alay Mountains",
  "https://uncorneredmarket.com/alay-mountains-kyrgyzstan-trekking/",
  "作者走过两次"
 ],
 "takali": [
  "Takali: Alay Traverse",
  "https://iguana-blueberry-g5tf.squarespace.com/alay-traverse",
  "路线作者 2025、2026 年实走"
 ],
 "vk-karavshin": [
  "Visit Kyrgyzstan: Karavshin Gorge",
  "https://visitkyrgyzstan.org/destinations/karavshin",
  "2026 年版"
 ],
 "us-advisory": [
  "U.S. Department of State: Kyrgyz Republic Travel Advisory",
  "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/kyrgyz-republic-travel-advisory.html",
  "出发前看最新版"
 ],
 "hz-naryn": [
  "Horizon Guides: From Issyk-Kul to Naryn",
  "https://horizonguides.com/kyrgyzstan/experiences/issyk-kul-to-naryn",
  "行程简介，约 150 公里、8–10 天"
 ],
 "wikiloc-chuy": [
  "Wikiloc: Hiking trails in Chüy",
  "https://no.wikiloc.com/trails/hiking/kyrgyzstan/chuy",
  "用户实走轨迹，2026 年 12 月查看"
 ],
 "tik-skazka": [
  "This is Kyrgyzstan: Skazka (Fairytale) Canyon Guide",
  "https://thisis-kyrgyzstan.com/guides/skazka-canyon-guide",
  "2026 年版"
 ],
 "amt-barskoon": [
  "Asia Mix Travel: Barskoon Gorge",
  "https://asiamixtravel.com/blog/barskoon-gorge",
  "旅行社，2026 年查看"
 ],
 "cbt-twopass": [
  "CBT Kyrgyzstan: Two pass tour",
  "https://cbtkyrgyzstan.com/tour/two-pass-tour/",
  "社区旅游组织的七天行程"
 ],
 "cbt-naryn": [
  "CBT Kyrgyzstan: Bokonbaevo – Naryn Trekking Tour",
  "https://cbtkyrgyzstan.com/tour/bokonbaevo-naryn-trekking-tour/",
  "社区旅游组织的七天行程"
 ],
 "24kg-ala": [
  "24.kg: В парке «Ала-Арча» подорожала стоимость входа",
  "https://24.kg/obschestvo/377471_vparke_ala-archa_podorojala_stoimost_vhoda_ivyezda_elektromobiley/",
  "2026 年 6 月新闻"
 ],
 "akchabar": [
  "Акчабар: сколько стоит доехать до «Ала-Арчи»",
  "https://www.akchabar.kg/article/mnenie-omthqtdxrzcoifeu/otdykh-vblizi-bishkeka-skolko-stoit-doekhat-do-alaarchi",
  "2025 年"
 ],
 "banks-ala": [
  "Banks.kg: Новые правила «Ала-Арчи»",
  "https://banks.kg/news/new-rules-ala-archa-updated-park-cost",
  "2025 年"
 ],
 "asn-kono": [
  "ASocialNomad: How to Visit Konorchek Canyon",
  "https://asocialnomad.com/kyrgyzstan/visit-konorchek-canyon/",
  "2026 年查看"
 ],
 "nl-alamedin": [
  "Nomad's Land: Alamedin gorge",
  "https://nomadsland.travel/en/before-you-go/kyrgyzstan/sights/alamedin-gorge",
  "本地旅行社"
 ],
 "evisa": [
  "e-VISA of the Kyrgyz Republic",
  "https://www.evisa.e-gov.kg/get_information.php?lng=en",
  "吉尔吉斯官方电子签证网站，2026 年 12 月 26 日选“China”查询"
 ],
 "kg-emb": [
  "中国驻吉尔吉斯斯坦大使馆：重要通知",
  "https://kg.china-embassy.gov.cn/lsqws/lsfw/",
  "2026 年 12 月 14 日的安全提醒"
 ],
 "kg-emb7": [
  "中国驻吉尔吉斯斯坦大使馆：持美国等 3 年以上有效签证免签入吉的提醒",
  "https://kg.china-embassy.gov.cn/chn/lsqws/lsfw/202406/t20240614_11436438.htm",
  "2024 年 6 月"
 ],
 "kg-over": [
  "中国驻吉尔吉斯斯坦大使馆：领事提醒",
  "https://kg.china-embassy.gov.cn/lsqws/lsfw/202606/t20260616_11946403.htm",
  "签证逾期的罚费，2026 年 6 月"
 ],
 "vk-visa": [
  "Visit Kyrgyzstan: Visa & E-Visa Guide 2026",
  "https://www.visitkyrgyzstan.org/visa/",
  "旅游网站，签证费和审核时间"
 ],
 "nbkr": [
  "Банки Кыргызстана: курсы НБ КР на 25 декабря 2026",
  "https://banks.kg/news/nbkr-exchange-rates-for-25-december-2026",
  "吉尔吉斯国家银行汇率"
 ],
 "o-esim": [
  "Kaktus.media: Связь О! для иностранцев",
  "https://kaktus.media/doc/549742_sviaz_o_dlia_inostrancev:_esim_onlayn_ili_sim_karta_po_pasporty_luboy_strany.html",
  "运营商 O! 的推广文章，2026 年 7 月"
 ],
 "jyrgalan": [
  "Destination Jyrgalan",
  "https://jyrgalan.com/",
  "吉尔加兰当地旅游组织"
 ],
 "knt-chatkal-valley": [
  "Kyrgyz Nomad Trail: Section 1 Chatkal Valley",
  "https://kyrgyznomadtrail.com/en/sections/chatkal-valley",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-aflatun": [
  "Kyrgyz Nomad Trail: Section 2 Aflatun",
  "https://kyrgyznomadtrail.com/en/sections/aflatun",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-sary-chelek": [
  "Kyrgyz Nomad Trail: Section 3 Sary Chelek",
  "https://kyrgyznomadtrail.com/en/sections/sary-chelek",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-toktogul": [
  "Kyrgyz Nomad Trail: Section 4 Toktogul",
  "https://kyrgyznomadtrail.com/en/sections/toktogul",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-arslanbob": [
  "Kyrgyz Nomad Trail: Section 5 Arslanbob",
  "https://kyrgyznomadtrail.com/en/sections/arslanbob",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-kara-suu": [
  "Kyrgyz Nomad Trail: Section 6 Kara Suu",
  "https://kyrgyznomadtrail.com/en/sections/kara-suu",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-fergana-range": [
  "Kyrgyz Nomad Trail: Section 7 Fergana Range",
  "https://kyrgyznomadtrail.com/en/sections/fergana-range",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-tash-rabat": [
  "Kyrgyz Nomad Trail: Section 8 Tash Rabat",
  "https://kyrgyznomadtrail.com/en/sections/tash-rabat",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-at-bashi": [
  "Kyrgyz Nomad Trail: Section 9 At Bashi",
  "https://kyrgyznomadtrail.com/en/sections/at-bashi",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-kel-suu": [
  "Kyrgyz Nomad Trail: Section 10 Kel Suu",
  "https://kyrgyznomadtrail.com/en/sections/kel-suu",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-ak-sai": [
  "Kyrgyz Nomad Trail: Section 11 Ak Sai",
  "https://kyrgyznomadtrail.com/en/sections/ak-sai",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-naryn-river": [
  "Kyrgyz Nomad Trail: Section 12 Naryn River",
  "https://kyrgyznomadtrail.com/en/sections/naryn-river",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-arabel": [
  "Kyrgyz Nomad Trail: Section 13 Arabel",
  "https://kyrgyznomadtrail.com/en/sections/arabel",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-karakol": [
  "Kyrgyz Nomad Trail: Section 14 Karakol",
  "https://kyrgyznomadtrail.com/en/sections/karakol",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-djyrgalan": [
  "Kyrgyz Nomad Trail: Section 15 Djyrgalan",
  "https://kyrgyznomadtrail.com/en/sections/djyrgalan",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-sary-jazz": [
  "Kyrgyz Nomad Trail: Section 16 Sary Jazz",
  "https://kyrgyznomadtrail.com/en/sections/sary-jazz",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-engilchek": [
  "Kyrgyz Nomad Trail: Section 17 Engilchek",
  "https://kyrgyznomadtrail.com/en/sections/engilchek",
  "游牧步道官网，2026 年 12 月查看"
 ],
 "knt-faq": [
  "Kyrgyz Nomad Trail: FAQ",
  "https://kyrgyznomadtrail.com/en/faq",
  "游牧步道官网常见问题，2026 年 12 月查看"
 ],
 "exp-asie": [
  "Expérience Outdoor: Traversée de l'Asie Centrale à pied, 2000 km",
  "https://www.experience-outdoor.com/traversee-de-lasie-centrale-a-pied-2000-km",
  "路线作者 2022 年实走，法语"
 ],
 "osm-asie": [
  "OpenStreetMap: hiking relations by Expérience Outdoor",
  "https://www.openstreetmap.org/relation/19847461",
  "开放街图里的分段轨迹，从阿拉湖垭口一段开始"
 ]
});
