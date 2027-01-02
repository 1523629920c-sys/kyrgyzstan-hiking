/* 塔吉克斯坦共用内容：来源库、装备、各地区怎么到。路线里用代号引用来源；索莫尼 打包时换成当地货币。 */
window.公共内容 = {
  装备: {
    一日: { 必带: ["防风防雨外套", "保暖层和帽子", "抓地好的登山鞋", "水 1.5–3 升（照本页“水”一栏带）和午餐", "手机离线地图和本页的轨迹文件", "防晒、头灯、充电宝", "索莫尼现金"] },
    多日: { 必带: ["防水外套和雨裤", "羽绒或抓绒、帽子、手套", "抓地好的登山鞋", "登山杖", "滤水器或净水片", "手机离线地图和本页的轨迹文件", "头灯、充电宝", "索莫尼现金"],
            露营加: ["帐篷、防潮垫", "零度以下能用的睡袋", "炉具和气罐（不能带上飞机，到当地买）"] },
    偏远: { 必带: ["防水外套和雨裤", "羽绒、帽子、手套", "抓地好的登山鞋", "登山杖", "滤水器或净水片", "两份离线地图和本页的轨迹文件", "头灯、大容量充电宝或太阳能板", "卫星通讯设备（如 Garmin inReach）", "包含山区救援的保险", "全程食物，再多带 1–2 天", "索莫尼现金"],
            露营加: ["四季或抗风帐篷、防潮垫", "零度以下能用的睡袋", "炉具和足够的气罐"] }
  },
  地区: {},
  来源: {
    "osm": ["OpenStreetMap", "https://www.openstreetmap.org/copyright", "开放街图，步道、营地、水源位置，2026 年 12 月 30 日的数据"]
  }
};

