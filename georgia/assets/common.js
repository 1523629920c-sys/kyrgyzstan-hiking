/* 格鲁吉亚共用内容：来源库、装备、各地区怎么到。路线里用代号引用来源；拉里 打包时换成当地货币。 */
window.公共内容 = {
  装备: {
    一日: { 必带: ["防风防雨外套", "保暖层和帽子", "抓地好的登山鞋", "水 1.5–3 升（照本页“水”一栏带）和午餐", "手机离线地图和本页的轨迹文件", "防晒、头灯、充电宝", "拉里现金"] },
    多日: { 必带: ["防水外套和雨裤", "羽绒或抓绒、帽子、手套", "抓地好的登山鞋", "登山杖", "滤水器或净水片", "手机离线地图和本页的轨迹文件", "头灯、充电宝", "拉里现金"],
            露营加: ["帐篷、防潮垫", "零度以下能用的睡袋", "炉具和气罐（不能带上飞机，到当地买）"] },
    偏远: { 必带: ["防水外套和雨裤", "羽绒、帽子、手套", "抓地好的登山鞋", "登山杖", "滤水器或净水片", "两份离线地图和本页的轨迹文件", "头灯、大容量充电宝或太阳能板", "卫星通讯设备（如 Garmin inReach）", "包含山区救援的保险", "全程食物，再多带 1–2 天", "拉里现金"],
            露营加: ["四季或抗风帐篷、防潮垫", "零度以下能用的睡袋", "炉具和足够的气罐"] }
  },
  地区: {},
  来源: {
    "osm": ["OpenStreetMap", "https://www.openstreetmap.org/copyright", "开放街图，步道、营地、水源位置，2026 年 12 月 30 日的数据"]
  }
};

