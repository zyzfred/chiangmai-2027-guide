/* ==========================================================================
   Chiang Mai 2027 Family Travel Data (2027.01.30 - 2027.02.07 · 9 Days 8 Nights)
   CONFIRMED Bookings Integrated (Privacy-Safe for Public GitHub Pages):
   - Outbound Flight: Jan 30 (Sat) Beijing 17:45 -> Chiang Mai (CNX) 21:50 (23kg checked + 5kg carry-on)
   - Return Flight:   Feb 7  (Sun) Chiang Mai (CNX) 23:05 -> Beijing 04:20+1 (23kg checked + 5kg carry-on)
   - Stay 1 (5 Nights, Jan 30 15:00 - Feb 4 12:00): Siora House, Nong Pa Khrang (East), ¥5,307.55 paid
   - Stay 2 (3 Nights, Feb 4  15:00 - Feb 7 11:00): Charming 3-Bedroom House Near Nimman & Suan Dok (West), ¥3,296.58 paid
   ========================================================================== */

window.CM_DATA = (() => {
  const TRIP_FLIGHTS = {
    outbound: {
      date: "2027年1月30日（周六）",
      route: "北京 → 清迈（CNX）",
      time: "17:45 – 21:50",
      baggage: "托运 1×23KG · 手提 1×5KG",
      note: "21:50 夜间落地，建议提前预约7座商务车举牌接机；提前通过 Airbnb 联系房东 Soraya 确认约 23:00 深夜入住方式。"
    },
    inbound: {
      date: "2027年2月7日（周日）",
      route: "清迈（CNX）→ 北京",
      time: "23:05 – 04:20(+1天)",
      baggage: "托运 1×23KG · 手提 1×5KG",
      note: "民宿 11:00 退房至 20:30 去机场有 9.5 小时空档，已规划「机场旁午休房 / 2小时高端SPA + 尚泰购物中心寄存行李&热晚饭」零疲惫方案。"
    }
  };

  // 2027 Chiang Mai Flower Festival Grand Parade Real Route (Sat, Feb 6, 2027)
  const FLOWER_PARADE_ROUTE = [
    [18.78885, 99.00440], // East approach to Nawarat Bridge (Staging area)
    [18.78870, 99.00200], // Nawarat Bridge (Official Start ~07:30-08:00)
    [18.78835, 98.99850], // Tha Phae Road East
    [18.78790, 98.99560], // Tha Phae Road Mid
    [18.78757, 98.99342], // Tha Phae Gate (Landmark - Very Crowded)
    [18.78450, 98.99330], // Kotchasarn / Moon Muang East Moat
    [18.78135, 98.99320], // SE Moat Corner (Jaeng Katam)
    [18.78142, 98.98850], // Chiang Mai Gate (South Moat)
    [18.78155, 98.98380], // Bumrung Buri Road
    [18.78168, 98.97945], // SW Moat Corner
    [18.78229, 98.97927]  // Nong Buak Hard Public Park (Grand Finale & Float Display)
  ];

  const PARADE_VIEWING_SPOTS = [
    {
      name: "⭐ 起点观礼位：那瓦拉大桥西端 & 塔佩路东段",
      lat: 18.78855,
      lng: 99.00050,
      tip: "07:20前从宁曼走北侧外环绕行抵达，可趁花车出发前近距离合影、坐咖啡馆看启程，09:45前轻松撤离。"
    },
    {
      name: "⚠️ 极拥挤预警：塔佩门广场（建议避开）",
      lat: 18.78757,
      lng: 98.99342,
      tip: "人潮最密、基本无座且暴晒，带腿脚不便的老人不建议在此久站。"
    },
    {
      name: "🌺 离咱们后3晚民宿仅6分钟：农布哈德公园（花车终点&主会场）",
      lat: 18.78229,
      lng: 98.97927,
      tip: "后3晚住 Mubaan Su Thep 离这里超近且不穿过东侧封路区！强烈建议：2月5日除夕上午抢先赏花 + 2月6日傍晚17:30赏停泊花车灯光展！"
    }
  ];

  // Booked Airbnbs + Day 9 Optional Rest Hotel (Privacy-safe: no booking codes / phone / door numbers)
  const HOTELS = {
    airbnb_siora: {
      id: "airbnb_siora",
      stage: 1,
      recommended: true,
      isBookedDefault: true,
      name: "Siora House（已预订 · 前5晚独栋大宅）",
      shortName: "Siora House",
      en: "Siora House · Nong Pa Khrang, Chiang Mai 50000",
      grabAddress: "Siora House, Nong Pa Khrang, Mueang Chiang Mai 50000",
      area: "清迈东岸 · 农帕康区（近尚泰百货、湄平河东岸、曼谷医院）",
      lat: 18.79050,
      lng: 99.02670,
      totalPaid: 5307.55,
      pricePerRoom: 531, // per 2-person share / night approx (¥5307.55 / 5 nights = ¥1061.5/night whole house)
      nights: 5,
      dateRange: "1月30日（周六）15:00 入住 – 2月4日（周四）12:00 退房",
      host: "Airbnb 房东 Soraya（订单号与电话请见 Airbnb App）",
      elevator: "整套约400㎡独栋别墅 · 免费停车 · 全套厨房 · 庭院泡池",
      mobilityScore: "🔒 已预订确认",
      mobilityNote: "前5晚大空间住得极舒服！有厨房随时可给老人烧热水、煮粥/清汤面；距清迈曼谷医院仅5分钟车程，安心满分。首晚约23:00抵达，务必提前告知房东。",
      breakfast: "整套自带完整厨房（步行/短车程即达 Central 尚泰 Tops 大超市与 7-11 采买）",
      highlights: "实付 ¥5,307.55（5晚整套，折合仅 ¥1,062/晚！），位于清迈东侧静谧住宅区，去真心市集、瓦洛洛、湄平河畔与尚泰百货都仅 6–12 分钟！",
      tags: ["🔒 已付款 ¥5,307.55", "前5晚（1/30–2/4）", "整栋大宅+厨房", "距曼谷医院5分钟"]
    },
    airbnb_suthep: {
      id: "airbnb_suthep",
      stage: 2,
      recommended: true,
      isBookedDefault: true,
      name: "宁曼 & 松达门温馨3卧独栋（已预订 · 后3晚）",
      shortName: "宁曼松达3卧独栋",
      en: "Charming 3-Bedroom House Near Nimman & Suan Dok",
      grabAddress: "Mubaan Su Thep, Soi Mu Ban Suthep, Suthep, Chiang Mai 50200",
      area: "清迈西侧 · 松达/素贴静谧社区（近宁曼路、艺术村、农布哈德花展）",
      lat: 18.78835,
      lng: 98.95875,
      totalPaid: 3296.58,
      pricePerRoom: 549, // ¥3296.58 / 3 nights = ¥1098.9/night whole house
      nights: 3,
      dateRange: "2月4日（周四）15:00 入住 – 2月7日（周日）11:00 退房",
      host: "Airbnb 房东 Kim（订单号与电话请见 Airbnb App）",
      elevator: "3卧独栋静谧社区 · 免费停车 · 距宁曼/花展主会场仅6分钟",
      mobilityScore: "🔒 已预订确认",
      mobilityNote: "地理位置对后3天（除夕+初一鲜花节+返程）堪称神仙选址！离农布哈德公园鲜花节主会场仅6分钟且完全避开古城东侧封路区；2月7日11:00退房，可提前问房东 Kim 能否付费延退至18:00。",
      breakfast: "宁曼片区 5 分钟内即有扬子江早茶、One Nimman 咖啡馆与本地鲜果超市",
      highlights: "实付 ¥3,296.58（3晚整套，折合仅 ¥1,099/晚！），两段住宿合计仅 ¥8,604.13，比原预算省下 ¥1,400–6,400！",
      tags: ["🔒 已付款 ¥3,296.58", "后3晚（2/4–2/7）", "近宁曼&花展主会场", "避开初一封路区"]
    },
    hotel_day9_rest: {
      id: "hotel_day9_rest",
      stage: 3,
      recommended: true,
      name: "机场旁午后休整钟点/日用房（2月7日可选加订）",
      shortName: "机场旁午休房(可选)",
      en: "Sleep Mai Airport / VC @ Suanpaak (Day-Rest Option)",
      grabAddress: "Sleep Mai Chiang Mai Airport Lifestyle Hotel, Suthep",
      area: "清迈机场旁 · 距尚泰机场购物中心与航站楼仅 4 分钟",
      lat: 18.77120,
      lng: 98.97220,
      totalPaid: 380,
      pricePerRoom: 380,
      nights: 1,
      dateRange: "2月7日（周日）13:30 – 19:30（衔接 23:05 红眼航班）",
      host: "可按需在携程/Agoda 临时加订 1–2 间普通夜房作午休用",
      elevator: "配备电梯 · 免费机场摆渡车 · 距尚泰广场步行/车程3分钟",
      mobilityScore: "★★★★★ 红眼救星",
      mobilityNote: "由于两段 Airbnb 已省出数千元预算，返程日 11:00 退房后若老人下午想脱鞋平躺睡 3 小时、洗热水澡再乘 23:05 航班，花约 ¥350–450 开一间机场旁休整房体验直接拉满！",
      breakfast: "仅作午休淋浴与寄存行李使用",
      highlights: "完美化解「11:00 退房 → 23:05 起飞」9.5小时空档，彻底告别机场干坐疲惫！",
      tags: ["可选加订约¥380", "衔接23:05航班", "可躺平午休+洗澡", "距机场4分钟"]
    }
  };

  // Master Directory of Verified Chiang Mai Venues
  const PLACES = {
    cnx_airport: {
      id: "cnx_airport",
      name: "清迈国际机场（CNX）",
      en: "Chiang Mai International Airport",
      grabAddress: "Chiang Mai International Airport (CNX)",
      cat: "market",
      lat: 18.76667,
      lng: 98.96250,
      mobility: "high",
      mobilityText: "全程无障碍 · 距东岸约18分 / 距西岸约10分",
      desc: "清迈机场体量小巧，国际到达出关取行李约35–45分钟，步行距离短。",
      recommend: "去程 1/30 21:50 落地、返程 2/7 23:05 起飞（托运 1×23KG，手提 1×5KG）；强烈建议提前预约 7 座丰田海狮/阿尔法举牌接送机。",
      seniorTip: "去程深夜落地温度仅约16°C，下飞机前给两位老人穿上轻薄外套；返程红眼航班备好U型颈枕与保暖披肩。"
    },
    central_festival: {
      id: "central_festival",
      name: "Central Chiangmai 尚泰购物中心（东岸大商场）",
      en: "Central Chiangmai (Central Festival)",
      grabAddress: "Central Chiangmai, Superhighway Rd, Nong Pa Khrang",
      cat: "market",
      lat: 18.80740,
      lng: 99.01820,
      mobility: "high",
      mobilityText: "距 Siora House 仅6分钟 · 全室内强冷气电梯",
      desc: "清迈规模最大的现代化综合购物中心，就在前5晚 Siora House 同属的农帕康区！负一层有超大 Tops 精品超市、丰富中泰餐厅与药妆店。",
      recommend: "前5晚住东岸的大福利！买新鲜芒果/山竹、牛奶鸡蛋（回大宅厨房煮早饭）、防蚊液或躲太阳/下雨吹空调的首选据点。",
      seniorTip: "全馆无障碍电梯与舒适休息沙发极多，冷气较足记得带件薄开衫。"
    },
    one_nimman: {
      id: "one_nimman",
      name: "宁曼一号广场",
      en: "One Nimman",
      grabAddress: "One Nimman, Nimmanhaemin Rd, Suthep",
      cat: "market",
      lat: 18.80006,
      lng: 98.96800,
      mobility: "high",
      mobilityText: "距后3晚民宿仅6分钟 · 全平坦红砖广场",
      desc: "清迈最具设计感的欧式红砖文创生活广场，集合香薰伴手礼、咖啡馆、米其林餐厅与冷气休息区。",
      recommend: "后3晚住 Mubaan Su Thep 过来只要 6 分钟！逛 Herb Basics 香薰、喝下午茶、做 Let's Relax 按摩一站搞定。",
      seniorTip: "全平坦无长台阶，大年初一古城封路期间宁曼片区照常畅通无阻。"
    },
    maya_mall: {
      id: "maya_mall",
      name: "MAYA 玛雅购物中心",
      en: "MAYA Lifestyle Shopping Center",
      grabAddress: "MAYA Lifestyle Shopping Center, Huay Kaew Rd",
      cat: "market",
      lat: 18.80240,
      lng: 98.96720,
      mobility: "high",
      mobilityText: "全室内空调 · 电梯齐全 · 避热首选",
      desc: "宁曼路口大型现代商场，地下有 Rimping 精品超市、Boots 药妆店与干净美食广场。",
      recommend: "后3晚住宁曼附近随时补给鲜果、矿泉水与日用品。",
      seniorTip: "室内空调偏冷，带件薄针织衫。"
    },
    lets_relax_nimman: {
      id: "lets_relax_nimman",
      name: "Let's Relax Spa（宁曼一号店）",
      en: "Let's Relax Spa - One Nimman",
      grabAddress: "Let's Relax Spa, One Nimman, Chiang Mai",
      cat: "relax",
      lat: 18.79950,
      lng: 98.96780,
      mobility: "high",
      mobilityText: "商场内有电梯 · 宽大电动躺椅",
      desc: "泰国上市连锁水疗品牌，环境洁净标准化，手法温和可控，完事送温热芒果糯米饭。",
      recommend: "强推老人选【60分钟足底舒缓】或【草药热敷肩颈】，返程日做个2小时全套也非常解乏。",
      seniorTip: "提前告知技师「Soft / Light pressure（轻柔力度）」，避开重压膝盖与腰椎。"
    },
    yangzi_jiang: {
      id: "yangzi_jiang",
      name: "扬子江酒家（宁曼粤菜 · 零辣王牌）",
      en: "Yangzi Jiang Chinese Restaurant",
      grabAddress: "Yangzi Jiang Restaurant, Nimmanhaemin Soi 5",
      cat: "food",
      lat: 18.79815,
      lng: 98.96825,
      mobility: "high",
      mobilityText: "距后3晚民宿仅6分钟 · 室内空调圆桌",
      spiceLevel: "zero",
      foodTags: ["zero-spice", "reunion"],
      pricePerPerson: "¥90–140/人",
      desc: "清迈口碑顶尖的老牌港式粤菜与手工点心酒家，味道清鲜正宗完全零辣！距你们后3晚的宁曼3卧民宿仅 6 分钟车程！",
      elderDish: "清蒸石斑/海鲈鱼、虾饺烧卖点心、港式老火例汤、白灼时蔬、干炒牛河",
      coupleDish: "脆皮烧肉、广式片皮鸭、XO酱炒带子",
      recommend: "2月5日除夕年夜饭或2月7日返程日午茶的头号近距王牌！吃饱 6 分钟直回民宿，老人零奔波。",
      seniorTip: "春节期间极热门，除夕夜圆桌请务必提前 3–4 周预订！"
    },
    ginger_farm_nimman: {
      id: "ginger_farm_nimman",
      name: "Ginger Farm Kitchen（米其林有机泰餐）",
      en: "Ginger Farm Kitchen - One Nimman",
      grabAddress: "Ginger Farm Kitchen, One Nimman, Nimmanhaemin Rd",
      cat: "food",
      lat: 18.79989,
      lng: 98.96755,
      mobility: "high",
      mobilityText: "One Nimman 平层空调 · 距后3晚民宿6分钟",
      spiceLevel: "mild",
      foodTags: ["mild-thai"],
      pricePerPerson: "¥80–120/人",
      desc: "蝉联多年米其林必比登推荐！食材来自自家有机农场，菜品清爽少油，对全桌免辣定制非常熟练。",
      elderDish: "有机脆皮猪五花（配甜酱油）、椰奶嫩鸡清汤（免辣）、蒜蓉清炒有机龙须菜、菠萝炒饭",
      coupleDish: "泰北风味香肠拼盘、蟹肉金丝蛋、青木瓜沙拉（微辣）",
      recommend: "后3晚住西岸最顺路的米其林餐厅，大年初一古城封路时来这里吃午饭畅通无阻！",
      seniorTip: "点菜时直接给店员看工具箱里的「完全不辣」泰语大字卡。"
    },
    jing_jai: {
      id: "jing_jai",
      name: "真心市集（周末有机农夫&文创市集）",
      en: "Jing Jai Market (JJ Market)",
      grabAddress: "Jing Jai Market, Atsadathon Rd, Pa Tan",
      cat: "market",
      lat: 18.80550,
      lng: 98.98870,
      mobility: "high",
      mobilityText: "距 Siora House 约12分钟 · 全平地大树荫多座椅",
      desc: "清迈最受赞誉的高品质周末早市（周六/周日早上热闹），宽敞整洁树荫遮日，完全没有夜市的拥挤燥热！",
      recommend: "Day 2 周日上午 09:00 睡饱后出发正合适！逛棉麻手作、买清甜芒果草莓、树荫下喝鲜椰子水听轻音乐。",
      seniorTip: "全程平地、洗手间干净宽敞，每隔几十步就有长椅和冷气咖啡店可坐歇。"
    },
    kiet_ocha: {
      id: "kiet_ocha",
      name: "奇奥查海南鸡饭（清迈老字号）",
      en: "Kiet Ocha (Kiat Ocha) Hainanese Chicken Rice",
      grabAddress: "Kiet Ocha, 41-43 Intrawarorot Rd, Si Phum",
      cat: "food",
      lat: 18.79150,
      lng: 98.98360,
      mobility: "high",
      mobilityText: "古城平街入口 · 上菜快 · 天然零辣",
      spiceLevel: "zero",
      foodTags: ["zero-spice"],
      pricePerPerson: "¥25–45/人",
      desc: "开店逾半世纪的清迈传奇海南鸡饭，白切嫩鸡软烂好嚼，配清甜冬瓜热汤，完全不辣。",
      elderDish: "白切嫩鸡配香鸡油饭、清甜冬瓜鸡汤、猪肉沙爹串（配花生甜酱）",
      coupleDish: "自调豆瓣姜蓉辣酱蘸鸡、冰泰式奶茶",
      recommend: "逛完古城寺庙或农布哈德花展顺路吃一顿轻负担暖胃简餐。",
      seniorTip: "店内为风扇开放座，11:30前抵达最凉爽；若想吹冷气一键切到 Baan Landai。"
    },
    baan_landai: {
      id: "baan_landai",
      name: "Baan Landai 兰带私房泰菜（米其林推荐）",
      en: "Baan Landai Fine Thai Cuisine",
      grabAddress: "Baan Landai Fine Thai Cuisine, 252/13-14 Prapokklao Rd",
      cat: "food",
      lat: 18.79423,
      lng: 98.98748,
      mobility: "high",
      mobilityText: "雅致空调洋楼 · 座椅舒适 · 需提前订1楼座",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "reunion"],
      pricePerPerson: "¥110–160/人",
      desc: "清迈人气极高的米其林推荐精品泰餐，装潢如典雅兰纳画廊，极擅长为家庭客群定制零辣/微辣。",
      elderDish: "招牌红酒慢炖猪肋排（软烂脱骨不辣）、鲜花春卷、蒜蓉清炒时蔬、清炖鲜虾汤",
      coupleDish: "柚子大虾沙拉（微辣）、蟹肉红咖喱配薄饼、蝶豆花冷饮",
      recommend: "古城双寺日午餐或初一晚宴的头号精致泰餐之选。",
      seniorTip: "务必提前 3–5 天预约「一楼平层座位」，避免上二楼楼梯。"
    },
    baan_kang_wat: {
      id: "baan_kang_wat",
      name: "Baan Kang Wat 艺术村",
      en: "Baan Kang Wat Artisan Village",
      grabAddress: "Baan Kang Wat, 191-197 Moo 5, Suthep",
      cat: "attraction",
      lat: 18.77655,
      lng: 98.94844,
      mobility: "mid",
      mobilityText: "距后3晚民宿仅5分钟 · 村落小巧咖啡座多",
      desc: "素贴山脚下由十余栋原木白墙小屋围合而成的治愈系手作艺术村，绿植参天、陶瓷/织布/茶馆错落有致。",
      recommend: "就在后3晚 Mubaan Su Thep 家门口 5 分钟车程！傍晚16:00光线柔和时坐花园喝茶吃手工冰淇淋极惬意。",
      seniorTip: "每周一闭园（安排在周四/周六完美避开）；老人坐一楼阴凉庭院，夫妻逛二楼木屋小店。"
    },
    makkha_spa: {
      id: "makkha_spa",
      name: "Makkha Health & Spa（古城兰纳馆）",
      en: "Makkha Health & Spa - Ancient House",
      grabAddress: "Makkha Health & Spa (Ancient House), Ratchamanka Rd",
      cat: "relax",
      lat: 18.78629,
      lng: 98.98070,
      mobility: "high",
      mobilityText: "静谧兰纳老宅庭院 · 可预约1楼按摩房",
      desc: "清迈口碑极佳的中高端水疗名馆，古朴柚木庭院与温热草药香薰极度疗愈。",
      recommend: "推荐老人选【90分钟温热草药球敷压 + 精油轻柔舒缓】，活血暖关节超舒服。",
      seniorTip: "预约时务必注明「2位长辈安排一楼房间 + Soft轻力度」。"
    },
    house_by_ginger: {
      id: "house_by_ginger",
      name: "The House by Ginger（米其林复古庭院）",
      en: "The House by Ginger",
      grabAddress: "The House by Ginger, 199 Mun Mueang Rd, Si Phum",
      cat: "food",
      lat: 18.79385,
      lng: 98.99220,
      mobility: "high",
      mobilityText: "平层空调花园洋房 · 复古沙发极舒适",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "river-garden", "reunion"],
      pricePerPerson: "¥110–160/人",
      desc: "米其林多年上榜的清迈高颜值餐厅，彩色丝绸与古董洋房宛如美学博物馆，支持全桌免辣定制。",
      elderDish: "腰果炒嫩鸡、清迈有机烤鸡配糯米、凤梨海鲜炒饭、清炒空心菜、清汤鱼丸粉丝煲",
      coupleDish: "泰北精选小食拼盘、玛莎曼慢炖牛肉咖喱（温润微甜）",
      recommend: "前5晚住东岸过来仅 10 分钟车程，晚上庭院亮灯非常出片！",
      seniorTip: "预订一楼室内空调大厅软沙发座，舒适度满分。"
    },
    wat_phra_singh: {
      id: "wat_phra_singh",
      name: "帕辛寺（清迈最尊贵古寺）",
      en: "Wat Phra Singh Woramahawihan",
      grabAddress: "Wat Phra Singh, Samlarn Rd, Phra Sing",
      cat: "attraction",
      lat: 18.78859,
      lng: 98.98138,
      mobility: "high",
      mobilityText: "全平坦石板院落 · 零长台阶 · 车停门口",
      desc: "建于1345年的兰纳皇家级古寺，金碧辉煌的莱坎佛殿气度非凡，是清迈古城最适合带父母参观的寺庙。",
      recommend: "早上09:00抵达最清凉，只需绕主殿与后方金塔平地慢逛约35分钟。",
      seniorTip: "穿一脚蹬平底鞋方便进殿脱鞋，穿着有袖上衣+过膝长裤/长裙。"
    },
    wat_chedi_luang: {
      id: "wat_chedi_luang",
      name: "契迪龙寺（大佛塔寺）",
      en: "Wat Chedi Luang Woramahawihan",
      grabAddress: "Wat Chedi Luang, 103 Prapokklao Rd, Phra Sing",
      cat: "attraction",
      lat: 18.78694,
      lng: 98.98639,
      mobility: "high",
      mobilityText: "全平地环塔漫步 · 树荫长椅多",
      desc: "清迈古城地标！历经六百年风雨的巨型红砖大佛塔庄严震撼，大象石雕遗迹极具沧桑感。",
      recommend: "从帕辛寺包车过来仅3分钟，沿着大佛塔外围树荫平地慢走半圈即可。",
      seniorTip: "上午11点前结束避晒，随时可在树荫长椅歇脚。"
    },
    tha_phae_gate: {
      id: "tha_phae_gate",
      name: "塔佩门（古城红砖城墙）",
      en: "Tha Phae Gate",
      grabAddress: "Tha Phae Gate, Moon Muang Rd",
      cat: "attraction",
      lat: 18.78757,
      lng: 98.99342,
      mobility: "high",
      mobilityText: "全平坦大广场 · 傍晚打卡15分钟即走",
      desc: "清迈最具代表性的红砖古城门与护城河，适合傍晚柔光拍一张经典全家福合影。",
      recommend: "拍完合影直接在旁边冷气咖啡馆坐歇，绝不在正午暴晒久站。",
      seniorTip: "2月6日周六鲜花节上午此地水泄不通，请错开在平日傍晚来打卡。"
    },
    fah_lanna_spa: {
      id: "fah_lanna_spa",
      name: "Fah Lanna Spa（古城静谧园林馆）",
      en: "Fah Lanna Spa - Old City",
      grabAddress: "Fah Lanna Spa Old City, 57/1 Wiang Kaew Rd",
      cat: "relax",
      lat: 18.79320,
      lng: 98.98750,
      mobility: "high",
      mobilityText: "兰纳水景庭院 · 提供免费专车接送",
      desc: "清迈屡获大奖的老牌园林式水疗馆，小桥流水竹林环绕，提供清迈市区专车接送服务。",
      recommend: "老人推荐【60/90分钟温热草药球+温和足底】，夫妻可体验【兰纳古法敲筋 Tok Sen】。",
      seniorTip: "预约时备注「1楼平层按摩房 + Soft轻柔力度」。"
    },
    doi_suthep: {
      id: "doi_suthep",
      name: "素贴山双龙寺（⭐ 乘缆车免爬台阶）",
      en: "Wat Phra That Doi Suthep (Funicular Cable Car)",
      grabAddress: "Wat Phra That Doi Suthep, Suthep, Mueang Chiang Mai",
      cat: "attraction",
      lat: 18.80520,
      lng: 98.92160,
      mobility: "mid",
      mobilityText: "⭐ 有玻璃斜行缆车免爬306级台阶 · 注意山路晕车",
      desc: "清迈最神圣的山顶金塔寺庙，俯瞰清迈全城！安排在换往西岸民宿当天（或西岸期间）上山最顺路。",
      recommend: "让包车直停【缆车入口 Funicular】，坐玻璃斜行电梯 2 分钟直上金塔平台，完全免爬 306 级台阶！",
      seniorTip: "若两位老人易晕盘山公路，请直接一键切换同在西岸的零山路平地【Plan B：悟孟寺森林禅寺】！"
    },
    wat_umong: {
      id: "wat_umong",
      name: "悟孟寺（森林隧道禅寺 · 零盘山路）",
      en: "Wat Umong Suan Puthatham",
      grabAddress: "Wat Umong, 135 Moo 10, Suthep",
      cat: "attraction",
      lat: 18.78318,
      lng: 98.95131,
      mobility: "high",
      mobilityText: "距后3晚民宿仅4分钟 · 平地森荫零山路",
      desc: "藏在素贴山脚幽静森林中的700年古老禅寺，距咱们后3晚 Mubaan Su Thep 民宿仅 4 分钟车程！凉爽如天然空调。",
      recommend: "林荫下平地漫步禅修隧道、在湖畔喂鱼听禅，如果不想坐盘山路去双龙寺，这里就是绝佳平替！",
      seniorTip: "只走平地隧道与喂鱼湖边即可，不必攀登佛塔高台。"
    },
    ang_kaew: {
      id: "ang_kaew",
      name: "清迈大学静心湖（安娇湖）",
      en: "Ang Kaew Reservoir (CMU)",
      grabAddress: "Ang Kaew Reservoir, Chiang Mai University, Suthep",
      cat: "attraction",
      lat: 18.80661,
      lng: 98.95181,
      mobility: "high",
      mobilityText: "距后3晚民宿仅7分钟 · 湖畔平整步道草坪",
      desc: "清迈大学最美湖泊，以苍翠素贴山为背景，傍晚夕阳倒映湖面美如画卷。",
      recommend: "后3晚住西岸傍晚随时打车 7 分钟过来坐湖畔咖啡亭看落日微风，极其松弛！",
      seniorTip: "让车直停湖畔咖啡亭旁，几乎零步行，带件薄开衫防湖风。"
    },
    chom_cafe: {
      id: "chom_cafe",
      name: "Chom Cafe 绿野仙踪雨林餐厅",
      en: "Chom Cafe & Restaurant",
      grabAddress: "Chom Cafe and Restaurant, 2/13 Moo 2, Somphot Chiang Mai 700 Pi Rd",
      cat: "food",
      lat: 18.74848,
      lng: 98.94551,
      mobility: "high",
      mobilityText: "平层室内空调座 · 出门即仙雾花园",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "river-garden", "cafe"],
      pricePerPerson: "¥75–110/人",
      desc: "苔藓瀑布、锦鲤小溪与定时仙雾花径仿佛爱丽丝梦游仙境，室内为敞亮大玻璃空调厅。",
      elderDish: "清炒鲜虾时蔬、黑椒嫩牛柳、海鲜菠萝炒饭、奶油蘑菇浓汤、芒果冰沙",
      coupleDish: "香兰叶包鸡、冬阴功海鲜汤、蝶豆花拿铁",
      recommend: "Day 6 换房转场西岸途中顺路享用午饭，吃饱刚好 15:00 入住新民宿！",
      seniorTip: "室外石板沾水雾略滑，穿防滑软底鞋，让夫妻搀扶着在平地拍照即可。"
    },
    jia_tong_heng: {
      id: "jia_tong_heng",
      name: "谢桐兴酒楼（百年潮州中泰海鲜 · 米其林）",
      en: "Jia Tong Heng Restaurant (Sri Donchai)",
      grabAddress: "Jia Tong Heng Restaurant, 193/2-3 Sri Donchai Rd",
      cat: "food",
      lat: 18.78167,
      lng: 99.00142,
      mobility: "high",
      mobilityText: "距 Siora House 仅10分钟 · 宽敞空调大圆桌",
      spiceLevel: "zero",
      foodTags: ["zero-spice", "reunion"],
      pricePerPerson: "¥95–150/人",
      desc: "清迈家喻户晓的百年潮汕中泰老字号，荣登米其林推荐！海鲜鲜活、炒菜锅气足、完全契合中国父母胃口。",
      elderDish: "清蒸大鲈鱼（年年有余）、潮州蚝仔煎、蟹肉滑蛋炒饭、上汤豆苗、干贝鱼鳔羹",
      coupleDish: "招牌脆皮烤乳猪、咖喱炒大肉蟹、泰式蒜蓉大头虾",
      recommend: "前5晚住东岸过来仅 10 分钟，也是 2 月 5 日除夕夜最具家乡年味的大圆桌年夜饭王牌！",
      seniorTip: "除夕年夜饭请提前 1 个月预订；店员多会简单中文沟通顺畅。"
    },
    warorot: {
      id: "warorot",
      name: "瓦洛洛市场（龙眼市场 · 东岸顺路淘鲜果）",
      en: "Warorot Market (Kad Luang)",
      grabAddress: "Warorot Market, Wichayanon Rd, Chang Moi",
      cat: "market",
      lat: 18.79031,
      lng: 99.00059,
      mobility: "mid",
      mobilityText: "距 Siora House 仅8分钟 · 只逛一楼平层35分钟",
      desc: "清迈本地人百年老市场，一楼集中了地道便宜的龙眼干、芒果干、草莓干与鲜花巷。",
      recommend: "前5晚住东岸过来只要 8 分钟！上午10点前凉爽时段快买新鲜水果和干货带回大宅吃。",
      seniorTip: "通道略窄无空调，快进快出不超过40分钟，累了门口花市旁咖啡店坐等。"
    },
    woo_cafe: {
      id: "woo_cafe",
      name: "Woo Cafe 河岸花艺画廊餐厅",
      en: "Woo Cafe & Art Gallery",
      grabAddress: "Woo Cafe Art Gallery, 80 Charoen Rat Rd, Wat Ket",
      cat: "food",
      lat: 18.79192,
      lng: 99.00406,
      mobility: "high",
      mobilityText: "距 Siora House 仅7分钟 · 鲜花空调宽敞座",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "river-garden", "cafe"],
      pricePerPerson: "¥80–120/人",
      desc: "湄平河东岸最具艺术气质的鲜花玻璃房餐厅与画廊，离前5晚东岸大宅极近！",
      elderDish: "泰式清汤牛肉/鸡肉河粉、腰果鸡丁盖饭、清炒什锦蔬菜、热桂花乌龙/姜茶",
      coupleDish: "招牌鲜花米沙拉（可不辣）、冰拿铁、百香果芝士蛋糕",
      recommend: "Day 2 逛完真心市集顺路回东岸吃顿优雅早午餐，凉爽养眼又顺路！",
      seniorTip: "一楼即可舒适用餐赏花，无需登楼。"
    },
    deck_one: {
      id: "deck_one",
      name: "Deck One 湄平河景餐厅",
      en: "Deck One - All Day Eatery",
      grabAddress: "Deck One All Day Eatery, 1, 14 Charoen Rat Rd, Wat Ket",
      cat: "food",
      lat: 18.79411,
      lng: 99.00283,
      mobility: "high",
      mobilityText: "距 Siora House 仅8分钟 · 亲水露台+室内冷气厅",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "river-garden", "cafe"],
      pricePerPerson: "¥90–135/人",
      desc: "紧贴湄平河水面的现代河景餐厅，位于河东岸离前5晚 Siora House 非常近！提供中西餐与温和泰餐。",
      elderDish: "清蒸蒜蓉鱼（免辣）、奶油海鲜意面、不辣鲜虾 Pad Thai、鲜嫩烤鸡沙拉",
      coupleDish: "黑松露菌菇披萨、河畔特调饮品、冬阴功汤",
      recommend: "傍晚微风习习看游船驶过，前5晚住东岸最不容错过的慢享河景餐桌。",
      seniorTip: "河边傍晚有微风，备一件薄披肩。"
    },
    royal_park: {
      id: "royal_park",
      name: "拉查帕皇家花园（⭐ 电瓶车游览赏兰花）",
      en: "Royal Park Rajapruek",
      grabAddress: "Royal Park Rajapruek, Mae Hia, Mueang Chiang Mai",
      cat: "attraction",
      lat: 18.75035,
      lng: 98.92388,
      mobility: "high",
      mobilityText: "⭐ 全平地 + 园区观光电瓶车/可租高尔夫球车",
      desc: "2006年世界园艺博览会旧址，2月初正值百花齐放巅峰！宏伟的兰纳皇家金殿（Ho Kham Luang）与恒温兰花馆令人流连忘返。",
      recommend: "入园直接坐【官方随上随下观光电瓶车】或包一辆带司机的【私人高尔夫球车】，几乎零步行畅游百花海！",
      seniorTip: "全清迈最适合腿脚不便长辈的五星级自然景点！安排7座包车走南环路直达不堵车。"
    },
    khao_mao: {
      id: "khao_mao",
      name: "黑森林瀑布餐厅（米其林雨林奇观）",
      en: "Khao Mao - Khao Fang (Imaginary Jungle)",
      grabAddress: "Khao Mao-Khao Fang Restaurant, 181 Moo 7, Nong Kwai, Hang Dong",
      cat: "food",
      lat: 18.73021,
      lng: 98.94388,
      mobility: "high",
      mobilityText: "宽敞平缓木栈道 + 空调水景包厢",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "river-garden", "reunion"],
      pricePerPerson: "¥85–130/人",
      desc: "清迈传奇级米其林推荐雨林瀑布餐厅！距拉查帕皇家花园仅 8 分钟车程，瀑布古树环绕。",
      elderDish: "椰青焗鲜海鲜（浓香微甜零辣）、菠萝海鲜炒饭、油炸鲈鱼配甜鱼露、清炖豆腐肉末汤",
      coupleDish: "泰北炭烤猪颈肉、青柠烤鱼、酸辣海鲜粉丝",
      recommend: "逛完皇家花园顺路吃午宴，长辈一定会赞不绝口并拍满九宫格！",
      seniorTip: "提前预约靠水景或空调室内座，11:45前到最从容。"
    },
    night_safari: {
      id: "night_safari",
      name: "清迈夜间动物园（⭐ 全程敞篷电瓶车）",
      en: "Chiang Mai Night Safari",
      grabAddress: "Chiang Mai Night Safari, 33 Moo 12, Nong Kwai, Hang Dong",
      cat: "attraction",
      lat: 18.74222,
      lng: 98.91722,
      mobility: "high",
      mobilityText: "⭐ 坐游览电瓶车免暴走 · 车上亲手喂长颈鹿",
      desc: "亚洲少见的沉浸式夜间野生动物园！全程坐敞篷观光电瓶车穿越食草区与猛兽区，完全免走路。",
      recommend: "买篮胡萝卜，坐南线电瓶车时温和的长颈鹿和斑马会把头伸进车窗吃食，老少同乐超治愈！",
      seniorTip: "跳过环湖步行道，只坐【南线+北线】两趟电瓶车约1.5小时；晚风凉务必穿外套。"
    },
    river_cruise: {
      id: "river_cruise",
      name: "湄平河木船悠闲游船",
      en: "Mae Ping River Cruise (Wat Chaimongkol Pier)",
      grabAddress: "Mae Ping River Cruise, Wat Chaimongkol, Charoen Prathet Rd",
      cat: "relax",
      lat: 18.78139,
      lng: 99.00211,
      mobility: "mid",
      mobilityText: "距 Siora House 约10分钟 · 全程静坐吹风",
      desc: "乘传统木船顺湄平河缓缓漂流，看两岸柚木老宅与果园，中途品尝当季水果与香茅茶。",
      recommend: "前5晚住东岸最惬意的下午慢体验，零步行不耗体力。",
      seniorTip: "上下船登船板时一左一右搀扶稳当即可。"
    },
    nong_buak_hard: {
      id: "nong_buak_hard",
      name: "农布哈德公园（🌺 2027清迈鲜花节主会场）",
      en: "Nong Buak Hard Public Park (Flower Festival Venue)",
      grabAddress: "Nong Buak Hard Public Park, Arak Rd, Phra Sing",
      cat: "attraction",
      lat: 18.78229,
      lng: 98.97927,
      mobility: "high",
      mobilityText: "⭐ 距后3晚民宿仅6分钟 · 全平坦花海公园",
      festival: true,
      desc: "清迈鲜花节主会场！万盆兰花、郁金香、大马士革玫瑰、园艺竞赛与全部大型鲜花花车汇聚于此（免费入园）。",
      recommend: "住西岸 Mubaan Su Thep 的超大红利：距公园仅6分钟且不穿过封路区！2/5除夕上午抢先错峰赏花 + 2/6初一傍晚17:30赏灯光花车静态展！",
      seniorTip: "全平地座椅多，避开2/6周六上午10:30–14:30高峰时段体验最完美。"
    },
    nawarat_bridge: {
      id: "nawarat_bridge",
      name: "那瓦拉大桥 & 塔佩路东段（🌺 鲜花节花车起点）",
      en: "Nawarat Bridge — Flower Festival Parade Start",
      grabAddress: "Nawarat Bridge, Tha Phae Rd, Chiang Mai",
      cat: "attraction",
      lat: 18.78870,
      lng: 99.00200,
      mobility: "high",
      mobilityText: "⭐ 坐着看花车不挤人 · 走外环北绕抵达",
      festival: true,
      desc: "2027年2月6日（大年初一）清迈鲜花节盛大花车巡游官方发车起点！几十辆数万朵真花扎成的花车与盛装方阵由此启程。",
      recommend: "07:10从西岸民宿乘车沿北侧外环（绕开古城封路）抵达桥东侧，先近距离拍静止花车再坐咖啡馆看巡游，09:45前潇洒撤回！",
      seniorTip: "若不想早起，可直接在日程里一键切为【Plan B：睡到自然醒，傍晚6分钟去农布哈德公园看静止灯光花车】！"
    },
    service_1921: {
      id: "service_1921",
      name: "The Service 1921（安纳塔拉百年洋楼 · 粤泰私宴）",
      en: "The Service 1921 Restaurant & Bar (Anantara)",
      grabAddress: "Anantara Chiang Mai Resort, 123 Charoen Prathet Rd",
      cat: "food",
      lat: 18.78160,
      lng: 99.00371,
      mobility: "high",
      mobilityText: "五星级无障碍服务 · 临河百年领事馆洋楼",
      spiceLevel: "mild",
      foodTags: ["zero-spice", "mild-thai", "river-garden", "reunion"],
      pricePerPerson: "¥220–350/人",
      desc: "前身为百年英国领事馆的传奇柚木洋楼，坐落于湄平河畔！主打亚洲高端融合菜（粤菜、川菜、越南菜与精致泰菜同桌点齐）。",
      elderDish: "广式清蒸海鱼、虫草花老火鸡汤、蟹肉炒饭、清炒有机芦笋",
      coupleDish: "北京烤鸭/泰北香料烤肉、领事馆特调饮品",
      recommend: "因为两段住宿省出数千元预算，把一部分预算用来升级除夕夜的百年洋楼河畔私宴超值！",
      seniorTip: "务必提前1个月预约一楼临河阳台席或包间，免爬楼梯。"
    },
    good_view: {
      id: "good_view",
      name: "The Good View 湄平河景餐厅",
      en: "The Good View Bar & Restaurant",
      grabAddress: "The Good View Bar & Restaurant, 13 Charoen Rat Rd",
      cat: "food",
      lat: 18.79040,
      lng: 99.00370,
      mobility: "high",
      mobilityText: "距 Siora House 仅8分钟 · 平层临河木栈台",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "river-garden"],
      pricePerPerson: "¥75–115/人",
      desc: "清迈三十年河畔老牌地标餐厅，紧邻湄平河东岸，17:30–19:30柔和灯火与轻民谣氛围极佳。",
      elderDish: "姜丝清蒸河鱼、菠萝海鲜炒饭、腰果炒鸡丁、蒜蓉炒空心菜",
      coupleDish: "德国脆皮猪肘（招牌）、泰式烤海鲜拼盘",
      recommend: "前5晚住东岸随时过来吃顿悠闲河风晚餐，建议17:30早到选安静临河座。",
      seniorTip: "19:30后乐队声音会变大，建议早吃早回。"
    },
    riverside_bar: {
      id: "riverside_bar",
      name: "The Riverside 湄平河畔老牌餐厅",
      en: "The Riverside Bar & Restaurant",
      grabAddress: "The Riverside Bar & Restaurant, 9-11 Charoen Rat Rd",
      cat: "food",
      lat: 18.79020,
      lng: 99.00430,
      mobility: "high",
      mobilityText: "距 Siora House 仅8分钟 · 平层临河露台",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "river-garden"],
      pricePerPerson: "¥70–110/人",
      desc: "与 Good View 相邻的经典河畔餐厅，开阔亲水露台，中西泰菜式丰富老少咸宜。",
      elderDish: "清炒鲜虾蔬菜、不辣泰式炒河粉、烤鸡配土豆泥、鲜椰子水",
      coupleDish: "黄咖喱蟹、炭烤沙爹拼盘",
      recommend: "Good View 满位时的隔壁无缝平替。",
      seniorTip: "傍晚17:30–19:00最凉爽安静。"
    },
    wat_sri_suphan: {
      id: "wat_sri_suphan",
      name: "清迈银庙（外观打卡 · 工艺体验）",
      en: "Wat Sri Suphan (Silver Temple)",
      grabAddress: "Wat Sri Suphan, 100 Wua Lai Rd, Hai Ya",
      cat: "attraction",
      lat: 18.77865,
      lng: 98.98335,
      mobility: "high",
      mobilityText: "全平地小巧院落 · 参观20分钟不累脚",
      desc: "通体手工锤打雕琢而成的世界罕见银色佛殿，在斜阳下闪烁璀璨银辉。",
      recommend: "下午16:30斜阳时段参观外观20分钟即可。",
      seniorTip: "传统习俗规定女性不可进入主银殿内部，院外平地绕殿赏雕已足够惊艳。"
    },
    central_airport: {
      id: "central_airport",
      name: "尚泰清迈机场购物中心（含 AIRPORTELs 行李寄存）",
      en: "Central Chiang Mai Airport",
      grabAddress: "Central Chiang Mai Airport, 2 Mahidol Rd",
      cat: "market",
      lat: 18.76924,
      lng: 98.97572,
      mobility: "high",
      mobilityText: "全室内空调电梯 · 距机场仅5分钟 · 1楼可存大箱子",
      desc: "2月7日深夜返程（23:05起飞）的完美终极中转站！1楼有专业 AIRPORTELs 行李寄存处（约150泰铢/件），负一层 Tops 超市与泰北室内市集冷气充足。",
      recommend: "傍晚18:00–20:15 在这里吹空调一站买齐芒果干/榴莲干/青草膏/手标泰茶，吃完热腾腾告别晚饭，5分钟直达清迈机场值机！",
      seniorTip: "商场内座椅与整洁洗手间极多，带老人候机零焦虑。"
    },
    sleep_mai_airport: {
      id: "sleep_mai_airport",
      name: "机场旁午后休整房（Sleep Mai / VC @ Suanpaak）",
      en: "Airport Day-Rest Hotel (Near Central Airport)",
      grabAddress: "Sleep Mai Chiang Mai Airport Lifestyle Hotel, Chiang Mai",
      cat: "relax",
      lat: 18.77120,
      lng: 98.97220,
      mobility: "high",
      mobilityText: "⭐ 红眼航班老人救星 · 有电梯 · 距机场4分钟",
      desc: "专门为解决【2月7日 11:00 退房 → 23:05 深夜航班】的 9.5 小时空档而设！花约 ¥350–450 临时加订一间机场旁现代酒店作午休室。",
      recommend: "下午 14:00–18:00 让两位老人脱鞋在床上踏实睡足 3 小时、洗个热水澡换上宽松乘机服，精神饱满迎战 23:05 夜航！",
      seniorTip: "也可以在入住时先礼貌询问后3晚房东 Kim 能否加半天房费延迟退房到 19:00，若可以连搬行李都省了！"
    }
  };

  // Re-Architected 9-Day Dynamic Itinerary Around Confirmed Flights & East(5N)->West(3N) Airbnbs
  const DAYS = [
    {
      day: 1,
      date: "1月30日",
      weekday: "周六",
      lunar: "腊月廿三",
      shortTag: "晚间抵达",
      hotelStage: 1,
      title: "✈️ 北京直飞清迈（21:50落地）· 专车直奔东岸大宅安睡",
      summary: "航班 17:45 北京起飞、21:50 落地清迈（CNX），不安排任何游玩！提前预约 7 座商务车举牌接机，顺路 7-11 备好饮用水与明早简餐，约 23:00 直接入住东岸 400㎡ 独栋 Siora House 洗漱安睡。",
      tips: "🔒 今日已确定节点：17:45–21:50 航班 + 前5晚 Siora House 入住。出行前3天请务必在 Airbnb 给房东 Soraya 发消息告知「航班 21:50 落地，预计 23:00 抵达办理入住」。",
      slots: [
        {
          id: "d1_s1",
          time: "17:45–21:50",
          period: "去程航班",
          defaultOpt: "opt_d1_flight",
          options: [
            {
              id: "opt_d1_flight",
              placeId: "cnx_airport",
              label: "🔒 已确定航班",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "北京 17:45 → 21:50 落地清迈国际机场（CNX）",
              reason: "托运 1×23KG / 手提 1×5KG；预约7座商务车出口举牌接机，车程约18分钟直达东岸民宿",
              overrideDesc: "去程航班已敲定：北京 17:45 起飞，21:50 抵达清迈国际机场（CNX）。出关取行李约 22:35，切勿现场找双条车，提前订好7座专车平稳送达。"
            }
          ]
        },
        {
          id: "d1_s2",
          time: "22:45–23:15",
          period: "深夜入住",
          defaultOpt: "opt_d1_checkin",
          options: [
            {
              id: "opt_d1_checkin",
              placeId: "HOTEL_STAGE_1",
              label: "🔒 已预订入住",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "入住 Siora House 独栋大宅（顺路7-11买水/牛奶）",
              reason: "前5晚（1/30–2/4）已付款 ¥5,307.55；大宅配全套厨房，让司机顺路停一下7-11买明早热牛奶、面包与大瓶饮用水",
              overrideDesc: "约 23:00 抵达东岸农帕康区 Siora House 独栋大宅（房东 Soraya）。直接分配好房间，烧壶热水喝口温水早早安睡，明早睡到自然醒！"
            }
          ]
        }
      ]
    },
    {
      day: 2,
      date: "1月31日",
      weekday: "周日",
      lunar: "腊月廿四",
      shortTag: "真心市集",
      hotelStage: 1,
      title: "周日自然醒 · 真心市集慢逛、河岸花艺午餐与潮州海鲜",
      summary: "昨夜 23 点才睡，今早 09:00 从容出门！全部行程都在东岸 12 分钟生活圈内：逛树荫满满的周末真心市集、吃湄平河东岸花艺轻餐、大宅午休后品尝百年潮州海鲜谢桐兴。",
      tips: "💡 东岸大宅优势：今天所有点离 Siora House 都只要 6–12 分钟！回大宅午休顺便在厨房切点早上买的新鲜芒果草莓，全天零奔波。",
      slots: [
        {
          id: "d2_s1",
          time: "09:00–11:15",
          period: "上午亮点",
          defaultOpt: "opt_jingjai",
          options: [
            {
              id: "opt_jingjai",
              placeId: "jing_jai",
              label: "周末限定必去",
              modes: ["standard", "mild"],
              title: "真心市集 Jing Jai Market（距大宅仅12分钟）",
              reason: "全平地大树荫、超多长椅与冷气咖啡馆，逛有机水果手作，老人完全不累脚"
            },
            {
              id: "opt_central_d2",
              placeId: "central_festival",
              label: "极省力/全空调",
              modes: ["easy", "indoor"],
              title: "睡到10点 → 尚泰购物中心 Central Chiangmai（距大宅6分钟）",
              reason: "若昨晚飞累了不想晒太阳，6分钟直达东岸最大空调商场逛 Tops 超市补给食材+喝早茶"
            }
          ]
        },
        {
          id: "d2_s2",
          time: "11:45–13:15",
          period: "东岸清淡午餐",
          defaultOpt: "opt_woo_d2",
          options: [
            {
              id: "opt_woo_d2",
              placeId: "woo_cafe",
              label: "顺路高颜值",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "Woo Cafe 河岸花艺画廊餐厅（回民宿顺路仅7分钟）",
              reason: "满室鲜花冷气充足，清汤牛肉河粉、腰果鸡丁配热茶轻盈舒服"
            },
            {
              id: "opt_deckone_d2",
              placeId: "deck_one",
              label: "临河观景餐",
              modes: [],
              title: "Deck One 湄平河景餐厅（中西泰融合）",
              reason: "紧贴河水面，可点免辣清蒸鱼与鲜虾炒河粉"
            }
          ]
        },
        {
          id: "d2_s3",
          time: "13:30–16:45",
          period: "大宅午休放空",
          defaultOpt: "opt_rest_d2",
          options: [
            {
              id: "opt_rest_d2",
              placeId: "HOTEL_STAGE_1",
              label: "康养必备午休",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "回 Siora House 400㎡ 独栋大宅午睡 + 客厅品茶吃鲜果",
              reason: "避开清迈最热的午后时段，让两位老人彻底恢复航班疲劳"
            }
          ]
        },
        {
          id: "d2_s4",
          time: "17:45–19:30",
          period: "零辣暖胃晚餐",
          defaultOpt: "opt_jth_d2",
          options: [
            {
              id: "opt_jth_d2",
              placeId: "jia_tong_heng",
              label: "老人首选·中餐海鲜",
              modes: ["standard", "mild", "easy", "indoor"],
              title: "谢桐兴酒楼（距大宅10分钟 · 米其林百年潮州海鲜）",
              reason: "清蒸大鲈鱼、蚝仔煎、上汤豆苗、干贝羹，落地第一顿正餐彻底安抚中国胃！"
            },
            {
              id: "opt_goodview_d2",
              placeId: "good_view",
              label: "河畔落日晚餐",
              modes: [],
              title: "The Good View 湄平河畔餐厅（距大宅8分钟）",
              reason: "傍晚17:30吹河风看落日，清蒸河鱼配菠萝炒饭氛围极佳"
            }
          ]
        }
      ]
    },
    {
      day: 3,
      date: "2月1日",
      weekday: "周一",
      lunar: "腊月廿五",
      shortTag: "古城双寺",
      hotelStage: 1,
      title: "兰纳古韵轻漫游 · 帕辛寺、契迪龙寺与园林草药 SPA",
      summary: "精选古城最经典且全平地无长台阶的两座名寺，车停大殿侧门轻松祈福；中午米其林私房泰餐，下午安排高口碑园林 SPA，晚上在复古花园洋房用餐后 10 分钟直回东岸大宅。",
      tips: "💡 进寺贴士：穿一脚蹬软底平底鞋（入殿脱鞋免弯腰系鞋带）、过膝长裤/长裙与有袖上衣。古城内车程短，用 Grab 6座车或包车点对点最轻松。",
      slots: [
        {
          id: "d3_s1",
          time: "09:00–10:15",
          period: "上午第一站",
          defaultOpt: "opt_phrasingh",
          options: [
            {
              id: "opt_phrasingh",
              placeId: "wat_phra_singh",
              label: "古城必看·全平地",
              modes: ["standard", "easy", "mild"],
              title: "帕辛寺 Wat Phra Singh（兰纳金殿祈福）",
              reason: "全平石板院落无长台阶，清晨清凉人少，车停侧门步数极少"
            },
            {
              id: "opt_fah_am",
              placeId: "fah_lanna_spa",
              label: "全室内疗愈",
              modes: ["indoor"],
              title: "睡懒觉 → 直接预约 Fah Lanna 园林 SPA",
              reason: "若遇阴雨或老人腿酸，直接享受免费专车接送的竹林水疗"
            }
          ]
        },
        {
          id: "d3_s2",
          time: "10:25–11:20",
          period: "上午第二站",
          defaultOpt: "opt_chediluang",
          options: [
            {
              id: "opt_chediluang",
              placeId: "wat_chedi_luang",
              label: "顺路3分钟车程",
              modes: ["standard", "mild"],
              title: "契迪龙寺（仰望六百年沧桑大佛塔）",
              reason: "全平地环塔树荫多长椅足，慢慢绕半圈拍照不走回头路"
            },
            {
              id: "opt_thaphae_d3",
              placeId: "tha_phae_gate",
              label: "轻松拍合影",
              modes: ["easy"],
              title: "跳过第二座寺 → 塔佩门合影+冷气咖啡馆坐歇",
              reason: "减少步行，去地标红砖城墙拍全家福即坐下歇脚"
            },
            {
              id: "opt_central_d3",
              placeId: "central_festival",
              label: "回东岸吹空调",
              modes: ["indoor"],
              title: "尚泰东岸购物中心室内闲逛",
              reason: "全冷气避热"
            }
          ]
        },
        {
          id: "d3_s3",
          time: "11:45–13:15",
          period: "米其林午餐",
          defaultOpt: "opt_baanlandai_d3",
          options: [
            {
              id: "opt_baanlandai_d3",
              placeId: "baan_landai",
              label: "推荐精致泰餐",
              modes: ["standard", "easy", "indoor"],
              title: "Baan Landai 兰带私房泰菜（提前订一楼座）",
              reason: "距契迪龙寺5分钟，空调典雅，红酒慢炖猪肋排软烂零辣老人超爱"
            },
            {
              id: "opt_kiet_d3",
              placeId: "kiet_ocha",
              label: "超清淡简餐",
              modes: ["mild"],
              title: "奇奥查海南鸡饭（白切嫩鸡+热冬瓜汤）",
              reason: "天然100%零辣，快速吃完早早回大宅午休"
            }
          ]
        },
        {
          id: "d3_s4",
          time: "15:45–17:45",
          period: "午休后SPA",
          defaultOpt: "opt_fahlanna",
          options: [
            {
              id: "opt_fahlanna",
              placeId: "fah_lanna_spa",
              label: "推荐康养",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "回大宅午休后 → Fah Lanna 古城园林 SPA（90分钟）",
              reason: "温热草药球敷压+轻柔足底，彻底舒缓老人关节与疲劳"
            },
            {
              id: "opt_thaphae_pm",
              placeId: "tha_phae_gate",
              label: "柔光拍全家福",
              modes: [],
              title: "傍晚柔光塔佩门合影 + 护城河咖啡茶歇",
              reason: "16:45阳光柔和最出片，15分钟搞定不累脚"
            }
          ]
        },
        {
          id: "d3_s5",
          time: "18:15–19:45",
          period: "复古庭院晚餐",
          defaultOpt: "opt_house_d3",
          options: [
            {
              id: "opt_house_d3",
              placeId: "house_by_ginger",
              label: "推荐米其林",
              modes: ["standard", "easy", "indoor"],
              title: "The House by Ginger（复古花园空调洋房）",
              reason: "腰果鸡丁、凤梨炒饭、清汤鱼丸粉丝煲温和美味，吃完10分钟直回东岸大宅"
            },
            {
              id: "opt_riverside_d3",
              placeId: "riverside_bar",
              label: "河畔轻风晚餐",
              modes: ["mild"],
              title: "The Riverside 湄平河畔老牌餐厅",
              reason: "离 Siora House 仅 8 分钟，微风观河极惬意"
            }
          ]
        }
      ]
    },
    {
      day: 4,
      date: "2月2日",
      weekday: "周二",
      lunar: "腊月廿六",
      shortTag: "皇家花园",
      hotelStage: 1,
      title: "全天7座包车 · 皇家花园电瓶车赏兰、黑森林午宴 & 夜间动物园",
      summary: "全趟最省力也最震撼的自然日！包车走清迈南环快速路避开市区堵车：上午坐观光电瓶车赏百花兰花馆，中午米其林黑森林瀑布大餐，回大宅睡足2小时后傍晚坐电瓶车喂长颈鹿！",
      tips: "💡 包车强烈建议：预约 10 小时丰田海狮/阿尔法商务车（约 ¥500/天），三大目的地全在清迈西南角互距仅 5–8 分钟，走南环回东岸 Siora House 顺畅舒适！",
      slots: [
        {
          id: "d4_s1",
          time: "09:00–11:30",
          period: "上午精华",
          defaultOpt: "opt_royalpark",
          options: [
            {
              id: "opt_royalpark",
              placeId: "royal_park",
              label: "老人满分·电瓶车",
              modes: ["standard", "easy", "mild"],
              title: "拉查帕皇家花园（⭐ 观光电瓶车/私人高尔夫车）",
              reason: "2月初鲜花巅峰！全程坐车赏兰纳皇家金殿与恒温冷气兰花温室，几乎零步行"
            },
            {
              id: "opt_central_d4",
              placeId: "central_festival",
              label: "雨天/纯躺平",
              modes: ["indoor"],
              title: "大宅自然醒 + 尚泰购物中心早茶，直接出发吃黑森林",
              reason: "遇阴雨或想多睡会儿，中午直奔黑森林瀑布餐厅"
            }
          ]
        },
        {
          id: "d4_s2",
          time: "11:50–13:30",
          period: "雨林瀑布午宴",
          defaultOpt: "opt_khaomao",
          options: [
            {
              id: "opt_khaomao",
              placeId: "khao_mao",
              label: "米其林必吃",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "黑森林瀑布餐厅 Khao Mao-Khao Fang",
              reason: "距皇家花园仅8分钟！椰青焗海鲜、菠萝炒饭、清炖豆腐汤零辣又惊艳"
            },
            {
              id: "opt_chom_d4",
              placeId: "chom_cafe",
              label: "同片区备选",
              modes: [],
              title: "Chom Cafe 绿野仙踪雨林餐厅（黑森林满位平替）",
              reason: "同样位于西南片区，仙雾锦鲤花园极美"
            }
          ]
        },
        {
          id: "d4_s3",
          time: "14:00–16:30",
          period: "大宅充电午休",
          defaultOpt: "opt_nap_d4",
          options: [
            {
              id: "opt_nap_d4",
              placeId: "HOTEL_STAGE_1",
              label: "必备午休",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "回 Siora House 吹空调午睡 2 小时",
              reason: "睡足精神再出门，晚上喂长颈鹿才开心不疲惫"
            }
          ]
        },
        {
          id: "d4_s4",
          time: "17:00–19:45",
          period: "傍晚奇遇",
          defaultOpt: "opt_nightsafari",
          options: [
            {
              id: "opt_nightsafari",
              placeId: "night_safari",
              label: "推荐·电瓶车免走",
              modes: ["standard", "mild"],
              title: "清迈夜间动物园（⭐ 只坐南北两线电瓶车喂长颈鹿）",
              reason: "全程坐车不用走路！车窗喂长颈鹿斑马，老人开心得像孩子（记得带薄外套）"
            },
            {
              id: "opt_cruise_d4",
              placeId: "river_cruise",
              label: "不走远·东岸近游",
              modes: ["easy"],
              title: "改为湄平河傍晚木船游船 + Deck One 晚餐",
              reason: "若下午不想再跑西南郊，就在离民宿10分钟的湄平河坐木船看日落"
            },
            {
              id: "opt_home_din_d4",
              placeId: "HOTEL_STAGE_1",
              label: "室内纯康养",
              modes: ["indoor"],
              title: "留 Siora House 自己煮热汤面 / 外卖中餐休闲夜",
              reason: "彻底不出门，大宅客厅追剧泡茶最放松"
            }
          ]
        }
      ]
    },
    {
      day: 5,
      date: "2月3日",
      weekday: "周三",
      lunar: "腊月廿七",
      shortTag: "东岸慢度假",
      hotelStage: 1,
      title: "东岸大宅慢生活日 · 瓦洛洛鲜果、湄平河游船与河畔晚宴",
      summary: "旅程过半，刻意留出最松弛的一天！全在东岸 8–10 分钟内轻松打卡：早起快淘瓦洛洛鲜果干货、大宅厨房享受温馨家常午餐或河景轻食、下午坐湄平河木船吹风，晚上打卡河畔景观大餐。",
      tips: "💡 康养节奏心法：9天旅程在第5天安排一个「半躺平慢生活日」，能保证两位老人后半段（素贴山 + 除夕 + 鲜花节）依然精力充沛！",
      slots: [
        {
          id: "d5_s1",
          time: "09:30–10:45",
          period: "东岸早淘",
          defaultOpt: "opt_warorot_d5",
          options: [
            {
              id: "opt_warorot_d5",
              placeId: "warorot",
              label: "距大宅仅8分钟",
              modes: ["standard", "mild"],
              title: "瓦洛洛市场一楼平层快淘（龙眼干/新鲜草莓芒果）",
              reason: "趁早凉快逛35分钟买齐最新鲜的热带水果带回大宅吃"
            },
            {
              id: "opt_central_d5",
              placeId: "central_festival",
              label: "全空调超市逛街",
              modes: ["easy", "indoor"],
              title: "Central Chiangmai 尚泰百货（距大宅6分钟 · 逛Tops超市）",
              reason: "全室内空调平地，顺便买好做顿家常热粥/汤面的新鲜食材"
            }
          ]
        },
        {
          id: "d5_s2",
          time: "11:45–13:30",
          period: "慢享午餐",
          defaultOpt: "opt_deckone_d5",
          options: [
            {
              id: "opt_deckone_d5",
              placeId: "deck_one",
              label: "推荐河景轻餐",
              modes: ["standard", "indoor"],
              title: "Deck One 湄平河景餐厅（距大宅8分钟）",
              reason: "亲水露台与空调厅任选，不辣Pad Thai、烤鱼、意面老少皆宜"
            },
            {
              id: "opt_home_cook_d5",
              placeId: "HOTEL_STAGE_1",
              label: "大宅厨房家常热食",
              modes: ["easy", "mild"],
              title: "回 Siora House 大宅厨房做顿清淡家常热粥/鲜虾面",
              reason: "旅行第5天吃一顿自己煮的热汤青菜，老人肠胃最受用！"
            }
          ]
        },
        {
          id: "d5_s3",
          time: "15:45–17:30",
          period: "午休后河风慢游",
          defaultOpt: "opt_cruise_d5",
          options: [
            {
              id: "opt_cruise_d5",
              placeId: "river_cruise",
              label: "推荐·零步行观河",
              modes: ["standard", "mild"],
              title: "午休后 → 湄平河木船悠闲游船（约1.5小时）",
              reason: "全程静坐木船吹河风、看两岸百年柚木民居与农家果园，不费半点腿脚"
            },
            {
              id: "opt_makkha_d5",
              placeId: "makkha_spa",
              label: "室内温热SPA",
              modes: ["easy", "indoor"],
              title: "Makkha Health & Spa 古城温热草药球护理",
              reason: "预约一楼房舒缓肩颈双脚，明早精神满满换往西岸新居"
            }
          ]
        },
        {
          id: "d5_s4",
          time: "18:00–19:45",
          period: "东岸告别晚餐",
          defaultOpt: "opt_goodview_d5",
          options: [
            {
              id: "opt_goodview_d5",
              placeId: "good_view",
              label: "推荐河畔老牌",
              modes: ["standard", "mild", "easy"],
              title: "The Good View 湄平河畔落日晚餐（17:45早到选安静座）",
              reason: "姜丝清蒸河鱼、菠萝炒饭、烤猪肘，离东岸 Siora House 仅 8 分钟"
            },
            {
              id: "opt_service1921_d5",
              placeId: "service_1921",
              label: "轻奢百年洋楼",
              modes: ["indoor"],
              title: "The Service 1921（安纳塔拉百年领事馆 · 粤泰合菜）",
              reason: "因为住宿省出不少预算，可升级体验百年英式洋楼河畔大餐"
            }
          ]
        }
      ]
    },
    {
      day: 6,
      date: "2月4日",
      weekday: "周四",
      lunar: "腊月廿八",
      shortTag: "换房·素贴山",
      hotelStage: 2,
      title: "🔄 东岸退房转场西岸宁曼 · 素贴山缆车（或悟孟寺）& 入住新独栋",
      summary: "今天从东岸 Siora House（12:00前退房）优雅转场至西岸松达/宁曼 3 卧独栋（15:00入住）！约一辆 7 座包车放行李，顺路乘玻璃缆车上双龙寺（或零山路逛悟孟寺）+ 雨林餐厅午宴，15 点无缝入住！",
      tips: "🔒 今日已确定节点：Siora House 12:00 前退房 → 宁曼松达 3 卧独栋 15:00 入住。把 4 件行李直接放包车尾箱，老人全程空手轻松过渡！",
      slots: [
        {
          id: "d6_s1",
          time: "09:00–11:45",
          period: "退房 + 西岸上山",
          defaultOpt: "opt_d6_suthep",
          options: [
            {
              id: "opt_d6_suthep",
              placeId: "doi_suthep",
              label: "🔒 退房顺游·缆车免爬楼",
              modes: ["standard", "mild"],
              title: "09:00 Siora House 退房装行李 → 素贴山双龙寺（⭐ 乘缆车免爬台阶）",
              reason: "12:00前退房直接跨城去西侧素贴山！坐玻璃斜行缆车2分钟直上金塔平台，提醒司机慢开防晕车"
            },
            {
              id: "opt_d6_umong",
              placeId: "wat_umong",
              label: "零盘山路·极省力",
              modes: ["easy"],
              title: "10:30 从容退房 → 悟孟寺（平地森林禅寺喂鱼，距新民宿4分钟）",
              reason: "若老人易晕山路，直接睡饱 10:30 退房，去新民宿旁 4 分钟的森林平地古寺静心漫步"
            },
            {
              id: "opt_d6_chom_am",
              placeId: "chom_cafe",
              label: "雨天/避晒",
              modes: ["indoor"],
              title: "11:00 退房直奔 Chom Cafe 雨林玻璃房喝早茶吃午饭",
              reason: "全室内空调赏仙雾瀑布，零奔波直接等 15:00 办入住"
            }
          ]
        },
        {
          id: "d6_s2",
          time: "12:15–14:00",
          period: "转场午宴",
          defaultOpt: "opt_chom_d6",
          options: [
            {
              id: "opt_chom_d6",
              placeId: "chom_cafe",
              label: "推荐雨林花园",
              modes: ["standard", "easy", "indoor"],
              title: "Chom Cafe 绿野仙踪雨林餐厅（距新民宿约12分钟）",
              reason: "下山顺路！吹冷气吃不辣海鲜炒饭、牛柳，仙雾花园拍照超美"
            },
            {
              id: "opt_yangzi_d6_lunch",
              placeId: "yangzi_jiang",
              label: "改吃港式早茶",
              modes: ["mild"],
              title: "扬子江酒家（宁曼5巷 · 港式手工点心茶点）",
              reason: "距新民宿仅6分钟，虾饺烧卖炖汤老少咸宜"
            }
          ]
        },
        {
          id: "d6_s3",
          time: "15:00–17:30",
          period: "西岸新居入住",
          defaultOpt: "opt_d6_checkin2",
          options: [
            {
              id: "opt_d6_checkin2",
              placeId: "HOTEL_STAGE_2",
              label: "🔒 已预订入住",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "15:00 入住宁曼 & 松达门 3 卧独栋（午休整顿）",
              reason: "后3晚（2/4–2/7）已付款 ¥3,296.58！距宁曼路、艺术村、农布哈德花展主会场均仅 5–6 分钟",
              overrideDesc: "15:00 准时办理 Mubaan Su Thep 3 卧独栋入住（房东 Kim）。放好行李吹空调小睡一会儿，准备迎接最精彩的除夕与清迈鲜花节！"
            }
          ]
        },
        {
          id: "d6_s4",
          time: "17:15–18:15",
          period: "家门口落日可选",
          defaultOpt: "opt_angkaew_d6",
          options: [
            {
              id: "opt_angkaew_d6",
              placeId: "ang_kaew",
              label: "距民宿仅7分钟",
              modes: ["standard", "mild"],
              title: "清迈大学静心湖（坐草坪看素贴山落日微风）",
              reason: "车停湖畔咖啡亭旁几乎零步行，傍晚晚霞倒影超治愈"
            },
            {
              id: "opt_bkw_d6",
              placeId: "baan_kang_wat",
              label: "距民宿仅5分钟",
              modes: [],
              title: "Baan Kang Wat 艺术村（周四开放 · 喝手冲吃冰淇淋）",
              reason: "就在家门口5分钟！小巧木屋村落慢走即有咖啡座"
            },
            {
              id: "opt_skip_d6_pm",
              placeId: "HOTEL_STAGE_2",
              label: "省力跳过",
              modes: ["easy", "indoor"],
              title: "留在新独栋多歇半小时，直接去吃晚饭",
              reason: "换房日不想赶场，彻底放松"
            }
          ]
        },
        {
          id: "d6_s5",
          time: "18:30–20:00",
          period: "西岸首晚美食",
          defaultOpt: "opt_ginger_d6",
          options: [
            {
              id: "opt_ginger_d6",
              placeId: "ginger_farm_nimman",
              label: "距民宿6分钟·米其林",
              modes: ["standard", "easy", "indoor"],
              title: "Ginger Farm Kitchen（One Nimman 有机泰餐）",
              reason: "米其林必比登有机农场菜，可全桌免辣，顺便散步宁曼一号红砖广场"
            },
            {
              id: "opt_yangzi_d6",
              placeId: "yangzi_jiang",
              label: "零辣粤菜",
              modes: ["mild"],
              title: "扬子江酒家（宁曼5巷 · 粤菜热汤）",
              reason: "清鲜港式蒸鱼与例汤，吃饱 6 分钟回民宿"
            }
          ]
        }
      ]
    },
    {
      day: 7,
      date: "2月5日",
      weekday: "周五",
      lunar: "🏮 除夕夜",
      shortTag: "除夕·花展",
      festival: true,
      hotelStage: 2,
      title: "🏮 除夕 & 鲜花节开幕 · 6分钟直达农布哈德花海与团圆年夜饭",
      summary: "住西岸民宿的超大福利兑现！距鲜花节主会场农布哈德公园仅 6 分钟车程，趁开幕首日清晨零拥堵抢先赏万盆兰花郁金香拍全家福；下午午休给国内亲友视频拜年，晚上盛大温馨的清迈除夕团圆年夜饭！",
      tips: "🏮 除夕贴士：除夕年夜饭强烈建议提前 3–4 周订位！若想最省力离民宿仅 6 分钟选【扬子江粤菜圆桌】；若想最有潮汕海鲜年味选【谢桐兴酒楼】；若想顶级仪式感选【安纳塔拉 The Service 1921】。",
      slots: [
        {
          id: "d7_s1",
          time: "08:30–10:30",
          period: "🌺 鲜花节开幕首日",
          defaultOpt: "opt_buakhard_fri",
          options: [
            {
              id: "opt_buakhard_fri",
              placeId: "nong_buak_hard",
              label: "⭐ 距民宿仅6分钟·错峰",
              modes: ["standard", "easy", "mild"],
              title: "农布哈德公园鲜花节主会场（清晨错峰赏花海）",
              reason: "全平地公园，花艺刚布展最新鲜，比周六少一半人且零封路，悠闲拍除夕全家福！"
            },
            {
              id: "opt_onenimman_fri",
              placeId: "one_nimman",
              label: "室内避晒",
              modes: ["indoor"],
              title: "宁曼一号室内慢逛 + 咖啡早茶",
              reason: "若早上起晚或太晒，先在宁曼吹空调"
            }
          ]
        },
        {
          id: "d7_s2",
          time: "11:30–13:00",
          period: "轻食留胃给年夜饭",
          defaultOpt: "opt_kiet_d7",
          options: [
            {
              id: "opt_kiet_d7",
              placeId: "kiet_ocha",
              label: "清淡无负担",
              modes: ["standard", "mild"],
              title: "奇奥查海南鸡饭（白切嫩鸡+热冬瓜汤）",
              reason: "距公园仅5分钟顺路！晚上有丰盛年夜饭，中午吃得清淡暖胃刚刚好"
            },
            {
              id: "opt_ginger_d7",
              placeId: "ginger_farm_nimman",
              label: "强冷气午餐",
              modes: ["easy", "indoor"],
              title: "One Nimman Ginger Farm Kitchen 空调轻食",
              reason: "回民宿顺路吹强冷气"
            }
          ]
        },
        {
          id: "d7_s3",
          time: "13:30–17:15",
          period: "除夕午休与拜年",
          defaultOpt: "opt_eve_rest",
          options: [
            {
              id: "opt_eve_rest",
              placeId: "HOTEL_STAGE_2",
              label: "辞旧迎新休整",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "回宁曼 3 卧独栋午休 · 给国内亲友视频拜年 & 换新衣",
              reason: "一家四口在温馨独栋客厅喝茶聊天看春晚预热，准备迎接清迈除夕夜！"
            },
            {
              id: "opt_letsrelax_eve",
              placeId: "lets_relax_nimman",
              label: "顺便按脚辞旧",
              modes: [],
              title: "15:30 Let's Relax 宁曼店 60分钟足底按摩（距民宿6分钟）",
              reason: "舒舒服服按完脚直接去吃年夜饭"
            }
          ]
        },
        {
          id: "d7_s4",
          time: "18:00–20:30",
          period: "🏮 除夕团圆年夜饭",
          defaultOpt: "opt_eve_yangzi",
          options: [
            {
              id: "opt_eve_yangzi",
              placeId: "yangzi_jiang",
              label: "⭐ 距民宿6分钟·港式粤菜",
              modes: ["standard", "mild", "easy", "indoor"],
              title: "扬子江酒家 · 港式粤菜除夕团圆大圆桌（需提前订）",
              reason: "离西岸民宿仅6分钟最省心！清蒸石斑、广式烧腊、老火炖汤零辣鲜美，老人吃得最舒心！"
            },
            {
              id: "opt_eve_jth",
              placeId: "jia_tong_heng",
              label: "百年潮州海鲜大圆桌",
              modes: [],
              title: "谢桐兴酒楼 · 潮州海鲜年菜大宴（需提前订）",
              reason: "清蒸大鱼、脆皮乳猪、蒜蓉大虾、干贝羹，传统中式年味天花板"
            },
            {
              id: "opt_eve_1921",
              placeId: "service_1921",
              label: "顶奢河畔洋楼私宴",
              modes: [],
              title: "The Service 1921（安纳塔拉百年洋楼 · 粤泰融合私宴）",
              reason: "住宿省出数千元预算，用来升级除夕夜百年领事馆洋楼私宴极有仪式感！"
            }
          ]
        }
      ]
    },
    {
      day: 8,
      date: "2月6日",
      weekday: "周六",
      lunar: "🎊 大年初一",
      shortTag: "初一·花车",
      festival: true,
      hotelStage: 2,
      title: "🎊 大年初一 × 清迈鲜花节盛大花车巡游 · 零堵车观礼方案",
      summary: "全趟旅程最高潮！住西岸松达门有两个绝妙观礼策略随心切：想看巡游起跑就 07:15 走北环去那瓦拉大桥坐咖啡座看；想睡懒觉就傍晚 6 分钟直达农布哈德公园看全部停泊花车亮灯展，全程避开塔佩门大封路！",
      tips: "🌺 初一封路保命提示：07:00–13:00 古城东门与南护城河全面封路！咱们住在古城正西侧，无论是去宁曼吃饭还是傍晚去公园西入口，全都丝滑顺畅！",
      slots: [
        {
          id: "d8_s1",
          time: "07:20–09:45",
          period: "🌺 核心大戏·花车巡游",
          defaultOpt: "opt_parade_nawarat",
          options: [
            {
              id: "opt_parade_nawarat",
              placeId: "nawarat_bridge",
              label: "⭐ 起点坐赏巡游",
              modes: ["standard", "mild"],
              title: "那瓦拉大桥东侧 & 塔佩路东段 · 坐着喝咖啡看花车启程",
              reason: "07:10沿北外环绕开封路抵达，近距离拍静止花车+坐看巡游，09:45太阳晒前潇洒回民宿！"
            },
            {
              id: "opt_parade_lazy",
              placeId: "HOTEL_STAGE_2",
              label: "不起早·傍晚赏灯光花车",
              modes: ["easy", "indoor"],
              title: "大年初一睡到自然醒（傍晚6分钟直达公园看静止灯光花车）",
              reason: "巡游结束后几十辆巨型鲜花花车全停在农布哈德公园亮灯展出，傍晚凉爽不挤人同样惊艳！"
            }
          ]
        },
        {
          id: "d8_s2",
          time: "11:30–13:15",
          period: "初一避堵午餐",
          defaultOpt: "opt_ginger_d8",
          options: [
            {
              id: "opt_ginger_d8",
              placeId: "ginger_farm_nimman",
              label: "宁曼不堵车·推荐",
              modes: ["standard", "easy", "indoor"],
              title: "One Nimman 宁曼一号（Ginger Farm Kitchen 空调午餐）",
              reason: "周六中午古城封路，宁曼区完全畅通且距民宿仅6分钟，吃完立即回房午休！"
            },
            {
              id: "opt_yangzi_d8",
              placeId: "yangzi_jiang",
              label: "港式早茶点心",
              modes: ["mild"],
              title: "扬子江酒家 · 初一港式饮茶点心",
              reason: "清淡点心茶歇，热茶配虾饺烧卖最适合初一中午"
            }
          ]
        },
        {
          id: "d8_s3",
          time: "16:30–18:00",
          period: "初一傍晚亮点",
          defaultOpt: "opt_buakhard_lights",
          options: [
            {
              id: "opt_buakhard_lights",
              placeId: "nong_buak_hard",
              label: "🌺 距民宿6分钟·灯光花车展",
              modes: ["standard", "mild"],
              title: "农布哈德公园 · 傍晚赏全部停泊花车 & 浪漫花灯夜景",
              reason: "全部游行花车此刻均已静静停在公园内亮灯，微风清凉可贴近细看鲜花工艺！"
            },
            {
              id: "opt_bkw_d8",
              placeId: "baan_kang_wat",
              label: "家门口喝初一茶",
              modes: ["easy"],
              title: "Baan Kang Wat 艺术村（距民宿仅5分钟 · 喝茶慢享）",
              reason: "如果昨天已逛够花展，去家门口治愈系树林艺术村喝杯热茶"
            },
            {
              id: "opt_silver_d8",
              placeId: "wat_sri_suphan",
              label: "小众银庙外观",
              modes: [],
              title: "清迈银庙（傍晚斜阳外观拍照20分钟）",
              reason: "顺路打卡世界罕见的纯银雕琢佛殿外观"
            }
          ]
        },
        {
          id: "d8_s4",
          time: "18:30–20:15",
          period: "初一收官欢聚宴",
          defaultOpt: "opt_baanlandai_d8",
          options: [
            {
              id: "opt_baanlandai_d8",
              placeId: "baan_landai",
              label: "推荐精致泰餐",
              modes: ["standard", "indoor"],
              title: "Baan Landai 兰带私房泰菜（米其林一楼雅座）",
              reason: "典雅安静，用软烂红酒猪肋排与鲜美温和泰菜庆祝大年初一"
            },
            {
              id: "opt_house_d8",
              placeId: "house_by_ginger",
              label: "复古庭院备选",
              modes: ["easy"],
              title: "The House by Ginger 复古花园洋房",
              reason: "氛围满满，适合拍大年初一收官全家福"
            },
            {
              id: "opt_jth_d8",
              placeId: "jia_tong_heng",
              label: "再来一顿潮州海鲜",
              modes: ["mild"],
              title: "谢桐兴酒楼（若除夕没吃这家，初一补上！）",
              reason: "百吃不厌的零辣中式海鲜合菜"
            }
          ]
        }
      ]
    },
    {
      day: 9,
      date: "2月7日",
      weekday: "周日",
      lunar: "大年初二",
      shortTag: "23:05返程",
      hotelStage: 2,
      title: "✈️ 11:00退房 → 23:05夜航返程 · 9.5小时零疲惫康养候机攻略",
      summary: "关键一天！民宿 11:00 退房，但回北京航班是 23:05 起飞。因为两段民宿仅花 ¥8,604 省下大笔预算，强烈建议下午在机场旁加订一间午休房（约¥380）或做2小时高端SPA，让两位老人踏实睡饱洗个澡，傍晚在距机场5分钟的尚泰购物中心一站买齐伴手礼+吃热晚饭，20:30 从容登机！",
      tips: "🔒 今日已确定节点：11:00 宁曼民宿退房 + 23:05 CNX 起飞（次日 04:20 抵京；托运 1×23KG，手提 1×5KG）。💡 隐藏神招：入住时先问房东 Kim 能否加几百元把 2/7 延退至 19:00，若能延退下午直接在家躺平到点去机场！",
      slots: [
        {
          id: "d9_s1",
          time: "09:00–11:00",
          period: "民宿退房",
          defaultOpt: "opt_d9_checkout",
          options: [
            {
              id: "opt_d9_checkout",
              placeId: "HOTEL_STAGE_2",
              label: "🔒 11:00 前退房",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "宁曼 & 松达 3 卧独栋 11:00 前打包退房（核对23kg托运行李）",
              reason: "行李直接放 7 座包车尾箱，或先送到尚泰机场购物中心 1 楼 AIRPORTELs 寄存（约150泰铢/件）",
              overrideDesc: "整理好护照、老人常用药与伴手礼（液体香薰/青草膏超100ml放进23kg托运箱；新鲜山竹芒果不可带入国内）。若房东同意付费延退至晚间，可跳过下方钟点房直接在家午休！"
            }
          ]
        },
        {
          id: "d9_s2",
          time: "11:30–13:30",
          period: "轻松午餐 & 补遗",
          defaultOpt: "opt_d9_lunch_nimman",
          options: [
            {
              id: "opt_d9_lunch_nimman",
              placeId: "yangzi_jiang",
              label: "推荐·港式午茶",
              modes: ["standard", "mild", "easy", "indoor"],
              title: "扬子江酒家港式饮茶午宴 + 顺逛 One Nimman 买香薰",
              reason: "距民宿仅6分钟，慢悠悠喝热茶吃手工点心，顺便买 Herb Basics 清迈本土香薰"
            },
            {
              id: "opt_d9_umong_lunch",
              placeId: "wat_umong",
              label: "补打卡悟孟寺",
              modes: [],
              title: "若前几天没去悟孟寺 → 清晨逛悟孟寺 + 宁曼午餐",
              reason: "就在退房民宿旁4分钟，零绕路补上静谧森林古寺"
            }
          ]
        },
        {
          id: "d9_s3",
          time: "14:00–17:45",
          period: "⭐ 午后红眼休整",
          defaultOpt: "opt_d9_dayrest",
          options: [
            {
              id: "opt_d9_dayrest",
              placeId: "sleep_mai_airport",
              label: "⭐ 最推荐老人·躺平3小时",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "机场旁酒店午休房（Sleep Mai / VC @ Suanpaak · 脱鞋睡午觉+淋浴）",
              reason: "花约¥380（已从住宿预算省出数千元！）让两位老人下午真正躺床上睡3小时、洗热水澡换宽松衣服，夜航零疲惫！"
            },
            {
              id: "opt_d9_spa",
              placeId: "lets_relax_nimman",
              label: "备选·2小时SPA放空",
              modes: [],
              title: "Let's Relax 宁曼店 2 小时全身温热舒缓水疗",
              reason: "如果不想开钟点房，做一场2小时深度草药热敷+精油放松，顺便在舒适暗室里小憩"
            }
          ]
        },
        {
          id: "d9_s4",
          time: "18:00–20:15",
          period: "伴手礼 & 告别热晚餐",
          defaultOpt: "opt_central_ap",
          options: [
            {
              id: "opt_central_ap",
              placeId: "central_airport",
              label: "距机场仅5分钟·必选",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "尚泰清迈机场购物中心（取行李 + 超市扫货伴手礼 + 吃热晚饭）",
              reason: "一站买齐冻干榴莲干、芒果干、龙眼干、手标泰茶，在冷气餐厅吃饱热汤热饭，20:15从容出发5分钟进机场！"
            }
          ]
        },
        {
          id: "d9_s5",
          time: "20:30–23:05",
          period: "返程航班",
          defaultOpt: "opt_d9_flight",
          options: [
            {
              id: "opt_d9_flight",
              placeId: "cnx_airport",
              label: "🔒 已确定返程航班",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "清迈国际机场（CNX）23:05 起飞 → 次日 04:20 抵达北京",
              reason: "20:30抵达办值机托运（1×23KG/人），单店满2000泰铢可办VAT退税；祝全家一路顺风平安凯旋！",
              overrideDesc: "返程航班已确定：2月7日（周日）23:05 清迈起飞，2月8日 04:20 抵达北京。建议提前备好颈枕、眼罩与薄外套，在飞机上安稳休息！"
            }
          ]
        }
      ]
    }
  ];

  // Thai Phrase Cards for Showing Directly to Restaurant / Driver Staff
  const PHRASES = [
    {
      tag: "点菜必用 · 零辣",
      zh: "完全不要放辣椒（老人吃）",
      thai: "ไม่ใส่พริกเลยครับ / ค่ะ",
      phonetic: "Mai Sai Prik Loey (Khrap / Ka)",
      en: "No chili at all, please (for elderly parents)."
    },
    {
      tag: "点菜必用 · 温热饮",
      zh: "请给我们温热开水，不要冰块",
      thai: "ขอน้ำอุ่นหน่อยครับ ไม่ใส่น้ำแข็ง",
      phonetic: "Kho Nam Un Noi, Mai Sai Nam Khaeng",
      en: "Warm water please, no ice."
    },
    {
      tag: "点菜必用 · 清淡",
      zh: "请做清淡一点，少油少盐少糖",
      thai: "ขอรสอ่อนๆ เค็มน้อย หวานน้อยครับ",
      phonetic: "Kho Rot On-On, Khem Noi, Wan Noi",
      en: "Light flavor please — less salt, less sugar."
    },
    {
      tag: "餐厅选座 · 无障碍",
      zh: "我们有老人腿脚不便，请安排一楼座位",
      thai: "มีผู้สูงอายุ เดินไม่สะดวก ขอที่นั่งชั้นล่างครับ",
      phonetic: "Mi Phu Sung Ayu, Kho Thi Nang Chan Lang",
      en: "We have elderly parents with us, ground floor seating please."
    },
    {
      tag: "按摩SPA · 轻柔",
      zh: "请用轻柔力度，不要重按膝盖和腰部",
      thai: "ขอนวดเบาๆ นะครับ อย่ากดแรงที่เข่าและเอว",
      phonetic: "Kho Nuat Bao-Bao, Ya Kot Raeng Thi Khao Lae Eo",
      en: "Gentle/soft pressure please, avoid pressing hard on knees & lower back."
    },
    {
      tag: "包车出行 · 慢开",
      zh: "车上有老人容易晕车，请平稳慢开，谢谢",
      thai: "มีผู้สูงอายุเมารถง่าย ขับช้าๆ นิ่มๆ นะครับ ขอบคุณครับ",
      phonetic: "Mi Phu Sung Ayu Mao Rot Ngai, Khap Cha-Cha Nim-Nim",
      en: "Elderly passengers get motion sickness easily, please drive slowly and smoothly."
    }
  ];

  const PACKING_LIST = [
    { id: "pk_jacket", text: "早晚薄羽绒马甲/针织开衫（1/30 22点落地与2/7夜航偏凉约15°C）" },
    { id: "pk_neckpillow", text: "红眼夜航神器：U型护颈枕 + 遮光眼罩 + 宽松软拖/袜子（23:05回京必备）" },
    { id: "pk_shoes", text: "老人防滑一脚蹬平底软鞋（进寺脱鞋免弯腰系鞋带）" },
    { id: "pk_stool", text: "超轻便携折叠凳 / 折叠拐杖（2/6大年初一看鲜花节花车神器！）" },
    { id: "pk_sun", text: "宽檐遮阳帽 + 墨镜 + 轻便防晒晴雨伞（白天紫外线强）" },
    { id: "pk_meds", text: "老人常用处方药 + 肠胃药 + 晕车贴（素贴山盘山路备用）" },
    { id: "pk_mask", text: "KN95 透气口罩若干（2月初偶有空气干燥或轻微山雾）" },
    { id: "pk_thermos", text: "轻便保温杯（两套独栋均可随时烧开水装温水出门）" },
    { id: "pk_cash", text: "泰铢现金（建议备约15,000–20,000泰铢，市集/小费/门票/行李寄存）" },
    { id: "pk_apps", text: "手机装好 Airbnb（查房东电话/入住密码）、Grab / Bolt、Google Maps" }
  ];

  return {
    TRIP_FLIGHTS,
    FLOWER_PARADE_ROUTE,
    PARADE_VIEWING_SPOTS,
    HOTELS,
    PLACES,
    DAYS,
    PHRASES,
    PACKING_LIST
  };
})();