Object.assign(window.公共内容.来源, {
 "tj-pt": [
  "Pamir Trail: The Trail",
  "https://www.pamirtrail.org/the-trail",
  "帕米尔步道官网分段数字，步道创建人和志愿者实走，2024 年全线走通，2026 年版"
 ],
 "tj-pt-s1": [
  "Pamir Trail: Stage Descriptions, Section 1",
  "https://www.pamirtrail.org/s/Pamir-Trail-Stage-Descriptions-Section-1.docx",
  "官网第 1 节（法恩山）文字说明，没写哪年走，2026-12 下载"
 ],
 "tj-pt-s3": [
  "Pamir Trail: Section 3 descriptions 2026",
  "https://www.pamirtrail.org/s/Pamir-Trail-Section-3-descriptions-2026-ceyt.docx",
  "官网第 3 节（亚格诺布）文字说明，2026 年版"
 ],
 "tj-pt-up": [
  "Pamir Trail: Trail Updates",
  "https://www.pamirtrail.org/trail-updates",
  "2026 年 5–8 月逐条路况"
 ],
 "tj-pt-prac": [
  "Pamir Trail: Practicalities",
  "https://www.pamirtrail.org/practicalities",
  "交通、民宿、国家公园费，页面没写日期，2026-12 查看"
 ],
 "tj-noma": [
  "NOMADasaurus: Lakes Loop Hike",
  "https://www.nomadasaurus.com/lakes-loop-hike-tajikistan/",
  "作者 2019 年走了 3 天，2026 年 1 月更新；里面的车价是 2019 年的"
 ],
 "tj-ah-kul": [
  "Asia Hikes: Kulikalon Lakes Hike",
  "https://www.asia-hikes.com/tajikistan-kulikalon-lakes-hike/",
  "实走指南，没写哪年走，2021 年 6 月更新"
 ],
 "tj-ah-yag": [
  "Asia Hikes: Yagnob Valley Loop Trek",
  "https://www.asia-hikes.com/tajikistan-yagnob-valley-loop-trek/",
  "实走指南，没写哪年走，2024 年 5 月更新"
 ],
 "tj-party": [
  "The Partying Traveler: Fann Mountains Lakes Loop",
  "https://thepartyingtraveler.com/fann-mountains-lakes-loop-solo-trekking-guide/",
  "两个人自己走了 4 天环线，没写哪年走，2026 年 9 月发布"
 ],
 "tj-tt-kul": [
  "Trek Tajikistan: Kulikalon Trek",
  "https://trektajikistan.com/treks/kulikalon-loop-trek/",
  "当地旅行社的 4 天行程，2026 年 10 月更新"
 ],
 "tj-tt-yag": [
  "Trek Tajikistan: Yaghnob Valley Trek",
  "https://trektajikistan.com/treks/yaghnob-valley-trek/",
  "当地旅行社的 6 天行程，2026 年 12 月更新"
 ],
 "tj-tt-anz": [
  "Trek Tajikistan: Hiking the Anzob Pass",
  "https://trektajikistan.com/blog/anzob-pass-ziddi-to-yaghnob/",
  "作者 2022 年 5 月走进亚格诺布的记录"
 ],
 "tj-yagnob": [
  "Yagnob.org: Roads to the Mountains",
  "https://yagnob.org/?p=253",
  "亚格诺布人写的文章，说谷里没有能用的诊所、冬天路不通，页面没写日期"
 ],
 "tj-cv-fann": [
  "Caravanistan: Fann mountains",
  "https://caravanistan.com/tajikistan/north/fann-mountains/",
  "法恩山各起点的交通和住宿，2024 年 7 月更新"
 ],
 "tj-jon-isk": [
  "Journal of Nomads: Iskanderkul Lake",
  "https://www.journalofnomads.com/iskanderkul-lake-tajikistan/",
  "作者走完库利卡隆后去伊斯坎德尔库尔，2026 年 3 月更新，没写价格是哪年的"
 ],
 "tj-takali": [
  "Takali: Trailheads Access",
  "https://iguana-blueberry-g5tf.squarespace.com/trailheads",
  "常走亚格诺布的作者写的各起点交通，页面没写日期，提到 2025 年的车价"
 ],
 "tj-ao-pen": [
  "Asia Odyssey Travel: Dushanbe to Panjakent",
  "https://www.asiaodysseytravel.com/tajikistan/dushanbe-to-penjikent.html",
  "旅行社写的坐车指南，2026 年 5 月发布，12 月更新"
 ],
 "tj-ao-khu": [
  "Asia Odyssey Travel: Dushanbe to Khujand",
  "https://www.asiaodysseytravel.com/tajikistan/dushanbe-to-khujand.html",
  "旅行社写的坐车指南，2026 年 2 月发布，12 月更新"
 ],
 "tj-fly-go": [
  "FlightMapper: Urumqi – Dushanbe",
  "https://info.flightmapper.net/route/YY_URC_DYU",
  "航班时刻汇总，2026-12-31 查看，订票前到航空公司官网核对"
 ],
 "tj-fly-back": [
  "FlightMapper: Dushanbe – Urumqi",
  "https://info.flightmapper.net/route/YY_DYU_URC",
  "航班时刻汇总，2026-12-31 查看，订票前到航空公司官网核对"
 ],
 "tj-ah-7l": [
  "Asia Hikes: Haft Kol (Seven Lakes)",
  "https://www.asia-hikes.com/tajikistan-haft-kol-seventh-lake/",
  "第七湖来回的实走指南，没写哪年走，2024 年 5 月更新"
 ],
 "tj-ah-mog": [
  "Asia Hikes: Mogiyon to Haft Kul Trek",
  "https://www.asia-hikes.com/tajikistan-mogiyon-to-haft-kul-trek/",
  "两天实走指南，2024 年 5 月更新；评论里有人写了 2025 年 6 月走的经过和车价"
 ],
 "tj-ah-long": [
  "Asia Hikes: Haft Kul to Alaudin Lake",
  "https://www.asia-hikes.com/tajikistan-haft-kul-alaudin-lake/",
  "6 天实走指南，没写哪年走，2024 年 5 月更新"
 ],
 "tj-ah-chu": [
  "Asia Hikes: Artuch Alplager to Chukurak Pass",
  "https://www.asia-hikes.com/tajikistan-artuch-alplager-to-chukurak-pass/",
  "一天来回的实走指南，没写哪年走，2024 年 5 月更新"
 ],
 "tj-ah-chim": [
  "Asia Hikes: Kulikalon Lakes to Chimtarga and Iskanderkul",
  "https://www.asia-hikes.com/tajikistan-kulikalon-lakes-to-chimtarga-iskanderkul/",
  "其中第 3 段是阿拉乌丁湖到穆特内湖，没写哪年走，2024 年 5 月更新"
 ],
 "tj-atlas": [
  "Atlas & Boots: Trekking the Fann Mountains",
  "https://www.atlasandboots.com/travel-blog/trekking-fann-mountains-tajikistan/",
  "作者跟团走了 9 天，经过穆特内湖，没写哪年走，2025 年 6 月更新"
 ],
 "tj-ken-7l": [
  "Wandering Weiss: The 7 Lakes of the Fann Mountains",
  "https://kenweiss.blogspot.com/2025/07/the-7-lakes-of-fann-mountains.html",
  "作者从第六湖走到第七湖下面的村子，2025 年 7 月发布"
 ],
 "tj-ken-bus": [
  "Wandering Weiss: My New Travel Mates",
  "https://kenweiss.blogspot.com/2025/07/my-new-travel-mates.html",
  "同一作者从彭吉肯特坐小巴、换车到第六湖的经过和价钱，2025 年 7 月发布"
 ],
 "tj-tak-mog": [
  "Takali: Moghiyon to Seven Lakes",
  "https://iguana-blueberry-g5tf.squarespace.com/moghiyon-to-seven-lakes",
  "作者 2022 年 5 月底走的，翻的是北边的塔尔赫垭口，2022 年 8 月更新"
 ],
 "tj-dook": [
  "Dook: Seven Lakes Tajikistan Guide",
  "https://www.dookinternational.com/blog/seven-lakes-tajikistan-haft-kul-guide/",
  "旅行社写的指南，写了 2026 年的拼车价，2026 年 11 月发布"
 ],
 "tj-party-pan": [
  "The Partying Traveler: Travel Guide to Panjakent",
  "https://thepartyingtraveler.com/complete-travel-guide-panjakent-tajikistan/",
  "作者从彭吉肯特包车去七湖，没写哪年去，2026 年 9 月发布、12 月更新"
 ],
 "tj-tt-hk": [
  "Trek Tajikistan: Alauddin to Haft Kul Trek",
  "https://trektajikistan.com/treks/alauddin-haft-kul-trek/",
  "当地旅行社的 8 天行程，方向相反，2026 年 10 月更新"
 ],
 "tj-mine": [
  "Mine Action Review: Tajikistan, Clearing the Mines 2025",
  "https://www.mineactionreview.org/assets/downloads/Tajikistan_Clearing_the_Mines_2025.pdf",
  "2025 年的排雷报告，写了塔乌边境的雷区在哪一侧"
 ],
 "tj-ca-bian": [
  "加拿大政府：Tajikistan travel advice",
  "https://travel.gc.ca/en/destinations/tajikistan",
  "说塔乌边境仍可能有地雷，2026 年 10 月 14 日更新"
 ],
 "tj-aplus-mud": [
  "Asia-Plus: Landslides and mudflows again occurred in Tajikistan",
  "https://asiaplus.news/?p=553936",
  "彭吉肯特一带泥石流、公路抢通的新闻，2026 年 6 月 1 日发布"
 ],
 "tj-noma-isk": [
  "NOMADasaurus: Travel Guide to Iskanderkul",
  "https://www.nomadasaurus.com/iskanderkul-tajikistan/",
  "作者 2015 到 2019 年间去的，2026 年 1 月更新；价格没写是哪年的"
 ],
 "tj-cv-isk": [
  "Caravanistan: Iskanderkul and Sarytag",
  "https://caravanistan.com/tajikistan/north/iskanderkul/",
  "湖区和萨雷塔格的走法、坐车、住宿，2025 年 5 月更新"
 ],
 "tj-eu-isk": [
  "Eurasia Travel 论坛：Getting from Dushanbe to Iskanderkul",
  "https://eurasia.travel/forum/transport-tajikistan/getting-from-dushanbe-to-safed-dara-and-iskanderkul/",
  "一位旅客刚从湖边回来写的坐车经过和价钱，2026 年 9 月 30 日发布"
 ],
 "tj-monk": [
  "Monkey's Tale: A Weekend on Iskanderkul",
  "https://monkeystale.ca/2023/09/26/a-weekend-on-iskanderkul/",
  "两个人在湖边住了几天，走过瀑布、南岸和萨雷塔格，2023 年 9 月发布"
 ],
 "tj-trend": [
  "Trend: President Rahmon inaugurates antimony plant in Sughd",
  "https://www.trend.az/business/4204927.html",
  "坎乔奇矿山的冶炼厂投产、去湖边的公路要在 2027 年 9 月前铺好，2026 年 7 月 7 日的新闻"
 ],
 "tj-tak-chim": [
  "Takali: Chimtarga Pass",
  "https://iguana-blueberry-g5tf.squarespace.com/chimtarga-pass",
  "奇姆塔尔加垭口的专门指南，作者 2018 年没翻成、2019 年 9 月翻过，提到 2024 年 9 月的情况，2025 年有补充"
 ],
 "tj-tt-isk": [
  "Trek Tajikistan: Iskanderkul to Alauddin Trek",
  "https://trektajikistan.com/treks/iskanderkul-alauddin-trek/",
  "当地旅行社的 9 天行程，不翻奇姆塔尔加垭口，2026-12 查看"
 ],
 "tj-ah-pin": [
  "Asia Hikes: Pindar Valley Loop Trek",
  "https://www.asia-hikes.com/tajikistan-pindar-valley-loop-trek/",
  "一天环线的实走指南，没写哪年走，2021 年 5 月发表，2024 年 5 月更新"
 ],
 "tj-pt-s2": [
  "Pamir Trail: Section 2 descriptions 2026",
  "https://www.pamirtrail.org/s/Pamir-Trail-Section-2-descriptions-2026-edkp.docx",
  "官网第 2 节（吉萨尔山、齐迪、塔格里奇垭口）文字说明，2026 年版"
 ],
 "tj-tt-lei": [
  "Trek Tajikistan: Leilakul Hike",
  "https://trektajikistan.com/hikes/leilakul-hike/",
  "当地旅行社的一日线和价格，2026 年 10 月更新"
 ],
 "tj-tt-varb": [
  "Trek Tajikistan: Day hike in the mountains near Varzob",
  "https://trektajikistan.com/blog/day-hike-varzob/",
  "作者走到瀑布的记录，有岔路口照片，2021 年 10 月发表"
 ],
 "tj-tt-varz": [
  "Trek Tajikistan: Varzob Hike",
  "https://trektajikistan.com/hikes/varzob-hike/",
  "当地旅行社的一日线，有公里、爬升和价格，2026 年 10 月更新"
 ],
 "tj-trip-oj": [
  "Tripster：奥朱克峡谷和藏起来的瀑布",
  "https://experience.tripster.ru/experience/115160/",
  "当地向导带队的页面，下面有客人 2026 年 5 月到 10 月写的评价，俄语"
 ],
 "tj-trip-kab": [
  "Tripster：从瓦尔佐布走奥朱克和野猪峡谷",
  "https://experience.tripster.ru/experience/106558/",
  "同一条河谷的带队页面，有客人 2026 年 5 月到 12 月写的评价，俄语"
 ],
 "tj-we-varz": [
  "WeProject：瓦尔佐布峡谷",
  "https://www.weproject.media/articles/detail/varzobskoe-ushchele-vodopad-goryachie-istochniki-i-kupanie-v-30-minutakh-ot-dushanbe/",
  "怎么坐车、季节、疗养院的小巴，俄语，2026 年 4 月发布"
 ],
 "tj-gov-kog": [
  "Travel to Tajikistan: Sanatorium Khoja Obi Garm",
  "https://traveltajikistan.tj/?p=5168",
  "塔吉克斯坦旅游网站上的疗养院介绍，页面没写日期，2027-01-02 查看"
 ],
 "tj-koryo": [
  "Koryo Tours: Khoja Obi Garm Spa",
  "https://koryogroup.com/blog/khoja-obi-gam-spa-tajikistan-travel-guide",
  "常带团去的旅行社写的住宿体验，页面没写日期"
 ],
 "tj-fkt": [
  "Fastest Known Time: Luchob – Hanaka Valley Loop",
  "https://fastestknowntime.com/route/luchob-hanaka-valley-loop-over-kaynar-pass-tajikistan",
  "两个人 2020 年 10 月一天走完卢乔布河谷大环的记录"
 ],
 "tj-con-in": [
  "塔吉克斯坦外交部领事局：The procedure for entry",
  "https://consular.tj/en/pages/entry-rules/",
  "各国免签和签证名单，中国一行写 55 岁以上免签 14 天，2027-01-01 查看"
 ],
 "tj-con-ev": [
  "塔吉克斯坦外交部领事局：Electronic visa",
  "https://consular.tj/en/pages/e-visa/",
  "电子签的费用、有效期、材料和免登记，2027-01-01 查看"
 ],
 "tj-con-t": [
  "塔吉克斯坦外交部领事局：Tourist visa",
  "https://consular.tj/en/pages/tourist/",
  "旅游签证规则，中国在简化手续的名单里，2027-01-01 查看"
 ],
 "tj-con-reg": [
  "塔吉克斯坦外交部领事局：Registration",
  "https://consular.tj/en/pages/registration-procedure/",
  "外国人落地登记的规定，2027-01-01 查看"
 ],
 "tj-con-need": [
  "塔吉克斯坦外交部领事局：Check if you need visa",
  "https://consular.tj/en/pages/need-visa/",
  "按国家查要不要签证的工具，结果里没写年龄限制，2027-01-01 查看"
 ],
 "tj-evisa": [
  "塔吉克斯坦电子签证官方网站：FAQ",
  "https://www.evisa.tj/index.evisa.html#/help",
  "官方问答：提前多久办、付款、退款、入境口岸，2027-01-01 查看"
 ],
 "tj-tt-visa": [
  "Trek Tajikistan: Entry requirements",
  "https://trektajikistan.com/entry-requirements-tajikistan/",
  "旅行社整理的电子签国家名单，中国在内，2026 年 10 月更新"
 ],
 "tj-ifax": [
  "国际文传电讯社：塔吉克斯坦研究短期免签",
  "https://www.interfax.ru/world/1138725",
  "总统让政府研究和部分国家逐步互免签证，没点名中国，2026 年 12 月 24 日"
 ],
 "tj-emb-bian": [
  "中国驻塔吉克斯坦使馆：提醒暂勿前往塔阿边境",
  "https://tj.china-embassy.gov.cn/lsfw/lstz/202609/t20260914_12021686.htm",
  "和外交部一起发的提醒，附求助电话，2026 年 9 月 14 日"
 ],
 "tj-emb-元旦": [
  "中国驻塔吉克斯坦使馆：元旦、春节期间注意安全",
  "https://m.gmw.cn/2027-01/01/content_1304599930.htm",
  "光明网转载使馆通知，再次提醒不要去塔阿边境，2027 年 1 月 1 日"
 ],
 "tj-emb-list": [
  "中国驻塔吉克斯坦使馆：重要通知",
  "https://tj.china-embassy.gov.cn/lsfw/lstz/",
  "使馆通知列表，出发前看这里，2027-01-01 查看"
 ],
 "tj-uk-in": [
  "英国外交部：Tajikistan, Entry requirements",
  "https://www.gov.uk/foreign-travel-advice/tajikistan/entry-requirements",
  "签证、登记、帕米尔许可、带现金的规定，2026 年 8 月更新"
 ],
 "tj-uk-help": [
  "英国外交部：Tajikistan, Getting help",
  "https://www.gov.uk/foreign-travel-advice/tajikistan/getting-help",
  "当地急救、火警、警察电话，2026 年 8 月更新"
 ],
 "tj-uk-safe": [
  "英国外交部：Tajikistan, Safety and security",
  "https://www.gov.uk/foreign-travel-advice/tajikistan/safety-and-security",
  "山地救援和无人机的规定，2027-01-01 查看"
 ],
 "tj-uk-med": [
  "英国外交部：Tajikistan, Health",
  "https://www.gov.uk/foreign-travel-advice/tajikistan/health",
  "当地医疗条件，2027-01-01 查看"
 ],
 "tj-ca": [
  "加拿大政府：Tajikistan travel advice",
  "https://travel.gc.ca/en/destinations/tajikistan",
  "登记、取款机、112 和边境提醒，2026 年 10 月 14 日更新"
 ],
 "tj-nbt": [
  "塔吉克斯坦国家银行：官方汇率",
  "https://nbt.tj/en/kurs/kurs.php",
  "2027 年 1 月 1 日查看"
 ],
 "tj-sim": [
  "Too Many Adapters: SIM Card or eSIM for Tajikistan",
  "https://toomanyadapters.com/buying-sim-card-esim-tajikistan/",
  "作者在杜尚别机场看过的电话卡和价钱，2026 年 12 月更新"
 ],
 "tj-sim-ru": [
  "Travelto：塔吉克斯坦手机网络",
  "https://travelto.ru/blog/mobilnaya-svyaz-v-tadzhikistane/",
  "手机登记 30 天的规定和套餐，俄语，2026 年 12 月 26 日更新"
 ],
 "tj-taxi": [
  "Samokatus：杜尚别物价",
  "https://samokatus.ru/travel-budget/dushanbe/",
  "机场打车和公交的大概价钱，俄语，2026 年版"
 ],
 "tj-fly-bj": [
  "FlightMapper: Beijing Daxing – Dushanbe",
  "https://info.flightmapper.net/route/YY_PKX_DYU",
  "航班时刻汇总，2027-01-01 查看，订票前到航空公司官网核对"
 ],
 "tj-fly-xa": [
  "FlightMapper: Xi'an – Dushanbe",
  "https://info.flightmapper.net/route/YY_XIY_DYU",
  "航班时刻汇总，2027-01-01 查看，订票前到航空公司官网核对"
 ],
 "tj-fly-lbd": [
  "FlightMapper: Urumqi – Khujand",
  "https://info.flightmapper.net/route/YY_URC_LBD",
  "航班时刻汇总，2027-01-01 查看，订票前到航空公司官网核对"
 ],
 "tj-外": [
  "新华社转外交部：提醒中国公民近期暂勿前往塔吉克斯坦和阿富汗边境地区",
  "https://m.gmw.cn/2026-09/14/content_1304563719.htm",
  "2026 年 9 月 14 日发布；有没有解除没查到"
 ],
 "tj-fcdo-区": [
  "英国外交部：Tajikistan, Regional risks",
  "https://www.gov.uk/foreign-travel-advice/tajikistan/regional-risks",
  "阿富汗、吉尔吉斯边境和塔维尔达拉的雷区提醒，2026 年 12 月 31 日查看"
 ],
 "tj-fcdo-山": [
  "英国外交部：Tajikistan, Safety and security",
  "https://www.gov.uk/foreign-travel-advice/tajikistan/safety-and-security",
  "徒步风险和山地救援，2026 年 12 月 31 日查看"
 ],
 "tj-加": [
  "加拿大政府：Tajikistan travel advice",
  "https://travel.gc.ca/en/destinations/tajikistan",
  "阿富汗边界 10 公里内不要去，乌兹别克斯坦边境仍有地雷风险，2026 年 10 月 14 日更新"
 ],
 "tj-签": [
  "Trek Tajikistan: Tourist visa",
  "https://trektajikistan.com/tourist-visa-tajikistan/",
  "旅行社，电子签和帕米尔许可，2026 年 10 月更新"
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
window.奥什干线 = {"干":{"杜尚别机场–城北拼车站":{"从":"杜尚别机场","到":"城北拼车站","从点":[38.5486,68.8143],"到点":[38.6589,68.7645],"式":[["打车","约 30–40 分钟","没查到可靠的公开价，上车前讲好","对司机说“Терминал Чорбог”（乔尔博格车站），或给他看地图上搜的 Shared Taxi to Khujand。旧攻略写的水泥厂站（Cement Zavod）也在城北，以这个车站为准。乌鲁木齐来的直飞多在晚上 11 点前后或凌晨 5 点到，拼车早上才坐得满，先在市里住一晚",["tj-ao-khu","tj-ao-pen","tj-fly-go"]],["公交","从市中心约 50–60 分钟","没查到票价","3A 路和 4 路在车站附近停，要先从机场到市中心。半夜没有",["tj-ao-pen"]]],"返":"从城北车站打车回机场。直飞乌鲁木齐的航班多在凌晨 1 点多或晚上 10 点起飞，别把下山和上飞机排在同一天。","季":"","里":14.6,"估":0.25,"铺":14.1,"土":0.5,"线":"_bhjFkh_cL?wDuMy@}gAdCObeB_eAdiAguE{@emBrp@ivA~]us@|a@_c@tHcQjK_JhA","经":[],"最新":2026,"核对":"2026-12"},"城北拼车站–彭吉肯特":{"从":"城北拼车站","到":"彭吉肯特","从点":[38.6589,68.7645],"到点":[39.4957,67.6399],"式":[["拼车","约 5–6 小时","一个座 120–150 索莫尼（2026 年）","7 座小车，坐满才走，早上人最多。去彭吉肯特和去苦盏的车在同一个地方等客，上车前问清楚去哪。帕米尔步道写 120–200 索莫尼。翻山的 M34 公路春天常有塌方，2022 年 5 月有人被堵了一个半小时，冬天下雪也会慢，留出半天余量。",["tj-ao-pen","tj-pt-prac","tj-tt-anz"]],["包车","约 5 小时","一车 800–1,200 索莫尼（2026 年）","想中途停下拍照或赶时间才用",["tj-ao-pen"]],["大巴","约 5–6 小时","70–100 索莫尼（2026 年）","从另一个站（Asian Express）发车，每天最多一班，早上 8–9 点，常常等满才走，淡季可能停开，不要当主要办法",["tj-ao-pen"]]],"返":"彭吉肯特的车站在中央集市以东约 2 公里，拼车和每天 8:00 的一班大巴都从这里走。","季":"","里":217,"估":3.19,"铺":216.6,"土":0.1,"线":"uq}jFkqubLpDoB__@uAgf@iQsQrC_OgLuTq`@tFc|@iGi]iEyFo^g@uuA~RoXgNg]rAcc@oLgMoGeFgIgSq@yFwGyVqKaVqYoNoGwOv@sWm^_e@gPiKCqU{Vq^`FcMkBcPvDiVwWoZaB_NgFuEfA}OdReGhAk^cMwFuVyEkGwSaAqToM_Dx@gEbLmJ@iHqRqYsMyEl@sJrQuJhBuFrI_UcCwRzEeG~QaZ|KyLD}`AuRy^mX_LyCoT{WoDeMmPeWmEqd@sQcr@yGiHkPR{EjBiI~OYnf@{K~QmRjOif@XeU|IqMzOgHfXyVtX}HtB_YkBsFqD}HeRgWsL}LvG_k@aJ_h@zFic@rVyJjUyGh_@{HjS}m@ji@sJ`QcQvDez@kC{XpIej@`\\uSj\\mQhMcLn`@_Ul[aLvy@wGnIqK~Us@pJkK|PwVsH{X]qYsFoSuKue@QyGnHkn@gW{G}QsKi@yGiEsQ{]yq@qQuPsPwQ_IeHlB{c@eGqVxWiGfNeKfj@_Czw@sd@x~@yL`l@uChA{MeGe`@z@lJfOjMbFAnDyR`TkNp]oJfIyGpNqJ~@iDfMx@dVxMfHpAtMcTbCgL|OzHhPDfHpFpGsCp]lLvMBjHaBzAkuHzuAgCrEcRuF{Tk@qe@zRuJu@iTfJgJ|Kg`@ddAgXzg@iPtOcMjk@aYdLkd@t@szAn|A}FjPmAtT_IzGyL}@eO~GeNeB}\\nB~MyEy[gBaObF|HyKe]aGuQo_@oAiLnCsZSiY`KqO{MpJqIbl@cKbIFtc@oKfOoBlgAhEx]jMdVe@pUnO`h@fi@|kA|HtJfDnNm@|LeLn]_@pOtF|MzA|\\nJj_@mQ|lA~@~n@_FxIsc@lIkQhL{WlCcXvKcNSmKiEqUzGc[d@k^nJkCvDgHKwXaXkMsUsMyIqHw@oUyXez@_@mMcDwKyIqLdOsPk@aSnRkGjAia@aCaEyGaPmEcPiPiXbSej@nMuOPmMqEoYdG}Vlc@cK|AsMdJoQkOy[lIgGwByKeVuPsMeHoe@sE_CuMv@mLwE{NpDqKeBuPuO{CoVeD_EeI_@aYlJkj@qOoQ|Fk]aJ}LyN{GeBoVrJkRmMFeFyDh@yM}G_QqSm\\yF{W`YeHtx@}Ri^o@gIk@vE_SnTpE~u@{[pe@cGl@sWxR`FhO_OmBqBnJzFxCmLqCcEvBaAtj@oy@xg@mI`k@ag@lz@uPtP{j@rKsh@daAa\\zZeOZ{LqKw^`PRpHdUh]`NpFNpJbLz]pYzQkAnUiJj]jGh\\oId]q\\fa@}GcIkNwDeSxR{UcAaLlOkDbiAnErJpRt@lDzEz@pKaXlSsHxWVtHfCjFtNxHfC`mAdHtL|EvChHQdDdGpFtl@eI~RoUVaPzJ}M`c@i@dUjCzGdKhHG`GbKX~E|GeAtUvIvbAt`@jhAd@`OzDbCfMpZzAvL_CvgBpE|LJhTdW`d@dZpY}E`f@vKxHwLjDyCvIaCdpAxDjw@{BjHjAjIqKpj@lBn`@iR~b@l@x`@bMjXgIl_@yDv`@eH`P}KbaAwRly@cFjJeVdAsIv`@gP|`@eDbTrAdX|ElM~Zr`@q@bz@dPbq@_Cvr@}Une@wKpm@dl@t~BqDtFsMdDLzb@kWv~BmNd{@aIrTgDtl@{kArcDiDzd@z^rt@lBlJIfc@xNh{BbBhwDlMptBtm@v}Bft@~}@ypApnIeKhnA_J|G`Cdp@aOx{@mKx[g[|Rj@~RyO{F{DhA_@`Z{Sz_@hAjn@iJxq@u`@bxGmP`b@qDh}@zAhz@qI~t@{Nh^bB`l@pJlE{HbFpAhcAcK~a@kRzyAeAhmAcGhpAzD`a@","经":[],"最新":2026,"核对":"2026-12"},"城北拼车站–萨尔沃达":{"从":"城北拼车站","到":"萨尔沃达","从点":[38.6589,68.7645],"到点":[39.2167,68.5304],"式":[["拼车","约 2.5 小时","一个座 100 索莫尼（2026 年 9 月），2024 年是 50","坐去彭吉肯特或苦盏方向的车，上车时说在萨尔沃达集市（Сарвода）下。司机可能按全程收钱，先讲好。翻山的 M34 公路春天常有塌方，2022 年 5 月有人被堵了一个半小时，冬天下雪也会慢，留出半天余量。",["tj-eu-isk","tj-cv-fann","tj-ah-yag","tj-tt-anz"]]],"返":"在萨尔沃达集市等去杜尚别的车，帕米尔步道写一个座约 10 美元；2026 年 9 月有人从湖区回来，坐到城北车站付了 150 索莫尼。下午车会变少，尽量中午前走。","季":"","里":100,"估":1.5,"铺":98.3,"土":1.3,"线":"uq}jFkqubLpDoB__@uAgf@iQsQrC_OgLuTq`@tFc|@iGi]iEyFo^g@uuA~RoXgNg]rAcc@oLgMoGeFgIgSq@yFwGyVqKaVqYoNoGwOv@sWm^_e@gPiKCqU{Vq^`FcMkBcPvDiVwWoZaB_NgFuEfA}OdReGhAk^cMwFuVyEkGwSaAqToM_Dx@gEbLmJ@iHqRqYsMyEl@sJrQuJhBuFrI_UcCwRzEeG~QaZ|KyLD}`AuRy^mX_LyCoT{WoDeMmPeWmEqd@sQcr@{DsF_HcBwOpCmG~HuDd]p@dP{K~QmRjOif@XeU|IqMzOgHfXyVtX}HtB_YkBsFqD}HeRgWsL}LvG_k@aJ_h@zFic@rVyJjUyGh_@{HjS}m@ji@sJ`QcQvDez@kC{XpIej@`\\uSj\\mQhMcLn`@_Ul[aLvy@wGnIqK~Us@pJkK|PwVsH{X]qYsFoSuKue@QyGnHkn@gW{G}QsKi@yGiEsQ{]yq@qQuPsPwQ_IeHlB_c@uGmWhXiGfNeKfj@_Czw@sd@x~@yL`l@uChA{MeGe`@z@lJfOjMbFAnDyR`TkNp]oJfIyGpNqJ~@iDfMx@dVxMfHpAtMcTbCgL|OzHhPDfHpFpGsCp]lLvMBjHaBzAkuHzuAgCrEcRuF{Tk@qe@zRuJu@iTfJgJ|Kg`@ddAgXzg@iPtOcMjk@aYdLkd@t@szAn|A}FjPmAtT_IzGyL}@eO~GeNeB}\\nB~MyEy[gBaObF|HyKe]aGuQo_@oAiLnCsZSiY`KqOeOxKgHzj@cKbIFtc@oKfOoBlgAhEx]jMdVe@pUnO`h@fi@|kA|HtJfDnNm@|L_Mda@EzKtF|MzA|\\nJj_@mQ|lA~@~n@sGrJ_b@rHkQhL{WlCcXvKcNSmKiEqUzGc[d@k^nJyDxDvRzJnYpAb@wS","经":[],"最新":2026,"核对":"2026-12"},"彭吉肯特–亚卡霍纳村":{"从":"彭吉肯特","到":"亚卡霍纳村","从点":[39.4957,67.6399],"到点":[39.3194,68.1105],"式":[["小巴（маршрутка）","约 2 小时多","60 索莫尼（2026 年发布）","早上 8 点左右从彭吉肯特出发，头天晚上请住处给司机打电话留座。终点是阿尔图奇（Артуч）上面的亚卡霍纳村。另一份 2024 年的攻略说有的车只到阿尔图奇，再换车 15 索莫尼到亚卡霍纳",["tj-party","tj-cv-fann"]],["包车","约 2 小时","没查到新的公开价","请彭吉肯特的住处叫车，可以直接开到登山营",["tj-party"]]],"返":"小巴每天 13:00 从亚卡霍纳村回彭吉肯特，错过只能包车；2026 年发布的一篇记录临时叫车，两个人各付约 30 美元。","季":"","里":58,"估":1.13,"铺":42.2,"土":15.8,"线":"saapFm{y{K{Daa@bGipAdAimAjR{yAbK_b@qAicAzHcFqJmEcBal@zNi^pI_u@{Aiz@pDi}@lPab@t`@cxGhJyq@iAkn@zS{_@^aZzDiAxOzFk@_Sf[}RlKy[`Oy{@aCep@~I}GdKinAxpAqnIgt@_~@um@w}BeJojAwCk~@jAeo@aEipCwLy|ASyh@xKgpAtEuI~OWhEcD`}@}hAhTeHnQbDfk@sAtVrHzTmBpv@jNnI`HvfAmMtOpLhUjFxl@gAf^}HpQnOpnA~Pp`@nWnSUlDyEvSuF~O{MnSieA~RiQpIsQhL}DbMeSzAaLzO_^wBe_@dw@}uB_AwLlGjDhQaOeCgMnCiOlK{LdSiLzScYnE@","经":[],"最新":2026,"核对":"2026-12"},"萨尔沃达–马尔吉布":{"从":"萨尔沃达","到":"马尔吉布","从点":[39.2167,68.5304],"到点":[39.1778,68.902],"式":[["包车","没查到公开的用时","一车约 300 索莫尼（2024 年）","在萨尔沃达集市找司机，说去马尔吉布（Маргиб）。不要在公路岔口就下车，那里很少有带空座的车经过",["tj-ah-yag","tj-takali"]],["拼车","没查到公开的用时","一个座约 75 索莫尼（2024 年）","下午有时有送集市商贩回家的车，不是每天都有",["tj-ah-yag"]]],"返":"头天晚上请马尔吉布的民宿老板留第二天一早的座。有直达杜尚别的就坐直达，没有就先到萨尔沃达。","季":"","里":43,"估":1.08,"铺":12.8,"土":30.0,"线":"gpjnFqzgaLc@vSoYqAwR{JxDyDj^oJb[e@pU{GlKhEbNRbXwKzWmCjQiLpe@}JhEsSgBuc@dQoiAgJyb@{A}\\uF}M^qO~Lk`@Y_P_w@eaBoOah@d@qUkMeViEy]Cg\\~CyWqB{[dFeNoCoZdC{HlJsGdA{c@`MkRdFgB|JgUy@ebA|CkQg@{g@rGuz@_GwTqDgc@~CuNjSeb@iCDyF~InEwPhNuCQcYgGmPlBmMdHmGdPjI~OgPbAwFaQ}XqD_Np@_Dyf@a`BxGcoAyDiOGgWtBgLpGi@tTga@vXi|@nCyRfWoWzAqJdf@}v@~EeSbIoHbDoWdTs[rG_ZWuUpHwHdAmHaAkRjDsTvAwi@gDaMhByXuHaJ{Woz@jAuWsFk]sBeEwG}@gDwMc\\oa@gAyQ|AwKwGqf@Xa_@yHkOzKcSh@aGqGqZgG}F}GcVyD\\YsF","经":[],"最新":2024,"核对":"2026-12"},"彭吉肯特–帕德鲁德村":{"从":"彭吉肯特","到":"帕德鲁德村","从点":[39.4957,67.6399],"到点":[39.1706,67.8353],"式":[["拼车","约 2–3 小时","一个座 60–100 索莫尼（2025–2026 年）","在中央集市附近等客，早上车最多，坐满才走。对司机说“Падруд”（帕德鲁德）。2025 年 7 月有人前一天去没坐上车，所以要早去。兴村有检查站，要看护照原件和签证，复印件不行",["tj-dook","tj-ken-bus","tj-ah-7l","tj-ah-mog"]],["小巴加换车","到兴村 1 小时多，再换车约 45 分钟","到兴村 40 索莫尼（2025 年 7 月），兴村到第四湖一车 300 索莫尼（2025 年 7 月）","小巴只到山谷口的兴村（Шинг），帕米尔步道说中午 12 点左右发车。从兴村往上车很少，要现场找车讲价，不如直接坐拼车",["tj-ken-bus","tj-pt-prac"]],["包车","约 2–3 小时","一车约 680 索莫尼，当天游湖（2026 年发布）","请彭吉肯特的住处叫车，可以一直开到第六湖，也可以让司机把你留在湖边的民宿",["tj-party-pan"]]],"返":"头天晚上请民宿留座。2025 年 6 月有人早上 5 点从帕德鲁德坐拼车，约 2 小时到彭吉肯特，一个座 70 索莫尼；车常在村里的学校门口等客。过了早上就很难有车。","季":"","里":49,"估":1.55,"铺":18.1,"土":30.7,"线":"saapFm{y{K{Daa@bGipAdAimAjR{yAbK_b@u@kbAhBgCngAaHbbAm`@hyA_hArl@y\\zT_FpG{Wvk@y[ht@wt@z_@mOfT`BvNjIvIgFlGgVb|Aee@z]oYlErIpG_BhIvGtc@aLgCcH|AeKtJeDjOxH`BbEhTxEhWiHbe@__@`g@@`PqGdPUnd@sRzh@_FdW\\|W}GjRjAjb@vWrQYpQwSlDmUtFkL|SyMvSgW`Hf@dL{I|K_R~LWjXiSv^{@lAiKpKoKnJiCj\\cVdZwGpMuHdLnIxl@|MbNxKnWpE`t@uHrSxExHeCzo@Yn]aSlTgGvQd@FsBfAzJbDdEnKjAzNaEdRjA`DiA^kEzAjE^kGZnI`CcFs@{CzH~FjFaA~O_NxC{JhIiDvDaHdCjDpIgPxG_AzPsR`AqJs@iCmBl@t@cFfHaBzFaWbd@q\\zIq\\`]s\\r@qUxDnTbHaDzr@nE`NjE~D_B","经":[],"最新":2026,"核对":"2026-12"},"帕德鲁德村–马尔古佐尔村":{"从":"帕德鲁德村","到":"马尔古佐尔村","从点":[39.1706,67.8353],"到点":[39.1288,67.8598],"式":[["坐原来的车继续往上","约 30 分钟","另外加钱，上车前讲好；2025 年 7 月有司机从第四湖送到第六湖要价 100 索莫尼","拼车一般只到帕德鲁德。土路很窄，开得很慢",["tj-ah-7l","tj-ken-bus"]],["步行","约 2 小时","不花钱","沿第五湖、第六湖东岸的土路走，路上有来往的车，靠边走",["tj-ah-mog","tj-ken-7l"]]],"返":"马尔古佐尔村没有固定的车。走下来到帕德鲁德约 2 小时，或请游客的车捎一段，当晚住帕德鲁德，第二天清早坐拼车。","季":"","里":6.9,"估":0.25,"铺":0.0,"土":6.9,"线":"yoanFm}_}KtTuRvAcIv[qCpHuO|RqCoDsHvDsDhAwIxKwBjDtA~FqWpZo\\zXqLMuEjKyTtMrLvPe@fDk@dDkPhGhNpIsAhV~M","经":[],"最新":2025,"核对":"2026-12"},"萨尔沃达–阿拉乌丁停车处":{"从":"萨尔沃达","到":"阿拉乌丁停车处","从点":[39.2167,68.5304],"到点":[39.2477,68.2669],"式":[["越野车","没查到公开的用时，约 28 公里土路","一车 200–300 索莫尼（2024 年，会讲价才有 200）","在萨尔沃达集市找司机，说去阿拉乌丁湖（Алаудинские озёра）。没有班车。下车前就和司机约好哪天几点回来接",["tj-cv-fann","tj-ah-long"]]],"返":"坐进山前约好的车。没约到就在阿拉乌丁湖的茶棚问，或搭送客人的车下去，不要指望一定有。","季":"","里":28,"估":1.12,"铺":0.0,"土":28.3,"线":"gpjnFqzgaLKhSiLL`Gvz@aApP`OfZu@fTaKv]mJdO_Fhp@gGhTmG~g@uAbg@|ErKoEjGGnJtD`VkDzD|@|r@_D|WfErMT~YkMng@oG~Jo`@dQ{BbIdFvLyRdh@{UzPmFrPcEPkGdJyEj@cNfOcP|H}Vb[eAd^gL~_@g@~c@}FtYnKd~@`J|QbD`@|GlSnIpApAlEtH`~@sShoAkZnaAjFf}@gq@b|@gPpb@{LzLkFfRNrSoCvJ@x\\nJnYtIlK?|H`G|CtN`_@zYf^|Sjj@d]`R","经":[],"最新":2024,"核对":"2026-12"},"萨尔沃达–伊斯坎德尔库尔湖":{"从":"萨尔沃达","到":"伊斯坎德尔库尔湖","从点":[39.2167,68.5304],"到点":[39.0822,68.3737],"式":[["包车或拼一辆","没查到公开的用时，约 25 公里山路","一车约 200 索莫尼（2025 年）；2026 年 9 月有人拼车，一个人付了 200","在萨尔沃达集市找司机，说去伊斯坎德尔库尔（Искандеркуль）。司机常先报高价，要讲价。周末游客多，容易拼到人，平日可能要自己包。2026 年 7 月总统要求把这段路在 2027 年 9 月前铺好，路上可能在施工，也有矿山的卡车",["tj-eu-isk","tj-cv-isk","tj-trend"]],["在岔路口等顺路车","看运气","一个座 20–50 索莫尼（2025 年）","一个人去时可以在萨尔沃达南边约 3 公里的扎拉夫尚-2（Зарафшон-2）下车，那里是去湖边的岔路口，等往湖边开的车",["tj-cv-isk"]]],"返":"头天晚上请客栈留座。从萨雷塔格村早上有直达杜尚别的拼车，经过湖边，一个座 80 索莫尼（2025 年更新）；2026 年 9 月有人从湖边回城北车站花了 150 索莫尼。","季":"","里":29,"估":0.9,"铺":16.1,"土":12.5,"线":"gpjnFqzgaLc@vSoYqAwR{JxDyDj^oJb[e@pU{GlKhEbNRbXwKzWmCjQiL~a@sHpGwGbIjNyEbKvQ~QzIj_@vM|XpH`HnAnLnf@ld@|`@bUjHxUp`@tb@`K`TpLnJxLr_@]pLjEzJjQvTdb@xOzJ~m@fp@nzBnFhh@~Qzv@xKzQxKvIrNp`@nDlBvNfk@lY~YxVnFzLrPxm@n]rE|J~DdB]yIdDpPU_ObDrIElLxKjKfNnCl@~H{B~ItJiVjUkDbEzHbHmKlDbAIxJcGfV|TbWzZlOmLoDnIrMiGdIxBpM_CbFqDxr@","经":[],"最新":2026,"核对":"2026-12"},"杜尚别机场–瓦尔佐布集市":{"从":"杜尚别机场","到":"瓦尔佐布集市","从点":[38.5486,68.8143],"到点":[38.6166,68.7817],"式":[["打车","没查到公开的用时，约 9 公里","机场到市中心约 30–50 索莫尼（2026 年），到集市再远一点，上车前讲好","对司机说“Водонасос”（沃多纳索斯）或“Рынок Варзоб”（瓦尔佐布集市），在鲁达基大街和奥马尔·海亚姆街的路口。去瓦尔佐布河谷的拼车和小巴都在这一带等客。航班多在半夜到，先在市里住一晚，早上再来",["tj-taxi","tj-tt-varb","tj-we-varz","osm"]]],"返":"从集市打车回机场或住处。直飞乌鲁木齐的航班多在凌晨 1 点多或晚上 10 点起飞，别把下山和上飞机排得太紧。","季":"","里":9.6,"估":0.17,"铺":9.1,"土":0.5,"线":"_bhjFkh_cL?wDuMy@}gAdCObeBodA|hAwuEa@go@|T_AhI","经":[],"最新":2026,"核对":"2027-01"}},"牌":{"杜尚别机场":["Фурудгоҳи Душанбе","Dushanbe Airport"],"苦盏机场":["Фурудгоҳи Хуҷанд","Khujand Airport"],"城北拼车站":["Терминал Чорбог","Chorbog Terminal (Shared Taxi to Khujand)"],"彭吉肯特":["Панҷакент, автовокзал","Panjakent Bus Station"],"萨尔沃达":["Сарвода","Sarvoda"],"亚卡霍纳村":["Яккахона (Артуч)","Yakkakhona (Artuch)"],"马尔吉布":["Марғеб (Маргиб)","Margheb (Margib)"],"帕德鲁德村":["Падрӯд (Ҳафткӯл)","Padrud (Haft Kul)"],"马尔古佐尔村":["Марғузор (Ҳафткӯл)","Marghuzor (Haft Kul)"],"阿拉乌丁停车处":["Алаудинские озёра","Alauddin Lakes"],"伊斯坎德尔库尔湖":["Искандаркӯл (Искандеркуль)","Iskanderkul"],"瓦尔佐布集市":["Бозорчаи Варзоб (Водонасос)","Varzob Bazaar (Vodonasos)"]},"落地":{"杜尚别机场":[38.5486,68.8143],"苦盏机场":[40.21979,69.69673]}};