Object.assign(window.公共内容.来源, {
 "ge-ct-mu": [
  "Caucasus Trekking: Mestia to Ushguli Trek",
  "https://www.caucasus-trekking.com/treks/trek-mestia-to-ushguli",
  "作者自己走过的详细指南，没写哪年走，2026 年 1 月更新"
 ],
 "ge-wl-mu": [
  "Wander-Lush: Mestia–Ushguli trek",
  "https://wander-lush.org/mestia-ushguli-trek-tips/",
  "住在格鲁吉亚的作者 9 月下旬走了 4 天，没写哪年走，2026 年 9 月发布、10 月更新"
 ],
 "ge-tct-sv4": [
  "Transcaucasian Trail: Mestia to Adishi",
  "https://transcaucasiantrail.org/wp-content/uploads/2024/02/Mestia-to-Adishi.pdf",
  "跨高加索步道官方分段说明，没写哪年走，2024 年 2 月版"
 ],
 "ge-tct-sv5": [
  "Transcaucasian Trail: Adishi to Ushguli",
  "https://transcaucasiantrail.org/wp-content/uploads/2024/02/Adishi-to-Ushguli.pdf",
  "跨高加索步道官方分段说明，没写哪年走，2024 年 2 月版"
 ],
 "ge-tct-prac": [
  "Transcaucasian Trail: Upper Svaneti, Practical Information",
  "https://transcaucasiantrail.org/en/hike/upper-svaneti-georgia/practical-information/",
  "步道官网的水、狗、雷雨、医院说明，2024 年 2 月更新"
 ],
 "ge-gg-mu": [
  "The Georgian Guide: Mestia to Ushguli Trek",
  "https://thegeorgianguide.pages.dev/hiking/mestia-ushguli-trek",
  "汇总别人资料的网站，不是实走；价格 2026 年 12 月 6 日查的"
 ],
 "ge-ct-chau": [
  "Caucasus Trekking: Juta to Roshka via Chaukhi pass",
  "https://www.caucasus-trekking.com/treks/chaukhi",
  "作者自己走过的详细指南，没写哪年走，2025 年 12 月更新，写到 2025 年底的情况"
 ],
 "ge-wl-juta": [
  "Wander-Lush: A Detailed Guide to the Juta Hike",
  "https://wander-lush.org/juta-georgia-hike/",
  "作者 6 月下旬走过朱塔谷，没写哪年；公路封车和新桥写到 2026 年，2026 年 6 月更新"
 ],
 "ge-wl-kaz": [
  "Wander-Lush: Day trips from Kazbegi",
  "https://wander-lush.org/day-trips-from-kazbegi-georgia/",
  "拼车和朱塔公路封车情况，2026 年 12 月更新"
 ],
 "ge-gg-juta": [
  "The Georgian Guide: Juta to Roshka via Chaukhi Pass",
  "https://thegeorgianguide.pages.dev/hiking/juta-chaukhi-pass-trek",
  "汇总别人资料的网站，不是实走；价格 2026 年 12 月 11 日查的"
 ],
 "ge-pp-juta": [
  "Packing Up the Pieces: Juta Valley Hike",
  "https://www.packing-up-the-pieces.com/maps-routes/juta-valley-hike/",
  "作者走过两天环线，没写哪年走，2023 年 6 月更新；只用来写路标和边防岗"
 ],
 "ge-wl-air": [
  "Wander-Lush: Tbilisi Airport to City",
  "https://wander-lush.org/tbilisi-airport/",
  "机场进市区的各种办法和价格，2026 年 12 月更新"
 ],
 "ge-wl-did": [
  "Wander-Lush: Didube Bus Station",
  "https://wander-lush.org/didube-bus-station-tbilisi/",
  "迪杜贝汽车站怎么去、怎么找车，2026 年 11 月更新"
 ],
 "ge-wl-tk": [
  "Wander-Lush: Tbilisi to Kazbegi",
  "https://wander-lush.org/tbilisi-to-kazbegi/",
  "小巴、拼车、包车，2026 年 9 月更新"
 ],
 "ge-wl-kt": [
  "Wander-Lush: Kazbegi to Tbilisi",
  "https://wander-lush.org/kazbegi-to-tbilisi/",
  "回程小巴时刻，2026 年 5 月更新"
 ],
 "ge-wl-mes": [
  "Wander-Lush: Tbilisi to Mestia",
  "https://wander-lush.org/tbilisi-to-svaneti-how-to-get-to-mestia/",
  "火车、小巴、飞机、包车，2026 年 9 月更新"
 ],
 "ge-wl-kut": [
  "Wander-Lush: Kutaisi to Mestia",
  "https://wander-lush.org/kutaisi-to-mestia-transport/",
  "作者 2026 年 9 月到车站看过，2026 年 10 月更新"
 ],
 "ge-wl-kair": [
  "Wander-Lush: Kutaisi Airport to City",
  "https://wander-lush.org/kutaisi-airport-to-city/",
  "库塔伊西机场进城，2026 年 12 月更新"
 ],
 "ge-wl-zag": [
  "Wander-Lush: Driving the Zagari Pass",
  "https://wander-lush.org/ushguli-to-kutaisi-zagari-pass/",
  "乌树故里经扎加里山口去库塔伊西的公路，2026 年 10 月更新"
 ],
 "ge-wl-sha": [
  "Wander-Lush: Tbilisi to Shatili",
  "https://wander-lush.org/tbilisi-to-shatili-khevsureti/",
  "经过巴里萨霍的公路和小巴，2026 年 8 月更新"
 ],
 "ge-ct-sha": [
  "Caucasus Trekking: Shatili to Juta",
  "https://www.caucasus-trekking.com/treks/shatilijuta",
  "写了 2026 年夏季去沙蒂利、巴里萨霍的小巴；页面标的更新日期是 2025 年 8 月"
 ],
 "ge-fly-mu": [
  "AeroRoutes: China Eastern Adds Shanghai – Tbilisi",
  "https://www.aeroroutes.com/eng/260428-muns26tbs",
  "东航上海直飞的时刻，2026 年 4 月发布、9 月更新"
 ],
 "ge-fly-ca": [
  "FlightMapper: Beijing – Tbilisi",
  "https://info.flightmapper.net/route/YY_PEK_TBS",
  "航班时刻汇总，2026-12-31 查看，订票前到航空公司官网核对"
 ],
 "ge-fly-back": [
  "FlightMapper: Tbilisi – Urumqi",
  "https://info.flightmapper.net/route/YY_TBS_URC",
  "航班时刻汇总，2026-12-31 查看，订票前到航空公司官网核对"
 ],
 "ge-wv-kaz": [
  "Wikivoyage: Stepantsminda",
  "https://en.wikivoyage.org/wiki/Stepantsminda",
  "维基导游，汇总资料，部分内容更新到 2026 年 7 月"
 ],
 "ge-ct-khi": [
  "Caucasus Trekking: From Khiso to Gogrulta",
  "https://www.caucasus-trekking.com/treks/hike-from-khiso-to-gogrulta",
  "作者自己走过的详细指南，写到 2026 年路边新开的小吃摊，2026 年 11 月更新"
 ],
 "ge-ct-gog": [
  "Caucasus Trekking: From Omalo to Jvarboseli",
  "https://www.caucasus-trekking.com/treks/gogrulta",
  "作者自己走过的指南，没写哪年走；断桥和车价写到 2026 年"
 ],
 "ge-wl-tusv": [
  "Wander-Lush: Visit Tusheti, 22 Things to Know",
  "https://wander-lush.org/visit-tusheti-georgia-tips-guide/",
  "作者去过的经验：牧羊犬、禁止女性靠近的圣地、取款机、许可；没写哪年去"
 ],
 "ge-mad-nin": [
  "Madloba: Ninoskhevi Waterfall in Lagodekhi",
  "https://madloba.info/en/blog/nature-of-georgia/vodopad-ninoskhevi",
  "按保护区管理局和 2022 年管理计划整理，不是实走；2026 年 12 月 8 日核对过"
 ],
 "ge-mad-lag": [
  "Madloba: Lagodekhi Reserve trails and ID",
  "https://madloba.info/en/faq/mountains-and-nature/lagodekhi-reserve-trails-and-id/",
  "按保护区资料整理，不是实走；证件、山屋和帐篷价格，2026 年 11 月核对过"
 ],
 "ge-omc-nin": [
  "On My Canvas: Hiking to Ninoskhevi Waterfall",
  "https://www.onmycanvas.com/?p=35761",
  "作者 5 月中旬一个人走到瀑布再回来，没写哪年走"
 ],
 "ge-ct-blk": [
  "Caucasus Trekking: Trek to the Black Rock Lake",
  "https://www.caucasus-trekking.com/treks/trek-to-the-black-rock-lake",
  "去拉戈代希的小巴和拼车，2025 年 6 月更新"
 ],
 "ge-tct-info": [
  "Transcaucasian Trail: Samtskhe-Javakheti, Practical Information",
  "https://transcaucasiantrail.org/en/hike/samtskhe-javakheti-georgia/practical-information/",
  "步道组织自己写的季节、交通、住宿、危险，2026 年 6 月发布、7 月更新"
 ],
 "ge-tct-s1": [
  "Transcaucasian Trail: Stage 1, Gandzani to Lake Patara Levani",
  "https://transcaucasiantrail.org/en/hike/samtskhe-javakheti-georgia/stage-1-gandzani-to-lake-patara-levani/",
  "步道组织勘察过的分段说明，2026 年 6 月发布，没写哪天走"
 ],
 "ge-tct-s2": [
  "Transcaucasian Trail: Stage 2, Lake Patara Levani to Samsari Caldera",
  "https://transcaucasiantrail.org/en/hike/samtskhe-javakheti-georgia/stage-2-lake-patara-levani-to-samsari-caldera/",
  "步道组织勘察过的分段说明，2026 年 6 月发布，没写哪天走"
 ],
 "ge-tct-s3": [
  "Transcaucasian Trail: Stage 3, Samsari Caldera to Lake Tabatskuri",
  "https://transcaucasiantrail.org/en/hike/samtskhe-javakheti-georgia/stage-3-samsari-caldera-to-lake-tabatskuri/",
  "步道组织勘察过的分段说明，2026 年 6 月发布，没写哪天走"
 ],
 "ge-tct-s4": [
  "Transcaucasian Trail: Stage 4, Lake Tabatskuri to Nedzvi Reserve",
  "https://transcaucasiantrail.org/en/hike/samtskhe-javakheti-georgia/stage-4-lake-tabatskuri-to-nedzvi-reserve/",
  "步道组织的分段说明，2022、2023 年清理过其中一段，2026 年 6 月发布"
 ],
 "ge-tct-s5": [
  "Transcaucasian Trail: Stage 5, Nedzvi Reserve to Zanavi or Borjomi",
  "https://transcaucasiantrail.org/en/hike/samtskhe-javakheti-georgia/stage-5-nedzvi-reserve-to-zanavi-or-borjomi/",
  "步道组织的分段说明，山脊 2022、2023 年由他们清出来，2026 年 6 月发布"
 ],
 "ge-tct-alt": [
  "Transcaucasian Trail: Samtskhe-Javakheti, Alternate Routes",
  "https://transcaucasiantrail.org/en/hike/samtskhe-javakheti-georgia/alternate-and-side-routes/",
  "步道组织写的低线、出口和支线，2026 年 6 月发布"
 ],
 "ge-wl-borj": [
  "Wander-Lush: Tbilisi to Borjomi",
  "https://wander-lush.org/tbilisi-to-borjomi/",
  "小巴、火车的班次和票价，2026 年更新"
 ],
 "ge-wl-bak": [
  "Wander-Lush: Tbilisi to Bakuriani",
  "https://wander-lush.org/tbilisi-to-bakuriani/",
  "直达小巴和经博尔若米换车的班次、票价，2026 年更新"
 ],
 "ge-ct-tab": [
  "Caucasus Trekking: Exploring Ktsia-Tabatskuri Reserve from Bakuriani",
  "https://www.caucasus-trekking.com/treks/explore-tabatskuri-reserve-from-bakuriani",
  "四个人 2021 年 11 月走过的环线，2023 年 5 月更新"
 ],
 "ge-mad-tab": [
  "Madloba: Lake Tabatskuri, how to get there",
  "https://madloba.info/en/faq/mountains-and-nature/lake-tabatskuri/",
  "整理资料，不是实走；怎么去、气温、保护区，2026 年 10 月 3 日核对过"
 ],
 "ge-ct-ger": [
  "Caucasus Trekking: Hike to the Gergeti glacier",
  "https://www.caucasus-trekking.com/treks/kazbegi-hike-to-glacier",
  "作者自己走过的详细指南，没写哪年走，2020 年 3 月更新；只用来写路怎么走"
 ],
 "ge-ct-ars": [
  "Caucasus Trekking: From Arsha to the Gergeti glacier",
  "https://www.caucasus-trekking.com/treks/arsha-to-gergeti-glacier-hike",
  "作者自己走过的详细指南，没写哪年走，2023 年 1 月更新"
 ],
 "ge-aj-ger": [
  "Treks and Travels: Gergeti Glacier Trek Guide",
  "https://aravindgundumane.com/2024/11/gergeti-glacier-trek-guide",
  "作者当天来回走过，没写哪年走，2024 年 11 月发表"
 ],
 "ge-wl-sam": [
  "Wander-Lush: Kazbegi to Gergeti Trinity Church Hike",
  "https://wander-lush.org/kazbegi-to-gergeti-trinity-church-hike-guide/",
  "作者多次走过教堂小路，最近一次 2025 年 6 月，2026 年 3 月更新"
 ],
 "ge-aw-ger": [
  "Around the World with Me: Hiking to Gergeti Glacier",
  "https://aroundtheworldwithme.com/gergeti-glacier/",
  "作者住小屋走了两天，没写哪年走，2024 年 1 月更新"
 ],
 "ge-alti": [
  "AltiHut 3014",
  "https://altihut.ge/en/restaurant",
  "山屋官网的菜单和冬季说明，2026-12-31 查看"
 ],
 "ge-aj-tru": [
  "Treks and Travels: Truso Valley Hiking Guide",
  "https://aravindgundumane.com/2024/11/trust-valley-hiking-guide",
  "作者 2024 年 8 月走到城堡再回来，2024 年 12 月更新"
 ],
 "ge-bl-tru": [
  "BucketListly: Truso Valley, a Complete Hiking Guide",
  "https://www.bucketlistly.blog/posts/truso-valley-complete-hiking-guide",
  "作者和 5 个人一组走到阿巴诺村，没写哪年走，2024 年 10 月发表、2026 年 12 月更新；里面的拼车公司 2026 年已停开"
 ],
 "ge-gg-tru": [
  "The Georgian Guide: Truso Valley Hike",
  "https://thegeorgianguide.pages.dev/hiking/truso-valley-hike/",
  "汇总别人资料的网站，不是实走；分段里程、边防规定、车价 2026 年 12 月查的"
 ],
 "ge-ct-ark": [
  "Caucasus Trekking: Juta to Roshka via Arkhoti valley",
  "https://www.caucasus-trekking.com/treks/arkhoti",
  "作者自己走过的详细指南，没写哪年走；写到 2025 年新盖的山屋和 2026 年的拼车，2025 年 12 月更新"
 ],
 "ge-ct-omsh": [
  "Caucasus Trekking: From Omalo to Shatili",
  "https://www.caucasus-trekking.com/treks/trek-from-omalo-to-shatili",
  "作者自己走过的详细指南，没写哪年走；山口开放、山屋、车价写到 2026 年，2026 年 4 月更新"
 ],
 "ge-rl-omsh": [
  "Randonner léger: D'Omalo à Shatili",
  "https://www.randonner-leger.org/forum/viewtopic.php?id=36438",
  "法国徒步论坛的实走记录，2019 年 7 月走；只用来写过河和边防盖章的经历，不用它的价格"
 ],
 "ge-wl-tus": [
  "Wander-Lush: Tbilisi to Tusheti",
  "https://wander-lush.org/tbilisi-to-tusheti/",
  "去图舍季的小巴、越野车和公路开放日期，2026 年 10 月更新"
 ],
 "ge-ct-arv": [
  "Caucasus Trekking: Hike in the Arsha valley",
  "https://www.caucasus-trekking.com/treks/arsha-valley-hike",
  "四个人自己走过的指南，轨迹文件里的时间是 2022 年 9 月，2023 年 3 月更新"
 ],
 "ge-gt-ars": [
  "Georgia Travel: Arsha Waterfall",
  "https://georgia.travel/arsha-waterfall",
  "国家旅游局的瀑布介绍，不是实走，没写哪年更新"
 ],
 "ge-ct-art": [
  "Caucasus Trekking: Hike in the Artkhmo gorge",
  "https://www.caucasus-trekking.com/treks/artkhmo",
  "作者自己走过的指南，轨迹是 2017 年的；写到 2025 年吊桥没了，2025 年 12 月更新"
 ],
 "ge-esri": [
  "Esri World Imagery 卫星图",
  "https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9",
  "只用来看老路和河道在哪，没查拍摄日期，2027-01-02 查看"
 ],
 "ge-ct-ach": [
  "Caucasus Trekking: Hike from Artani to Chargali",
  "https://www.caucasus-trekking.com/treks/hike-from-artani-to-chargali",
  "当地徒步向导自己走过的指南，轨迹文件里的时间是 2022 年 9 月，2023 年 11 月更新"
 ],
 "ge-ct-chala": [
  "Caucasus Trekking: Hike to Chalaadi glacier",
  "https://www.caucasus-trekking.com/treks/chalaadi",
  "作者自己走过的详细指南，没写哪年走，2026 年 3 月更新"
 ],
 "ge-tct-day": [
  "Transcaucasian Trail: Day Hikes from Mestia",
  "https://transcaucasiantrail.org/en/hike/upper-svaneti-georgia/day-hikes-from-mestia/",
  "步道组织写的梅斯蒂亚一日线，没写哪年走，2024 年 6 月更新"
 ],
 "ge-wl-things": [
  "Wander-Lush: Things to Do in Mestia",
  "https://wander-lush.org/things-to-do-in-mestia-georgia/",
  "作者走过恰拉迪冰川，没写哪年走，2026 年 11 月更新"
 ],
 "ge-ae-chala": [
  "Armenian Explorer: A Hike to the Chalaadi Glacier",
  "https://www.armenianexplorer.com/article/a-hike-to-the-chalaadi-glacier",
  "作者 2025 年 10 月底走的，在冰川前碰到泥石流"
 ],
 "ge-gg-kor": [
  "The Georgian Guide: Koruldi Lakes Hike",
  "https://thegeorgianguide.pages.dev/hiking/koruldi-lakes-hike",
  "汇总别人资料的网站，不是实走；价格 2026 年 12 月 8 日查的"
 ],
 "ge-ct-kor": [
  "Caucasus Trekking: Hike to Koruldi lakes",
  "https://www.caucasus-trekking.com/treks/hike-to-koruldi-lakes",
  "作者自己走过的详细指南，没写哪年走，2019 年 3 月更新；只用来写地形"
 ],
 "ge-ct-guli": [
  "Caucasus Trekking: Mazeri to Mestia, Guli pass",
  "https://www.caucasus-trekking.com/treks/guli",
  "作者自己走过的详细指南，没写哪年走，2024 年 9 月更新，写到 2024 年的情况"
 ],
 "ge-tct-becho": [
  "Transcaucasian Trail: Becho Valley to Mestia",
  "https://transcaucasiantrail.org/wp-content/uploads/2024/02/Becho-Valley-to-Mestia.pdf",
  "跨高加索步道官方分段说明，没写哪年走，2024 年 2 月版"
 ],
 "ge-gt-shk": [
  "Georgia Today: Bucket List – Headwaters",
  "https://georgiatoday.ge/bucket-list-headwaters/",
  "长住斯瓦涅季的作者 2023 年 7 月走到冰川，同月发表"
 ],
 "ge-ct-shk": [
  "Caucasus Trekking: Walk to the Shkhara glacier",
  "https://www.caucasus-trekking.com/treks/shkhara",
  "作者自己走过，页面标 2017 年更新，但回程包车价写的是 2026 年；路线描述只当地形用"
 ],
 "ge-wl-ush": [
  "Wander-Lush: Visit Ushguli",
  "https://wander-lush.org/visit-ushguli-georgia-travel-guide/",
  "作者到过乌树故里，没写哪年去，2026 年 10 月更新"
 ],
 "ge-ttw-断": [
  "Travel and Tour World: Ushguli–Lentekhi road",
  "https://www.travelandtourworld.com/news/article/o0q2doz842rq/",
  "2026 年 7 月 19–23 日、8 月 28–30 日两次断路和恢复，2026 年 9 月 17 日的新闻"
 ],
 "ge-ct-zur": [
  "Caucasus Trekking: Walk on the Zuruldi massif",
  "https://www.caucasus-trekking.com/treks/zuruldi",
  "作者自己走过的详细指南，没写哪年走，2024 年 8 月更新，写到 2024 年的围栏"
 ],
 "ge-ct-tsv": [
  "Caucasus Trekking: Mestia to Ushguli via Tsvirmi",
  "https://www.caucasus-trekking.com/treks/tsvirmiushguli",
  "作者自己走过的详细指南，没写哪年走，页面标 2024 年 11 月更新，写到 2024 年的人数"
 ],
 "ge-ii-tsv": [
  "Imperfect Idealist: Mestia to Ushguli Trek",
  "https://imperfectidealist.com/mestia-to-ushguli-trek/",
  "两个人 8 月中旬走的茨维尔米线，没写哪年走，2026 年 3 月发布、8 月更新"
 ],
 "ge-pp-tsv": [
  "Packing Up the Pieces: Mestia to Ushguli with Tsvirmi",
  "https://www.packing-up-the-pieces.com/mestia-to-ushguli-trek-guide-tsvirmi/",
  "作者 9 月走的茨维尔米线，没写哪年走，2022 年 6 月发布、2024 年 2 月更新"
 ],
 "ge-tct-maz": [
  "Transcaucasian Trail: Day Hikes from Mazeri",
  "https://transcaucasiantrail.org/en/hike/upper-svaneti-georgia/day-hikes-from-mazeri/",
  "步道组织写的瀑布和冰川走法，没写哪年走，2024 年 6 月更新"
 ],
 "ge-ct-ush": [
  "Caucasus Trekking: Hike from Mazeri to the Ushba glacier",
  "https://www.caucasus-trekking.com/treks/ushba",
  "作者自己走过的详细指南，没写哪年走，2018 年 11 月更新；只用来写地形和落石"
 ],
 "ge-ct-maz": [
  "Caucasus Trekking: Best Day Hikes Around Mazeri",
  "https://www.caucasus-trekking.com/regions/svaneti/best-hikes-around-mazeri",
  "同一作者对马泽里几条线的比较，页面没写年份，2026-12 查看"
 ],
 "ge-ct-becho": [
  "Caucasus Trekking: Mazeri towards Becho pass",
  "https://www.caucasus-trekking.com/treks/mazeri-to-becho-pass-hike",
  "作者走过同一条谷的上段，没写哪年走，2024 年 9 月更新；写了哪一段要边境许可"
 ],
 "ge-gtr-shd": [
  "Georgia Travel: Mazeri to Shdugra waterfall",
  "https://georgia.travel/hike-from-mazeri-village-to-shdugra-waterfall",
  "格鲁吉亚旅游局官网，没写年份，2026-12 查看；只用来写取水的地方"
 ],
 "ge-mad-shd": [
  "Madloba: Ushba and Shdugra waterfall",
  "https://madloba.info/documents/81/08-ushba-shdugra-en.pdf",
  "当地旅行网站的步道说明，2026 年 12 月更新；用来写大石堆和瀑布脚下的落石"
 ],
 "ge-mad-lift": [
  "Madloba: Hatsvali cable car, lower station",
  "https://www.madloba.info/en/mestia/transport/kanatnaia-doroga-khatsvali-nizhniaia-stantsiia/",
  "当地旅行网站的缆车页面，2026 年 9 月更新；用来写开放时间和末班"
 ],
 "ge-cn-免签": [
  "中国驻格鲁吉亚使馆：关于互免普通护照签证协定的说明",
  "https://ge.china-embassy.gov.cn/lsfw/202405/t20240527_11312566.htm",
  "免签天数和生效日期，2024 年 5 月 27 日发布"
 ],
 "ge-cn-保险": [
  "中国驻格鲁吉亚使馆：关于入境格鲁吉亚游客须购买旅游保险的通知",
  "https://ge.china-embassy.gov.cn/xwdt/202512/t20251229_11789771.htm",
  "2025 年 12 月 29 日发布"
 ],
 "ge-cn-徒步": [
  "中国驻格鲁吉亚使馆：关于在格中国公民参加徒步登山等活动的安全提醒",
  "https://ge.china-embassy.gov.cn/xwdt/202611/t20261110_12056650.htm",
  "使馆官网原文，含求助电话，2026 年 11 月 10 日发布"
 ],
 "ge-cn-徒步25": [
  "中国驻格鲁吉亚使馆：徒步登山安全提醒（2025 年）",
  "https://ge.china-embassy.gov.cn/xwdt/202506/t20250623_11654968.htm",
  "2025 年 6 月 23 日发布"
 ],
 "ge-cn-安全": [
  "中国驻格鲁吉亚使馆：提醒在格中国公民安全注意事项",
  "https://ge.china-embassy.gov.cn/lsfw/202408/t20240822_11478211.htm",
  "误入禁区等提醒，2024 年 8 月 22 日发布"
 ],
 "ge-cn-电话": [
  "中国驻格鲁吉亚使馆：领保电话非工作时间转接 12308",
  "https://ge.china-embassy.gov.cn/lsfw/202601/t20260120_11817402.htm",
  "2026 年 1 月 20 日发布"
 ],
 "ge-cn-换汇": [
  "中国驻格鲁吉亚使馆：警惕网络换汇诈骗",
  "https://ge.china-embassy.gov.cn/lsfw/202306/t20230606_11090460.htm",
  "2023 年 5 月 10 日发布"
 ],
 "ge-law-保险": [
  "格鲁吉亚政府第 602 号决定：入境游客强制保险的规则（格鲁吉亚文）",
  "https://matsne.gov.ge/ka/document/view/6728816",
  "格鲁吉亚法规网站，2025 年 12 月 26 日通过，2026 年 1 月 1 日起生效"
 ],
 "ge-law-占领区": [
  "格鲁吉亚《占领区法》（英文版）",
  "https://matsne.gov.ge/en/document/view/19132",
  "格鲁吉亚法规网站，第 4 条写外国人只能从哪里进"
 ],
 "ge-law-边界": [
  "格鲁吉亚《国家边界法》（格鲁吉亚文）",
  "https://matsne.gov.ge/ka/document/view/31966",
  "格鲁吉亚法规网站，边境区、边境带的宽度和规定"
 ],
 "ge-mfa-保险": [
  "格鲁吉亚外交部（驻瑞士使馆网站）：入境游客强制保险",
  "https://switzerland.mfa.gov.ge/en/news/370174-saqartveloshi-mogzaurobis-msurvelta-sakuradghebod",
  "保单上要写的内容、不用买的人，2026 年 1 月 15 日发布"
 ],
 "ge-mfa-华": [
  "格鲁吉亚驻华使馆：Other Important Information",
  "https://china.mfa.gov.ge/en/important-information",
  "港澳护照免签和占领区的说明；免签一段还是 2023 年的说法"
 ],
 "ge-fcdo-入": [
  "英国外交部：Georgia, Entry requirements",
  "https://www.gov.uk/foreign-travel-advice/georgia/entry-requirements",
  "航空公司和边检都可能查保单，2027 年 1 月 1 日查看"
 ],
 "ge-fcdo-助": [
  "英国外交部：Georgia, Getting help",
  "https://www.gov.uk/foreign-travel-advice/georgia/getting-help",
  "112 是救护、消防、警察，2027 年 1 月 1 日查看"
 ],
 "ge-de": [
  "德国外交部：Georgien, Reise- und Sicherheitshinweise",
  "https://www.auswaertiges-amt.de/de/reiseundsicherheit/georgiensicherheit-201918",
  "很多地方能刷卡和取款，2026 年 12 月 3 日更新"
 ],
 "ge-wl-ins": [
  "Wander-Lush: Travel insurance for Georgia",
  "https://wander-lush.org/travel-insurance-for-georgia/",
  "住在格鲁吉亚的作者整理，写了有人因为没保单上不了飞机，2026 年 5 月更新"
 ],
 "ge-gt-cz": [
  "Georgia Today: China Southern to resume Beijing–Tbilisi",
  "https://georgiatoday.ge/china-southern-airlines-to-resume-beijing-tbilisi-flights/",
  "引用格鲁吉亚民航局，2026 年 5 月 19 日发表"
 ],
 "ge-ii-mu": [
  "International Investment: China Eastern Shanghai–Tbilisi",
  "https://internationalinvestment.biz/en/business/9083-china-eastern-airlines-shanghai-tbilisi-flights-2027.html",
  "引用格鲁吉亚经济部，写现在一周 3 班、2027 年想加到 5 班，2026 年 11 月 9 日发表"
 ],
 "ge-fly-urc": [
  "FlightMapper: Urumqi – Tbilisi",
  "https://info.flightmapper.net/route/YY_URC_TBS",
  "航班时刻汇总，2027 年 1 月 1 日查看，订票前到航空公司官网核对"
 ],
 "ge-nbg": [
  "格鲁吉亚国家银行：官方汇率",
  "https://nbg.gov.ge/en/monetary-policy/currency",
  "2026 年 12 月 31 日的汇率"
 ],
 "ge-wl-sim": [
  "Wander-Lush: Georgian SIM card",
  "https://wander-lush.org/georgian-sim-card-beeline-magti/",
  "三家公司的价格和信号对比，2026 年 10 月更新"
 ],
 "ge-mad-112": [
  "Madloba: Lost in the Georgian mountains",
  "https://madloba.info/en/faq/safety/lost-in-the-mountains-of-georgia/",
  "怎么打 112、没插卡也能打，2026 年 11 月 11 日核对"
 ],
 "ge-tct-safe": [
  "Transcaucasian Trail: Stay safe",
  "https://transcaucasiantrail.org/en/explore-the-trail/stay-safe/",
  "步道官网写的医院和急救情况，2024 年 7 月更新"
 ],
 "ge-fcdo-区": [
  "英国外交部：Georgia, Regional risks",
  "https://www.gov.uk/foreign-travel-advice/georgia/regional-risks",
  "南奥塞梯、阿布哈兹控制线和阿塞拜疆边境的提醒，2026 年 12 月 21 日更新"
 ],
 "ge-加": [
  "加拿大政府：Georgia travel advice",
  "https://travel.gc.ca/en/destinations/georgia",
  "控制线 5 公里以内不要去，2026 年 12 月 18 日更新"
 ],
 "ge-使": [
  "驻格鲁吉亚使馆提醒徒步的中国公民（光明网转载）",
  "https://m.gmw.cn/2026-11/10/content_1304584653.htm",
  "2026 年 11 月 10 日发布"
 ],
 "ge-ct-吉列维": [
  "Caucasus Trekking: Omalo to Shatili",
  "https://www.caucasus-trekking.com/treks/trek-from-omalo-to-shatili",
  "边防哨登记的办法，2026 年 4 月更新"
 ],
 "ge-ct-贝乔": [
  "Caucasus Trekking: Mazeri to Becho Pass",
  "https://www.caucasus-trekking.com/treks/mazeri-to-becho-pass-hike",
  "要提前办许可的例子，2024 年 9 月更新"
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
 ]
});
// 从奥什出发的公共干线，由 工具/合奥什.py 生成。公路 © OpenStreetMap contributors, ODbL
window.奥什干线 = {"干":{"第比利斯机场–迪杜贝":{"从":"第比利斯机场","到":"迪杜贝汽车站","从点":[41.66976,44.96415],"到点":[41.7496,44.7778],"式":[["叫车（Bolt 软件）","约 30–45 分钟，看堵车","约 40–50 拉里（2026 年）","24 小时有车。机场的免费网络常常叫不出车，先买好电话卡。不要跟着自称 Bolt 司机的人走。上海直飞的东航约 19:00 到，北京来的国航约 21:05 到（2026 年夏秋季时刻），当天赶不上去山里的车，先在市里住一晚。",["ge-wl-air","ge-wl-did","ge-fly-mu","ge-fly-ca"]],["公交 337 路换地铁","公交约 1 小时，再坐 3 站地铁","公交 1 拉里（外国银行卡约 1.5），地铁 1 拉里（2026 年）","公交约 7:00–23:00，坐到终点火车总站（Station Square），换红线地铁往北到 Didube 站",["ge-wl-air","ge-wl-did"]]],"返":"叫车约 40 拉里起，或坐地铁到火车总站换 337 路。直飞中国的航班多在晚上 9–11 点起飞。","季":"","里":22,"估":0.36,"铺":22.5,"土":0.0,"线":"kui}F}cmqGgF|Ggk@dYof@z`@cc@pDiJnIt@zXzVxfCuBrrBxHngAdNte@lCt\\AtqAkUryB_B~a@}EpPzD`GUrGhK|ByGngB}`@|eA}h@nQ}XvOciArVcTpMTpD_HlEjGbX_r@n_@oGvHooAdo@}j@|JgCgEQnB","经":[],"最新":2026,"核对":"2026-12"},"第比利斯机场–火车总站":{"从":"第比利斯机场","到":"第比利斯火车总站","从点":[41.66976,44.96415],"到点":[41.7214,44.7981],"式":[["公交 337 路","约 1 小时","1 拉里（外国银行卡约 1.5，2026 年）","约 7:00–23:00，终点就是火车总站（Station Square）。上海直飞的东航约 19:00 到，北京来的国航约 21:05 到（2026 年夏秋季时刻），当天赶不上去山里的车，先在市里住一晚。",["ge-wl-air","ge-fly-mu","ge-fly-ca"]],["叫车（Bolt 软件）","约 30–45 分钟，看堵车","约 30–40 拉里（2026 年）","24 小时有车。机场的免费网络常常叫不出车，先买好电话卡",["ge-wl-air"]]],"返":"337 路开回机场约 1 小时，约 6:00–22:45；叫车约 35 拉里。直飞中国的航班多在晚上 9–11 点起飞。","季":"","里":18.5,"估":0.29,"铺":18.5,"土":0.0,"线":"kui}F}cmqGgF|Ggk@dYof@z`@cc@pDiJnIt@zXzVxfCuBrrBxHngAdNte@lCt\\AtqAkUryB_B~a@}EpPzD`GUrGhK|B_FtbBwb@vjA}h@nQ}XvOmeAtTyWnOJxD{JhGg@aC","经":[],"最新":2026,"核对":"2026-12"},"第比利斯火车总站–祖格迪迪":{"从":"第比利斯火车总站","到":"祖格迪迪","从点":[41.7214,44.7981],"到点":[42.5105,41.8602],"式":[["白天的火车","约 5 小时 20 分","二等 16 拉里起，一等 28 拉里（2026 年）","一天一班，早上 8:15 开、13:36 到；另一份资料写 8:20 开、14:21 到，以车票为准。提前两三周开始卖票。没有餐车，带吃的。到站时出口有小巴等着去梅斯蒂亚",["ge-wl-mes","ge-ct-mu"]],["直达梅斯蒂亚的小巴","到梅斯蒂亚约 9–10 小时","到梅斯蒂亚 60 拉里（2026 年）","不用在祖格迪迪换车。早上 7:00 从火车总站门前开，另一班同时从 Samgori 地铁站旁的 Navtlughi 车站开，提前半小时到。坐着比火车累",["ge-wl-mes","ge-ct-mu"]],["大巴或小巴","约 5–6 小时","35 拉里（2026 年）","大巴中午 12 点和半夜各一班；小巴从迪杜贝汽车站开，大约 8–19 点都有",["ge-wl-mes"]]],"返":"从梅斯蒂亚坐早上的直达小巴回来，不用在祖格迪迪换车。返程火车的时刻没核实。","季":"","里":317,"估":4.17,"铺":317.1,"土":0.0,"线":"_vs}FgslpGpCzB~XzeAkw@f^ue@lj@q`An\\qh@eEw}@|Jko@cCmgAl@emEoRg`AjAqKzKYrQpCjQtVdd@pFhy@aJfh@sP`a@wc@fDma@j]oK~D}mAiLmtBhFma@~S_p@rj@m\\zRkIrBaT}AsLpI_RhmAtC`w@jLjlAi[hjM}HblB_DvVm~@`pB}a@|nAce@d{@qvA|_Emg@hs@wg@za@yl@peAa`Ct{H}O~_@qa@dm@gLp^gk@bd@qGrK{EreAoMph@eo@|yGeb@|vBuo@~iCwTp`EQdkAeDls@fEf}@sC|gAI`_B}P~zClB`jAw@zj@vK~}@jWrv@xErf@dTv~@GvO{MpgAlAdwC`RbiDZzuA`FtZrUlw@|Ad\\cEzVge@dlAwPnnBe@bi@tPn`AcHzj@_|Ab{FimCrfHqFf_@sFpyAfHzn@rNll@xLxWbY`Xdm@|O~\\rTnVl]~Pvk@vDfa@rF~fCuEb`@eQzn@{Ajl@f|@frFl`AzyD@fp@vDd`AcC|T}Lzd@gB~[tA|VxNr{@Jtr@uj@~`EcOzf@k\\`q@oIb`@qAbq@rQxgByAh_A}Fbc@qKta@cw@hwAiU`y@cHt{@Vj}B}On_AeSlf@eb@`JkgAzdBgEbCwWNkSxZmXfE{ShLsPpV}s@jf@aKvOiClQaJfToFph@u@~MnDju@zHnXx@d[dJl_@\\bMeNd\\wHx~@AfYgJbj@}AvaBum@lwAo@bRvF|s@BtYia@bjCjDxh@nPteAeAhPkNxi@Nde@_Ehx@fPlx@hHxjAlS|tAfJzrAeJfgCib@zjBiD`q@~Ehw@pZvp@rWvLh_@|D`j@to@`J~UbDn_AaInc@o^~rA}IbqA[~`@zNfgAzDfxAoLpV{f@r\\iVxj@es@pj@wLpXiGp[mN~oBoJhVcYl[cMpX{ZfeCe|@|wCep@fdAmd@`d@sdAhfByz@pr@ya@bw@k]|`Bqy@dtBwQhlAuCzfA}\\zrAmCldA_N~n@oU|g@aEx[zMxmD`Ht]~[~y@fQztBlPvg@|m@fdAnJf]dGje@rNzfCb@ji@ea@f_GCfbAzNfcAvfAvfDlSnvArCr}@w@rhCvDruA``Ax}Ko@ffAaXhaD_Cr|@z@|m@vRxaEvDdkCzKn|@fw@ncC~E|v@`MnFh@lNiDxAef@cFdV~s@_CzYgc@diAj@rcAmId`@ckAzyCicAjsBctBddFyo@|gBsmAreBaKrTywAvlB_f@zWqYt^qdCpuIFzFhN|b@xBhVWrg@{LnQbArlB`h@hgD`Ch}@lTrhCkHrq@cqIloMqbA~cDumB~cDyl@`oAugBf~Bcf@vdA}w@jp@uvBhwCs}@sQixBiUoVwVgI__@iDyEigB}vAefIyqHkUcP{LpWkG_DuGdXfDfW","经":[],"最新":2026,"核对":"2026-12"},"祖格迪迪–梅斯蒂亚":{"从":"祖格迪迪","到":"梅斯蒂亚","从点":[42.5105,41.8602],"到点":[43.0443,42.7256],"式":[["小巴（marshrutka）","约 4 小时","40 拉里（2026 年）","在火车站出口等第比利斯来的火车。错过了就去河边的小车站，中午 12 点左右还有一班，坐满才走。终点在梅斯蒂亚镇中心的谢季广场旁。冬天车少，可能停开",["ge-wl-mes","ge-ct-mu"]],["拼出租车","约 3 小时","一个座约 70 拉里，一车约 300 拉里（2026 年 1 月更新）","人多时快一点，上车前讲好价",["ge-ct-mu"]]],"返":"梅斯蒂亚去祖格迪迪、库塔伊西、第比利斯的小巴都在早上 8:00 从镇中心开，第比利斯 60 拉里、约 9–10 小时，夏天 12 点可能加一班（2026 年）。头一天去问好、买好票，提前 40–60 分钟到。","季":"","里":138,"估":2.29,"铺":138.5,"土":0.0,"线":"o|mbG}wn~FsbAgm@aCqIkTeUmFyNgqFeyC_x@kaAwRw_@eX}s@Dq]yEsKkzCkfEuQmOsw@}X{xBiuBqWwNaXsFeNml@aP_Pke@eRuR_Yu]{Xsm@_aAgd@ia@_LuP{PcLydAe^w}AjIyRnImaAgTwOqN_JdJvC|g@mCdM{CnAwA}DnEgOqHma@yd@{`@{e@eXgIoAy]bGuOrWwG`FoI^e[_OyMmSmLrBoFg`@aEqEgEzBeCmGiNmBuJ`LgMrF_G{DiBeIyPeBoFrB}DgEaJL_MpBoItHkBzO|G`H]zLeK~RqJ_@eMxOqJ{AmSdOaFo@kJoNkFPsD{GwOrKwIqAwMmLC|XlC|MqShUmA~FwItCu@nG_J[mBvMme@vTmIyKiLwBp@dUeS~TgO}QgQnYwSjQcIBa[gK}MkOgG~DaE{BqHzAePeHkRiYkIxAwHmPqLmIjBkOxN|EdHiG}VcKiNaA}BtWuJ{DeOvGkHiCgHtH}HTon@k_@qBy]}BeDeYgBoX|EqT_HaVqb@eEm@mE{HiJip@_Gp@oj@mXwFg{@qMcb@yOwYyI_DQsH_GbF{EgEoVkqA{LmNsJgYuHuFyDsPq@eQnJaw@sIoIlAcPmC}VeOs[eBg\\sGaTnCkr@wMwVBg\\uJo\\mAcm@kDiJcNsLwDeRX__AaHGwAqWgRcMyk@kHmXuPwP_U}HgW{f@{ZkTwj@w@iW}MiMoHeAsEoJkWm~AoEmJQaKcQ}e@SsTxIo\\yGqSCwTmN{@aN}TiNtDsKmGcB}Hz@mZeMmKwFyN}]}YoJeSuBaR|AiLoFsDbGcGaIom@M}^eUkKkIsQsVkTiH_WcIqCcE}KmOaCWyUq^cs@eY{fA_NoGaOsPsDad@qFkRbE}tAiBoSeT{_@mIs@gJrGtA}IqRw_@o@cPeFkRkQcO_EoMDy^eJuAiMsOoH{e@ZkBlF`@nGoZhRoHaImGrBk`@eEkVlKvGhUeP`BiMqEcGbJ}BcJob@[sNvKeOw@{NbC_KnX_RlC_M}JmGzFqBeA_g@|BgI{GaP^gPaHod@lJsSxKwB}Lu\\pQfLhD_@_DkVsHoGtH_F{C}l@{MaLaD_I_AcZdR|HlAvHz@oNaBoDbJ~P`K_DjIjCbEcOmFeQkAgUlLu[g@}U|b@{\\sAgk@bKc@zCqKjSwWlAgj@tGkDpJbBF{M|GuJ`@kYlGjHhA_Bq@wb@eEcU|@aC~F~@{Yu`@aQ_h@wKcN{@eSsJoUbc@l`@~Ov[vVlUrEvMxIhGfLx@jKoPc@w}@jN}a@fBqZ}IqPcPaGLgFuGw[qDyDyEi`@dKsY|@yo@bHab@aG{T|Hie@FqO_Oak@{OeXb@{SmKcWcA}MaKuVeSgYoIed@kE}@|BsJcWoa@yAog@sFoNr@oHoEcRiN}N_@mGaIePoGw`@{FH~FgIaAaU}\\ssB","经":[],"最新":2026,"核对":"2026-12"},"库塔伊西机场–汽车站":{"从":"库塔伊西机场","到":"库塔伊西汽车站","从点":[42.18173,42.4647],"到点":[42.2568,42.6706],"式":[["叫车（Bolt 软件）","约 30–45 分钟","25–30 拉里（2026 年）","24 小时有车，说去麦当劳后面的中央汽车站",["ge-wl-kair","ge-wl-kut"]],["机场大巴","约 40 分钟","5 拉里，只能刷卡（2026 年）","24 小时，约两小时一班，开到市中心，再换车去汽车站",["ge-wl-kair"]]],"返":"市中心的机场大巴约两小时一班，5 拉里；叫车 25–30 拉里。没查到从这里直飞中国的航班。","季":"","里":19.2,"估":0.31,"铺":19.2,"土":0.0,"线":"uvm`Gi{dbG_B{GyCmAyOq}@cVe^}D}mAuq@iiE{qIsxXs]kx@hGcP","经":[],"最新":2026,"核对":"2026-12"},"库塔伊西汽车站–梅斯蒂亚":{"从":"库塔伊西汽车站","到":"梅斯蒂亚","从点":[42.2568,42.6706],"到点":[43.0443,42.7256],"式":[["直达小巴","约 6.5–7.5 小时","50 拉里，只收现金（2026 年）","票上写 10:00 开，但坐满就走。6 月中到 9 月下旬最早 7:45 就开，7 点前要到；人多时会加车。在 2 号售票口买票",["ge-wl-kut"]],["拼座中巴（Budget Georgia）","约 6 小时","80 拉里（2026 年）","5 月到 10 月每天早上 8:00 从市区开，要先在网上订",["ge-wl-kut"]],["包车","约 5–6 小时","一车 330 拉里起（2026 年）","可以从机场直接走",["ge-wl-kut"]]],"返":"梅斯蒂亚早上 8:00 有小巴回库塔伊西，头一天去车站问好。","季":"","里":203,"估":3.59,"铺":200.3,"土":2.5,"线":"gh|`GwamcGgJuIg]bEgAgQqf@\\wH~o@iOhsCqq@vvCmb@zaAghA`bA}[dLuy@h@qElIc[iRc^cCwKmVaMnFmLZoF{DiZzI{Og@aPpEcAdH}GpEkLqJ_MmC{TzJeLiMkb@bOsJMgDtPjA`UyGfKgZaDsGpInHzHoaArr@kMxBcHlJoBjK~Bdd@uF|JgA|IxArFoKtCyBdNgXbIoJyJaDoVeNg[ab@{UyFm_@cWkAyAzGVfq@}DnJoGk@im@oz@yOum@eHfWyEpDaAhQgSnM}Mh@cUmOk^}r@cPiNkElHwCtWgKvS`@dRoEnJeE{@wVxFiIsAl@yQmNah@kC{U]qNjD_LoGeZ{EkEL{D_I_JoC~B_FyP}HqB_UvJ}WiG{`@_[wE_I}eAmUkHyTqAkUkJ}YkJ_KkFcQeIaHyA}Fn@wNcOwLwGw^yE{EyTpAuFgC{a@zEcLwE_R|JsRwWwa@fD{Ei[o^rEiLcTgOqCaP_TwSfCmVkDsFs_@wDmE{I`@mHaD}Fi`@}HiLkBiKtF}PoIs\\hB}PaKkJ_Hua@sU_FoT~Gu|@xFq`@hMeKqDcAuGtA_RgMkLiOgDqNg[gAyNeJkSeOwKkKeWiq@cu@wPyKwsAghByb@iOqCeLw~@ubBkDiSw~@yo@a[gb@{[qKyEgHcCVsLpYqTlHqNoCyOjEgQuEwYpGaTZk_@oJeNrJPzH}LzOkVzKqu@GiIqXeOoEqWjC}GzZuFtE}QmIsItE}SeA{LhF}HkD{YB{FoFkI]GpO_T|YyHYuJcJ}E~@}NqHsDxAuKoCcIaPuKtMmLmDaJzFsKy@}MfKyK~QmVbA}Mtd@aMnHuMh`@mIpJv@vP|NzFfDdMz@l^uEnQ}HvAeKiJaEvG_IjB}LgHy^fWeVkA{\\~SmEiHx@wcAeKgVbCyg@}Fmi@yOan@uGkEkCuKs_@uGgIkg@~Ci_@wCwXqPaWiWmM_We^}HaEsA_J}HmC{Lye@_Pc[cO{f@uL}MiHgTuQcOyI[_MoIei@uq@uDsPsMcSr@qR_Eqs@nAuL{Iej@lGof@nQ{e@eDcc@dG{VjGyIrFyd@bDuGl@}\\yEiT`Dc\\vK}YtGmCbGwQzBoZsFcq@dB}YjIcVjH_w@tNif@|@eMwAuQjDwNnImTtZ{TvBuJhWqRdRe]hRcHfNiWfb@cRlWsSzMoRbDmJfAiT`J{S~Hcg@hTkj@hB_UiCsGsJcB`DwCHyGiYos@sBeXjD_Kb@qzBhEmt@kJkoAIobAxCua@cOcPqDgLcEiBwCdBwJaNeDyz@}FgPiLsHiE{IwEcWkF{CyHgOgGgAsMuV}ZaRiJuWsLmN{IwD{EgKCqYxOun@lM{YcCkPzAoUlEwKc@_Gai@w_@iITsOwGu[wB_m@vFga@uO{~@sPgVg@cIpJoI[yo@v}@uGtXv@iV}BxK{InFcPHuU~RgYrH}HlHmOxCoIoHmGWkj@xHkFzDaNiE_KhBeQyBaFoGqFbF{KhB_p@kF`UfLmNv@`ZrLmSb@`CbD]zD_KtNeDpPaGpFeKXbKrIqS|[^xJyHdq@nD~FbIQbHwI~GmVjL}G`Pd{@fMpWx@ht@pEv^QzMvKh`@mE|[fGbk@pHxZk@`a@gDdViFzH}@dIxCxb@fIrO_@xJvChIfAvWuDvY_G~MA`WwJvV_Ilp@bA|b@}CvVpCdRr@js@|Ft`@`@bT_LhlAeErO|DuIlBhAkI`PCjL_HyAsDzEvDpRwGxA}DzIX~FlL`MoEnOLtOpCdLsWzZ}FTeb@~WmB|VoF~AqEnVlR~q@_B`UeDrJwFfDaCxOcLr@}Wf_@oDjSiUjN}@lI`FtOqDhIaCvYc^zn@eThH}JhI_ChIyOjD{GbKiUSmGlCmOl`@yI|@oPdZ}B`R{F`IkR|m@_EpDuLl@iCbMyOpDWvH_IbViJl@mZt\\{WbG_FrOyKjJaBpG_d@vg@qIpBsAjIaVnGc@gBiGpNiQlHdA`ZeE{Hy@wKoQ_QfJqE{QSpOuH{G\\sEcGaEvH|BgNpGv@yIwEyIhD^cFdLgB_NQoVhLcCnL}KmAeLnTwEqAkHjGaJoEsIlErBaWwGeVl@rLwDaAaGkq@`Bu[kEwX_OlyBmShw@gC`@uA|FiEtn@h@`N`J~^kKlb@lEjPuAnStVzuBtGraAh@pWoD~OfCnF?vHdGrJ~BdVaFv`@u@roAmEyGoIfP}DfA","经":[],"最新":2026,"核对":"2026-12"},"迪杜贝–斯捷潘茨明达":{"从":"迪杜贝汽车站","到":"斯捷潘茨明达","从点":[41.7496,44.7778],"到点":[42.6575,44.6409],"式":[["小巴（marshrutka）","约 2.5–3.5 小时","20 拉里，只收现金（2026 年）","一天 11 班，早上 8 点起，大约每小时一班，傍晚 7 点末班。坐满就走，提前半小时到。夏天以外傍晚的班可能取消。牌子上常写 Kazbegi（卡兹别克），是同一个地方",["ge-wl-tk"]],["拼出租车","没查到公开的用时","一个座 40–60 拉里（2026 年）","在迪杜贝停车场，坐满才走",["ge-wl-tk"]],["包车","约 3 小时","一车 190 拉里起（2026 年）","可以从机场直接走，网上先订好（GoTrip）",["ge-wl-tk"]]],"返":"小巴 7:00–18:00 一天 11 班，20 拉里，到迪杜贝汽车站（2026 年）。夏天以外尽量坐早上的。","季":"","里":145,"估":2.11,"铺":144.9,"土":0.0,"线":"}ey}FqthpGeA~BsNkF}~@lz@o`BWemEoRg`AjAqKzKYrQpCjQtVdd@pFhy@}F``@_Sth@od@xDma@j]oK~D}mAiLmtBhFma@~Sex@|p@s^dPaV{CsjDy}@}cEixAetAuY_wD_b@y|AaFir@~Wim@vHabAhG}zCpGadB}h@uLOs\\_O{aBw|@mj@en@qo@eYyN_C_QdDqTiEeNx@_]rLgF`M{R`KyRa@yU~HsLwC}Vnb@kPfGaRjb@eBrNlCjJcCxSnJ`XbTvU\\pD{BfFoTjDFhX_K`H_DrPlA~^iAlKwGpT{R~OfEl^iFjh@{KhM}RhDsa@`g@sPpGky@jlAeR~Nsz@zTc\\_Aa_@bKeUmDwi@xIk`@b@wPmDuLlDgQ{Ba]tFg`@cCq_@hByZcVoQnAqN_Hag@x@qRwDwSnJaLXqp@wi@aKl@}OiEoMwO}MiAuHoGw[|A_VqI_LhAsOuFyQ`BwJrGyZn@wf@wNua@`XkIrTgOlI{QTaSuJgTgZkO}AgGeNsXyZeQ`Bk]lU}]x]mj@tGuLjQ{MaG}MPyk@zYgWrYqPlFoKnT{I|EqXr^yDrSgSd`@sK|JuPt`@ea@~e@{C~MOnXmb@~`AqBtRnAnUkTv\\_@hqAeFpk@{Wft@jCn[s@|McR`a@iSzw@w@ddAhQh]dAt^mNhwA|B`j@kFxIy@vWsIlXyP`PcCrRZxRqKj_@qJtEhBzEeApMeM~PiHvRoQzMxO_SpOoh@cUhg@_I`GfGkHxQyh@qKyVlE`S}BpNeNjTgIbFkH`AmNcIoIg@iImOsNiJ{N`LJvEsErEqIZSdRuDdQmQjFcPjRl@aHoF`BsA_ExBwCHcJaIfOiLqBoFvMmBgHdDgTnFMaJ_BwCbI}P~LcNhb@{RCj@bMwKq@wGnDmEeCeYdFwLnOmAfK}NjLsBvM~G`[_DvK`@~QsF|MgM|B_E~KlAdEoGqBdCoIwEaE~@}IyCwJeMiHgJ|Cua@yp@uHoC}RBsPoUkKcH_KNyGrGgCuTsDo@PdL{K}KoRaBkSyNyJyM{AsIcM{C}K_t@uWec@U~DkFkE}JfAw_A_v@{BmHb@qXsBwO_Yq^mR{d@yOwA_g@k\\iMf@i\\}GkNiY_Hq^uUiNsPkUwIyqAyVyjBgoAghAuVye@i@o\\_h@qu@_|AgzCcQsd@wQcGuVoa@iZ}AoWdFaXkB","经":[],"最新":2026,"核对":"2026-12"},"迪杜贝–巴里萨霍":{"从":"迪杜贝汽车站","到":"巴里萨霍","从点":[41.7496,44.7778],"到点":[42.4727,44.9283],"式":[["去沙蒂利的小巴，半路下","没查到公开的用时","到沙蒂利全程 35 拉里（2026 年），半路下多少钱没查到","2026 年夏季每周三、周六上午 10:00 开，提前 40 分钟到迪杜贝买票，说在巴里萨霍下。沿途的村子都能下",["ge-wl-sha","ge-ct-sha"]],["到巴里萨霍的小巴","没查到公开的用时","没查到票价","一份资料写每天 17:00 从迪杜贝开，出发前到车站问清楚",["ge-ct-sha"]]],"返":"巴里萨霍和旁边的科尔沙，每周三、五、日早上 9:00 有小巴去第比利斯，有时只到任瓦利，要在那里换车（2025 年 12 月的资料）。头一天问好。","季":"","里":97,"估":1.6,"铺":96.4,"土":0.6,"线":"}ey}FqthpGeA~BsNkF}~@lz@o`BWemEoRg`AjAqKzKYrQpCjQtVdd@pFhy@}F``@_Sth@od@xDma@j]oK~D}mAiLmtBhFma@~Sqt@fn@aa@vRgWwCsjDy}@}cEixAetAuY_wD_b@y|AaFir@~Wim@vHabAhG}zCpGadB}h@uLOud@uSyyAax@mj@en@i\\iO{[cL_VhC~ByHvRcD|AqY_NZ{UwHcN~C_OaXaPRiKjO_JfAqHzHuClW{JzHsScMcOsPsCl@}@~E}WNc`@w]uD{MyTkP}B_\\_LfLq`@wZuHiNwTyGOqMkc@sKyL_MsJu[aScCdK}Tk@iDc]fFsYog@uKmC_EaHu\\mUgOsEgj@|F}e@sSeYiA}S_XaBuMia@e`@ik@uQeRlAqKgIaUiCug@~E{YaLcPNcTuQoVyIsX{BkHcHkSyCgBlDgQ`@gU{K_U{c@wSaWaKl@aJfIkKLoOwGiROkc@{NeQbDi[oTkFiXwg@y[~Fa_@o@uIyVsMiLmQ{f@wHgWiOcVoDaX_N}IqJyHwBoHmVkJoFwYyB}c@vFaPsGeOzEqE}P}LqRoLsB_M_MwJr@aGiIs]vBaMlHc]SaNoQUuMmEoIu`@gZsEc@yIxFgJsJkTq@iEgF_LfC}d@sG}JxFgOcEeGmIkIH_D}LsQwSwD_Kc@yTgEcFiLcCqO`JoJdBoK{A{HlDcJ_BsDaJgP~EeIdV}GmDmIxCaCfUaNdFa@hGiKjSiM`OmLeG}Pm@aXrGkTeEyTfIsFcLgDl@kFqEaCfBEbDrBn@","经":[],"最新":2026,"核对":"2026-12"},"第比利斯机场–伊萨尼":{"从":"第比利斯机场","到":"伊萨尼地铁站","从点":[41.66976,44.96415],"到点":[41.6876,44.8417],"式":[["叫车（Bolt 软件）","没查到公开的用时","机场到市区约 35 拉里起（2026 年），到伊萨尼的价没单独查到","24 小时有车。机场的免费网络常常叫不出车，先买好电话卡。上海直飞的东航约 19:00 到，北京来的国航约 21:05 到（2026 年夏秋季时刻），先在市里住一晚，第二天早上坐地铁或叫车到伊萨尼",["ge-wl-air","ge-fly-mu","ge-fly-ca"]]],"返":"叫车约 35 拉里起。直飞中国的航班多在晚上 9–11 点起飞。","季":"","里":12.2,"估":0.18,"铺":12.2,"土":0.0,"线":"kui}F}cmqGgF|Ggk@dYof@z`@cc@pDiJnIt@zXzVxfCuBrrBxHngAdNte@fCrXBvuAkUryB_B~a@}EpPjIvG","经":[],"最新":2026,"核对":"2027-01"},"伊萨尼–拉戈代希":{"从":"伊萨尼地铁站","到":"拉戈代希","从点":[41.6876,44.8417],"到点":[41.8236,46.273],"式":[["小巴（marshrutka）","约 2.5 小时","15 拉里（2025 年）","从伊萨尼（Isani）地铁站旁发车。2025 年的资料写 7:40 到 18:30 每小时一班；2026 年 12 月核对的写 7:30 起每半小时一班。头一天问一声，早点去",["ge-ct-blk","ge-mad-nin"]],["拼出租车","比小巴快一点","12 拉里起，坐不满会更贵（2025 年）","在小巴站旁边的停车场等，坐满才走",["ge-ct-blk"]]],"返":"拉戈代希的车站在主街上、公共服务大厅旁边。回第比利斯 6:45 到 17:30，约 45 分钟一班（2025 年），坐满就走。","季":"","里":153,"估":2.18,"铺":153.3,"土":0.0,"线":"obm}FabupGkIwG|EqP~A_b@jUsyBCwuAgCsXeNue@yHogAtBsrBcX{nCgDs_BpIyiF`RqzBiUu}@eh@ybAaFqX]c^bEc\\~j@sxBhWaYfb@iMpLeI`S{\\|DsR|Eix@nUgv@~A_jA_Eg^c\\sjAoGew@aHaPy_@q`@yJeRwf@uzBep@}oA}f@c`BqHge@dAyt@`X_rAjC{YeDsiAhBoy@iEif@oDwuA|Jm_A{B}m@`Ben@eC{\\gLck@eAkW~J_aEmDga@aXewAma@mwAaD{`@Oii@m`@o}@jNa{@rGmt@z@ix@{H{\\sAabA|Ckc@vNwm@jF_f@|cAkqClp@ycAfJkT~^mf@d{@m}AfOcJfQi@~WjDjZbNnWzAbv@yg@vP}Z~PkHnFiLrB_i@uIwf@zB}}@rQeu@~Fkx@k@ktB`G{lEjCqh@eF{tAvVupC~Mi_@xXciAiBc}ApC_{An]q|BaCmd@vHeg@eKeuHqD_Pyq@syA{_@yRuRaRcRoFoIdAma@yLm^vLaNqC_MbCoYqVgNrFm]oMoGwN{PcLsYce@}WoVwR_z@yUu]sa@eXw^sBaMuHiH}S}A_`@`DiUhIsR|l@wq@zk@ybAxQcStiBkeAp`AszArXsWfYuMbfAwShQiNhcAytB|Pgv@`RkfBtIgSrUiX}dHghNieCoq@{iAvZwl@g]gw@aM{YmL}uF}cCe_CiyF}DeC}d@}AcI_G}e@qpBwkA_y@cn@gn@uW{Nyg@qfA_NsDjDen@|AidBl@wyElG_{@","经":[],"最新":2026,"核对":"2027-01"},"迪杜贝–博尔若米":{"从":"迪杜贝汽车站","到":"博尔若米","从点":[41.7496,44.7778],"到点":[41.8412,43.3839],"式":[["小巴（marshrutka）","约 2.5 小时","15 拉里（2026 年）","每天 8:00 到 19:00，整点发车，坐满就提前走，早到 30 分钟。从迪杜贝地铁站出来，左手边的 Nige 车站买票。终点是博尔若米南边的汽车站，路过镇上可以叫司机停",["ge-wl-borj","ge-tct-info"]],["慢火车","约 4 小时 15 分","2 拉里（2026 年）","从第比利斯火车总站开，硬座，没有空调。两份 2026 年的资料对不上：一份写只剩 18:25 一班，一份写 6:35 和 18:45 两班，头一天到车站问",["ge-wl-borj","ge-tct-info"]]],"返":"小巴从博尔若米汽车站开：8:00 到 14:00 每小时一班，之后 15:30、16:00、16:45、17:15、18:00、18:30，15 拉里（2026 年）。火车有早上 5:50 一班。","季":"","里":151,"估":1.99,"铺":150.6,"土":0.1,"线":"}ey}FqthpGeA~BsNkF}~@lz@o`BWemEoRg`AjAqKzKYrQpCjQtVdd@pFhy@}F``@_Sth@od@xDma@j]oK~D}mAiLuvB`Ge_@fS}y@fs@wYpNgZq@iLhO{MveAvCpv@xKjjAk[rlMgMtaCg_AxrB{a@znAie@d{@ivAh`Ekg@ts@sg@va@ul@heAugCvjIqSjb@qWp\\qKl]ik@fd@kGhKcFjgA_Mvf@co@bzGgc@nzBon@~dCyTraEMdgAkDzy@`Epz@uCbhAI~~A}P~zClB`jA{@vg@vLvcAlVns@xEvf@fTz~@Q|QqM`eAjAbwC`RzhD`@trA~DpWlX``A|@dYyDlVof@nnAsPjmBg@~i@tPd`AeHnk@u{AfzFumCngHeFp\\kFpkA|B~n@r\\fnA`]`^fm@dP~WjOd[ta@jPpg@`Fld@~FlgCgCpZeUh~@}@dXxA~[n|@vjFf|@riD|@|{@rEvbAzB|IaClJPdKxDjWh_@ztAz|AdzJmDnhAdJbLpMrk@v`C`eNdRff@nXtPdQzAto@mIvi@he@fNb_@hDtl@fE`SpVpe@xVgBj`@gMpe@pMhTjy@`RnLdLqCvFbFnFrQ~@vo@`DzMfb@|ThZvg@DbQeHxPrBlS|RxF|z@vg@xXrH`FzLiAbXlK`[fF|@hMiJjJ{A`Mdl@jOrRvl@q^nG|@vD|F~h@rGdWhuA~Ofk@|CrXqCzSrBvMlHwK","经":[],"最新":2026,"核对":"2027-01"},"第比利斯机场–奥尔塔恰拉车站":{"从":"第比利斯机场","到":"奥尔塔恰拉车站","从点":[41.66976,44.96415],"到点":[41.6756,44.8343],"式":[["叫车（Bolt 软件）","没查到公开的用时","机场到市区约 35 拉里起（2026 年），到车站的价没单独查到","24 小时有车。机场的免费网络常常叫不出车，先买好电话卡。上海直飞的东航约 19:00 到，北京来的国航约 21:05 到（2026 年夏秋季时刻），先在市里住一晚，第二天早上再去车站",["ge-wl-air","ge-wl-tus","ge-fly-mu","ge-fly-ca"]]],"返":"叫车约 35 拉里起。直飞中国的航班多在晚上 9–11 点起飞。","季":"","里":14.1,"估":0.22,"铺":14.1,"土":0.0,"线":"kui}F}cmqGgF|Ggk@dYof@z`@cc@pDiJnIt@zXzVxfCuBrrBxHngAdNte@lCt\\AtqAkUryB_B~a@}EzPlEdG~JAfBdFbSh@jIpMxW{ClGxY","经":[],"最新":2026,"核对":"2027-01"},"奥尔塔恰拉车站–下阿尔瓦尼":{"从":"奥尔塔恰拉车站","到":"下阿尔瓦尼","从点":[41.6756,44.8343],"到点":[42.0534,45.3562],"式":[["小巴（marshrutka）","约 2.5 小时","15 拉里（2026 年）","一天三班，约 9:00–9:10、13:45、16:00。当天要上山只能坐第一班，提前到售票口买票。上车前问清楚开不开到阿尔瓦尼，有的司机会在泰拉维叫人下车。在下阿尔瓦尼（Kvemo Alvani）的大路口下",["ge-wl-tus","ge-ct-omsh"]],["拼出租车","比小巴快一点","一个座约 20–25 拉里（2026 年）","在伊萨尼（Isani）地铁站外面等，坐满才走",["ge-wl-tus"]]],"返":"没查到从阿尔瓦尼回第比利斯的固定班次。可以坐出租车到泰拉维，约 30 分钟、20–25 拉里（2026 年），那里去第比利斯的车很多。","季":"","里":106,"估":1.74,"铺":105.0,"土":1.3,"线":"mwj}FkuspGmGyYyWzCkIqMcSi@gBeF_K@mEeG|E{P~A_b@jUsyB@uqAmCu\\eNue@yHogAtBsrBcX{nCaDgvAjIesF`RqzByTg~@mf@w~@_I_i@d@kWnEwXrJaPhLwB|Kwr@@aS_F{TxCq]uHg{@aIwa@_cGmuDsuAyvBoV{jAqYyRsGi@_y@ll@wWuA_UvSmIm@wGqc@kToErDou@aCcGmJ|I{LcFeLlAcOeEwMva@aa@|R}a@d{@_Hjv@gEtE_DyCr@kSoDkOVkZmJgVmNxUsJjH{Uhb@qAlU{KsHaYvHqT`AqObIi_@mAqVxNaOsAeJ|ByEcLs@qKk]qMwHkHwM`@sMrH_Le@uIzEaVwVKm[rCeTbO_a@~@_q@nDib@}@sUjEyOCuShDc\\xH{Rw@gPcHgYy@sYbGi]CwMbDuIs@}b@tFsMr@iP_@yIeGoLuJfLbBuMoBiOaEiH`McVpCuh@wRcI_Dg\\cCjFqCu@yKo[o[wNbHiC|@qLyDrGcDqHH}BlCpBfAiG_H_R_@gOvIoPyEmJhJiK_HkCkGlAbRs]cP|DbNuXtD}ArDtBhH{FgC_Bm@eIvHeQ{Ecb@pEaDwKyCnKyFkCm@i@{P{CqBzPa\\lBe^fCfJ@oQ|DlBbAqFwEmNbB_IiAu\\fGsf@uBkB}IfGeEsF|@qO}Fyu@hHwn@{Mq`@|EyMcEuE{Ig@bBqDkL|BnJgLbT{EaHyGcM}AcYjF}GiOyg@cPsYgQmNcR}i@sPoG}J{R}C}FuIyYcN{FwL_N_Mg^cs@kTwNgUkCiIqHqLgd@rBkX}d@mmB_Fe_AuHkB}BqFaCoWoIMyIwP}f@ty@ap@ztEmOxj@oPnjAwd@leAaSlHw{CkzCgb@{i@kPdLyWdEuyCz_AmJu@ua@|YsQnXgp@ha@g[t\\yXnP~AvF","经":[],"最新":2026,"核对":"2027-01"},"下阿尔瓦尼–奥马洛":{"从":"下阿尔瓦尼","到":"奥马洛","从点":[42.0534,45.3562],"到点":[42.3709,45.6331],"式":[["拼越野车","约 3.5–4 小时","一个座 100–120 拉里；整车约 450–650 拉里（2026 年）","司机中午前后在大路口等小巴来的人，11:30 前到最稳，下午两三点以后就没车了。在这里把零食和现金备好。没有班车。公路要翻阿巴诺山口，又窄又陡，每年都出事故，坐当地司机的车，不要自己开",["ge-wl-tus","ge-ct-omsh"]]],"返":"请奥马洛的客栈头一天约车，价格差不多。这条路夏天才开，2026 年 6 月 20 日开放，一般到 10 月上旬封路，每年不同。","季":"","里":77,"估":2.99,"铺":25.9,"土":50.8,"线":"klt_GivysG_BwFeHvDgc@cbBc_@qnCdE}i@}AiLiPei@{^wr@m`@wkAkGwr@iaAfA{@bQuJrFsk@bGou@|Typ@vZkm@jJ}o@pQsKdGcBzO{SjJ}g@l@_IaDkOtDoOmAcHcEqF{MygAwSkUs\\{OqGqLiO_ZiDuE}QwHkBKqGcRqH}EeW_R_RuGwf@}HeDiCkLuXcRPqFpHiOkFlEmFwIaElEgSnAuKnLmJeA}CsPfGiGoEHlDiCg@yMiM}SmCkLuGKgErDrAx[e@lC{D?kCmR}FcCgDsKIsVmLhEyCwGuFf@gMoK{EfAoEgC|BjFoFsEiJDeB{FqImGcBfAa@gFcIyDqP{YkLmIeA}HcY_SgCrAwWcLDsFvJnDcLwJcIGuAkHwEa@jAfGgE~G_H|D{HsAsErHzC_KtH@dGqGwAwMD~J}EjDgMWoEbL{GbB~EqCxDsQ`LiDm@wHtBkIaEfOiIXgJ`K`FkLzGeDnA{^mE`X}KnHgPiS{A|QgBXmOgLoAoGoHfCsE{BgBmHmHrCoIqBaC_G_FlCoIgEmAnGzJj\\sDdJ`BxCmCnHnCtFeD~Is@vN_c@oH`]WOwYmBtTgJcA`Hg@q@oNGhKwFm@~CoAeIaa@eFmAhDvD\\~FsAgE{J}E_DgK_Bod@cA}@eNpf@uFxBaKmArLeB`Hs[iI`Os@sJqGcFxHmHqMfAD}BxFc@aLoE}BaIaHyD[|EgSsYq]g\\cAcRfD{K|RyNwRfF}LnQ`CeMvGcIoIjBrEiEyCg@jGyCkTmT}D_MuDoRn@cIwDo]hDnH_CeSp@yR_GsSKcKsNcUk@sFeSuFqLuUoI_AyOoPg[wOqg@_bAmRoKwErAmSyOeI{MaIiDyHeVaLqMkAcM_KsMcK~@O}C}Q_FeNwK}Nu@sIwGsBwGaDnA{IqDiA{LuF}DyGl@yNiQc@uIqK_P}CkM|W{KfKsNvKsAdLbN`J]bCqGqF}BGwWdD_TcFxLwBhSRcUnEmZnD_F{AoFoIcCaLfYaMzOcQlLeSrAgEdE}MgFScNoDWeDmR","经":[],"最新":2026,"核对":"2027-01"},"迪杜贝–沙蒂利":{"从":"迪杜贝汽车站","到":"沙蒂利","从点":[41.7496,44.7778],"到点":[42.6588,45.1575],"式":[["小巴（marshrutka）","约 4.5–5 小时","35 拉里，只收现金（2026 年）","只有夏天开，2026 年 7 月 1 日起每周三、周六上午 10:00 发车。提前 40 分钟到迪杜贝的售票窗口买票，7、8 月最好提前几天请客栈订座",["ge-wl-sha","ge-ct-sha"]]],"返":"2026 年 7 月起，每周四、周日中午 12:00 从沙蒂利河边开，35 拉里。常常坐满，头一天请客栈找司机订好座。赶不上就包车，到第比利斯约 400 拉里起，到巴里萨霍约 200–250 拉里（2026 年 4 月更新）。","季":"","里":145,"估":3.32,"铺":103.7,"土":41.7,"线":"}ey}FqthpGeA~BsNkF}~@lz@o`BWemEoRg`AjAqKzKYrQpCjQtVdd@pFhy@}F``@_Sth@od@xDma@j]oK~D}mAiLmtBhFma@~Sqt@fn@aa@vRgWwCsjDy}@}cEixAetAuY_wD_b@y|AaFir@~Wim@vHabAhG}zCpGadB}h@uLOud@uSyyAax@mj@en@i\\iO{[cL_VhC~ByHvRcD|AqY_NZ{UwHcN~C_OaXaPRiKjO_JfAqHzHuClW{JzHsScMcOsPsCl@}@~E}WNc`@w]uD{MyTkP}B_\\_LfLq`@wZuHiNwTyGOqMkc@sKyL_MsJu[aScCdK}Tk@iDc]fFsYog@uKmC_EaHu\\mUgOsEgj@|F}e@sSeYiA}S_XaBuMia@e`@ik@uQeRlAqKgIaUiCug@~E{YaLcPNcTuQoVyIsX{BkHcHkSyCgBlDgQ`@gU{K_U{c@wSaWaKl@aJfIkKLoOwGiROkc@{NeQbDi[oTkFiXwg@y[~Fa_@o@uIyVsMiLmQ{f@wHgWiOcVoDaX_N}IqJyHwBoHmVkJoFwYyB}c@vFaPsGeOzEqE}P}LqRoLsB_M_MwJr@aGiIs]vBaMlHc]SaNoQUuMmEoIu`@gZsEc@yIxFgJsJkTq@iEgF_LfC}d@sG}JxFgOcEeGmIkIH_D}L}TuY{Cu]eMeGsSxIoJdBoK{A{HlDcJ_BsDaJgP~EeIdV}GmDmIxCaCfUaNdFa@hGiKjSiM`OmLeG}Pm@aXrGkTeEyTfIsFcL_Eb@sGgGqXlNq_@wDyb@XuEdIqFsAaGrEcOn@eFeEoX[{FdKqPvLyQgAuFuEUuIiHOgGwJkJ@qMoKi@_K{PbAoRgc@kSsEgL|BoB|G{Er@kPcFkDoMIa]kI_z@~D_OL{MmFmOdRe[{CaGdE?tCiPuD{p@R_ZdCmOiO}OtGc@Ik`@fIsf@K_KoEwBxF_ONmXeHig@bEH|BqElBsLuBiEtAmI~IxDbO}QlE}q@iKiKzIFmHcD|FcAqNsH~LmCiGLjDkA|HwS{CkA}BtIaFm@qBeChGq@h@aKkPzBrJqJDaEzFmAsOd@oB`EqCEvHmJtOge@aNt@wRvTrKqZt]s\\aMsAuD}KaKyArKq@hIfFhHcLrOcCtBqPjNVjEePiF~DqJqAsRdM}OgE}BxDyCwEaMc@}C|D_EI|AmEa[mBoDiJo]yCYsEqJmDuF{J{OnLdIcQ}H~BdC{Kac@we@oEkDmC`AsZcZk[wFcl@um@kKcCsEkHaRoJwFuKyS{IsCyJcFjAk]yMmInBwMeFo[fNoH`@oQmFeZxErJfBsLjAmVaJqHcSePiOaRBuRcJuKs@if@_`@}CgNiHoKo@}JaEgFqCak@cQcZcAgJeToUk\\iC{BsP{JuDaZaXmEAgRtL_TgBsCoKnCiM{NgZ","经":[],"最新":2026,"核对":"2027-01"}},"牌":{"第比利斯机场":["თბილისის აეროპორტი","Tbilisi Airport"],"库塔伊西机场":["ქუთაისის აეროპორტი","Kutaisi Airport"],"迪杜贝汽车站":["დიდუბის ავტოსადგური","Didube Bus Station"],"第比利斯火车总站":["სადგურის მოედანი","Station Square (Tbilisi Central)"],"斯捷潘茨明达":["სტეფანწმინდა (ყაზბეგი)","Stepantsminda (Kazbegi)"],"祖格迪迪":["ზუგდიდი, სადგური","Zugdidi Railway Station"],"梅斯蒂亚":["მესტია","Mestia"],"库塔伊西汽车站":["ქუთაისის ავტოსადგური","Kutaisi Central Bus Station"],"巴里萨霍":["ბარისახო","Barisakho"],"伊萨尼地铁站":["ისანი","Isani metro"],"拉戈代希":["ლაგოდეხი","Lagodekhi"],"博尔若米":["ბორჯომი","Borjomi"],"奥尔塔恰拉车站":["ორთაჭალის ავტოსადგური","Ortachala Bus Station"],"下阿尔瓦尼":["ქვემო ალვანი","Kvemo Alvani"],"奥马洛":["ომალო","Omalo"],"沙蒂利":["შატილი","Shatili"]},"落地":{"第比利斯机场":[41.66976,44.96415],"库塔伊西机场":[42.18173,42.4647]}};
