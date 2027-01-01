/* 阿拉湖经典线的文字内容。里程、海拔、爬升由 地图数据.js 自动算，这里只写文字。
   来源用代号，写在 资源/公共.js 的来源库里。 */
window.路线内容 = {
  地区: "卡拉科尔",
  名称: "阿拉湖经典线",
  短句: "从卡拉科尔国家公园走进河谷，爬到阿拉湖，翻过海拔 3,900 米的垭口，再从温泉村走出来。",
  概况: [
    ["建议天数", "4 天。体力好、已适应海拔的可以走 3 天", ["jon", "bwp"]],
    ["难度", "中等偏难。不用攀爬技术，但第 2、3 天很陡", ["jon"]],
    ["季节", "7 月初到 9 月中，最稳的是 7 月中到 9 月初", ["jon"]],
    ["方向", "从卡拉科尔往阿克苏走。最陡的碎石坡在垭口东侧，这样走是下坡", ["wv-karakol"]],
    ["许可", "不用办边境许可。国家公园门票约 300 索姆（2026 年 12 月更新的攻略）；公园 2026 年 11 月起试行自筹经费，票价可能再变。终点那边的温泉谷另有收费口，2025 年外国人每人 220 索姆", ["jon", "bwp", "too-permit", "d1-24kg-kpark", "d1-cag-arashan"]],
    ["信号", "路上大多没有手机信号", ["jon"]]
  ],
  先看: [
    "翻垭口那天早点出发。东侧下坡是很陡的松碎石，常有人踩落石头，最难的一段约半小时。",
    "盛夏也可能下雪、下冰雹，湖边夜里会到零度以下。看不清路就停下来等。",
    "6 月垭口常有积雪，没有雪地经验不要去。"
  ],
  行程: [
    {
      题: "公园入口到第一营地", 用时: "约 4.5 小时",
      文: [
        "全天沿卡拉科尔河走土路，坡度很缓，偶尔有车经过。不想走前半段土路，可以打车到第 6.8 公里的桥。",
        "走到吊桥（подвесной мост）边交公园门票，先别过桥，沿主路再走约 300 米就是第一营地。"
      ],
      住: "第一营地有蒙古包，也能搭帐篷。想清静，就再往河谷里走 1 公里左右扎营。", 源: ["bwp"]
    },
    {
      题: "第一营地到阿拉湖", 用时: "约 5.5 小时",
      文: [
        "回到吊桥过河，一头扎进云杉林往上爬，约 1.5 小时到西罗塔营地（Сирота / Sirota）。出了林子路变陡、石头变多，再走约 1.5 小时到瀑布。",
        "瀑布旁的石坡是今天最陡的一段，不到 1 小时翻上去，就能看见整个湖。"
      ],
      住: "湖口风大人多。主路往下 250 米左右的湖边有山泉，也有能搭帐篷的地方，只是平地不多。不带帐篷就订湖边的帐篷营地。", 源: ["bwp"]
    },
    {
      题: "翻垭口到阿尔滕阿拉善", 用时: "约 7.5 小时",
      文: [
        "从湖边沿碎石坡慢慢上，不到 2 小时到垭口，能同时看到湖、冰川和卡拉科尔峰。",
        "过垭口马上是全程最难的下坡：又陡又松，用好登山杖，和前后的人拉开距离。踩落石头要大声提醒下面的人。",
        "下到营地后就是绿色的凯尔迪克河谷（Кельдике / Keldike），一路缓下。中途要过凯尔迪克河，攻略写的是踩石头过。图上没有标桥，河有多大没查到，按大河对待：先找桥，水漫过石头就不要过。"
      ],
      住: "阿尔滕阿拉善（Алтын-Арашан / Altyn-Arashan）有客栈、蒙古包和温泉。室内温泉要约时段；村外 1 公里左右可以扎营，离免费温泉更近。", 源: ["jon", "bwp"]
    },
    {
      题: "阿尔滕阿拉善到阿克苏村口", 用时: "约 4 小时",
      文: [
        "全程下坡土路，风景不如前几天，越野车多，灰也大。早上可以先去河边的免费温泉，人少。",
        "快到阿克苏村时，马路对面就是 350 路车站。不想走这一段，可以提前约越野车从温泉村接走。"
      ],
      住: "当天回卡拉科尔。", 源: ["jon", "bwp"]
    }
  ],
  变体: [{ 题: "只有 3 天怎么走",
    文: "第 1 天直接走到西罗塔营地，第 2 天翻垭口到阿尔滕阿拉善，第 3 天走出来。每天要走 7 到 10 小时，不在湖边过夜，对高海拔的适应时间也更短。",
    段: [["公园入口到西罗塔", 0, "西罗塔营地"], ["西罗塔到阿尔滕阿拉善", "西罗塔营地", 34], ["阿尔滕阿拉善到阿克苏村口", 34, null]], 源: ["jon"] }],
  交通: {
    去: { 题: "卡拉科尔到徒步起点", 文: ["市区坐 101 路小巴到最后一站，20 索姆（2025 年），下车就是起点。", "也可以打车，约 25 美元（2026 年）。让车开到第 6.8 公里的桥，能少走约 7 公里土路。"], 源: ["dk-bus", "jon", "bwp"] },
    回: { 题: "从终点回卡拉科尔", 文: ["在阿克苏村口的 350 路车站坐小巴回卡拉科尔，约 50 索姆（2025 年），白天班次多。有资料写末班约 17:00，尽量下午 4 点前走到。", "从阿尔滕阿拉善坐越野车出山，包车约 100 美元（2026 年）。那里没有等客的出租车，要提前约好。", "出山经过温泉谷收费口：2025 年外国人每人 220 索姆，进出都查。从山上下来要不要补交没查到，带好零钱，留好国家公园的收据。"], 源: ["dk-bus", "wv-karakol", "jon", "bwp", "d1-cag-arashan", "d1-komoot-arashan"] },
地名: [["比什凯克新汽车站", "Бишкек автовокзал", "Bishkek New Bus Station"], ["卡拉科尔", "Каракол", "Karakol"], ["卡拉科尔河谷，101 路终点（起点）", "Каракольское ущелье, конечная 101", "Karakol Gorge, bus 101 terminus"], ["阿尔滕阿拉善", "Алтын-Арашан", "Altyn-Arashan"], ["阿克苏村，350 路车站（终点）", "Ак-Суу, остановка 350", "Ak-Suu, bus 350 stop"]]
  },
  住宿: {
    说明: "三种住法可以混着来：自己搭帐篷、住蒙古包营地、在温泉村住客栈。沿途允许野外扎营，不收钱。",
    表: [
      ["卡拉科尔河谷（第一营地一带）", "蒙古包或帐篷", "6 月 1 日到 9 月 30 日"],
      ["西罗塔营地", "蒙古包或帐篷", "6 月 1 日到 9 月 30 日"],
      ["湖边营地", "只有帐篷", "6 月 1 日到 9 月 20 日"],
      ["阿尔滕阿拉善", "蒙古包", "4 月 1 日到 10 月 15 日"]
    ],
    价: "上面是同一家公司（Kyrgyz Life）的营地，价格一样：每人每晚只住 3,100 索姆，含早餐 3,800，含三餐 6,200。湖边以外还有别家营地。",
    提醒: ["旺季一定提前订，在它的网站或卡拉科尔的游客中心都能订。", "温泉村客栈的多人间，不同攻略写的起价从 20 到 45 美元不等。"], 源: ["jon", "bwp", "kyrgyzlife"]
  },
  水: { 文: "每天都有好几处溪水，不用背太多，1.5 到 2 升够用。上游有牛羊和营地，一定要过滤或烧开。地图上的水滴标出了确切的泉眼。", 源: ["jon", "bwp"] },
  花费: {
    表: [
      ["国家公园门票", "约 300 索姆", "在吊桥边交，收据留到出山"],
      ["温泉谷进谷费", "220 索姆", "2025 年外国人的价；下山的人要不要补交没查到"],
      ["101 路加 350 路小巴", "约 70 索姆", "市区到起点、终点回市区"],
      ["蒙古包含三餐，住 3 晚", "18,600 索姆", "6,200 × 3，自带帐篷就省掉"],
      ["租全套露营装备 4 天", "约 10,000 索姆", "帐篷、睡袋、垫子、炉具、登山杖，可以几个人分摊"],
      ["向导", "约 100 美元一天", "可选"],
      ["背夫", "约 25 美元一天", "可选"]
    ],
    说明: "2026 年 10 月的报道里，5,600 索姆约合 64 美元。2025 年 11 月公园门口设了收费岗：小车 200 索姆，自己开车的要留意。表里的价格是 2025–2026 年的。", 源: ["jon", "bwp", "kyrgyzlife", "d1-kabar-kpark", "sputnik-park", "bt"]
  },
  装备: { 另带: ["泳衣，泡温泉用"] },
  风险: [
    ["垭口东侧碎石坡", "陡、松、有落石。走之字，用登山杖，不要走在别人正下方。雨雪后更滑，宁可等一天。"],
    ["高海拔", "湖边 3,530 米，垭口约 3,900 米。先在卡拉科尔住一两晚，慢慢走。头痛休息后不好转或加重，立刻往下走。"],
    ["天气突变", "午后常有雷雨。卡拉科尔天晴不代表山上天晴，尽量中午前过垭口。"],
    ["过河", "有桥就走桥。桥可能被洪水冲掉，水急不要硬过。没有桥时先找桥：大河不要涉水；小溪水大、水急也不要过，等早上水小。第 29.1、31.7 公里的凯尔迪克河和第 31.5 公里的一条溪大小没查到，图上都没有标桥，按大河对待：不要涉水，先找最近的桥；找不到桥就不要过，请当地人带，或改走别处。"],
    ["一个人走", "旺季路上人多，但仍建议结伴。卡拉科尔的 Duet 青年旅舍有找同伴的白板。"]
  ],
  风险源: ["jon", "bwp"],
  撤退: [
    ["翻垭口之前", "原路退回第一营地，再沿土路出山。全是熟路，最稳妥。"],
    ["过了垭口", "没有近路，只能继续下到阿尔滕阿拉善。那里有车路和客栈。"]
  ],
  撤退源: ["bwp"],
  可信度: [
    ["和攻略对比", "这里量出来是 49 公里，两篇攻略写的是 55 公里，差别多半来自去营地的岔路，以及手表在陡坡上多记。安排时间时按 55 公里算更稳。垭口这里算出约 3,910 米，开放街图标 3,920 米，不少攻略写 3,860 米。"],
    ["用时和价格", "用时来自 2025 年 8 月走完的人。价格是 2025 到 2026 年的，2027 年可能会变。"]
  ]
};
window.奥什线路 = {"荐":"夏天的周一、三、五：上午飞塔姆奇，转小巴到卡拉科尔住一晚，第二天早上坐 101 路到河谷口。单程约一天半，中间在卡拉科尔住一晚。推荐它，是因为比绕比什凯克少坐约 4 小时车。日子对不上就飞比什凯克再坐小巴，每天都能走。回程走比什凯克，因为飞机每天有，早上出发当晚就到奥什。","季":"塔姆奇的航班只有夏天飞，2026 年是 6 月 26 日开始，每周一、三、五。其他时间飞比什凯克再坐小巴。公路新路只在夏秋放行。2027 年的时间都还没公布。","费":"来回每人约 11,200–13,200 索姆（去程飞塔姆奇，回程经比什凯克，车票和机票都算了）。去程也经比什凯克的话，约 8,800–12,600 索姆。不含吃住和市内打车。","最新":2025,"核对":"2027-01","提醒":["起点和终点不在一处：从城南的 101 路终点进山，从城东的阿克苏村口出山，两头都有小巴。","不想走最后 15 公里土路，可以从温泉村坐越野车下山，要提前约。","温泉谷有收费口，进出都查：2025 年 6 月起，自己进山的外国人每人交 220 索姆（2025 年的价，没查到新的），跟有向导或司机的团不用交。从山上下来要不要补交没查到，带好零钱，留好国家公园的收据。"],"去":[{"从":"奥什市区","到":"奥什机场","从点":[40.5173,72.805],"到点":[40.6081,72.7864],"车":"小巴或打车","时":"约 25 分钟","价":"打车 200–300 索姆（2025 年）","文":"坐 107 或 142 路小巴，或者打车。起飞前 1.5 小时到机场。","源":["cv-osh"],"里":12.4,"估":0.21,"铺":12.2,"土":0.2,"线":"cqhvFgxj{Lwh@ld@aL|Hu~@tO{FhCcLp@}NdHmOp[af@rk@eCrDmC|IyJ`Nsf@ba@eH~CiCiBm[m_Ak@_VyAyByGCozBp_@aEdAs]pRchAyy@mAeBBiEaBrD"},{"干":"奥什–塔姆奇飞机","注":"只有周一、三、五有，买票前先对日子。"},{"从":"塔姆奇机场","到":"卡拉科尔汽车站","从点":[42.5842,76.7079],"到点":[42.505,78.393],"车":"小巴 300 路","时":"约 2.5–3 小时","价":"没查到从机场上车的价；巴雷克奇到卡拉科尔全程 400 索姆，乔蓬阿塔到卡拉科尔 300 索姆（2026 年 6 月）","文":"机场就在北岸公路边，走出去约 1 公里，在往东的一侧拦写着“Каракол”的小巴。夏天约 20 分钟一班，8:00–17:00。路过的车常常坐满，等不到就在机场拼出租车。到卡拉科尔汽车站后，坐 109 路进城，20 索姆（2025 年）。当晚住卡拉科尔。","源":["mw-300","mw-cho","dk-bus"],"里":171,"估":2.54,"铺":170.5,"土":0.6,"线":"ae|bG_cesMfYcIed@kaEkRok@aYml@uBkIi_@}nEG_KhGwuBxA}uDsHeqE}@qQm_@a`C}Bqe@oLenAiIosAm\\ypCqK{p@}RobAcSgxAow@ozBuNii@}_@kwCkHkxBoEmf@iKs\\uBaP}GkP}XobA{Ga\\uF{NhEonAAacCcCg`AnAiYp@ax@yYwmEcMkaAmLi`Cs]mnEcOin@gAsOLaW}Ic`@sB{r@~D_cASeGqCyS}B{HyJ_TqJwO{IkYqGih@_Ho\\sCkr@sGsj@kLki@cSmc@y\\axAqAoPdA{`@gCkh@iKojAya@q~Di[ukB_o@c~BsR{x@y@uGmBik@{PmYsCyH|AswCuByiDoEsi@cEupAkNsjBqB{h@w|@wyPwG_~Ck@yEaMeb@qAkI|AymHoQswHAkZpc@}aH{IalBb@mvAiSwyC[{Pb@}T`NouCI{tA`KamEyVu{D}Ngh@k@yIoAom@p@eV}K}oC\\qF~J{e@`@}Nq_@i_DoAkPm@iMXunAqE{mASi[cDqIoNkMsGsU_VmvB{f@mwC_Ku`@cCcPkfA{eDySkiAeD}u@eNmv@AmQ_Q{}Bm@_PtN}jA|Lkv@dDmgApAuLda@c~BpLwSvEsExvDwlB|W{b@bWif@hLa\\~Am@hQ|BtA{Pv@gCdU{Z|VoYjgApIxgBlQ~]rGj^pMxInF~_Atx@tPlB`uKy_CxCqBh^kf@rMqk@nFeLjFcF`HuBjt@_Ftr@gMvgC{Hx_B~}@jY|@p|@}Y`hArAp_@qgArO~XqDlEs@cBuAI"},{"从":"卡拉科尔市区","到":"101 路终点站（卡拉科尔河谷口）","从点":[42.4918,78.3859],"到点":[42.4442,78.4137],"车":"小巴 101 路","时":"约 20 分钟","价":"20–30 索姆（2025 年）","文":"坐到最后一站，下车就是步道起点。打车也很近，用 Yandex Go 叫。","源":["wv-karakol","dk-bus"],"里":6.5,"估":0.14,"铺":6.4,"土":0.1,"线":"sdjbGuvl}MaAnAkD}GrdAosAvObZh_@}ItmAq]ljBucA"}],"回":[{"从":"阿克苏村口 350 路车站","到":"卡拉科尔阿克季列克市场","从点":[42.4735,78.5301],"到点":[42.4942,78.385],"车":"小巴 350 路","时":"约 20–30 分钟","价":"50 索姆，大背包另加 30 索姆（2025 年）","文":"在路口等车，末班约 17:00，尽量 16:00 前走到。当晚住卡拉科尔，第二天早上去总汽车站。","源":["dk-bus","wv-karakol"],"里":15.8,"估":0.28,"铺":15.7,"土":0.0,"线":"irfbGi|h~M{LoBiIMyb@vGmvB|o@v@vjAnFh|BgCtfA`t@naHlDfaAqc@hj@kSnd@ffAfiBc[ra@LjA"},{"从":"卡拉科尔汽车站","到":"比什凯克新汽车站","从点":[42.505,78.393],"到点":[42.9428,74.6446],"车":"小巴或拼车","时":"小巴 6–7 小时，拼车 5–6 小时","价":"小巴 600 索姆（2026 年 5 月）；拼车 1,000–1,500 索姆","文":"从北边的总汽车站（Пржевальского 149）发车，坐满就走。早上 8:00 前到站，下午三点前后到比什凯克，能赶上当晚的飞机。中午以后才出发就先在比什凯克住一晚。","源":["cbt-bus","dk-bus"],"里":389,"估":5.73,"铺":388.5,"土":0.1,"线":"mwlbG{`n}MtAHr@bBpDmEsO_Yq_@pgAahAsAq|@|YkY}@y_B_~@wgCzHur@fMkt@~EaHtBkFbFoFdLsMpk@i^jf@yCpBauKx_CuPmB_`Aux@yIoFk^qM_^sGygBmQkgAqI}VnYeUzZw@fCuAzPiQ}B_Bl@iL`\\cWhf@}Wzb@yvDvlBwErEqLvSea@b~BqAtLeDlgA}Ljv@mNdiAIhEnRhjC@lQdNlv@dD|u@xSjiAjfAzeDbCbP~Jt`@zf@lwC~UlvBrGrUnNjMbDpIRh[pEzmAYtnAl@hMnAjPp_@h_Da@|N_Kze@]pF|K|oCq@dVnAnm@j@xI|Nfh@xVt{DaK`mEHztAaNnuCc@|TZzPhSvyCc@lvAzI`lBqc@|aH@jZnQrwH}AxmHpAjI`Mdb@j@xEvG~}Cv|@vyPpBzh@jNrjBbEtpAnEri@tBxiD}ArwCrCxHzPlYlBhk@x@tGrRzx@~n@b~Bh[tkBxa@p~DhKnjAfCjh@eAz`@pAnPx\\`xAbSlc@jLji@rGrj@rCjr@~Gn\\pGhh@zIjYpJvOxJ~S|BzHpCxSRdG_E~bArBzr@|Ib`@M`WfArObOhn@r]lnElLh`CbMjaAxYvmEq@`x@oAhYbCf`A@`cCiEnnAtFzNzG`\\|XnbA|GjPtB`PlLr`@vDjb@lHhxBz_@hwCvNdi@nw@pzBbShxA|RnbApKzp@l\\zpChIpsApLbnAzBpe@f`@`eCvIz~E{A|uDiG~{Br_@ntErBfI~Xll@hQ`h@zx@dfHtj@lzBnTtoAvR~qAvs@~lCvI`Oj[jUx_@zWfh@rUnHvFjyA||BnEhMlM`j@`L|w@b@bLuCbtEl\\zbDlQbuC~\\v_AjbAffGfF`tAbI|g@zHbxA_CbjBaVzxCkD`_FVdLp]pyEnBpOfyDzuNjg@rzDeJ~v@BxD{@hCaOdnAyG|aGu[z~Hk`@zwChAbv@xCnOvRdr@x@fj@eTvuAkDxd@iMd^uBvJE`K`FvXn@pNs@|HqJte@o@zHLzH|@bG|Op^|C|NhNbeBfG|k@o@~FkIzQeGxWw\\juFcCxJaPzKiZ`\\yYdN{DhDyIhRcJ|MsC|SwVxX}Pp_@sGnWeFhIq[fXsMdF}g@je@sw@~Ym}Azy@}Y~B_^lO}Fx@o]_Kca@uTcNuAsg@lWwNjLcR`Wc_@fWyInBwUOgEaAiQ_V{UiQmKoCkJI_m@eK{b@oD}J}KeOgBsP_SaI}FiGaKoIoDkL{LqOsLiQyAwCsAil@ov@iCcK{@iWmBoIoG{I_I}SuIkG_R_UeG{PaEuSsMgg@aPo_@m@{FaCuIwGkJkHaDuIwRuPwMsD?_HlEeF\\aCsCw@kHoAiBwQuImIqBsKuIgKqAqP`AaTaIcHjB}MtLsQxK_H`HcTzWo`@n~@au@n_AkvBnrBcj@n[okCb}@aGzD_GrIqOfc@_y@|eAuIvWkSh~@aAnW^~LrBvNjDdPdLf`@EhGi^ziAmK``@}Qdh@kPzt@kAnI}Bjl@wIxx@_E|dAaZp{AyUnq@qBpOiCbs@{Fpc@oo@ffDaLzx@sBxT_P|w@U`d@uvAnyJeHpkAPxP{Sf^yCbIeArGmKzuCrDntFuDfnAgZ|sDkIt|Acv@|iHmAlUsEhoB}QfiBcMvlB{Hnj@eS`v@yCf_@CxqAgFxdAOxYxBlYbQpw@rBhSjRncCG|QeAtJcQzr@wUfy@}pBt}EuQncAwGp`Awb@tgBoOtj@eoAroCuf@p_A_DzIeC|M_OhgBwZnkB}@nRo@no@sBtSoSpx@{e@|pAeE~ScHjs@{DlNw[~z@{I|\\oHrh@uB|i@yBhO{DlMmhAxjCcIb[cYtbBs~AfvDkGbSsCfUm@rPF~OfMbxAVxs@`DzR|\\dpA|BvOhAxUj@x`ArJd~AtCrTrHdRrhB`lDrTvVzLvIxdA|e@fMdIjGrHfDzGpDxKjCrPxUrxEL|QaBb`@{Fh]wElOum@dvAoFpHkAnGmb@jcAiC~PaY`oD}BtS_Ag@"},{"从":"比什凯克新汽车站","到":"玛纳斯机场","从点":[42.9428,74.6446],"到点":[43.0541,74.4697],"车":"打车，或公交换公交","时":"打车约 40 分钟；公交约 1.5 小时","价":"打车没查到从汽车站走的价，市中心到机场 600–900 索姆（2026 年）；公交 140 索姆加市内一程","文":"下车后直接去机场。坐公交就先用 13 或 34 路进城，再换 153 路，只能刷卡。","源":["vc-manas","wv-bishkek","kaktus-st"],"里":30,"估":0.47,"铺":29.8,"土":0.0,"线":"agbeG}`rfM~@f@cDdh@QxLgBzO}Ohq@]fAuBv@oGdZuBt{@`@rK_HjzBzMx}AlqA|wMY`KsHda@ss@x{@{bFbsFaLlJiN`EwpJr[wGo@sHuGsCsJ{Jw_Bc@g@dByBMqE{Fcq@cB{I_AiMeCiDq@cK"},{"干":"奥什–比什凯克飞机","反":1,"注":"2026 年 12 月的时刻表：每天 7:25、11:25、15:00、18:05、18:25、19:40 都有班，每天都飞的末班是 21:35。夏天的时刻要重查。"},{"从":"奥什机场","到":"奥什市区","从点":[40.6081,72.7864],"到点":[40.5173,72.805],"车":"小巴或打车","时":"约 25 分钟","价":"打车 200–300 索姆（2025 年）","文":"白天坐 107 或 142 路小巴进城。晚班飞机到得晚，直接打车。","源":["cv-osh"],"里":12.4,"估":0.21,"铺":12.2,"土":0.2,"线":"wezvFg`g{L`BsDChElAdBbhAxy@r]qR`EeAnzBq_@xGBxAxBj@~Ul[l_AhChBdH_Drf@ca@xJaNlC}IdCsD`f@sk@lOq[|NeHbLq@zFiCt~@uO`L}Hvh@md@"}],"备":[{"题":"没有塔姆奇航班的日子：飞比什凯克，再坐小巴","源":["bookit-oss","dk-bus"],"步":[{"从":"奥什市区","到":"奥什机场","从点":[40.5173,72.805],"到点":[40.6081,72.7864],"车":"小巴或打车","时":"约 25 分钟","价":"打车 200–300 索姆（2025 年）","文":"坐 107 或 142 路小巴，或者打车。起飞前 1.5 小时到机场。","源":["cv-osh"],"里":12.4,"估":0.21,"铺":12.2,"土":0.2,"线":"cqhvFgxj{Lwh@ld@aL|Hu~@tO{FhCcLp@}NdHmOp[af@rk@eCrDmC|IyJ`Nsf@ba@eH~CiCiBm[m_Ak@_VyAyByGCozBp_@aEdAs]pRchAyy@mAeBBiEaBrD"},{"干":"奥什–比什凯克飞机","注":"2026 年 12 月的时刻表：每天 9:00、13:00、16:40 和傍晚到半夜都有班；除周六外，10:10 也有一班。"},{"从":"玛纳斯机场","到":"比什凯克新汽车站","从点":[43.0541,74.4697],"到点":[42.9428,74.6446],"车":"打车，或公交换公交","时":"打车约 40 分钟；公交约 1.5 小时","价":"打车到市中心 600–900 索姆（2026 年），到汽车站没查到单独的价；公交 140 索姆加市内一程","文":"赶时间就打车，上车前讲好到“Бишкек автовокзалы, Алма-Атинская 1/1”。省钱就在出口坐 153 路公交进城，只能刷 Visa 或万事达卡，不收现金；再换 13 或 34 路公交到新汽车站。","源":["vc-manas","wv-bishkek","kaktus-st"],"里":30,"估":0.47,"铺":29.8,"土":0.0,"线":"m{weGo{oeMp@bKdChD~@hMbBzIzFbq@LpEeBxBb@f@zJv_BrCrJrHtGvGn@vpJs[hNaE`LmJzbFcsFrs@y{@rHea@XaKmqA}wM{My}A~GkzBa@sKtBu{@nGeZtBw@\\gA|Oiq@fB{OPyLbDeh@_Ag@"},{"从":"比什凯克新汽车站","到":"卡拉科尔汽车站","从点":[42.9428,74.6446],"到点":[42.505,78.393],"车":"小巴或拼车","时":"小巴 6–7 小时，拼车 5–6 小时","价":"小巴 600 索姆（2026 年 5 月）；拼车 1,000–1,500 索姆","文":"在售票窗口（Касса）买票，票上写着车牌号。坐满就走，上午车最多。下午才到就坐夜班大巴：GoBus 每晚从胜利广场（площадь Победы）发车，750 索姆（2026 年 6 月），用手机应用提前订，几点开看应用。到站后坐 109 路进城，20 索姆（2025 年）。当晚住卡拉科尔。","源":["cbt-bus","dk-bus","mw-gobus"],"里":389,"估":5.73,"铺":388.5,"土":0.1,"线":"agbeG}`rfM~@f@|BuS`YaoDhC_Qlb@kcAjAoGnFqHtm@evAvEmOzFi]`Bc`@M}QyUsxEkCsPqDyKgD{GkGsHgMeIydA}e@{LwIsTwVshBalDsHeRuCsTsJe~Ak@y`AiAyU}BwO}\\epAaD{RWys@gMcxAG_Pl@sPrCgUjGcSr~AgvDbYubBbIc[lhAyjCzDmMxBiOtB}i@nHsh@zI}\\v[_{@zDmNbHks@dE_Tze@}pAnSqx@rBuSn@oo@|@oRvZokB~NigBdC}M~C{Itf@q_AdoAsoCnOuj@vb@ugBvGq`AtQocA|pBu}EvUgy@bQ{r@dAuJF}QkRocCsBiScQqw@yBmYNyYfFydAByqAxCg_@dSav@zHoj@bMwlB|QgiBrEioBlAmUbv@}iHjIu|AfZ}sDtDgnAsDotFlK{uCdAsGxCcIzSg^QyPdHqkAtvAoyJTad@~O}w@rByT`L{x@no@gfDzFqc@hCcs@pBqOxUoq@`Zq{A~D}dAvIyx@|Bkl@jAoIjP{t@|Qeh@lKa`@h^{iADiGeLg`@kDePsBwN_@_M`AoWjSi~@tIwW~x@}eApOgc@~FsI`G{DnkCc}@bj@o[jvBorB`u@o_An`@o~@bT{W~GaHrQyK|MuLbHkB`T`IpPaAfKpArKtIlIpBvQtInAhBv@jH`CrCdF]~GmErD?tPvMtIvRjH`DvGjJ`CtIl@zF`Pn_@rMfg@`EtSdGzP~Q~TtIjG~H|SnGzIlBnIz@hWhCbKhl@nv@vCrAhQxApOrLjLzLnInDhG`K`I|FrP~RdOfB|J|Kzb@nD~l@dKjJHlKnCzUhQhQ~UfE`AvUNxIoBb_@gWbRaWvNkLrg@mWbNtAba@tTn]~J|Fy@~]mO|Y_Cl}A{y@rw@_Z|g@ke@rMeFp[gXdFiIrGoW|Pq_@vVyXrC}SbJ}MxIiRzDiDxYeNhZa\\`P{KbCyJv\\kuFdGyWjI{Qn@_GgG}k@iNceB}C}N}Oq^}@cGM{Hn@{HpJue@r@}Ho@qNaFwXDaKtBwJhMe^jDyd@dTwuAy@gj@wRer@yCoOiAcv@j`@{wCt[{~HxG}aG`OenAz@iCCyDdJ_w@kg@szDgyD{uNoBqOq]qyEWeLjDa_F`V{xC~BcjB{HcxAcI}g@gFatAkbAgfG_]w_AmQcuCm\\{bDtCctEc@cLaL}w@mMaj@oEiMkyA}|BoHwFgh@sUy_@{Wk[kUwIaOws@_mCwR_rAoTuoAuj@mzB{x@efHiQah@_Yml@sBgIs_@otEhG_|BzA}uDwI{~Eg`@aeC{Bqe@qLcnAiIqsAm\\{pCqK{p@}RobAcSixAow@qzBwNei@{_@iwCmHixBwDkb@mLs`@uBaP}GkP}XobA{Ga\\uF{NhEonAAacCcCg`AnAiYp@ax@yYwmEcMkaAmLi`Cs]mnEcOin@gAsOLaW}Ic`@sB{r@~D_cASeGqCyS}B{HyJ_TqJwO{IkYqGih@_Ho\\sCkr@sGsj@kLki@cSmc@y\\axAqAoPdA{`@gCkh@iKojAya@q~Di[ukB_o@c~BsR{x@y@uGmBik@{PmYsCyH|AswCuByiDoEsi@cEupAkNsjBqB{h@w|@wyPwG_~Ck@yEaMeb@qAkI|AymHoQswHAkZpc@}aH{IalBb@mvAiSwyC[{Pb@}T`NouCI{tA`KamEyVu{D}Ngh@k@yIoAom@p@eV}K}oC\\qF~J{e@`@}Nq_@i_DoAkPm@iMXunAqE{mASi[cDqIoNkMsGsU_VmvB{f@mwC_Ku`@cCcPkfA{eDySkiAeD}u@eNmv@AmQoRijCHiElNeiA|Lkv@dDmgApAuLda@c~BpLwSvEsExvDwlB|W{b@bWif@hLa\\~Am@hQ|BtA{Pv@gCdU{Z|VoYjgApIxgBlQ~]rGj^pMxInF~_Atx@tPlB`uKy_CxCqBh^kf@rMqk@nFeLjFcF`HuBjt@_Ftr@gMvgC{Hx_B~}@jY|@p|@}Y`hArAp_@qgArO~XqDlEs@cBuAI"}],"文":["每天都能走，一年四季都行。坐 9:00 的飞机，约 11:00 到汽车站，傍晚到卡拉科尔，全程约 11 小时，不用在比什凯克过夜。下午才飞到的，坐夜班大巴，或在比什凯克住一晚。"]},{"题":"直飞卡拉科尔（每周约 2 班）","源":["bookit-oss","bookit-ikg"],"步":[{"从":"奥什市区","到":"奥什机场","从点":[40.5173,72.805],"到点":[40.6081,72.7864],"车":"小巴或打车","时":"约 25 分钟","价":"打车 200–300 索姆（2025 年）","文":"坐 107 或 142 路小巴，或者打车。起飞前 1.5 小时到机场。","源":["cv-osh"],"里":12.4,"估":0.21,"铺":12.2,"土":0.2,"线":"cqhvFgxj{Lwh@ld@aL|Hu~@tO{FhCcLp@}NdHmOp[af@rk@eCrDmC|IyJ`Nsf@ba@eH~CiCiBm[m_Ak@_VyAyByGCozBp_@aEdAs]pRchAyy@mAeBBiEaBrD"},{"干":"奥什–卡拉科尔飞机","注":"2026 年 12 月的时刻表是周五、周日 12:40 起飞、13:50 到（个别周日改时间），2027 年 1 月底的票最低 5,300 索姆。夏天的时刻没查到。"},{"从":"卡拉科尔机场","到":"卡拉科尔市区","从点":[42.5026,78.4102],"到点":[42.4918,78.3859],"车":"打车","时":"约 10 分钟","价":"没查到机场的价；从汽车站进城 100 索姆起（2025 年）","文":"机场就在城北，离汽车站约 2 公里。没查到机场小巴，用 Yandex Go 叫车。","源":["dk-bus"],"里":2.9,"估":0.07,"铺":2.6,"土":0.4,"线":"cilbGepq}MjAwAzAlDu@~@rExJ~eAthBcSzWjD|G`AoA"}],"文":["日子对得上就是最快的，门到门约 4 小时。回程的时刻表是周五、周日 10:40 起飞、11:50 到奥什。"]},{"题":"不坐飞机：走新路，要两天","源":["cv-naryn","mw-300"],"步":[{"从":"奥什市区","到":"奥什新汽车站","从点":[40.5173,72.805],"到点":[40.562,72.7708],"车":"打车","时":"约 20 分钟","价":"没查到固定价，用叫车软件看价","文":"告诉司机去“Новый автовокзал”（新汽车站），不是桥下的老汽车站。","源":["va-osh"],"里":6.0,"估":0.1,"铺":5.9,"土":0.1,"线":"cqhvFgxj{Lwh@ld@aL|Hu~@tO{FhCcLp@}NdHmOp[af@rk@eCrDmC|IyJ`Nik@ld@o@uC"},{"干":"奥什–马纳斯","注":"坐早上第一班，才赶得上去卡扎尔曼的车。"},{"干":"马纳斯–卡扎尔曼","注":"当晚住卡扎尔曼（Казарман）的客栈，顺便请客栈订第二天的车。"},{"干":"卡扎尔曼–科奇科尔"},{"从":"科奇科尔","到":"巴雷克奇","从点":[42.2132,75.7541],"到点":[42.4571,76.1962],"车":"小巴","时":"约 1 小时","价":"没查到单独的价，上车前问清","文":"科奇科尔车站常有车去巴雷克奇（Балыкчы），坐满就走。","源":["mw-582"],"里":60,"估":0.89,"铺":60.2,"土":0.0,"线":"yws`GkwjmMcKbDgBuLoz@ytCoYsqAiz@u{Ck\\sdAyi@}o@qwAs{AcPaGo`AgH{PgIuKiNiSoa@yQgJaN{MyJ_MeKkSqJ_KgHoBoJaGyNiWkMgH{D{LiAeWkEkUMwFhFeO|CuZbBeG~g@oiAr@_ImBet@bXoaAPwGqCga@H{G~WqlBeK}jAcBsuBaKapElOqkDvc@_iDEgOyF_{@iAkIuCqIaQiSsLwCs}B}Lkd@zEeOjEcKfGewA`kA}b@rk@iQ|Zeq@fcB_GvGsF@wDeDcP{UeNwWyMwd@}Ds]gGuPuDmFqJ}E}CmDsYos@}OoYmFqE}HsCif@uFm}@qE_IcBaGaEuW_W_cH{~I}@}BEiDdJ_w@s_@oxCqAX"},{"从":"巴雷克奇","到":"卡拉科尔汽车站","从点":[42.4571,76.1962],"到点":[42.505,78.393],"车":"小巴 300 路","时":"约 3 小时","价":"400 索姆（2026 年 6 月）","文":"巴雷克奇汽车站换 300 路，走北岸。夏天约 20 分钟一班，末班约 17:00。","源":["mw-300","mw-582"],"里":217,"估":3.2,"铺":216.7,"土":0.1,"线":"kkcbGm~`pMpAYwFca@gyD{uNoBqOq]qyEWeLjDa_F`V{xC~BcjB{HcxAcI}g@gFatAkbAgfG_]w_AmQcuCm\\{bDtCctEc@cLaL}w@mMaj@oEiMkyA}|BoHwFgh@sUy_@{Wk[kUwIaOws@_mCwR_rAoTuoAuj@mzB{x@efHiQah@_Yml@sBgIs_@otEhG_|BzA}uDwI{~Eg`@aeC{Bqe@qLcnAiIqsAm\\{pCqK{p@}RobAcSixAow@qzBwNei@{_@iwCmHixBwDkb@mLs`@uBaP}GkP}XobA{Ga\\uF{NhEonAAacCcCg`AnAiYp@ax@yYwmEcMkaAmLi`Cs]mnEcOin@gAsOLaW}Ic`@sB{r@~D_cASeGqCyS}B{HyJ_TqJwO{IkYqGih@_Ho\\sCkr@sGsj@kLki@cSmc@y\\axAqAoPdA{`@gCkh@iKojAya@q~Di[ukB_o@c~BsR{x@y@uGmBik@{PmYsCyH|AswCuByiDoEsi@cEupAkNsjBqB{h@w|@wyPwG_~Ck@yEaMeb@qAkI|AymHoQswHAkZpc@}aH{IalBb@mvAiSwyC[{Pb@}T`NouCI{tA`KamEyVu{D}Ngh@k@yIoAom@p@eV}K}oC\\qF~J{e@`@}Nq_@i_DoAkPm@iMXunAqE{mASi[cDqIoNkMsGsU_VmvB{f@mwC_Ku`@cCcPkfA{eDySkiAeD}u@eNmv@AmQoRijCHiElNeiA|Lkv@dDmgApAuLda@c~BpLwSvEsExvDwlB|W{b@bWif@hLa\\~Am@hQ|BtA{Pv@gCdU{Z|VoYjgApIxgBlQ~]rGj^pMxInF~_Atx@tPlB`uKy_CxCqBh^kf@rMqk@nFeLjFcF`HuBjt@_Ftr@gMvgC{Hx_B~}@jY|@p|@}Y`hArAp_@qgArO~XqDlEs@cBuAI"}],"文":["只在新路放行的季节能走（2026 年是 6 月到 11 月）。第一天到卡扎尔曼住下，第二天傍晚到卡拉科尔。车票合计约 3,100–3,400 索姆，不算科奇科尔到巴雷克奇那一小段。卡扎尔曼的车很少，要请客栈提前订座。"]},{"题":"回程想坐塔姆奇的飞机","源":["24kg-tamchy","mw-300"],"文":["2026 年夏天是周一、三、五上午飞，具体几点没查到。卡拉科尔的 300 路早上 8:00 才开，到机场要 3 小时，多半赶不上。要坐这班，前一天先到乔蓬阿塔或塔姆奇村住一晚。"]}],"总":{"去":{"里":189.9,"估":2.9,"土":0.9,"飞":393},"回":{"里":447.2,"估":6.7,"土":0.3,"飞":306}}};
window.路线内容.资料 = {"最新":2026,"核对":"2027-01"};
window.安全等级 = {"级":"乙","叫":"有经验再走","因":"最高 3,913 米；4 天，沿途要自己过夜"};
window.安全警示 = [{"题":"过河处没有桥","重":true,"文":["图上有 2 处过河没有标出桥，也没有查到水有多大：第 29.1、31.5 公里。没有查到，不等于能过。","雪山融水很冷很急，晴天下午和下雨之后，几个小时就能从能过变成过不去。","怎么做：到了先看水，水急、水浑、看不见底，就不要涉水，找桥，等第二天清早水小时再看，或者原路退回。"],"源":["osm","nps-河"]},{"题":"高原反应","重":true,"文":["最高约 3,913 米，过夜最高约 3,655 米。按本页的分法，第 2 天过夜的地方比前一晚高约 1,121 米，超过了建议的 500 米，最好多加一天。","头痛、恶心、没胃口、头晕是早期信号，这时不要再往上走。身体再好也可能得。","这些是要命的信号：休息时也喘、咳嗽、痰里带血；走路摇晃、说话不清、神志糊涂、总想睡。出现任何一个，马上往下走，至少下降 300 米，不要等天亮，也不要让病人自己留下或自己下山。","怎么预防：先在 2,500 米左右住两三晚；到 3,000 米以上，每晚过夜的地方比前一晚高不超过 500 米；头两天不喝酒。预防药先问医生。"],"源":["cdc-高"]},{"题":"出事后救援很慢","重":false,"文":["英国外交部写明：偏远山区手机和卫星电话信号都很有限，医疗条件简单，地形难走时救援人员可能到不了。山地救援队是志愿者，装备有限。","怎么做：不要一个人走。带能发求救信号的卫星通讯设备；买包括徒步海拔、山区救援和直升机的保险；把路线、同伴和最晚回来的时间告诉住处，说好过了时间就报警。","求救电话：112；山地救援 24 小时 +996 312 651 404。"],"源":["fcdo-山"]}];
