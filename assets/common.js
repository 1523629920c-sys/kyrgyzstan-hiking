/* 全站共用内容：来源库、装备、各地区怎么到。路线里用代号引用来源。 */
window.公共内容 = {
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
        说明: "南部路线以奥什为中转：往南去阿赖和列宁峰，往北经马纳斯（旧名贾拉拉巴德）去阿尔斯兰博布和萨雷切列克。",
        表: [
          ["比什凯克飞奥什", "约 45 分钟", "看航空公司", "班次多，最省时间。伊斯坦布尔、阿拉木图也有直飞奥什的航班", ["takali"]],
          ["比什凯克拼车到奥什", "约 11–12 小时", "约 1,200 索姆", "新汽车站，坐满就走。这条路没有大巴和小巴", ["jon-alay"]],
          ["比什凯克拼车到马纳斯（旧名贾拉拉巴德）", "约 9–10 小时", "约 800 索姆", "去阿尔斯兰博布和萨雷切列克更顺路", ["jon-arsl"]],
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
 "kt-patagonia": [
  "Kyrgyzstan Tourism: Discovery of Asian Patagonia",
  "https://kyrgyzstan-tourism.com/tours/discovery-asian-patagonia/",
  "旅行社 10 天团的行程，2026 年 12 月查看"
 ],
 "st-aksu": [
  "Stanford: Ak-Su and Kara-Su valleys, 2004",
  "https://ai.stanford.edu/~latombe/mountain/photo/central-asia-04/aksu.htm",
  "2004 年 8 天环线的照片记录，年代较早"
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
 "mw-377": [
  "MyWay: Karakol to Boz-Uchuk, Marshrutka #377",
  "https://myway.kg/en/transport-guides/karakol-to-boz-uchuk-marshrutka-377-how-to",
  "2026 年 6 月更新"
 ],
 "mw-331": [
  "MyWay: Karakol to Jyrgalan by Marshrutka #331",
  "https://myway.kg/en/transport-guides/how-to-get-to-jyrgalan-village-from-karakol-shared-bus",
  "2026 年 5 月更新"
 ],
 "mw-skazka": [
  "MyWay: Karakol to Fairy Tale Canyon by Marshrutka",
  "https://myway.kg/en/transport-guides/how-to-get-from-karakol-to-fairytale-canyon-by-marshrutka",
  "2026 年 7 月更新"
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
 ],
 "a-hkg-aksay": [
  "Ak-Say Waterfall trail, Ala-Archa — how to get there & tips",
  "https://hiking.kg/en/bishkek/ak-say",
  "本地徒步作者自建的路线网站，实走说明带里程和爬升，2025–2026 年"
 ],
 "a-teoh-aksai": [
  "Day trip to Ala Archa National Park without a guide",
  "https://aaronteoh.com/ala-archa-1-day/",
  "旅行者自己走到瀑布的记录，2018 年 6 月走"
 ],
 "a-pin-ratsek": [
  "Hiking Ratsek Hut in Ala Archa National Park, Kyrgyzstan",
  "https://www.pinayhakawati.com/hiking-ratsek-hut-ala-archa-national-park/",
  "旅行博主实走到小屋的分段记录，交通信息 2025 年更新"
 ],
 "a-jbb-ala": [
  "Visiting Ala Archa National Park From Bishkek (2026 Guide)",
  "https://journeybybackpack.com/kyrgyzstan/ala-archa-from-bishkek/",
  "旅行博主 2025 年去公园的记录，因施工没找到瀑布步道入口"
 ],
 "a-kaktus-close": [
  "В природном парке \"Ала-Арча\" временно закрыли популярные туристические маршруты",
  "https://kaktus.media/doc/512013_v_prirodnom_parke_ala_archa_vremenno_zakryli_popyliarnye_tyristicheskie_marshryty.html",
  "当地新闻转公园公告，2024 年 10 月：因落石临时封闭瀑布和小屋步道"
 ],
 "a-hkg-issyk": [
  "Issyk-Ata Gorge, hot springs & waterfalls — day trip from Bishkek",
  "https://hiking.kg/en/chuy/issyk-ata",
  "本地徒步作者自建的路线网站，分开讲两岸的两个瀑布，2025–2026 年"
 ],
 "a-pin-koltor": [
  "Hike the turquoise-blue lake of Kol-Tor Lake at 2733 MASL in Kegeti",
  "https://www.pinayhakawati.com/kol-tor-lake-hike/",
  "旅行博主 2022 年 10 月实走记录，有手表里程"
 ],
 "a-hkg-koltor": [
  "Kol Tor Lake hike from Bishkek — route, map, distance & trekking guide",
  "https://hiking.kg/en/chuy/kol-tor",
  "本地徒步作者自建的路线网站，2025–2026 年"
 ],
 "a-hkg-sulutor": [
  "Sulutor Lakes — high-altitude tundra near Too-Ashuu Pass",
  "https://hiking.kg/en/chuy/sulutor",
  "本地徒步作者自建的路线网站，2025–2026 年"
 ],
 "a-pin-alamedin": [
  "Alamedin Gorge Loop Hike in Kyrgyzstan: Easy Trail Near Bishkek",
  "https://www.pinayhakawati.com/alamedin-gorge-loop-hike-kyrgyzstan/",
  "旅行博主 2025 年 8 月实走记录，写明每处过水"
 ],
 "a-hkg-alamedin": [
  "Alamedin Gorge — easy hiking and Teke-Tor Waterfall near Bishkek",
  "https://hiking.kg/en/bishkek/alamedin",
  "本地徒步作者自建的路线网站，有 2026 年施工更新"
 ],
 "a-24kg-alamedin": [
  "В Аламединском ущелье ради дороги продолжают вырубать ели и уничтожать тропы",
  "https://24.kg/agent_024/376565_valamedinskom_uschele_radi_dorogi_prodoljayut_vyirubat_eli_iunichtojat_tropyi/",
  "当地新闻，2026 年 6 月：峡谷里为水电站修路，挖断部分小路"
 ],
 "a-pin-adygene": [
  "Hiking Guide: Adygene Glacier Lake Hike, Ala Archa National Park",
  "https://www.pinayhakawati.com/adygene-glacier-lake-hike-ala-archa-national-park/",
  "旅行博主 2025 年夏天一日往返的分段记录"
 ],
 "a-mns-adygene": [
  "How to hike Adygene Lake in Ala Archa National Park",
  "https://mattsnextsteps.com/how-to-hike-adygene-lake-in-ala-archa-national-park/",
  "旅行博主 2025 年 7 月露营三天走到湖边的记录"
 ],
 "a-pyf-ala": [
  "Top Hiking Trails in Ala Archa National Park You Shouldn’t Miss",
  "https://www.pinyourfootsteps.com/top-hiking-trails-in-ala-archa-national-park-you-shouldnt-miss/",
  "旅行博主在公园里连走多条路线的记录，2025 年 9 月发表"
 ],
 "a-hkg-adygene": [
  "Adygene: a scenic loop trail in Ala-Archa — map, route and how to get there",
  "https://hiking.kg/en/bishkek/adygene",
  "本地徒步作者自建的路线网站，写明在现场找过哪些过河点，2025–2026 年"
 ],
 "a-ah-comment": [
  "Kyrgyzstan: Ala-Archa Valley Trail（文末读者留言）",
  "https://www.asia-hikes.com/kyrgyzstan-ala-archa-trail/",
  "本页所用攻略下面另一位徒步者的留言，2023 年 8 月走，警告桥没了、上段有崩石"
 ],
 "a-hkg-belogorka": [
  "Belogorka Waterfall — the highest waterfall in the Chuy Region",
  "https://hiking.kg/en/chuy/belogorka",
  "本地徒步作者自建的路线网站，写明在哪过桥、走哪一岸，2025–2026 年"
 ],
 "a-hkg-konorchek": [
  "Konorchek Canyons — sandstone labyrinth in Boom Gorge, Kyrgyzstan",
  "https://hiking.kg/en/chuy/konorchek",
  "本地徒步作者自建的路线网站，2025–2026 年"
 ],
 "a-kaktus-kono": [
  "Двое туристов из России застряли в горах Кемина во время схода селя",
  "https://kaktus.media/doc/464792_dvoe_tyristov_iz_rossii_zastriali_v_gorah_kemina_vo_vremia_shoda_selia.html",
  "当地新闻转紧急情况部通报，2022 年 8 月：两名游客在峡谷遇泥石流受伤"
 ],
 "b-giga-ukok1": [
  "Ascent to Lake Köl Ükök I. - Arid valley to the ford",
  "https://www.gigaplaces.com/en/article-ascent-to-lake-kol-ukok-i/",
  "捷克旅行网站上一位徒步者的分段图文记录，2015 年发布，写从科奇科尔到特尔斯河边"
 ],
 "b-giga-ukok2": [
  "Ascent to Lake Köl Ükök II. - Across meadows and moraine to the lake",
  "https://www.gigaplaces.com/en/article-ascent-to-lake-kol-ukok-ii/",
  "同一作者的下半段，2015 年发布，写过河以后到湖边"
 ],
 "b-bwp-ukok": [
  "An Essential Guide to Kol Ukok Lake, Kyrgyzstan",
  "https://beyondwildplaces.com/guide-to-kol-ukok-lake-kyrgyzstan/",
  "旅行博主徒步上湖、住两晚、再走上湖的攻略，2025 年发布，2026 年更新"
 ],
 "b-bear-ukok": [
  "What to do in Kochkor - Hiking to Kol Ukok",
  "https://www.abearandapig.com/hiking-to-kol-ukok/",
  "一对旅行博主的两天徒步记录，页面没写日期，评论约在 7 年前"
 ],
 "b-cbt-aktash": [
  "CBT Naryn: Ak-Tash Rocky Mountains Horsetrek",
  "https://www.cbt-naryn.com/aktash.html",
  "CBT 纳伦官网的一日骑马线说明，写明陡的地方可以下马步行；页面没写日期"
 ],
 "b-party-kelsuu": [
  "The Complete Guide To Visiting Kel Suu Lake, Kyrgyzstan",
  "https://thepartyingtraveler.com/complete-guide-kel-suu-lake-kyrgyzstan/",
  "独自旅行的博主不请向导走到湖边的攻略，2025 年 9 月发布，2026 年更新"
 ],
 "b-eto-kelsuu": [
  "Kel Suu Lake: Kyrgyzstan's Hidden Gem",
  "https://exploretraveloasis.com/kel-suu-lake-kyrgyzstan/",
  "旅行博主的实走攻略，2023 年发布，2026 年更新，许可办理写得细"
 ],
 "b-cbt-permit": [
  "CBT Naryn: Permits",
  "https://www.cbt-naryn.com/permits.html",
  "CBT 纳伦官网的边境许可说明；页面没写日期"
 ],
 "b-kaktus-kelsuu": [
  "Ужесточаются правила посещения озера Кель-Суу",
  "https://kaktus.media/doc/516366_yjestochautsia_pravila_posesheniia_ozera_kel_syy.html",
  "吉尔吉斯新闻网站转述自然资源部的通告，2025 年 1 月 17 日"
 ],
 "b-cbt-koltor": [
  "CBT Naryn: Kol Tor 2 Day",
  "https://www.cbt-naryn.com/koltor2day.html",
  "CBT 纳伦官网的两天行程表，只有一句写到步行时间，不是走法说明；页面没写日期"
 ],
 "b-kgroutes-koltor": [
  "Enchanting Kel-Suu Lake Expedition (13 Days)",
  "https://kyrgyzroutes.com/tour/kel-suu-lake-expedition-13-days/",
  "当地旅行社的行程介绍，其中一天骑马去这个湖；页面没写日期"
 ],
 "b-cbt-salkyn": [
  "CBT Naryn: Salkyn Tor",
  "https://www.cbt-naryn.com/salkyntor.html",
  "CBT 纳伦官网的徒步路线说明，从入口写到冰川；页面没写日期"
 ],
 "b-cag-salkyn": [
  "Salkyn Tor National Park",
  "https://central-asia.guide/kyrgyzstan/destinations-kg/naryn/salkyn-tor-national-park/",
  "中亚旅行网站的公园介绍；页面没写日期"
 ],
 "b-cbt-tashrabat": [
  "CBT Naryn: Tash Rabat to Chatyr Kol",
  "https://www.cbt-naryn.com/tashchat.html",
  "CBT 纳伦官网的徒步路线说明，从驿站翻熊猫垭口到恰特尔科尔湖；页面没写日期"
 ],
 "b-bike-atbashi": [
  "At-Bashi Circuit",
  "https://bikepacking.com/routes/at-bashi-circuit/",
  "骑行网站的环线说明，作者 2025 年推车翻过熊猫垭口"
 ],
 "b-eto-tashrabat": [
  "Why Tash Rabat is Worth Your Time",
  "https://exploretraveloasis.com/tash-rabat-caravanserai-guide/",
  "旅行博主走到垭口的攻略，页面标着当年价格，没写走的日期"
 ],
 "b-catalyst-tash": [
  "Horse Trekking along the Kyrgyz Silk Road",
  "https://www.catalystplanet.com/travel-and-social-action-stories/horse-trekking-along-the-kyrgyz-silk-road",
  "骑马上垭口的游记，2025 年 8 月发布"
 ],
 "b-walko-tash": [
  "Walkopedia: Tash Rabat, account of this walk",
  "https://www.walkopedia.net/walks/walks-accounts.asp?WalkID=88",
  "2000 年 5 月徒步到垭口下雪坡的记录"
 ],
 "b-frogs-sary": [
  "Kyrgyzstan Trekking: Guide to Sary-Chelek in the Tian Shan Mountains",
  "https://www.zewanderingfrogs.com/sary-chelek/kyrgyzstan-trekking-guide-to-sary-chelek-tian-shan-mountains",
  "旅行博主从大门步行到湖边、露营两晚再走回来的攻略；页面没看到日期"
 ],
 "b-nicole-sary": [
  "How to Get to Sary Chelek, Kyrgyzstan",
  "https://adventuresoflilnicki.com/sary-chelek-kyrgyzstan/",
  "旅行博主去过不止一次的攻略，第一次步行加搭车，最近一次在 2025 年底"
 ],
 "b-meiman-sary": [
  "Sary-Chelek: lake walks and a stay in Arkyt",
  "https://meiman.kg/en/journal/sary-chelek-lake-walks-arkyt--18",
  "吉尔吉斯订房网站的介绍，2026 年 11 月发布"
 ],
 "b-nicole-izum": [
  "Trekking to Lake Izyumrudnoe",
  "https://adventuresoflilnicki.com/izyumrudnoe-lake-hike-kyrgyzstan/",
  "旅行博主走到湖边的攻略，2025 年 9 月发布，2026 年 7 月更新；湖名用俄语“翡翠”"
 ],
 "b-sailing-rock": [
  "Arslanbob: Hiking to Holy Rock",
  "https://sailingstonetravel.com/arslanbob-holy-rock-hike/",
  "旅行作者独自当天来回的详细记录，2026 年 11 月发布，走的是村子西边的线"
 ],
 "b-carav-lakes": [
  "Trek Guide: Arslanbob Holy Lakes (4 days)",
  "https://caravanistan.com/kyrgyzstan/things-to-do/trekking/arslanbob-holy-lakes/",
  "跟 CBT 向导走四天圣湖线的记录，第一天从村北上到圣石；页面没看到日期"
 ],
 "b-tdt-rock": [
  "Arslanbob - The Holy Rock - La Grande Chute d'Eau",
  "https://tracedetrail.fr/en/trace/103687",
  "法国轨迹网站上作者标明亲自走过的环线，圣石加大瀑布；没有文字说明"
 ],
 "b-jbh-lenin": [
  "The Base Camp of Lenin Peak and Beyond, Kyrgyzstan",
  "https://journeybeyondhorizon.com/base-camp-lenin-peak-kyrgyzstan/",
  "旅行作者 2024 年从图尔帕尔湖走到大本营的攻略，写了阿奇克塔什河上的桥"
 ],
 "c-seek": [
  "Ak Sai Canyon: The Kyrgyzstan Desert Landscape You NEED To See",
  "https://seekingthenow.com/central-asia/kyrgyzstan/ak-sai-canyon/",
  "旅行博主自驾去、日出日落各爬过一次的记录，2026 年 8 月发表"
 ],
 "c-trailw": [
  "Ak-Sai Canyon Kyrgyzstan: Overnight Adventure Guide",
  "https://trailwalkertravels.com/ak-sai-canyon-kyrgyzstan-overnight-guide/",
  "摄影博主的过夜记录，写的是 2025 年 7 月的路况，附停车处和山顶坐标"
 ],
 "c-wl-aksay": [
  "Ak say trail",
  "https://www.wikiloc.com/hiking-trails/ak-say-trail-217823415",
  "徒步者的单程轨迹和几句说明，2025 年 6 月"
 ],
 "c-lp-petro": [
  "Ak-Sai Petroglyphs",
  "https://www.lonelyplanet.com/points-of-interest/ak-sai-petroglyphs/1580633",
  "旅行指南的景点介绍，没署名、没写日期，说不准是否和本页用的攻略同一作者"
 ],
 "c-wl-kyzyltuu": [
  "Ak-Say - Kyzyl-Tuu",
  "https://www.wikiloc.com/hiking-trails/ak-say-kyzyl-tuu-266089577",
  "徒步者 2026 年 5 月录的轨迹，只有数字，没有文字说明，也没提岩画"
 ],
 "c-wl-petro": [
  "Ak-Sai Petroglyphs (South Shore Region)",
  "https://www.wikiloc.com/hiking-trails/ak-sai-petroglyphs-south-shore-region-25893645",
  "轨迹是本页所用攻略的配套轨迹，不算独立；有用的是 2024 年一位照着走的人留的短评"
 ],
 "c-sail": [
  "Hiking to the Ak-Suu Arboretum (& Hot Springs) from Karakol",
  "https://sailingstonetravel.com/ak-suu-arboretum-hot-spring/",
  "旅行博主从卡拉科尔反方向走到阿克苏的详细记录，页面 2026 年 12 月更新，没写明是哪年走的"
 ],
 "c-wl-arbo": [
  "Ak-Suu Arboretum (Karakol Region)",
  "https://www.wikiloc.com/hiking-trails/ak-suu-arboretum-karakol-region-22192597",
  "轨迹作者就是本页所用攻略的作者，不算独立；有用的是 2018–2026 年六位照着走的人写的评论"
 ],
 "c-trek1": [
  "Trekking Kyrgyzstan's Keskenkyia Loop, Day 1",
  "https://thetrek.co/trekking-kyrgyzstans-keskenkyia-loop-day-1/",
  "两人跟向导从村子走到这一带的牧场扎营，2019 年 7 月的日记"
 ],
 "c-bpa": [
  "The Best Things to do in Karakol, Kyrgyzstan",
  "https://www.backpackadventures.org/things-to-do-in-karakol-kyrgyzstan/",
  "多次去过卡拉科尔的旅行博主写的攻略，有观景台一节，页面 2026 年 7 月更新"
 ],
 "c-local": [
  "21 Unique Things to Do in Karakol Kyrgyzstan",
  "https://localadventurer.com/things-to-do-in-karakol-kyrgyzstan/",
  "两位旅行博主走后写的一小段，2017 年发表，2023 年更新"
 ],
 "c-nomad": [
  "The 'Be a Nomad' Trek Mini-Guide - Alay Mountains, Kyrgyzstan",
  "https://www.nomadasaurus.com/be-a-nomad-trek-kyrgyzstan/",
  "没请向导、独自走三天的游记，第一天就是从奇伊尔奇克翻山到萨雷奥伊，2019 年更新"
 ],
 "c-cbt-kumbel": [
  "Kumbell mountains, day trip",
  "https://cbtkyrgyzstan.com/tour/kumbell-mountains-day-trip/",
  "CBT 的一日徒步路线说明，没写日期，2026 年 12 月查看"
 ],
 "c-wl-ailbz": [
  "Jyrgalan, Ailampa lake, Boz Uchuk lakes, Boz Uchuk",
  "https://www.wikiloc.com/hiking-trails/jyrgalan-ailampa-lake-boz-uchuk-lakes-boz-uchuk-26666882",
  "一个人五天徒步的轨迹和长篇说明，2018 年 7 月，前两天走到下湖再退回岔路"
 ],
 "c-wl-ail": [
  "Ailampa Lakes Trek (Jyrgalan Region)",
  "https://www.wikiloc.com/hiking-trails/ailampa-lakes-trek-jyrgalan-region-25817115",
  "为当地步道项目录的环线轨迹，2018 年 6 月；2022 年有三个人在评论里写了实走情况"
 ],
 "c-trek2": [
  "Trekking Kyrgyzstan's Keskenkyia Loop, Day 2",
  "https://thetrek.co/trekking-kyrgyzstans-keskenkyia-loop-day-2/",
  "两人跟向导和马夫走，2019 年 7 月，当天从谷中营地到下湖来回"
 ],
 "c-atc": [
  "Trekking in Karakol: Kyzyl Suu to Jeti Oguz trek",
  "https://againstthecompass.com/en/trekking-in-karakol/",
  "一位旅行博主自己走完全程写的逐日攻略，2017 年发表，页面 2026 年 8 月更新过"
 ],
 "c-prisma": [
  "Trekking from Kyzyl-Suu to Jeti-Oguz, crossing the Archa Tor pass",
  "https://elprismadefer.com/en/trekking-kyzyl-suu-jeti-oguz-cruzando-archa-tor/",
  "独自徒步者写的三天游记，2025 年 8 月发表，2026 年 3 月更新，没写明是哪年走的"
 ],
 "c-terskey": [
  "Терскей — 2018, перевал Арчатор",
  "https://medium.com/@athlon0x01/%D1%82%D0%B5%D1%80%D1%81%D0%BA%D0%B5%D0%B9-2018-%D0%BF%D0%B5%D1%80%D0%B5%D0%B2%D0%B0%D0%BB-%D0%B0%D1%80%D1%87%D0%B0%D1%82%D0%BE%D1%80-754fa5da7090",
  "五人自助队的逐日日记（俄语），2018 年 8 月走"
 ],
 "c-diverg": [
  "Essential Kyrgyzstan Trekking Guide: Chon' Kyzyl Suu to Jeti Oguz",
  "https://www.divergenttravelers.com/kyrgyzstan-trekking/",
  "两位旅行博主请向导走的三天记录，页面日期 2020 年 5 月，没写明是哪年走的"
 ],
 "c-wl-archa": [
  "Jety-Oguz Archa-Tor Kyzyl-Suu 27july2019 3nights",
  "https://www.wikiloc.com/hiking-trails/jety-oguz-archa-tor-kyzyl-suu-27july2019-3nights-39359720",
  "一个人反方向走的轨迹和说明，2019 年 7 月，2022 年在评论里补充过"
 ],
 "c-trek3": [
  "Trekking Kyrgyzstan's Keskenkyia Loop, Day 3",
  "https://thetrek.co/trekking-kyrgyzstans-keskenkyia-loop-day-3/",
  "两人跟向导和马夫走五天环线的逐日日记，2019 年 7 月，这篇写翻吉尔加兰垭口和过秋普河"
 ],
 "c-trek4": [
  "Trekking Kyrgyzstan's Keskenkyia Loop, Day 4",
  "https://thetrek.co/trekking-kyrgyzstans-keskenkyia-loop-day-4/",
  "同一套日记，写翻后两个垭口、下到秋普河湾营地"
 ],
 "c-trek5": [
  "Trekking Kyrgyzstan's Keskenkyia Loop, Day 5",
  "https://thetrek.co/trekking-kyrgyzstans-keskenkyia-loop-day-5/",
  "同一套日记，写从秋普河湾走回村子，途中过一座真桥"
 ],
 "c-wl-kesk": [
  "Keskenkiya Loop (Jyrgalan Region)",
  "https://www.wikiloc.com/hiking-trails/keskenkiya-loop-jyrgalan-region-25839532",
  "为当地步道项目录的轨迹，2018 年 6 月；2019 年和 2023 年各有一人写了实走评论"
 ],
 "c-tim": [
  "How to Hike Yrdyk Lakes (Karakol National Park, Kyrgyzstan)",
  "https://www.tim-tense.com/hike-yrdyk-lakes-day-trip-karakol/",
  "旅行博主一天来回的详细记录，2022 年 8 月"
 ],
 "c-wl-yrdyk": [
  "Yrdyk Lakes",
  "https://www.wikiloc.com/hiking-trails/yrdyk-lakes-78149867",
  "两个湖都走到的轨迹和说明，2021 年 7 月；2025 年 8 月有人在评论里补充了坐车和用时"
 ],
 "c-happy": [
  "The Hidden Emerald of Karakol: A One-Day Trek to Jashyl Kol (Yrdyk Lakes)",
  "https://happynomadskarakol.blogspot.com/2026/01/the-hidden-emerald-of-karakol-one-day.html",
  "卡拉科尔一家蒙古包营地写给客人的路线介绍，2026 年 1 月，数字引自别人的轨迹"
 ],
 "d1-24kg-ala": [
  "24.kg: Ала-Арча: место, где горы встречаются с большим туризмом",
  "https://24.kg/a/1032130",
  "公园负责人的采访，2026 年 11 月"
 ],
 "d1-wepro-ala": [
  "Weproject: Как провести идеальный день в Ала-Арче летом",
  "https://www.weproject.media/articles/detail/kak-provesti-idealnyy-den-v-ala-arche-letom-marshrut-s-novoy-kanatnoy-dorogoy/?amp=y",
  "当地媒体的一日安排，2026 年 6 月，写公交、缆车和步道"
 ],
 "d1-cag-kegety": [
  "Central Asia Guide: Kegety Gorge and Kol Tor Lake",
  "https://central-asia.guide/?p=1204",
  "中亚旅行网站，2026 年 8 月更新"
 ],
 "d1-cag-arashan": [
  "Central Asia Guide: Altyn Arashan",
  "https://central-asia.guide/kyrgyzstan/destinations-kg/issyk-kul/altyn-arashan/",
  "中亚旅行网站，2025 年 8 月更新，写 2025 年 6 月起的进谷费"
 ],
 "d1-komoot-arashan": [
  "Komoot: Altyn Arashan Village – River in the Valley loop from Checkpoint",
  "https://www.komoot.com/smarttour/37020511",
  "路线标题里写明收费口 220 索姆、进出都查，页面 2026 年 12 月更新"
 ],
 "d1-vk-arashan": [
  "Visit Kyrgyzstan: Altyn-Arashan",
  "https://visitkyrgyzstan.org/altyn-arashan/",
  "旅游网站，2026 年 12 月更新"
 ],
 "d1-kabar-kpark": [
  "Kabar: President Zhaparov visits Karakol state park",
  "https://en.kabar.kg/news/president-zhaparov-visits-karakol-state-park/",
  "国家通讯社，2025 年 11 月，公园门口对车收费"
 ],
 "d1-24kg-kpark": [
  "24.kg: Каракольский природный парк и госрезиденцию переводят на самофинансирование",
  "https://24.kg/article/karakolskij-prirodnyj-park-i-gosrezidenciyu-perevodyat-na-samofinansirovanie",
  "2026 年 12 月新闻"
 ],
 "d1-ibt-skazka": [
  "In Between Travels: Skazka Canyon 2026 Visit Guide",
  "https://inbetweentravels.com/visiting-fairytale-canyon-in-kyrgyzstan-a-travel-guide/",
  "旅行博主的攻略，2026 年 7 月更新"
 ],
 "d2-fcdo": [
  "GOV.UK: Kyrgyzstan travel advice, Regional risks",
  "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/regional-risks",
  "英国外交部的安全提醒，2026 年 9 月 14 日更新，2027 年 1 月 1 日仍有效"
 ],
 "d2-epic": [
  "Epic Expeditions: Asian Patagonia",
  "https://epicexpeditions.co/blog/asian-patagonia-kyrgyzstan/",
  "旅行社作者实走，2026 年 6 月更新，含许可、检查站和边境情况"
 ],
 "d2-kgn": [
  "KG Nomad: Kel-Suu Lake Practical Guide 2026",
  "https://kgnomad.com/destinations/kel-suu/",
  "吉尔吉斯本地作者，2026 年 7 月核对过许可和价格"
 ],
 "d2-tash": [
  "This is Kyrgyzstan: Tash Rabat Guide",
  "https://thisis-kyrgyzstan.com/guides/tash-rabat-guide",
  "2026 年 9 月更新，含门票、蒙古包和车价"
 ],
 "d2-itwu": [
  "Into the Wild Unknown: Trekking to Song-Kul Independently",
  "https://intothewildunknown.com/trekking-to-song-kul-lake/",
  "旅行者实走，2026 年 6 月更新，含车价和蒙古包价"
 ],
 "d2-fkt": [
  "Fastest Known Time: Ak Su Traverse",
  "https://fastestknowntime.com/route/ak-su-traverse",
  "2025 年 7 月走完全程的人在评论里写了桥被冲走后的绕路"
 ],
 "d3-tunnel-close": [
  "24.kg: Tunnel on North-South road to be closed on November 1",
  "https://24.kg/en/article/tunnel-on-kyrgyzstans-north-south-road-to-be-closed-on-november-1",
  "2026 年 10 月 21 日，交通部：科克阿尔特隧道 11 月 1 日起关闭，没说哪天重开"
 ],
 "d3-ns-may": [
  "24.kg: С 1 июня открыт проезд по альтернативной трассе Север – Юг",
  "https://24.kg/obschestvo/376005_s1iyunya_otkryit_proezd_poalternativnoy_trasse_severyug/",
  "2026 年 6 月 1 日，写明计划 2027 年 5 月重新开放"
 ],
 "d3-tunnel-toll": [
  "Economist.kg: Сколько стоит проезд через тоннель «Кок-Арт»",
  "https://economist.kg/transport/2026/07/09/kok-art-tonnel-tarify-proezd-sever-yug.md",
  "2026 年 7 月 9 日，隧道过路费，只收刷卡和扫码"
 ],
 "d3-too-ashuu": [
  "Economist.kg: На Төө-Ашуу ограничили проезд микроавтобусов",
  "https://economist.kg/transport/2026/10/15/too-ashuu-ogranichenie-mikroavtobusov/",
  "2026 年 10 月 15 日，交警通报，到 2027 年 5 月 15 日"
 ],
 "d3-vk-road": [
  "Visit Kyrgyzstan: Bishkek to Osh",
  "https://visitkyrgyzstan.org/bishkek-to-osh/",
  "旅游网站，2026 年 12 月更新，写了拼车价和冬天小巴限行"
 ],
 "d3-osh-air": [
  "Economist.kg: Авиабилеты Бишкек – Ош предлагают продавать по 4 500 сомов",
  "https://economist.kg/transport/2026/10/01/bishkek-osh-bilety-4500-somov/",
  "2026 年 10 月 1 日，含 2026 年 4 月的最高票价；统一票价还只是提议"
 ],
 "d3-sary": [
  "24.kg: Private vehicles to be banned from Sary-Chelek",
  "https://24.kg/en/article/private-vehicles-to-be-banned-from-sary-chelek-visitor-center-to-be-built",
  "2026 年 11 月 25 日，旅游局的计划，没说哪天开始"
 ],
 "d3-kel-ice": [
  "24.kg: Милиция напомнила о запрете въезда автомобилей на озеро Кель-Суу",
  "https://24.kg/article/miliciya-napomnila-o-zaprete-vuezda-avtomobilej-na-ozero-kel-suu",
  "2026 年 12 月 25 日，州警方提醒"
 ],
 "d3-overstay": [
  "Economist.kg: Просрочившим срок пребывания иностранцам ограничат въезд",
  "https://economist.kg/society/2026/09/08/inostrantsy-prosrochka-ogranichenie-vezda.md",
  "2026 年 9 月 8 日，政府第 602 号决定"
 ],
 "d3-register": [
  "24.kg: New procedure for registration of foreigners",
  "https://24.kg/en/article/389965",
  "2026 年 9 月 21 日，居住登记的新办法"
 ],
 "d3-imei": [
  "中国驻吉尔吉斯斯坦大使馆：外国公民入境吉须按要求办理手机注册的提醒",
  "https://kg.china-embassy.gov.cn/lsqws/lsfw/202412/t20241220_11512456.htm",
  "2024 年 12 月"
 ],
 "d3-permit-naryn": [
  "KG Nomad Treks: Kel-Suu Lake Guide",
  "https://kgnomad.com/destinations/kel-suu/",
  "当地作者，2026 年 7 月更新，纳伦一带许可的价格和时间"
 ],
 "d3-visit-kyrgyz": [
  "24.kg: Kyrgyzstan to launch national tourism platform Visit Kyrgyz",
  "https://24.kg/en/article/kyrgyzstan-to-launch-national-tourism-platform-visit-kyrgyz",
  "2026 年 11 月 25 日，旅游局：以后可以网上办边境许可"
 ],
 "d3-arashan-fee": [
  "Central Asia Guide: Altyn Arashan",
  "https://central-asia.guide/kyrgyzstan/destinations-kg/issyk-kul/altyn-arashan/",
  "中亚旅行网站，写明 2025 年 6 月起的进谷费和 2025 年的价"
 ],
 "d3-arashan-gate": [
  "Komoot: Altyn Arashan Village – River in the Valley loop from Checkpoint",
  "https://www.komoot.com/smarttour/37020511",
  "路线标题写收费口 220 索姆、进出都查，2027 年 1 月查看"
 ],
 "d3-tourism-law": [
  "24.kg: Пропуска, квоты и страховки. Что готовят туристам",
  "https://24.kg/article/propuska-kvoty-i-strahovki-chto-gotovyat-turistam-v-kyrgyzstane",
  "2026 年 12 月 30 日，新旅游法草案，还在征求意见"
 ],
 "fcdo-区": [
  "英国外交部：Kyrgyzstan, Regional risks",
  "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/regional-risks",
  "塔吉克边境可能有未爆弹药和地雷，2026 年 12 月 30 日查看"
 ],
 "fcdo-山": [
  "英国外交部：Kyrgyzstan, Safety and security",
  "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/safety-and-security",
  "徒步风险和山地救援，2026 年 12 月 30 日查看"
 ],
 "加": [
  "加拿大政府：Kyrgyzstan travel advice",
  "https://travel.gc.ca/destinations/kyrgyzstan",
  "塔吉克、乌兹别克边境的雷区提醒，2026 年 11 月 19 日更新"
 ],
 "cdc-高": [
  "美国疾控中心：High-Altitude Travel and Altitude Illness",
  "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html",
  "高原病的症状和处理"
 ],
 "nps-河": [
  "美国国家公园管理局：Safe River Crossings",
  "https://home.nps.gov/articles/safe-river-crossings.htm",
  "过河安全"
 ],
 "cv-osh": [
  "Caravanistan: Osh transport guide",
  "https://caravanistan.com/kyrgyzstan/south/osh/transport/",
  "2025 年 7 月更新"
 ],
 "cv-trip": [
  "Caravanistan forum: Trip Report – South and Central Kyrgyzstan",
  "https://caravanistan.com/forum/viewtopic.php?t=14881",
  "旅行者实走记录"
 ],
 "cv-naryn": [
  "Caravanistan forum: Osh Naryn transport",
  "https://caravanistan.com/forum/viewtopic.php?t=24973",
  "旅行者 2026 年 5–8 月实走记录"
 ],
 "cv-khujand": [
  "Caravanistan forum: Osh to Khujand via Batken",
  "https://caravanistan.com/forum/viewtopic.php?t=10437",
  "2019 年实走，车号和上车方式"
 ],
 "ta-khujand": [
  "Tripadvisor: Osh to Khujand public transport",
  "https://www.tripadvisor.com.au/ShowTopic-g293963-i10646-k15293588-Public_Transport_Border_Crossing_Info_Osh_to_Khujand_Os-Tajikistan.html",
  "2025 年票价，只看到搜索摘要"
 ],
 "va-osh": [
  "Visit Alay: Minibus & Taxi schedule from Osh",
  "https://visitalay.com/how-to-get-around-osh-city/",
  "奥什 CBT 的发车时刻表，票价是老的，时间供参考"
 ],
 "topnews-osh": [
  "TopNews.kg: Новые тарифы на междугородние направления (Ош)",
  "https://topnews.kg/obschestvo/76433-taksi-v-gorode-osh-dorozhaet-novye-tarify-na-mezhdugorodnie-napravlenija.html",
  "2025 年 11 月的拼车价目"
 ],
 "bwp-arsl": [
  "Beyond Wild Places: Guide for Arslanbob",
  "https://beyondwildplaces.com/guide-for-arslanbob-and-walnut-forest/",
  "2025 年实走"
 ],
 "kaktus-ns": [
  "Kaktus.media: Альтернативную дорогу Север – Юг открыли",
  "https://kaktus.media/doc/547115_alternativnyu_dorogy_sever_ug_otkryli_dlia_proezda_no_s_ogranicheniiami.html",
  "2026 年 6 月，交通部通报"
 ],
 "rt-2026": [
  "roadstravel.ru: Путешествие на Памир, пик Ленина",
  "https://roadstravel.ru/pik-lenina-na-mashine-kyrgyzstan-2026/",
  "2026 年 9 月自驾走过新路"
 ],
 "akch-dot": [
  "Akchabar: Asman Airlines subsidised flights",
  "https://www.akchabar.kg/en/news/asman-airlines-rasshiryaet-set-dotatsionnikh-rejsov-po-kirgizstanu-ctdjafofigcpvxug",
  "2026 年 1 月，国内航班和票价"
 ],
 "akch-tamchy": [
  "Akchabar: Flights between Osh and Issyk-Kul",
  "https://www.akchabar.kg/en/news/asman-airlines-vozobnovlyaet-rejsi-osh-issik-kul-bilet-stoit-65-tisyachi-somov-iijolgynnliajkht",
  "2026 年 6 月 24 日"
 ],
 "24kg-tamchy": [
  "24.kg: Asman Airlines resumes flights from Osh to Issyk-Kul",
  "https://24.kg/english/379329_Asman_Airlines_resumes_regular_flights_from_Osh_to_Issyk-Kul/",
  "2026 年 6 月 24 日"
 ],
 "bookit-oss": [
  "Bookit.kg: Расписание рейсов Ош",
  "https://app.bookit.kg/schedule/oss",
  "机票网站的奥什航班时刻表，2026 年 12 月 27 日更新"
 ],
 "bookit-ikg": [
  "Bookit.kg: Авиабилеты Ош – Каракол",
  "https://bookit.kg/flight/oss/ikg",
  "2026 年 12 月 26 日更新，每周 2 班，最低 5,300 索姆"
 ],
 "24kg-move": [
  "24.kg: Перенос маршрутов в Бишкеке",
  "https://24.kg/obschestvo/309585_perenos_marshrutov_vbishkeke_izmenenyi_punktyi_otpravleniya_mejdugorodnih_reysov/",
  "2024 年 10 月，去奥什的车改在城西发"
 ],
 "kaktus-west": [
  "Kaktus.media: Когда заработает новый Западный автовокзал",
  "https://kaktus.media/doc/555685_japarov_rasskazal_kogda_zarabotaet_novyy_zapadnyy_avtovokzal.html",
  "2026 年 10 月 26 日，计划 2027 年 3–4 月启用"
 ],
 "asman-site": [
  "asmanairways.com: рейсы Asman Airlines",
  "https://asmanairways.com/",
  "2026 年 12 月 14 日查过的在售航班"
 ],
 "alaytg": [
  "Alay Travel Guide: Tulpar-Kol Lake",
  "https://alaytravelguide.com/tulpar-kol-lake/",
  "当地旅行网站，2026 年 12 月查看"
 ],
 "wv-osh": [
  "Wikivoyage: Osh",
  "https://en.wikivoyage.org/wiki/Osh",
  "维基导游，2026 年 12 月查看"
 ],
 "s-mtd": [
  "Минтранс КР: Расписание рейсов автовокзалов",
  "https://mtd.gov.kg/raspisanie-rejsov-avtovokzalov/",
  "交通部公布的车站时刻表，2022 年 6 月，时间供参考，票价已经涨了"
 ],
 "s-wv-toktogul": [
  "Wikivoyage: Toktogul",
  "https://en.wikivoyage.org/wiki/Toktogul",
  "托克托古尔车站的班次和票价，2026 年 6 月更新"
 ],
 "s-bwp-tulpar": [
  "Beyond Wild Places: Travellers Pass from Tulpar Lake",
  "https://beyondwildplaces.com/guide-to-hiking-to-travellers-pass-from-tulpar-lake/",
  "旅行者实走，含进湖的车价"
 ],
 "s-jon-horse": [
  "Journal of Nomads: Song Kul Horse Trek",
  "https://www.journalofnomads.com/song-kul-horse-trek/",
  "2026 年更新，含科奇科尔到克扎尔特的车价"
 ],
 "s-tt-song": [
  "Tim Tense: Trek to Song-Kul from Kyzart Pass",
  "https://www.tim-tense.com/trek-song-kul-from-kyzart-pass/",
  "旅行者实走，含从颂湖下来的拼车价"
 ],
 "s-itwu": [
  "Into the Wild Unknown: Trekking to Song-Kul Independently",
  "https://intothewildunknown.com/trekking-to-song-kul-lake/",
  "旅行者实走，含到步道口的车价"
 ],
 "s-kgn-kel": [
  "KG Nomad: Kel-Suu Lake Practical Guide 2026",
  "https://kgnomad.com/destinations/kel-suu/",
  "吉尔吉斯本地作者，2026 年 7 月核对过价格"
 ],
 "s-tik-tash": [
  "This is Kyrgyzstan: Tash Rabat Guide",
  "https://thisis-kyrgyzstan.com/guides/tash-rabat-guide",
  "2026 年版"
 ],
 "s-slow": [
  "Slow Train Coming: Osh and the Alay Valley",
  "http://slowtraincomingsalandrich.blogspot.com/2019/10/stalled-at-crossroads-osh-and-alay.html",
  "旅行者 2019 年坐过达罗特科尔贡清早回奥什的车"
 ],
 "s-kg-chatkal": [
  "Kyrgyzstan Guides: Chatkal Valley",
  "https://kyrgyzstanguides.com/chatkal-valley/",
  "恰特卡尔怎么进、什么季节去，2026 年 12 月查看"
 ],
 "s-cag-chatkal": [
  "Central Asia Guide: Chatkal Valley",
  "https://central-asia.guide/kyrgyzstan/destinations-kg/jalalabad/chatkal-valley/",
  "两条进谷公路的情况，2026 年 12 月查看"
 ],
 "s-chapchyma": [
  "Economist.kg: Перевал Чапчыма заблокирован",
  "https://economist.kg/transport/2026/02/13/pierieval-chapchyma-zablokirovan-trassu-ala-buka-zhany-bazar-pieriekrylo-lavinoi-chieriez-polchasa-poslie-raschistki/",
  "2026 年 2 月 13 日，雪崩封路"
 ],
 "s-kabar": [
  "Кабар: Перевалы Кыргызстана: проезд открыт",
  "https://ru.kabar.kg/news/perevaly-kyrgyzstana-proezd-otkryt-idet-ochistka/",
  "2026 年 3 月 12 日，交通部通报"
 ],
 "s-epic": [
  "Epic Expeditions: Asian Patagonia",
  "https://epicexpeditions.co/blog/asian-patagonia-kyrgyzstan/",
  "旅行社作者实走，2026 年更新，含许可和安全情况"
 ],
 "s-va-patagonia": [
  "Visit Alay: Asian Patagonia Trek",
  "https://visitalay.com/tour/asian-patagonia-trek/",
  "奥什 CBT 的行程，奥什到村里按 7 小时安排"
 ],
 "s-vk-karavshin": [
  "VK: Каравшин, или много букв о разном",
  "https://vk.ru/@2367760-star2026-karavshin-ili-mnogo-bukv-o-raznom",
  "登山队 2026 年 7 月实走，写了进山公路的现状"
 ],
 "s-too-propusk": [
  "Too.kg: Пограничный пропуск в Кыргызстан 2026",
  "https://tour.too.kg/propusk",
  "代办机构，边境许可的范围和报价"
 ],
 "wv-bishkek": [
  "Wikivoyage: Bishkek",
  "https://en.wikivoyage.org/wiki/Bishkek",
  "维基导游，机场公交票价更新到 2026 年夏"
 ],
 "vc-manas": [
  "vc.ru: Как добраться из аэропорта Манас в центр Бишкека",
  "https://vc.ru/travel/2817342-kak-dobratsya-iz-aeroporta-manas-v-bishkek",
  "2026 年的打车价"
 ],
 "kaktus-st": [
  "Kaktus.media: Изменены отправные точки междугородних маршрутов из Бишкека",
  "https://kaktus.media/doc/512072_izmeneny_otpravnye_tochki_mejdygorodnih_marshrytov_iz_bishkeka.html",
  "2024 年 10 月，两个车站的位置和公交"
 ],
 "cv-bishkek": [
  "Caravanistan: Bishkek transport",
  "https://caravanistan.com/kyrgyzstan/bishkek/transport/",
  "旅行网站，2026 年 12 月查看"
 ],
 "cbt-bus": [
  "CBT Naryn: Bus Schedules",
  "https://www.cbt-naryn.com/bus.html",
  "比什凯克和纳伦车站的票价表，2026 年 5 月"
 ],
 "dk-bus": [
  "Destination Karakol: Transportation",
  "https://destinationkarakol.com/plan-your-trip/transportation/",
  "卡拉科尔旅游组织的班次和票价，2026 年 12 月查看"
 ],
 "mw-300": [
  "MyWay: Karakol to Balykchy by Marshrutka #300",
  "https://myway.kg/en/transport-guides/how-to-get-from-karakol-to-balykchy-by-marshrutka-300",
  "2026 年 6 月更新"
 ],
 "mw-cho": [
  "MyWay: Karakol to Cholpon-Ata by Marshrutka #300",
  "https://myway.kg/en/transport-guides/how-to-get-from-karakol-to-cholpon-ata-by-marshrutka-300",
  "2026 年 6 月更新"
 ],
 "mw-gobus": [
  "MyWay: Bishkek to Karakol by GOBUS Night Bus",
  "https://myway.kg/en/transport-guides/how-to-get-from-bishkek-to-karakol-by-gobus-night-bus",
  "2026 年 6 月更新"
 ],
 "mw-582": [
  "MyWay: Karakol to Kochkor by Marshrutka #582",
  "https://myway.kg/en/transport-guides/how-to-get-from-karakol-to-kochkor-by-marshrutka-582",
  "2026 年 6 月更新，含回程在巴雷克奇换车的办法"
 ],
 "mw-372": [
  "MyWay: Karakol to Jeti-Oguz Resort",
  "https://myway.kg/en/transport-guides/how-to-get-from-karakol-to-jeti-oguz-resort",
  "2026 年 5 月更新"
 ],
 "mw-387": [
  "MyWay: Karakol to Kyzyl-Suu by Marshrutka",
  "https://myway.kg/en/transport-guides/how-to-get-from-karakol-to-kyzyl-suu-by-marshrutka",
  "2026 年 6 月更新，含公路施工提醒"
 ],
 "mw-315": [
  "MyWay: Karakol to Bokonbayevo by Marshrutka #315",
  "https://myway.kg/en/transport-guides/how-to-get-from-karakol-to-bokonbayevo-by-marshrutka-315",
  "2026 年 6 月更新"
 ],
 "mw-335": [
  "MyWay: Karakol to Bokonbayevo by Marshrutka #335",
  "https://myway.kg/en/transport-guides/how-to-get-from-karakol-to-bokonbayevo-by-marshrutka-335",
  "2026 年 6 月更新"
 ],
 "mw-arashan": [
  "MyWay: Karakol to Altyn Arashan Shared 4x4 Shuttle",
  "https://myway.kg/en/transport-guides/karakol-to-altyn-arashan-shared-4x4-shuttle",
  "拼越野车，2026 年 7 月更新"
 ],
 "mw-ski": [
  "MyWay: Karakol Ski Resort Shared Shuttle",
  "https://myway.kg/en/transport-guides/karakol-to-karakol-ski-resort-shared-shuttle",
  "只在滑雪季开的拼车，2026 年 11 月更新"
 ],
 "ilk-enil": [
  "ilovekg: Enilchek, Road Trip from Karakol",
  "https://ilovekg.com/en/routes/enilchek/",
  "路况、检查站和手机信号，2026 年 12 月查看"
 ],
 "kabar-bed": [
  "Кабар: На дороге Барскоон – Бедель",
  "https://ru.kabar.kg/news/na-doroge-barskoon-bedel-proezd-k-kumtoru-obespechivaetsya-kruglosutochno/",
  "2026 年 8 月，国家通讯社报道公路施工"
 ],
 "motohorek": [
  "Motohorek: Водопад Барскоон",
  "https://motohorek.life/2021/08/barskoon-waterfall/",
  "2021 年的游记，写明检查站在瀑布上面"
 ],
 "pin-eki": [
  "Pin Your Footsteps: Eki Naryn",
  "https://www.pinyourfootsteps.com/eki-naryn-where-two-rivers-become-one/",
  "旅行者实付的打车价，约 2025 年"
 ],
 "24kg-bus1": [
  "24.kg: Маршрут экспресс-автобусов до парка «Ала-Арча» стал постоянным",
  "https://24.kg/obschestvo/329351_vbishkeke_marshrut_ekspress-avtobusov_doparka_ala-archa_stal_postoyannyim_/",
  "2025 年，1 路公交的起点和时间"
 ],
 "tb-ala": [
  "Travelbelka: Ала-Арча 2026",
  "https://travelbelka.ru/ekskursii/mesta/ala-archa/",
  "2026 年 9 月的票价和园内巴士"
 ],
 "kabar-51": [
  "Кабар: Автобусный маршрут №51 продлён до села Таш-Мойнок",
  "https://ru.kabar.kg/news/v-bishkeke-prodlili-avtobusnyj-marshrut-51-do-sela-tash-mojnok/",
  "2026 年 12 月 21 日"
 ],
 "kaktus-sub": [
  "Kaktus.media: Поездки из Бишкека в пригород",
  "https://kaktus.media/doc/555046_doroga_domoy_kak_kvest:_poezdki_iz_bishkeka_v_prigorod_prevratilis_v_ispytanie_video.html",
  "2026 年 10 月，东郊小巴的线路和票价"
 ],
 "kaktus-chuy": [
  "Kaktus.media: Сколько стоит добраться до Бишкека из Чуйской области",
  "https://kaktus.media/doc/540124_skolko_stoit_dobratsia_do_bishkeka_iz_chyyskoy_oblasti._marshryty_i_ceny.html",
  "2026 年 2 月，楚河州小巴票价"
 ],
 "ea-kono": [
  "Eternal Arrival: How to Visit Konorchek Canyon",
  "https://eternalarrival.com/how-to-visit-konorchek-canyon-from-bishkek-day-trip-or-independent/",
  "2026 年的票价和包车价"
 ]
});
// 从奥什出发的公共干线，由 工具/合奥什.py 生成。公路 © OpenStreetMap contributors, ODbL
window.奥什干线 = {"干":{"奥什–萨雷莫戈尔":{"从":"奥什老汽车站","到":"萨雷莫戈尔","从点":[40.5341,72.8111],"到点":[39.6763,72.8846],"式":[["小巴（маршрутка）","4–5 小时","800 索姆（2026 年）","老汽车站（Старый автовокзал）每天一班，约 14:00，坐满就走，提前 1 小时到。终点是达罗特科尔贡。上车点有两种标法：开放街图 2026 年 8 月标在 40.5341, 72.8111，注明就是这班车；2023 年的旅行者记在 40.5364, 72.7989，在阿利舍尔·纳沃伊街上。两处相差约 1 公里，先去前一个，找不到再去后一个。2025 年以前的攻略写 300–500 索姆，也有攻略写成新汽车站，以老汽车站为准，前一天请住处打电话确认",["osm","cv-osh","cv-trip"]],["拼车（такси）","3–4 小时","约 500–600 索姆一个座（2026 年 10 月）","也在老汽车站。当地旅行网站写 15:00–17:00 发车；2023 年有旅行者上午去，没等到人拼车。还有司机在城外的阿莱巴扎（Алай-база）等客，多在凌晨 3 点左右走",["cv-osh","alaytg"]],["包车","约 4 小时","约 4,500 索姆一车（2026 年 6 月更新的攻略）","请奥什 CBT、Destination Osh 或住处叫车。2023 年有人付过 6,000 索姆。直接包到图尔帕尔湖是 70–80 美元一车，最多坐 7 人（2026 年查看）",["alaytg","jon-alay","cv-trip"]]],"返":"萨雷莫戈尔回奥什的小巴和拼车一般清早从村里走，前一晚请住处订位。","季":"","里":220,"估":3.29,"铺":219.7,"土":0.7,"线":"eykvF{zk{LsCFgKkcDfAqZ_H{b@sN{dBo@ee@oHcl@kYsxFvGia@fc@s|@jRa`AxoBazA|j@unBdBqtBoVi}ChDuYpm@ydAh|@k~@|bDsgBxiBgtAdrAuh@bbBe_Ahu@yO`gAse@jh@mH|rAyeArZwKz^gW~X{c@rLmZ~ReIlOqk@lz@wtAhRmm@hL{t@nLqUxIeb@hPoRfGm^vMsSdPeh@pTof@|j@eh@`c@op@z^aeAly@gwAjc@g{Atz@ilAlvA_s@jmAs~@|Fa[iCoVg@kj@bHuJrPaFhZwz@pb@qNjKeQy@uOaL{GcIYgDsEyA{YaKMmC{CfBgH~Iv@~GgDfKpY~JQe@uG_JuEVoVcCyRh^ilA_GgYhAya@uFqPcBmSiGmGiDsQrEk\\qB{PuSqc@iOqP_CgYkD_KpGoo@aB_e@kIuKeCu[gHwRoQgCaQgKso@in@{|@yJkUuSi[}B}ThCai@{Yci@{OgDsF_B}NlGkqAg[lbBcHfTlAx@mAy@bHgTjm@cbDxb@{f@n\\}Gx\\uOxn@sQrYeXfr@wPtY_BtY{Ohw@xQrVIlTxLdg@tFzFjI~Cn^zL~[nMlDlb@gDrr@m]xNfBlMkPnKZ~IbFvSwQ|TdEtQe@tf@{S~g@gH`o@e~@xRmjAdOyRjt@yG|OyNle@nUhKpAvb@iB|l@{QdUU~DcFbDiSnX{[nFmWbIyEvXeDfVbKdEa@zQyXnJkZtWyYzJ{Qle@bDnI`M~YzOh^ZxZcErs@~IbPaH`PqYnJt@d`@|PhR[vG{OnPsGdSG~\\pGnNrIxqAn~Aze@piDjFnRxUnFfMgEvv@tDbT~DnZvRfOfDdYoDvi@_[dX_Jjb@|Bxv@fb@t]lj@`ZbYtkA|]tv@vf@zj@`j@jHxMvHj_@dI`KlAxQ~q@~hAv^vc@z^xYv}@lUp]t`BrDx_@jDNv@cFcBsh@bmAj`CrW~}@vXz~A`JbLpz@z^v`@rz@fe@n}BNbc@nD~SC|oBnEfSnOvVpk@pzApsBzxC`h@pdAbiA`{@xnApe@tX`_@|K|`@nx@j}@pH|]Yxl@pRrf@kBf@}JaP~EpXmGdLjCgNeEaGl@xHeIlZbIrDfDbUdDlCuEG_EqOuD|@mAnBpFnBb@zMzMrFoMPsF_KaEj@rD`BdDtNnJI~a@vQbRrQxEpMtU|QwP}Cf[bPuBuQ`DfJjUfU`Ff\\zSoAhHyDrSiWdDk[wBsXnDeh@i@gW}CkHnAwr@iGwj@iAkk@aCyByFxGiAmChG_}@`@o|A|WcbBlg@m[d\\m^`BHs@`CrGi@j@hD|TaCdjBrsBh\\vnAuGf]}Ah\\vHtwAhHpoCvKjZxY|G`I``@cAlsAxFlc@dBzkA~Svn@jCjSuHd`Az@dk@`ZlzCaKdjGjq@vq[fHG","经":["古尔恰","萨雷塔什"],"最新":2026,"核对":"2027-01"},"奥什–古尔恰":{"从":"奥什老汽车站","到":"古尔恰","从点":[40.5341,72.8111],"到点":[40.3113,73.4365],"式":[["拼车或小巴","约 1.5–2 小时","250 索姆（2025 年 11 月）","新、老汽车站都有，每 15–20 分钟一班",["topnews-osh","cv-osh","va-osh"]]],"返":"古尔恰汽车站（40.3113, 73.4365）白天随时有车回奥什。","季":"","里":82,"估":1.22,"铺":81.4,"土":0.1,"线":"eykvF{zk{LsCFgKkcDfAqZ_H{b@sN{dBo@ee@oHcl@kYsxFvGia@fc@s|@jRa`AxoBazA|j@unBdBqtBoVi}ChDuYpm@ydAh|@k~@|bDsgBxiBgtAdrAuh@bbBe_Ahu@yO`gAse@jh@mH|rAyeArZwKz^gW~X{c@rLmZ~ReIlOqk@lz@wtAhRmm@hL{t@nLqUxIeb@hPoRfGm^vMsSdPeh@pTof@|j@eh@`c@op@z^aeAly@gwAjc@g{Atz@ilAlvA_s@jmAs~@|Fa[iCoVg@kj@bHuJrPaFhZwz@pb@qNjKeQy@uOaL{GcIYgDsEyA{YaKMmC{CfBgH~Iv@~GgDfKpY~JQe@uG_JuEVoVcCyRh^ilA_GgYhAya@uFqPcBmSiGmGiDsQrEk\\qB{PwDkMo[}a@sDaLc@_QqD{LrGqj@}Aah@kIuKoBkYsGcSyReEaQgKso@in@{|@yJkUuSi[}B}ThCai@{Yci@{OgDsF_B}NlGkqAg[lbBcHfTlAx@","经":[],"最新":2025,"核对":"2027-01"},"奥什–马纳斯":{"从":"奥什新汽车站","到":"马纳斯","从点":[40.562,72.7708],"到点":[40.9298,73.0012],"式":[["小巴","约 2 小时","220–500 索姆","新汽车站，第一班约 7:00，白天常有车。车到站后才在窗口卖票，要快。2025 年攻略写 220 索姆，2026 年 8 月有旅行者付 500 索姆",["cv-naryn","bwp-arsl"]],["拼车","约 1.5–2 小时","7 座 500、轿车 550 索姆","新汽车站，坐满就走，2025 年 11 月的价目",["topnews-osh"]]],"返":"马纳斯的新汽车站（40.9602, 72.9860）白天常有车去奥什，尽量 17:00 前走。","季":"","里":98,"估":1.43,"铺":98.2,"土":0.1,"线":"ifqvFq_d{Lf@zCqGy@}[saA{@yvAdH_hAc\\gTc~@wX_c@kWjb@mmAfY_sAvJuQxtBoNs\\}fDey@k{Bi`Ca}EyZ}fAyk@ujEmNg|A{@i`AyK{c@rCse@u@qImdA{_Baa@q_Bso@gn@a^wl@k@mYwe@qmAoKehA_HiUuXi`Bg\\agAgN}ZuWuW}Jsd@m|@smCue@}`AkXo_@wZJmOyLmvAgbF{t@}rAejA{bBma@mFkYsMiM}QuOwd@klArf@m{BPkGxJsCvt@sEtIaTmKwi@mBaKf^yLnViD~a@oJtWiFhe@qI`UsFzD}gB@sKyJyMiYdB{WmAeGwQyBmPfC{Kht@EnYjK|aB{AzKuHlI{nBbbA_OlQoGtOq_@tEyJtLs@rV`O`pA`EhT|JpP`^jhAtDfRjArm@oMz]oTxGkIfK_N`oAnF`e@_C`XuEnLgMxGqHhUoR|GvChFbLvBh@lDy[tJ_L[oK`IAd_@|Etq@uArf@|FnmB`HdMxDnlBjSpaBoRpwBaJoEaV_Xke@_Wad@sO{AwGo]uR_l@_@af@eP{UwAwlAFe~@uRsTeN_@pr@qMl@","经":[],"最新":2026,"核对":"2027-01"},"马纳斯–卡扎尔曼":{"从":"马纳斯去卡扎尔曼上车点","到":"卡扎尔曼","从点":[40.9333,72.9987],"到点":[41.4034,74.0202],"式":[["拼车","约 4 小时","约 1,000 索姆一个座（2026 年 8 月）","不在汽车站发车，上车点在市区（40.9333, 72.9987）。车少，请卡扎尔曼的客栈或 CBT 提前一天订座，早上走",["cv-naryn","osm"]],["包车","3–4 小时","约 4,000 索姆一车（2026 年 8 月）","走新路过科克阿尔特隧道（Көк-Арт，3.9 公里），隧道过路费小车 100 索姆，外国牌照的车 200 索姆，只能刷卡或扫码，不收现金（2026 年 7 月起）。包车时问清车价含不含",["cv-naryn","rt-2026","d3-tunnel-toll","d3-tunnel-close","d3-ns-may"]]],"返":"从卡扎尔曼回来同样要请客栈提前一天订座，下午基本没车。","季":"这条新路（Север – Юг）2026 年是 6 月 1 日到 11 月、每天 6:00–20:00 放行，冬天关闭继续施工。科克阿尔特隧道 2026 年 11 月 1 日起已关闭，官方没说哪天重开；有报道说计划 2027 年 5 月。出发前先问奥什 CBT 或看交通部通知。关闭时只能坐飞机，或绕比什凯克。","里":132,"估":1.97,"铺":131.0,"土":0.7,"线":"}wyxFwnp|LsAb@`AnGeD|@lBlX_l@`CmxAa^_U|h@_S]}|Bi}AkxAcc@cm@edBaTav@w}@omD_TapAwfBceCvdAwvAg}BmaCqzBauDc}A_dB{_@ij@u[ao@wg@g|Au[e|A{f@wtC{zA{~Fkb@u|B{Fe|A_JkhAoAusAqb@mI}C_GtLu[jKmKy@{BqGdGqBsHpP_ZlJgHcIzAiPnPgBwBtSgX`Tum@b]mk@vOab@pGkg@rBozBUoMmO{o@hBox@}Dm~@bMqoEbKu]iC_XiMgSz@oBfFtGuBsK`@sQkMal@cAw`@aBjBPnMsBNyB}v@yFaZsActBcUuhAsE__BkGi\\zDgnAcDiL|Bgi@aByy@}SiiBkZm_AiAiV}Ioc@iK_aAqZqeAiKyy@kPsVeMip@sFu{@uE}KjD}p@dFiHsA}\\mBoBkMdAkG{F`AmCxHm@jKaSoA_a@oOwf@mAwPjAySoWgXdV_EdBoF{Mkc@pBqZeC{]eHsCsIzEqEW}KyUwKwKhLgWyFsW|FgQkCkXyIaLuvDqeBoa@vDvNxc@uA|DiXiIaBrCvAnJiCzAq\\sNiEkIPkTqGyL{L{j@yHudA}EcNyEeb@yRymCvGgb@hBmVaAeOlDcOyCaTdU_h@cG}NrHkLvBob@aDgInGsLjG{}@sBqKpBuP{ByVd@}c@yIkw@kKi[eGg_@eHcBkm@dc@qSd[ebAh^}Xl[{p@xBmy@}h@{h@}s@if@uWwtBwZiv@wR{m@wW_eAmBobAgq@_r@oSmmAcLoPwRm[sO}d@wF}iApEwt@{`Aqm@ie@ibAgiCeToa@lZ}gAtc@kr@[is@","经":[],"最新":2026,"核对":"2027-01"},"卡扎尔曼–科奇科尔":{"从":"卡扎尔曼","到":"科奇科尔","从点":[41.4034,74.0202],"到点":[42.2132,75.7541],"式":[["拼车","3–4 小时","约 1,500 索姆一个座（2026 年 8 月）","没有固定车站，请客栈提前订，一般 14:00 以后就没有了",["cv-naryn"]]],"返":"","季":"这条新路（Север – Юг）2026 年是 6 月 1 日到 11 月、每天 6:00–20:00 放行，冬天关闭继续施工。科克阿尔特隧道 2026 年 11 月 1 日起已关闭，官方没说哪天重开；有报道说计划 2027 年 5 月。出发前先问奥什 CBT 或看交通部通知。关闭时只能坐飞机，或绕比什凯克。","里":246,"估":3.82,"铺":240.7,"土":5.4,"线":"eru{FecxbM}]uDuh@{X{IkJoQ`KuLzNe_@jPgXte@c[dHqPrNsu@tvAuNfz@oO|GyLnXqBd^ma@l[ee@qG_Z~M}Ix[dJne@wCxOMvT}Q|AgMpG{EjShEdPgC~HcFgAmHsMcNuFqUdNaHb]yNdUy@b]}FfH_ISyd@{[km@y@sQoGcChAkGzSeFTqD~GsUsAih@mj@uP|DuCiJuE`Niw@dBqM_P_DgNuNuH{Y}BgN{NwTuBoUhGql@xg@sKbB_b@xVgCo@iOoZsO}DaH`A{Xtf@_IgYkLuPkTcI{JhOsGz@wArH_JtHyDrOkX{i@{KgMcFyDaLbAgRhE}[b[qIr@yXjTqE~Ly`@nUkP{AmQwUkRtE}RbUae@||@mNtEuIfJcKYgCeEPwq@mCqDkIb}@yGPqL{My^vHgLfK_FpN{IzGgCbIcp@xUee@jXkPjc@oR[ui@~PuFfLwCfW}GfAmHgDsZCiIsZiBhCxB`P_CdEct@eDoc@e]}Re[sDia@kFgCgJoUcUe\\iEmNcC_c@{E_HsMkDoBoOiVco@c@{HtDoKgMt@{DgCJwPxHaU_@ig@aHuNdGcj@sAahAhGoNMgUzGgT}C{UnB_@tBbHxBeA_AoQpEmb@dJuVgBi@mGjJnD{KwAgg@`Awd@`Om_@dKiLpCe^AuZiJqNkCmUvE_o@gGqWrGsiAe@kOvBgPxIkUbV_]TiYvGmMcB}d@`Myk@hAk\\cFuLvIcSoAqVlCo^vJsPh\\iLfAs^dLsVu@_O{SgWsA_GSurA~Wox@m@cRwk@oq@cIc\\_D}^_CUgMdP}Bm@aEaRaB_]rB{f@yHsQ{@mk@bIeS`OeB|KeSeFoOmBem@rJq]a@qMaRwUsBiIkD_r@iDkK{TcUgo@_bAyAxAiAoMmBbBoBeGeAfDqFb@sEuG}Cx@n@eQoCm@qG}Sh@oRuUhNaO_I}}@eKmHeGmz@gZgb@n@oGwHyPsDkFcHmYsFgBoCTqXeSwp@mIwQ}NcLkNkSsOs_@om@gE{g@_Xwo@}RiI_M}Lgo@wZcRiUcCgEmD}L_t@{I{MsRmKgGwJ{BmXeXkMyRwUaSlAaIgFQmx@yEkVgN}ToSg@oVaYwW}n@sGml@wTc_AwL_aBid@k}Dik@y_AyqBq`Gwt@yjBsSXih@kyCaQoZsh@mnBsOqJ{a@{m@go@wOoDHs]nWy^dNuf@kNei@aaA_Ku`AcO{TiBy[y[}q@uJck@wA__@xC{sDkZuZ{v@mzA{i@wh@aK{Y}^yNf@{CpH@|C}D~RyeBzSqpArGwOlf@}n@~_@ex@vVelA`d@woA`Psv@lFylB_E_yAsL}^}NiXFma@fLue@hq@yeFHq{@lQcpFSku@sEuWsSqd@eRqQyPwG}HcK_Gqd@cl@qyAlZmjA|KmIpq@lf@p[lKcEmIdEbJs[cLqq@mf@}KlImZljAiHcMy^cZoMa[_Xa\\_YyPmS}Tmj@cv@aVcg@_WuV}Vyj@y\\}f@eeBmlBgK}[qd@yv@}e@adAaJyj@iZka@}NyHcQg\\uUmuAtAoX|GeOeFy_@gLwTcK{i@eKqOePwL_BqXeRaYHwHhTos@dL}z@gKy^_Ewv@Jko@yJwg@a@w^cToh@cSiw@mBoUdBkl@k]ojCuk@{hBig@muBoKgy@qVw_A}Ra~AgT_fAwWqiDiR}hAojAadDsRa^uo@wkEau@mrByFgb@LcYaNqz@ic@gtA{e@o~C}g@cdMtDql@v]asAlFkfAcJwpBwt@ktCnj@odGxMqg@qCexBpIws@iA}Gw`CwxDwh@mrDbKcD","经":["恰耶克","克扎尔特村"],"最新":2026,"核对":"2027-01"},"奥什–科奇科尔包车":{"从":"奥什","到":"科奇科尔","从点":[40.5173,72.805],"到点":[42.2132,75.7541],"式":[["整车包到底","约 7–9 小时（按里程估）","没有查到公开价，请司机报价","多数人省事的办法：在奥什请 CBT 或司机一趟开到，中途不用换车",["kaktus-ns","rt-2026"]]],"返":"","季":"这条新路（Север – Юг）2026 年是 6 月 1 日到 11 月、每天 6:00–20:00 放行，冬天关闭继续施工。科克阿尔特隧道 2026 年 11 月 1 日起已关闭，官方没说哪天重开；有报道说计划 2027 年 5 月。出发前先问奥什 CBT 或看交通部通知。关闭时只能坐飞机，或绕比什凯克。","里":474,"估":7.19,"铺":468.0,"土":6.1,"线":"cqhvFgxj{Lmo@pi@uNwq@ch@dLkOusFqxB_c@qa@muDgt@{lBi`Ca}EyZ}fAyk@ujEmNg|A{@i`AyK{c@rCse@u@qImdA{_Baa@q_Bso@gn@a^wl@k@mYwe@qmAoKehA_HiUuXi`Bg\\agAgN}ZuWuW}Jsd@m|@smCue@}`AkXo_@wZJmOyLmvAgbF{t@}rAejA{bBma@mFkYsMiM}QeP_e@{kAzf@m{BPkGxJsCvt@sEtIaTmKwi@mBaKf^yLnViD~a@oJtWiFhe@qI`UsFzD}gB@sKyJyMiYdB{WmAeGwQyBmPfC{Kht@EnYjK|aB{AzKuHlI{nBbbA_OlQoGtOq_@tEyJtLs@rV`O`pA`EhT|JpP`^jhAtDfRjArm@oMz]oTxGkIfK_N`oAnF`e@_C`XuEnLgMxGqHhUoR|GvChFbLvBh@lDy[tJ_L[oK`IAd_@|Etq@uArf@|FnmB`HdMxDnlBjSpaBoRpwBaJoEaV_Xke@_Wad@sO{AwGa\\gRmm@m@af@eP{UwAwlAFe~@uRsTeN_@pr@qMl@cDci@qyAmQqMtIu_@~p@ae@tdA_S]}|Bi}AkxAcc@cm@edBaTav@w}@omD_TapAwfBceCvdAwvAg}BmaCqzBauDc}A_dB{_@ij@u[ao@wg@g|Au[e|A{f@wtC{zA{~Fu`@wuBqHccB_JkhAoAusAqb@mI}CmHtLgZjKmKy@{BqGdGqBsHpP_ZlJgHcIzAiPnPgBwBtSgX`Tum@zj@afA|Igk@dC}hCaPot@hBox@}Dm~@bMqoEbKu]iC_XiMgSz@oBfFtGuBsK`@sQkMal@cAw`@aBjBPnMsBNyB}v@yFaZsActBcUuhAsE__BkGi\\zDgnAcDiL|Bgi@aByy@}SiiBkZm_AiAiV}Ioc@iK_aAqZqeAiKyy@kPsVeMip@sFu{@uE}KjD}p@dFiHsA}\\mBoBkMdAkG{F`AmCxHm@jKaSoA_a@oOwf@mAwPjAySoWgXdV_EdBoF{Mkc@pBqZeC{]eHsCePbE}KyUwKwKhLgWyFsW|FgQkCkXyIaLuvDqeBoa@vDvNxc@uA|DiXiIaBrCvAnJiCzAq\\sNiEkIPkTqGyL{L{j@yHudA}EcNyEeb@yRymCvGgb@hBmVaAeOlDcOyCaTdU_h@cG}NrHkLvBob@aDgInGsLjG{}@sBqKpBuP{ByVNyg@cIos@aVu~@uE?mn@bd@oQnYecA`_@}Xl[{p@xBmy@}h@{h@}s@if@uWwtBwZiv@wR{m@wW_eAmBobAgq@_r@oSmmAcLoPwRm[sO}d@wF}iApEwt@{`Aqm@ie@ibAgiCuSi`@KoFhZsaAtc@kr@f@gs@a`@wDuh@{X}HoJmQjJuMtOe_@jPgXte@c[dHsTrS_Vji@qZhg@uNfz@oO|GyLnXu@~XgChGa_@hXee@qG_Z~M}Ix[dJne@wCxOMvT}Q|AgMpG{EjShEdPgC~HcFgAmHsMcNuFqUdNaHb]yNdUy@b]}FfH_ISyd@{[km@y@sQoGcChAkGzSeFTqD~GsUsAih@mj@uP|DuCiJuE`Niw@dBqM_P_DgNuNuH{Y}BgN{NwTuBoUhGql@xg@sKbB_b@xVgCo@iOoZsO}DaH`A{Xtf@_IgYkLuPkTcI{JhOsGz@kSpb@qWoi@uTcSs]nG}[b[qIr@yXjTqE~Ly`@nUkP{AmQwUkRtE}RbUae@||@mNtEuIfJcKYgCeEPwq@mCqDkIb}@yGPqL{My^vHgLfK_FpN{IzGgCbIcp@xUee@jXkPjc@oR[ui@~PuFfLuD|Wkj@uA_Kw[iBhCxB`P_CdEct@eDa`@uY{QcVoCqGsDia@kFgCye@e_A_D}e@{E_HwL{BkC_QaUkk@sAgK|D{LmNl@wDcGl@sLxHaU_@ig@aHuNdGcj@sAahAhGoNMgUzGgT}C{UnB_@tBbHxBeA_AoQpEmb@dJuVgBi@mGjJnD{KwAgg@`Awd@`Om_@dKiLpCe^AuZiJqNkCmUvE_o@gGqWrGsiAY{QdMcd@bV_]TiYvGmMcB}d@`Myk@hAk\\cFuLvIcSoAqVlCo^vJsPh\\iLfAs^dLsVu@_O{SgWsA_GSurA~Wox@m@cRwk@oq@cIc\\_D}^_CUeOpPaG{SaB_]rB{f@oHaOgB{i@dJiW`OeBpKyQyE{PmBem@fKwb@oCoMgOsPsBiIyF_y@wWoZgo@_bAyAxAiAoMmBbBoBeGeAfDqFb@sEuGkCrA\\_RoCm@qG}SJeSwT~NaO_I}}@eKmHeGmz@gZgb@n@oGwHyPsDkFcHkZiGs@k\\eSwp@mIwQ}NcLkNkSsOs_@om@gE{g@_Xwo@}RiI_M}Lgo@wZcRiUcCgEmD}L_t@{I{MsRmKgGwJ{BmXeXkMyRwUaSlAaIgFQmx@yEkVgN}ToSg@oVaYeQ_]qE}PsGml@wTc_AwL_aBid@k}Dik@y_AyqBq`Gwt@yjBsSXih@kyCaQoZsh@mnBsOqJ{a@{m@go@wOoDHs]nWy^dNuf@kNei@aaA_Ku`AcO{TiBy[y[}q@uJck@wA__@xC{sDkZuZgMa[sh@k~@{i@wh@aK{Ya_@oOj@eCpH@|C}D~RyeBzSqpArGwOlf@}n@~_@ex@vVelA`d@woA`Psv@lFylB_E_yAsL}^}NiXFma@fLue@hq@yeFHq{@lQcpFSku@sEuWsSqd@eRqQyPwG}HcK_Gqd@cl@qyAlZmjA|KmIpq@lf@p[lKcEmIdEbJs[cLqq@mf@}KlImZljAiHcMy^cZoMa[_Xa\\_YyPmS}Tmj@cv@aVcg@_WuV}Vyj@y\\}f@eeBmlBgK}[qd@yv@}e@adAaJyj@iZka@}NyHcQg\\uUmuAtAoX|GeOeFy_@gLwTcK{i@eKqOePwL_BqXeRaYHwHhTos@dL}z@gKy^_Ewv@Jko@yJwg@a@w^cToh@cSiw@mBoUdBkl@k]ojCuk@{hBig@muBoKgy@qVw_A}Ra~AgT_fAwWqiDiR}hAojAadDsRa^uo@wkEau@mrByFgb@LcYaNqz@ic@gtA{e@o~C}g@cdMtDql@v]asAlFkfAcJwpBwt@ktCnj@odGxMqg@qCexBpIws@iA}Gw`CwxDwh@mrDbKcD","经":["马纳斯","卡扎尔曼","恰耶克","克扎尔特村"],"最新":2026,"核对":"2027-01"},"奥什–比什凯克飞机":{"从":"奥什机场","到":"玛纳斯机场","从点":[40.6081,72.7864],"到点":[43.0541,74.4697],"式":[["飞机","约 45–60 分钟","3,600–5,500 索姆（2026 年）","每天有好几班，Asman、Aero Nomad、TezJet 等都飞，直接在航空公司网站或手机应用买。奥什市区到机场坐 107 或 142 路小巴约 25 分钟，打车 200–300 索姆（2025 年）。节假日前票价会涨，2026 年 4 月底卖到过 8,820 索姆，早点订",["akch-dot","cv-osh","wv-osh","d3-osh-air"]]],"返":"回程一样每天都有，徒步后留半天余量再订票。","季":"","飞":1,"里":306,"最新":2026,"核对":"2027-01"},"奥什–比什凯克公路":{"从":"奥什新汽车站","到":"比什凯克城西临时站","从点":[40.562,72.7708],"到点":[42.8811,74.45],"式":[["拼车","10–13 小时","7 座 2,000、轿车 2,500 索姆（2025 年 11 月；2026 年也是这个数）","新汽车站，或马萨利耶夫街和纳沃伊街路口（Deluxe 酒店前）。现在多在 Telegram 群里约，请住处前一晚帮忙订，上门接",["topnews-osh","cv-osh","24kg-move","kaktus-west","d3-vk-road","d3-too-ashuu"]]],"返":"去奥什的拼车不在比什凯克新汽车站，在城西科若木库尔村（Кожомкул）旁、“阿克库拉”（Ак-Кула）赛马场边的临时站，坐 13、40 路公交或 258 路小巴去，地图上是大概位置。现在多在 Telegram 群里约车，请住处前一晚帮忙订，上门接。新的西汽车站（Западный автовокзал）计划 2027 年 3–4 月启用，启用后要再确认。","季":"2026 年 10 月 15 日到 2027 年 5 月 15 日，图阿舒垭口（Төө-Ашуу）不许载客的小巴通过，坐轿车不受影响。这段时间不要买小巴座位；7 座小面包算不算小巴没查到，订之前问清。","里":663,"估":9.86,"铺":661.8,"土":1.5,"线":"ifqvFq_d{Lf@zCqGy@}[saA{@yvAdH_hAc\\gTc~@wX_c@kWjb@mmAfY_sAvJuQxtBoNy^cnD_w@etBi`Ca}EyZ}fAyk@ujEmNg|A{@i`AyK{c@rCse@u@qImdA{_Baa@q_Bso@gn@a^wl@k@mYwe@qmAoKehA_HiU{OgeAae@cbBgN}ZuWuW}Jsd@m|@smCue@}`AyXy_@iZTmOyLqxAofFwr@unAgfAm~AsHcGeXqAk[gM{NoSeP_e@{kAzf@m{BPkGxJsCvt@sEtIaTmKwi@mBaKf^yLnViD~a@oJtWiFhe@qI`UsFzD}gB@sKyJyMiYdB{WmAeGwQyBmPfC{Kht@EnYjK|aB{AzKuHlI{nBbbA_OlQmFxNs`@pFqLfSB`PpSpaBnLjTvc@r{AjArm@oMz]oTxGkIfK_N`oAnF`e@_C`XuEnLgMxGqHhUoR|GvChFbLvBh@lDy[tJ_L[oK`IAd_@|Etq@uArf@|FnmB`HdMxDnlBjSpaBqQhvB_KgDaV_Xke@_Wad@sO{AwGa\\gRmm@m@af@eP{UwAwlAFe~@uRsTeN_@pr@qMl@pMI{Ab`Cv]j}AzOfmAvOx_@ph@tv@aVf`@cNn|@iRtp@wYpeByBzv@fC|cAiG|a@ue@tgAsi@xX{hAzlAuXtg@y]jjBe`@fc@mQzDmu@oJ}eBzi@gnBndCytE|}BsdB~kBv@dpDgC~tA{[vgGnRlhDmTbg@bS~\\td@xnAba@dlBjh@hlAtXtxAfe@bjAnV~uCbLva@p@l_ClH|g@wBf}@cVro@{Krw@gWfjAqJxTaGzd@QnH`Njc@?`MsVfdAdAfk@wIhr@|Cf_@aFnt@s@puAc_A|_E}KnM{d@fI{SnUeUwDms@gBa\\yJoEtD}C~PtAlIpMxG`d@hOpVbAtQxHxSlUbQzVtB|[fa@dl@|Gh[jIvJv@nO`Op[jG~@bAhp@{Ejm@zBdWt@~bBiCdReJhWwBdb@jAp]uMfl@cDnr@bEx`AxIlf@qGjcAsFrT{j@bVkQdOer@pRuVdUez@f\\upCz[uoHsAcuAtGehBqBkz@_Ecc@}K_s@y_@uyBszAagEqs@in@a@a_Cv~A_cC`|@`Shl@{LjIkW{GsAhKuOiBk^eOeOoTqGmYgg@q^qe@kT{[qgAfAgDgAfDgd@ew@f@aD|H_@t@eCaMeUf@gE{R_RiS{DoXrMug@pBLuVkYqVwZ{Dej@hIo_@bQmXNa\\bHcFa@wKeNuEa@}t@dg@cOFul@i~@kAsLz@sp@gLyUeOeJ}_@qBgKeGsIjAyNkEmSLul@yLUqRsCqL|BmTwGgt@hG_s@_Kc]yJ_FgPzAeIkB{K{H_LeUee@kLmRpJmIv\\yVvHw_@ij@y@aTjBq]wHyZsJiJsTaBaMqGyHqNlEiWxJqPzB{e@bN}\\_AqMuWaV{g@cAiKaPyAiXpMyIrGuU\\gn@sb@wuAsPaAgHqKhHqUjAcTsDy^oIiQfMiRxNkEwC}KpFoRcAi`@nEaPkMaEaJmR_P}D`AmR{N]aIeYgYcFdB{WsKgTgOyiAhMwUk@oRzFeRgPsTaRkG{AmLi[nHgJiDqBcHvJaHjBiRmAiMmPmG_Pk^mf@sB_Imd@kQgL{Lf@xEoUoLuJcQ}|@qOsUgJwb@kXeZkAca@cSqVs[x@gFaN{[kYsFeI{Ha[yJ_l@kTcU_M_AmPgUgEaVlFag@aFqLn@kMkBgIqLdCqXwP_Iv@{JgDcOySsB}QcMwQgi@}YwYy\\ml@yQCyQlRy_@jMsq@lBqQk@qv@cJ{\\{Usa@oC}XkF{DqBsHQ{VzDug@iCk@mG~PsJyQgHdAiOkMUwL|J{OXyIiPq\\aCqTiD|@{CaDbBqAUaOeCug@cBh@_@mFfBYnD__@eCw\\fCcMeRwbAkAak@s\\{\\wGej@jBm_@qFkSmi@mg@wF}JeOa}@aIisAiFiSoL}PwDg^\\kQnMkq@_Ogc@zEy\\yKib@eWia@cDiRtEue@nKaM}A{YxIsWzF{c@e@{M~CeLl@ki@eEkOi\\yh@ic@qVmRq]qTalAyHgM@yIjEqKiKcL}C_h@aJaMsPqc@oUuTe^iS@o]{EwX{IeLyD_\\CsVqLoQCkq@lCiOtQcg@tTgPfCcGz@aSoBi_@}DP}EjYgL~BuKhLaPlE_J|TsFzD_D|PqRV}S|`@{KsAyPpMee@puAcKvLzBnBbMsP|BBwb@|oAyJlTiQbInBvAhRuIx@nDaSdPm`@pAaRiJiJ{P{JqdAaEaN}\\}q@ol@a{AeJuNi_@wX{b@c}@cFmVqOy_@s@eOaGuFeCqTwN{^q@oRwPePn@w^iL}Z}Iqg@{AgNlD}^iJe\\h\\ugA_CoYgIs_@xL_]wA_{@bYke@dO}JjEyLtPgH`LeVpZlDbCaW_UgKoAaI~MwLxTy@nDiHuLs[|Fw]fBs|AmD_Wi^ihIqZgeE~MowBtU{kKxMspBaD}ScNea@{S}Zia@rDgX|m@erA`wDwjAbpJsTxNkc@yG_QxBqH~IwMoDyGvAeCpPY~`@}F`QeZx\\cO~FafAvwAqUrj@oB~QgSraLuGrb@_Y~fAmEdJuQtHoF~KpAhaAiCvc@sLnm@|Pbn@yA|WcPfkAayBf}KbNbFwBdMgAe@HtGkLmEoBlAak@~tCmm@~pA}SpIsu@lHynAjZs~@lz@emArs@{IrQ{KnEuH`Rkj@}Neo@gD{\\jNaPQaYbFgOvKsQcE_K|EoE`OyUfEuHdMyOpCsHfPoSx@yTqQgInCeTsCyTjIgGtPyJhLgQ`BkIbTe[vOmBvG}IrG_FtTwe@p\\gSfHoBdKmIxJgEnRcVfMwLvSuQrQ_VpEoF|E{WgJsU`CeFpDgHlS{IdIuZzKaOtDsOiE}b@s@kOlGmNhOmO|CgJjLwTjDqXoG_u@fb@aM_Fg`Aq@eUcYaShQwRvHo_AeQcQgf@s@cj@oIkJ{K}b@eKiOsQmCaXmSwEkMgMuIoRaj@yL_{AqKwXfSk`BeEcT`Bah@aFgk@TeR{e@coBYiJrFaO~Dyd@kBwIkLsMwCeKjAsg@yAoS{K_T_Nki@Zm|@iDcMaNkSyXiGs\\ig@eb@oVmi@{t@uUcJsl@m@gQwKgr@yHiPoH_WnO{a@r@eOdEc_@wOsRk@oUsPoGyJqg@cNeKsGsNkZiD{`@{GgWlNqgApj@c_AmFcJvHmNrD_QlI{NvRkPmH}x@|Oeu@nAsl@`S}U`Im`@n]gn@|Gc\\lbAo|BbHsMnKcFfImg@pOuNrIuZ~MwaAhEucArRcd@HmU|TgvA~Cea@xGyQ~Mg~@Goa@lFiy@_@kc@ix@a{B}PceCrWuxCFo}Aph@iyKz}@owFn@kWwRanAaCkwBvSy|Eye@imI`AmVhZi{BmAwHgViZ}Z{r@y@u^kS_bBmEqOW_g@iFkp@cYqoAdCkg@cGi`AG_|@|Fso@|I}\\O_JgRut@}_@k|@qhC{jMmmB_dL{n@snBkFqHk\\uMcc@sCwZlOgg@hk@}SbIwPbNcQjC_C}AJaEnPuOiF_Gr@}HaBaCkPbRwEwKsF{BeNpBoQnQcJgHwRlEf@wY_LaEaBwEfE{KMaIcBcAwLtO}@jM_FxCzAxL_^fWTpMuGzHs@dOkSjPdBzFrMhLqUFrZtNkWRgLbGmIwXwLoEwXpIa}CbG{Y_KkR|BgLiUmEaCtEzXxDhEqHmCsF_JvFxQkD`La@yLaNcHnEnKqBjNaA{I}GwFoW{FOqa@yPMiEoPUwNkHwRxB{McIqDsF_`@oUoUExHjJpXHl]hDkKd@zT~DtRmC|u@iDyKqGvg@OhL`ErC{DhZvAdF}CqDLgKsJlUkKfGfEqHqP`F{Wre@al@~O}PbUaOxF{NoRkNwH{]yLqJ~@gYyf@mo@_Zwq@uh@mg@eGkI|Hgb@pEiM{RyCu]oFoAsOnCkHqT{NAyEiEsP_w@yFyHoC_N{NeOeUqh@mFkB{ExBs|@hAqOyDoKyV}FaEgK}\\qPsZ}[qQyRwBgFlFmH}@_LxGoJaCoUtD{WzHkRlMeWfFoSmE{PzAgKoPiWeA{LbIyFwMqN}D{\\zYeZKcDcCp@cO{EiVoTuAmCaPkUgYwMqIig@rSkV`TcT|A_r@_JoKmGwRiZod@gZud@ka@oZ}AiV}HoI`@wa@k`@uq@gJ_b@iUux@wGye@ia@q~@tBceC`_Akf@gJkmAh`@cyBrXstQ|W__A`HkQkeBaHeYuPurAsSgaAgSqd@`Buj@iRyvCzW}kCiEmaC|CodExn@uaIJg[qJkeAlG{jB{Eol@uZsnAwl@ehBma@}lDmTcqOsCib@eCydB}HshA_Tqx@aLchAoB{qBsPsbBq]eoIMsdCyBolAgMVsGjF_@aCyHnAWqMkKhA","经":["马纳斯","塔什库梅尔","卡拉库尔","托克托古尔"],"最新":2026,"核对":"2027-01"},"奥什–塔姆奇飞机":{"从":"奥什机场","到":"塔姆奇机场","从点":[40.6081,72.7864],"到点":[42.5842,76.7079],"式":[["飞机（Asman Airlines）","约 1 小时","6,500 索姆（2026 年夏）","只有夏天飞。2026 年从 6 月 26 日起，每周一、三、五上午，只在 Asman 官网和手机应用按这个价卖。2027 年时间表还没出",["24kg-tamchy","akch-tamchy"]]],"返":"回程同一天飞，没有航班的日子改飞卡拉科尔或比什凯克。","季":"","飞":1,"里":393,"最新":2026,"核对":"2027-01"},"奥什–卡拉科尔飞机":{"从":"奥什机场","到":"卡拉科尔机场","从点":[40.6081,72.7864],"到点":[42.5026,78.4102],"式":[["飞机（Asman Airlines）","约 1 小时 20 分","最低 5,300 索姆（2026 年 12 月）","每周 2 班。2026 年 12 月的时刻表是周五、周日，12:40 从奥什起飞，个别周日改时间。夏天的时刻没有查到，先在机票网站或 Asman 手机应用里查",["bookit-oss","bookit-ikg"]]],"返":"回程也是周五、周日，10:40 从卡拉科尔起飞（2026 年 12 月时刻表）。先订好票，再安排徒步的日子。","季":"","飞":1,"里":513,"最新":2026,"核对":"2027-01"},"奥什–阿尔斯兰博布直达":{"从":"奥什新汽车站","到":"阿尔斯兰博布","从点":[40.562,72.7708],"到点":[41.3372,72.9287],"式":[["直达小巴","约 4 小时","370 索姆（2025 年）","新汽车站每天一班，13:30–14:00 之间坐满就走，提前 1 小时到窗口买票",["bwp-arsl","jon-arsl","va-osh"]]],"返":"直达小巴每天约 6:50 从阿尔斯兰博布市场开回奥什，容易坐满，早点到。","季":"","里":179,"估":2.83,"铺":178.2,"土":0.4,"线":"ifqvFq_d{Lf@zCqGy@}[saA{@yvAdH_hAc\\gTc~@wX_c@kWjb@mmAfY_sAvJuQxtBoNs\\}fDey@k{Bi`Ca}EyZ}fAyk@ujEmNg|A{@i`AyK{c@rCse@u@qImdA{_Baa@q_Bso@gn@a^wl@k@mYwe@qmAoKehA_HiUuXi`Bg\\agAgN}ZuWuW}Jsd@m|@smCue@}`AkXo_@wZJmOyLmvAgbF{t@}rAejA{bBma@mFkYsMiM}QeP_e@{kAzf@m{BPkGxJsCvt@sEtIaTmKwi@mBaKf^yLnViD~a@oJtWiFhe@qI`UsFzD}gB@sKyJyMiYdB{WmAeGwQyBmPfC{Kht@EnYjK|aB{AzKuHlI{nBbbA_OlQoGtOq_@tE{I|JqAjX`O`pA`EhT|JpP`^jhAtDfRjArm@oMz]oTxGkIfK_N`oAnF`e@_C`XuEnLgMxGqHhUoR|GvChFbLvBh@lDy[tJ_L[oK`IAd_@|Etq@uArf@|FnmB`HdMxDnlBjSpaBqQhvB_KgDaV_Xke@_Wad@sO{AwGa\\gRmm@m@af@eP{UwAwlAFe~@uRsTeN_@pr@qMl@pMI{Ab`Cv]j}AzOfmAvOx_@ph@tv@aVf`@cNn|@iRtp@wYpeByBzv@fC|cAiG|a@ue@tgAsi@xX{hAzlAuXtg@y]jjBe`@fc@mQzDmu@oJs_Bte@s@r`BuRrUkX~P{Xhs@cXvHoPjPigAdaBqNhLkJj`@uR~\\yClPmQnNpAfJwS|Kr@zEs@{EcKhFqd@yVgFfJsz@qBakCzBivAaoF`CyNkcA_j@}Rmg@_Pyl@iJkj@mQabBme@u{@s_@ewB_Sgm@y^c`@eg@g~@mVqXk_@iPkd@g]_b@gFsYkM{h@a`@ep@_o@aeBauB{m@_b@mWs[{^qTwFuKmNcKyG{N{NUoRuHsj@sh@}k@m{@oEgTaYmd@gf@{fAyA}KpL}]yEwo@gN}s@i\\yi@iF|@uL|QkHf\\qOhK{s@xRsQfJmt@|h@ot@nCuu@gIi[rO{Gi@wNtG_N`YuFdZ]rWyDnLiDnEiK`CiRhR}\\rkAHre@kWpa@wEdWg_A`gA","经":["马纳斯","巴扎尔科尔贡"],"最新":2025,"核对":"2027-01"},"奥什–阿尔克特直达":{"从":"奥什新汽车站","到":"阿尔克特","从点":[40.562,72.7708],"到点":[41.8036,71.9584],"式":[["直达小巴","约 7–7.5 小时","约 600 索姆（攻略 2026 年 4 月更新）","新汽车站每天一班，约 7:30–7:45，有时提前走，7:00 前到。中途不停下吃饭，自己带水和干粮",["jon-sary","va-osh"]],["拼车","约 6 小时","约 1,000 索姆一个座（同上）","新汽车站，错过小巴时用",["jon-sary"]],["包车","约 6 小时","5,000–6,000 索姆一车（同上）","请奥什 CBT 安排",["jon-sary"]]],"返":"回奥什的小巴每天约 6:00 从村里主路上的小店门口开，约 7 小时。前一晚请民宿跟司机说好。","季":"","里":298,"估":4.83,"铺":274.1,"土":23.3,"线":"ifqvFq_d{Lf@zCqGy@}[saA{@yvAdH_hAc\\gTc~@wX_c@kWjb@mmAfY_sAvJuQxtBoNy^cnD_w@etBi`Ca}EyZ}fAyk@ujEmNg|A{@i`AyK{c@rCse@u@qImdA{_Baa@q_Bso@gn@a^wl@k@mYwe@qmAoKehA_HiU{OgeAae@cbBgN}ZuWuW}Jsd@m|@smCue@}`AyXy_@iZTmOyLqxAofFwr@unAgfAm~AsHcGeXqAk[gM{NoSeP_e@{kAzf@m{BPkGxJsCvt@sEtIaTmKwi@mBaKf^yLnViD~a@oJtWiFhe@qI`UsFzD}gB@sKyJyMiYdB{WmAeGwQyBmPfC{Kht@EnYjK|aB{AzKuHlI{nBbbA_OlQmFxNs`@pFqLfSB`PpSpaBnLjTvc@r{AjArm@oMz]oTxGkIfK_N`oAnF`e@_C`XuEnLgMxGqHhUoR|GvChFbLvBh@lDy[tJ_L[oK`IAd_@|Etq@uArf@|FnmB`HdMxDnlBjSpaBqQhvB_KgDaV_Xke@_Wad@sO{AwGa\\gRmm@m@af@eP{UwAwlAFe~@uRsTeN_@pr@qMl@pMI{Ab`Cv]j}AzOfmAvOx_@ph@tv@aVf`@cNn|@iRtp@wYpeByBzv@fC|cAiG|a@ue@tgAsi@xX{hAzlAuXtg@y]jjBe`@fc@mQzDmu@oJ}eBzi@gnBndCytE|}BsdB~kBv@dpDgC~tA{[vgGnRlhDmTbg@bS~\\td@xnAba@dlBjh@hlAtXtxAfe@bjAnV~uCbLva@p@l_ClH|g@wBf}@cVro@{Krw@gWfjAqJxTaGzd@QnH`Njc@?`MmAhMeT|u@dAfk@wIhr@|Cf_@aFnt@s@puAc_A|_E}KnM{d@fI{SnUeUwDms@gBa\\yJoEtD}C~PtAlIpMxG`d@hOpVbAtQxHxSlUbQzVtB|[fa@dl@|Gh[jIvJv@nO`Op[jG~@bAhp@{Ejm@zBdWt@~bBiCdReJhWwBdb@jAp]uMfl@cDnr@bEx`AxIlf@qGjcAiHhWei@lSkQdOer@pRuVdUez@f\\upCz[uoHsAcuAtGehBqBkz@_Ecc@}K_s@y_@uyBszAagEqs@in@a@a_Cv~AkhB|r@sYbH`Shl@{LjIkW{GsAhKuOiBk^eOeOoTqGmYgg@q^qe@kT{[qgAfAgDgAfDgd@ew@f@aD|H_@t@eCaMeUf@gEyWaTkNyBoXrMai@nBac@iXu[}BmGxFqHhReIln@kHdHoCzWf@|WiMbCiD~HiEdAmF{KwZmK_H\\qNqH_NlA{MbTwJ|q@_[xd@aEZuFsEmHkV}FcG{Xda@eNxKoIdAkUuIaAm`@cDeIgh@wAoI}CoKke@mv@oKcDiCqHwWcZeSs^{LyPvKwUhERvs@{NwBaLoJm[oCmJaQmKsIwJm^mp@ua@og@koAcOmToUgQkJi@kD_Fk@zHwFlHiOlBwDhFyBrPhF|XwGaEaA|NoD{JuRaGoCzPpAnTeI@UtP~LvWAt[}IrTiIwOChHdEnM}G|WNrZmFtIjJbq@rKrYiYxQm`@fJcF{CgLhByEoCsL^kDjOgOdXiKdG{MzAwQzTsN_FlDdI{@bIwRBgIoEoN~@i@pS{O`KnEtDyAxFeWtFyR_CI`M|DbLnHziAk@|e@tBdFgAbVgi@nPmAhL}Ni@yPoIasAzl@kOvaAy@jZaIvYcOxWZpXuDhEkPsF{C~@}@|HlGpMF`JwAbCePz@gHtL]zOqX|EgFlIgG_@mNlScIyFkFrCsHe@aMsJgEFuGn]m_Ab_BaQ`Tes@n^cCeJwGsGmRYmO|S_c@nOqK|JkDzMiq@tVkI~LeFbRfEbPqD`{@xD`DSdEuRvW_GfTuQxM_\\bb@g`ApiB_b@thA}f@jl@}p@nh@aSvDcb@xCus@aGoPrCuQw@_^sJkX~@s\\jHqQaAgLnFqOuCsz@ve@w|@~SuGtGgIWaGnE}Y_B{i@xJqNvLmTmA}M|Bm]hQcO`@eEw@^kC","经":["马纳斯","塔什库梅尔"],"最新":2025,"核对":"2027-01"},"奥什–巴特肯":{"从":"奥什新汽车站","到":"巴特肯","从点":[40.562,72.7708],"到点":[40.0573,70.826],"式":[["小巴 537 路","约 4.5 小时","430 索姆（2025 年，只看到搜索摘要）","新汽车站，去巴特肯的车票直接向司机买，8:30 前后坐满就走；交通部 2022 年的时刻表从 7:30 到 16:30 有 8 班。没查到更新的班次，前一天去问清",["cv-khujand","s-mtd","ta-khujand"]]],"返":"巴特肯汽车站（40.0573, 70.8260）上午有车回奥什，下午少，前一天去问清时间。","季":"","里":237,"估":3.5,"铺":236.7,"土":0.2,"线":"ifqvFq_d{L_AdLfpArtBvNlFxqBsw@pkAqo@hbBalArl@jmA|PnFdOrNjpA|]thAoQteAaJzRj@fw@lN`sBqf@`xAy@xMqDd]mTjh@}IfX~@|H|GrWnk@qUbuBGbPlBzF`NnFjIQhv@_HlV{KlpA|eAtRzHfXpH`XqDnb@~Yt[DtPqH|PjCxPfPtSnAzL`I|T~`@x\\tb@nSzLvi@bgA~H|VdBvn@hJpfAfThhA|W~x@pV~h@zQrNxn@||AhX`TjZx^lLxBfDpa@jc@peCrCv_@{FpXg@`s@sEr^q^nz@yJ`q@{EfaBy@thCpAng@kEz|AiNtqBbBzm@kMv_AgExEsg@vO}Xv`@mV`o@_Gfd@`BpdB{cArvHoCd}BhFlh@qG|jD|@tsC|n@v|DrKp{BjQhg@lD|d@sThgCyLry@u@n^pPnhAbg@duBnzAhbD|j@p|AtQtYnLfg@rMveApgAj_CdQdkA`@`MgHro@fPjn@nF`o@yH|sG~GhtAtKveAJfdAkAr|Ag_@`aFnjCnjLxDdEdFNvj@od@|PdA`lAxaCvtAzcDdfB|~@~RcFzMzBxHrHlSTpNxRjNjHzJjd@_Avh@vDxj@na@njBMnIcKh[lAd_@he@jRlOxV`k@~ReIzYo@xTtHxz@qBzAaO}NoSWs_AzR}iA}PeQxNa_AjRwP|WuRrtA_Z`g@D~bA{G|t@koAhrDoXhjAu|AzqNogDneMwLzLmeAhM_K|GuoG`aLsBlVzDt}GhMd{@BvK}ShgAal@lrBzGbzCi[hi@_Z|OyYp]|oCvhLl`BnoJdi@pwAd`@daBbHnn@jC~gAhLf}AcHnNqaAvb@wDtJqHdm@dHf|@vR`q@bBdZlGlKfNjk@lOhHdt@cEhLpFrVt^qGn`@bAf]vP|XhNtGhLQxUcJvREj]qUn}Aek@f[m@fMfFjn@fnAb^teAnQnx@tyAheJhFvKzGlDrk@rFxw@_KddMz~HbKxLvPjp@b\\hu@bYnKdb@r]r`Azc@lNt]rHzIrBe@","经":[],"最新":2022,"核对":"2027-01"}},"牌":{"奥什":["Ош","Osh"],"奥什新汽车站":["Ош, новый автовокзал","Osh New Bus Station"],"奥什老汽车站":["Ош, старый автовокзал","Osh Old Bus Station"],"奥什机场":["Аэропорт Ош","Osh Airport"],"马纳斯":["Манас (Жалал-Абад)","Manas (Jalal-Abad)"],"马纳斯新汽车站":["Манас (Жалал-Абад), новый автовокзал","Manas (Jalal-Abad) New Bus Station"],"马纳斯去卡扎尔曼上车点":["Манас (Жалал-Абад), такси в Казарман","Taxis to Kazarman, Manas (Jalal-Abad)"],"卡扎尔曼":["Казарман","Kazarman"],"恰耶克":["Чаек","Chaek"],"克扎尔特村":["Кызарт","Kyzart village"],"科奇科尔":["Кочкор","Kochkor"],"纳伦":["Нарын","Naryn"],"纳伦汽车站":["Нарын, автовокзал","Naryn Bus Station"],"阿特巴希":["Ат-Башы","At-Bashy"],"巴雷克奇":["Балыкчы","Balykchy"],"塔姆奇机场":["Аэропорт Иссык-Куль (Тамчы)","Issyk-Kul Airport (Tamchy)"],"博孔巴耶沃":["Бөкөнбаев","Bokonbaevo"],"卡拉科尔":["Каракол","Karakol"],"卡拉科尔机场":["Аэропорт Каракол","Karakol Airport"],"比什凯克":["Бишкек","Bishkek"],"比什凯克新汽车站":["Бишкек автовокзал","Bishkek New Bus Station"],"比什凯克东汽车站":["Бишкек, восточный автовокзал","Bishkek East Bus Station"],"比什凯克城西临时站":["Бишкек, ипподром «Ак-Кула» (машины в Ош)","Bishkek, Ak-Kula hippodrome (cars to Osh)"],"玛纳斯机场":["Аэропорт Манас","Manas Airport"],"古尔恰":["Гүлчө","Gulcha"],"萨雷塔什":["Сары-Таш","Sary-Tash"],"萨雷莫戈尔":["Сары-Могол","Sary-Mogol"],"达罗特科尔贡":["Дароот-Коргон","Daroot-Korgon"],"巴扎尔科尔贡":["Базар-Коргон","Bazar-Korgon"],"阿尔斯兰博布":["Арсланбоб","Arslanbob"],"塔什库梅尔":["Таш-Көмүр","Tash-Komur"],"阿尔克特":["Аркыт","Arkyt"],"卡拉库尔":["Кара-Көл","Kara-Kol"],"托克托古尔":["Токтогул","Toktogul"],"克尔本":["Кербен","Kerben"],"阿拉布卡":["Ала-Бука","Ala-Buka"],"卡内什基亚":["Каныш-Кыя","Kanysh-Kyya"],"巴特肯":["Баткен","Batken"],"伊斯法纳":["Исфана","Isfana"]}};
