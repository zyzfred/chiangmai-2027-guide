/* ==========================================================================
   Chiang Mai 2027 Family Travel Data (2027.01.30 - 2027.02.07 · 9 Days 8 Nights)
   Group: 2 Seniors (knee/mobility-friendly, mild food) + 1 Couple
   Budget: ¥10,000 - ¥15,000 total for 8 nights x 2 rooms
   ========================================================================== */

window.CM_DATA = (() => {
  // 2027 Chiang Mai Flower Festival Grand Parade Real Route (Sat, Feb 6, 2027)
  // Nawarat Bridge -> Tha Phae Rd -> Tha Phae Gate -> East & South Moat -> Nong Buak Hard Park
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

  // Traffic Closure Alert Zone (Sat Feb 6 Morning 07:00 - 13:00)
  const PARADE_VIEWING_SPOTS = [
    {
      name: "⭐ 老人首选观礼点：那瓦拉大桥西端 & 塔佩路东段",
      lat: 18.78855,
      lng: 99.00050,
      tip: "07:20前到达可趁花车列队出发前近距离合影！人流远少于塔佩门，沿街有多家带空调/树荫座椅的咖啡店，坐着看完全程，10点太阳晒起来前轻松回河畔酒店！"
    },
    {
      name: "⚠️ 极拥挤预警：塔佩门广场（建议远观或避开）",
      lat: 18.78757,
      lng: 98.99342,
      tip: "花车经过最热闹但水泄不通、基本无座且暴晒，带腿脚不便的老人不建议在此久站。"
    },
    {
      name: "🌸 鲜花节主会场：农布哈德公园（花车终点&兰花展）",
      lat: 18.78229,
      lng: 98.97927,
      tip: "建议安排在2月5日（周五）清晨抢先错峰赏花，或2月6日傍晚17:30后看夜间灯光花车静态展，避开周六中午高峰！"
    }
  ];

  // Curated Hotels (All Verified Elevator & Senior-Friendly)
  // 8 nights x 2 rooms = 16 room-nights; target total ¥10,000 - ¥15,000
  const HOTELS = {
    hotel_u_nimman: {
      id: "hotel_u_nimman",
      stage: 1,
      recommended: true,
      name: "清迈宁曼U酒店",
      en: "U Nimman Chiang Mai",
      grabAddress: "U Nimman Chiang Mai, 1 Nimmanhaemin Rd, Suthep",
      area: "宁曼路核心（紧邻 One Nimman）",
      lat: 18.80068,
      lng: 98.96806,
      pricePerRoom: 760, // RMB/room/night high season estimate
      nights: 4,
      elevator: "全楼高速电梯 · 现代五星标准",
      mobilityScore: "★★★★★ 极佳",
      mobilityNote: "大堂平进平出，步出即全平坦红砖商业广场 One Nimman，打车零折腾。",
      breakfast: "丰盛自助早餐（含热粥、现煮汤粉、蒸点及西式热餐）",
      highlights: "24小时弹性入住退房制，楼下就是餐厅、超市、SPA，老人下楼就能轻松溜达。",
      tags: ["全楼电梯", "下楼即平坦广场", "24h住满政策", "早餐含热粥"]
    },
    hotel_l_nimman: {
      id: "hotel_l_nimman",
      stage: 1,
      recommended: false,
      name: "L宁曼精品酒店",
      en: "L Nimman Boutique Hotel",
      grabAddress: "L Nimman Hotel, Nimmanhaemin Soi 17, Suthep",
      area: "宁曼路17巷（闹中取静）",
      lat: 18.79520,
      lng: 98.96800,
      pricePerRoom: 560,
      nights: 4,
      elevator: "配备电梯 · 静巷低噪",
      mobilityScore: "★★★★☆ 很好",
      mobilityNote: "入口无台阶，位于相对安静的17巷，预算极友好，可把更多预算留给后4晚河畔。",
      breakfast: "简雅半自助热早（周边步行2分钟即有中餐和咖啡馆）",
      highlights: "性价比极高的新兰纳现代风精品酒店，房间宽敞干净，适合把总住宿控制在1.1万左右。",
      tags: ["高性价比", "配备电梯", "静巷安静", "现代干湿分离"]
    },
    hotel_the_rim: {
      id: "hotel_the_rim",
      stage: 1,
      recommended: false,
      name: "清迈瑞姆精品酒店",
      en: "The Rim Chiang Mai",
      grabAddress: "The Rim Chiang Mai, 51/2 Arrak Rd, Phra Sing",
      area: "古城西侧（松达门旁静谧区）",
      lat: 18.78680,
      lng: 98.97830,
      pricePerRoom: 720,
      nights: 4,
      elevator: "罕见带电梯的古城兰纳庭院",
      mobilityScore: "★★★★☆ 很好",
      mobilityNote: "古城多数老洋房无电梯，瑞姆难得配备电梯且庭院通道平缓，紧邻帕辛寺且避开夜市喧嚣。",
      breakfast: "精致庭院早餐（可点清淡鸡蛋面/热粥）",
      highlights: "浓郁兰纳殖民建筑美学与中央泳池庭院，适合偏爱古城文化氛围的长辈。",
      tags: ["古城带电梯", "极安静庭院", "近帕辛寺", "殖民兰纳风"]
    },
    hotel_ratilanna: {
      id: "hotel_ratilanna",
      stage: 2,
      recommended: true,
      name: "清迈拉提兰纳河畔水疗度假村",
      en: "RatiLanna Riverside Spa Resort",
      grabAddress: "RatiLanna Riverside Spa Resort, 33 Changklan Rd, Pa Daet",
      area: "湄平河西岸（真临河度假村）",
      lat: 18.76237,
      lng: 99.00170,
      pricePerRoom: 980,
      nights: 4,
      elevator: "配备电梯 · 宽敞度假大房",
      mobilityScore: "★★★★★ 极佳",
      mobilityNote: "园区平缓绿荫浓密，服务员主动全程协助老人上下车；注意备注优先选步入式淋浴间。",
      breakfast: "湄平河畔丰盛自助早餐（含热粥、泰式汤面、热带鲜果）",
      highlights: "真正坐拥湄平河岸线、无边泳池、河畔草坪与自有木船码头，后4天彻底进入度假康养模式！",
      tags: ["真正临河", "河畔泳池草坪", "配备电梯", "自有游船码头"]
    },
    hotel_melia: {
      id: "hotel_melia",
      stage: 2,
      recommended: false,
      name: "清迈美利亚酒店",
      en: "Meliá Chiang Mai",
      grabAddress: "Melia Chiang Mai, 46, 48 Charoen Prathet Rd, Chang Khlan",
      area: "湄平河畔 · 距离那瓦拉大桥仅约450米",
      lat: 18.78548,
      lng: 99.00284,
      pricePerRoom: 880,
      nights: 4,
      elevator: "国际新五星高层 · 多部高速电梯",
      mobilityScore: "★★★★★ 无障碍满分",
      mobilityNote: "国际ADA无障碍标准设计，全平步入式淋浴与安全扶手，且距鲜花节花车起点那瓦拉大桥步行可达！",
      breakfast: "清迈口碑前排的超大型自助早餐，中式热菜/粥品/面档齐全",
      highlights: "若对无障碍硬件要求最高、或希望大年初一清晨步行5分钟直达花车起点，美利亚是最稳妥之选。",
      tags: ["无障碍天花板", "近花车起点", "最新国际五星", "超丰盛热早"]
    },
    hotel_ping_nakara: {
      id: "hotel_ping_nakara",
      stage: 2,
      recommended: false,
      name: "平那科精品水疗酒店",
      en: "Ping Nakara Boutique Hotel & Spa",
      grabAddress: "Ping Nakara Boutique Hotel & Spa, 135/9 Charoen Prathet Rd",
      area: "湄平河静谧老街区（近安纳塔拉）",
      lat: 18.77937,
      lng: 99.00465,
      pricePerRoom: 920,
      nights: 4,
      elevator: "复古洋楼内设现代电梯",
      mobilityScore: "★★★★☆ 很好",
      mobilityNote: "仅19间房极度清幽，走廊宽敞配电梯，管家式服务对老人体贴入微。",
      breakfast: "现点现做精品早餐（口碑极高，可定制清淡中泰热食）",
      highlights: "纯白姜饼屋殖民风建筑宛如电影场景，距离那瓦拉大桥与安纳塔拉年夜饭餐厅仅3分钟车程。",
      tags: ["管家贴心服务", "极度清幽", "配备电梯", "高颜值白楼"]
    },
    hotel_na_nirand: {
      id: "hotel_na_nirand",
      stage: 2,
      recommended: false,
      name: "纳尼兰德浪漫精品度假村",
      en: "Na Nirand Romantic Boutique Resort",
      grabAddress: "Na Nirand Romantic Boutique Resort, 1/1 Soi 9, Charoen Prathet Rd",
      area: "湄平河畔（百年雨树临河庭院）",
      lat: 18.78000,
      lng: 99.00460,
      pricePerRoom: 1020,
      nights: 4,
      elevator: "配备电梯 · 临河绿荫庭院",
      mobilityScore: "★★★★☆ 很好",
      mobilityNote: "临河小径平坦舒适，院内有百年巨型雨树遮阴，午后坐在河边喝茶一步都不用走。",
      breakfast: "百年雨树下临河早餐，氛围清迈一绝",
      highlights: "小众轻奢河景天花板，自家 Time Riverfront 餐厅也是极有仪式感的除夕年夜饭备选。",
      tags: ["百年雨树河景", "配备电梯", "轻奢静谧", "绝美下午茶"]
    }
  };

  // Master Directory of All Verified Chiang Mai Venues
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
      mobilityText: "全程无障碍 · 距市区仅12–15分钟",
      desc: "清迈机场体量小巧，出关后步行约3分钟即达接机口，极少长距离暴走。",
      recommend: "提前预约7座商务车举牌接送机（约¥90–130/趟），落地免排队换车，老人最省心。",
      seniorTip: "出关前可先让两位老人在航站楼洗手间休整，再由夫妻去取行李并联系司机。"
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
      mobilityText: "全平坦红砖地 · 处处有座椅与冷气商店",
      desc: "清迈最具设计感的欧式红砖文创生活广场，集合精品伴手礼、咖啡馆、米其林餐厅与空调休息区。",
      recommend: "逛 Herb Basics 清迈本土香薰店、买手标泰茶/水果干，傍晚庭院有柔和微风与轻音乐。",
      seniorTip: "与宁曼U酒店几乎零距离衔接，老人累了3分钟就能回房间躺下。"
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
      desc: "宁曼路口大型现代商场，地下有 Rimping 精品超市、药妆店（Boots/屈臣氏）和干净美食区。",
      recommend: "适合落地补给矿泉水、切好芒果/山竹、防蚊液、轻便折叠伞或雨天/午后躲太阳。",
      seniorTip: "冷气很足，进商场记得给两位老人披一件轻薄针织衫。"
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
      desc: "泰国上市连锁水疗品牌，环境洁净标准化，手法温和可控，完事还送温热芒果糯米饭。",
      recommend: "强推老人选【45/60分钟足底舒缓按摩】或【草药热敷肩颈】，落地第一天消水肿绝佳。",
      seniorTip: "提前告知技师「Light pressure / Soft（轻柔力度）」，避免大力掰关节。"
    },
    yangzi_jiang: {
      id: "yangzi_jiang",
      name: "扬子江酒家（宁曼粤菜）",
      en: "Yangzi Jiang Chinese Restaurant",
      grabAddress: "Yangzi Jiang Restaurant, Nimmanhaemin Soi 5",
      cat: "food",
      lat: 18.79815,
      lng: 98.96825,
      mobility: "high",
      mobilityText: "室内空调圆桌 · 门口可停车",
      spiceLevel: "zero",
      foodTags: ["zero-spice", "reunion"],
      pricePerPerson: "¥90–140/人",
      desc: "清迈口碑顶尖的老牌港式粤菜与手工点心酒家，味道清鲜正宗，完全无辣，是长辈落地/除夕吃得最舒心的「定海神针」。",
      elderDish: "清蒸石斑/海鲈鱼、虾饺烧卖点心、港式老火例汤、白灼时蔬、干炒牛河",
      coupleDish: "脆皮烧肉、广式片皮鸭、XO酱炒带子",
      recommend: "落地第一晚或除夕团圆饭极佳之选，热汤热菜让老人肠胃无缝适应清迈。",
      seniorTip: "春节期间极其热门，年夜饭务必提前2–4周通过电话/官网预订圆桌。"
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
      mobilityText: "One Nimman 平层空调 · 座椅舒适",
      spiceLevel: "mild",
      foodTags: ["mild-thai"],
      pricePerPerson: "¥80–120/人",
      desc: "蝉联多年米其林必比登推荐！食材来自自家有机农场，菜品清爽少油、摆盘精致，对「不辣定制」非常熟练。",
      elderDish: "有机嫩煎脆皮猪五花（配甜酱油）、椰奶嫩鸡清汤（Tom Kha Gai 免辣）、蒜蓉清炒有机龙须菜、菠萝炒饭",
      coupleDish: "泰北风味香肠拼盘、蟹肉金丝蛋、青木瓜沙拉（微辣）",
      recommend: "既能让夫妻尝到米其林水准泰北农场菜，又能让老人吃得清淡暖胃。",
      seniorTip: "点菜时直接亮出工具箱里的「完全不辣」泰语卡，厨房会严格剔除辣椒。"
    },
    wua_lai_market: {
      id: "wua_lai_market",
      name: "周六夜市（瓦莱路）· 夫妻可选",
      en: "Wua Lai Saturday Night Market",
      grabAddress: "Wua Lai Road Walking Street, Hai Ya",
      cat: "market",
      lat: 18.78030,
      lng: 98.98590,
      mobility: "caution",
      mobilityText: "⚠️ 仅建议夫妻自由逛 · 拥挤无座",
      desc: "每周六晚17:00–22:00开放的手工艺银器街夜市，小吃摊与纪念品琳琅满目。",
      recommend: "仅推荐晚上老人回酒店休息后，夫妻俩打车来溜达1小时买点水果/小吃解馋。",
      seniorTip: "路面窄且人挤人、几乎没有长椅，带腿脚不便的老人强烈建议跳过！"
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
      mobilityText: "全平地大树荫 · 超多长椅与空调咖啡馆",
      desc: "清迈最受赞誉的「高级版慢生活早市」（仅周六/周日早上热闹），宽敞整洁、树荫遮日，完全没有夜市的拥挤燥热！",
      recommend: "08:30–10:30最凉爽！逛棉麻手作衣、买现切清甜芒果和有机草莓，在草坪边听木吉他弹唱喝杯鲜榨椰子水。",
      seniorTip: "老人逛15分钟就能找树荫长椅或室内空调咖啡馆坐下歇脚，卫生间干净宽敞，体验远胜拥挤夜市！"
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
      mobilityText: "古城平街入口 · 上菜极快 · 零辣",
      spiceLevel: "zero",
      foodTags: ["zero-spice"],
      pricePerPerson: "¥25–45/人",
      desc: "开店超过半个世纪的清迈传奇海南鸡饭，三王纪念碑旁，本地人与长辈都爱的温暖古早味。",
      elderDish: "白切嫩鸡配香鸡油饭、附赠清甜冬瓜鸡汤、猪肉沙爹串（配花生甜酱）",
      coupleDish: "自调豆瓣姜蓉辣酱蘸鸡、冰泰式奶茶",
      recommend: "天然100%零辣，鸡肉软嫩好嚼、热汤暖胃，适合逛完真心市集或古城寺庙顺路轻松吃一顿。",
      seniorTip: "店内为风扇开放座，建议11:30前早一点到店，凉爽且不用排队；若想吹强冷气可一键切到 Baan Landai。"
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
      mobilityText: "雅致空调小洋楼 · 座椅舒适 · 需预约",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "reunion"],
      pricePerPerson: "¥110–160/人",
      desc: "清迈人气极高的米其林推荐精品泰餐，装潢如典雅兰纳画廊，菜品细腻考究且极擅长为家庭客群调整微辣/零辣。",
      elderDish: "招牌红酒慢炖黑胡椒猪肋排（软烂脱骨不辣）、鲜花春卷、蒜蓉清炒时蔬、清炖鲜虾汤",
      coupleDish: "柚子大虾沙拉（微辣）、蟹肉红咖喱配薄饼、招牌蝶豆花冷饮",
      recommend: "空调凉爽安静，是古城区域带父母品尝「精致温和泰餐」的头号王牌！",
      seniorTip: "强烈建议提前3–5天在官网/Facebook预订一楼平层座位（避免上二楼楼梯）。"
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
      mobilityText: "村落小巧平缓 · 少量小石阶 · 遍布咖啡座",
      desc: "素贴山脚下由十余栋原木白墙小屋围合而成的治愈系手作村，绿植参天、陶瓷/织布/绘本小店错落有致。",
      recommend: "下午16:00光线柔和时来最美！不用走远，进村几十米就能坐进花园咖啡馆吃手工冰淇淋、听林间鸟鸣。",
      seniorTip: "个别二层小木屋有木梯，让夫妻上去拍照，老人在一楼阴凉庭院喝茶闲坐最惬意；每周一休息请注意日期。"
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
      mobilityText: "静谧兰纳老宅庭院 · 预约一楼房免爬楼",
      desc: "清迈口碑极佳的中高端水疗名馆，古朴柚木庭院与轻柔香薰让人一进门就彻底卸下疲惫。",
      recommend: "推荐老人选【泰式温热草药球敷压 + 精油轻柔舒缓（90分钟）】，活血暖关节超舒服；结束后有温热芒果糯米饭与斑兰茶。",
      seniorTip: "预约时务必注明「2位长辈请安排1楼地面按摩房 + Soft轻力度」。"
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
      desc: "米其林多年上榜的清迈颜值天花板餐厅，彩色丝绸与古董家具宛如东南亚美学博物馆，餐品精致且接受全桌免辣定制。",
      elderDish: "腰果炒嫩鸡（咸甜不辣）、清迈有机烤鸡配糯米、凤梨海鲜炒饭、清炒空心菜、清汤鱼丸粉丝煲",
      coupleDish: "泰北精选小食拼盘、玛莎曼慢炖牛肉咖喱（温润微甜）",
      recommend: "环境极有度假氛围，晚上庭院亮灯非常梦幻，老人拍照心情大好！",
      seniorTip: "一楼室内冷气房座位最舒适，提前订座并说明有长辈同行。"
    },
    sunday_market: {
      id: "sunday_market",
      name: "周日夜市（塔佩门主街）· 夫妻可选",
      en: "Chiang Mai Sunday Walking Street",
      grabAddress: "Tha Phae Gate, Rachadamnoen Rd",
      cat: "market",
      lat: 18.78810,
      lng: 98.98920,
      mobility: "caution",
      mobilityText: "⚠️ 极度拥挤 · 强烈建议仅夫妻自由体验",
      desc: "清迈规模最大的周日步行街夜市，从塔佩门一路延伸至帕辛寺，热闹非凡。",
      recommend: "老人吃过晚饭直接回酒店休息泡脚，夫妻俩可打车到塔佩门入口逛一段感受气氛。",
      seniorTip: "全程需站立慢挪1–2小时，人流密集，切勿勉强腿脚不便的老人同行。"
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
      desc: "建于1345年的兰纳皇家级古寺，金碧辉煌的莱坎佛殿与珍贵壁画气度非凡，是清迈古城最值得带父母参观的寺庙。",
      recommend: "早上09:00前抵达，阳光斜照金塔最美且人少清凉；只需绕主殿与后方金塔平地慢逛约35分钟。",
      seniorTip: "进入佛殿需脱鞋且穿着过膝裤/遮肩上衣；进殿门口仅有3级矮台阶，老人扶着扶手极轻松。"
    },
    wat_chedi_luang: {
      id: "wat_chedi_luang",
      name: "契迪龙寺（大佛塔寺）",
      en: "Wat Chedi Luang Worawihan",
      grabAddress: "Wat Chedi Luang, 103 Prapokklao Rd, Phra Sing",
      cat: "attraction",
      lat: 18.78694,
      lng: 98.98639,
      mobility: "high",
      mobilityText: "全平地环塔漫步 · 大树荫下设长椅",
      desc: "清迈古城地标！历经六百年风雨与地震的巨型红砖大佛塔庄严震撼，大象石雕遗迹极具历史沧桑感。",
      recommend: "从帕辛寺包车过来仅3分钟！沿着大佛塔外围树荫平地慢慢走半圈仰望拍照，大殿前常可听见僧侣低声诵经。",
      seniorTip: "千万别顶着正午暴晒逛，安排在上午10:30前结束，院内树荫下长椅很多，随时可坐。"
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
      mobilityText: "全平坦大广场 · 打卡15分钟即走",
      desc: "清迈最具代表性的红砖古城门与护城河景致，广场鸽群飞舞，适合全家拍一张经典「清迈到此一游」大合影。",
      recommend: "傍晚16:45柔光时段最出片！拍完合影可直接在旁边的星巴克/本地老牌咖啡馆吹空调歇脚。",
      seniorTip: "广场无遮荫，避开中午；请勿为了拍鸽子让老人快速走动或躲闪。"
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
      desc: "清迈屡获大奖的老牌园林式水疗馆，小桥流水竹林环绕，提供古城/宁曼酒店免费专车接送服务！",
      recommend: "老人可选【60分钟温和足浴+足底按摩】或【泰式温热草药球舒缓】，夫妻可体验【兰纳古法敲筋 Tok Sen】。",
      seniorTip: "预订时勾选「一楼房间 + 轻柔力度」，且告知老人膝盖/腰部需避开重按区域。"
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
      mobilityText: "⭐ 有登山缆车免爬306级台阶 · 注意山路晕车",
      desc: "清迈最神圣的山顶金塔寺庙！站在海拔千米的观景台可俯瞰整座清迈古城与田野，金碧辉煌令人难忘。",
      recommend: "重中之重：让包车停在【缆车入口处（Funicular/Cable Car）】，每人约50泰铢坐斜行玻璃电梯2分钟直达金塔平台，完全不用爬306级长龙台阶！",
      seniorTip: "盘山公路约25分钟多弯道，若老人容易晕车，请提前30分钟贴晕车贴或直接一键切换【Plan B：平地悟孟寺+静心湖】！"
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
      mobilityText: "平地森荫凉爽 · 免爬盘山路 · 湖边可喂鱼",
      desc: "藏在素贴山脚幽静树林中的700年古老禅寺，以长满青苔的砖砌禅修隧道与静谧喂鱼湖闻名，凉爽如天然空调。",
      recommend: "如果两位老人不想坐盘山公路上双龙寺，这里是绝佳平替！林荫下慢走、湖边坐着喂鱼喂鸽子，身心极度宁静。",
      seniorTip: "隧道地面平缓但偏暗，提醒老人慢行；只逛平地隧道与喂鱼池，不必爬上佛塔高台。"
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
      mobilityText: "湖畔平整步道 · 草坪木椅 · 观素贴山倒影",
      desc: "清迈大学最美的湖泊，以苍翠素贴山为背景，湖水倒映山影，傍晚微风拂面极度治愈。",
      recommend: "傍晚16:30–17:45过来坐湖边咖啡店喝杯饮品，沿着平直湖堤散步10分钟看晚霞，宛如画卷。",
      seniorTip: "让包车直接送到湖畔咖啡亭旁下车，几乎零爬坡，带件薄外套防湖风。"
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
      desc: "仿佛走进爱丽丝梦游仙境！苔藓瀑布、锦鲤小溪与定时喷出的薄雾花径美不胜收，室内则是敞亮凉爽的大玻璃空调厅。",
      elderDish: "清炒鲜虾时蔬、黑椒嫩牛柳、海鲜菠萝炒饭、奶油蘑菇浓汤、芒果冰沙",
      coupleDish: "泰式香兰叶包鸡、冬阴功海鲜汤、网红蝶豆花拿铁",
      recommend: "老人坐室内吹冷气喝茶吃饭，顺便走出两步就在花园锦鲤池边拍大片，一步不累却极有仪式感！",
      seniorTip: "花园石板沾水雾略滑，务必穿防滑软底鞋，饭后让夫妻搀扶着在平地拍照即可。"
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
      mobilityText: "宽敞空调大圆桌 · 门口上下车极便",
      spiceLevel: "zero",
      foodTags: ["zero-spice", "reunion"],
      pricePerPerson: "¥95–150/人",
      desc: "清迈家喻户晓的百年潮汕中泰老字号，荣登米其林推荐！海鲜鲜活、炒菜锅气足、完全契合中国父母的胃。",
      elderDish: "清蒸大鲈鱼（年年有余）、潮州蚝仔煎、蟹肉滑蛋/炒饭、上汤豆苗、干贝鱼鳔羹",
      coupleDish: "招牌脆皮烤乳猪、咖喱炒大肉蟹（温润香浓）、泰式蒜蓉大头虾",
      recommend: "无论是平时换中餐口味，还是【2月5日除夕夜团圆年夜饭】，这里都是最有年味、最让老人开心的王者之选！",
      seniorTip: "除夕年夜饭请务必提前1个月订位；店员多会简单中文，沟通毫无障碍。"
    },
    warorot: {
      id: "warorot",
      name: "瓦洛洛市场（龙眼市场 · 本地采买）",
      en: "Warorot Market (Kad Luang)",
      grabAddress: "Warorot Market, Wichayanon Rd, Chang Moi",
      cat: "market",
      lat: 18.79031,
      lng: 99.00059,
      mobility: "mid",
      mobilityText: "一楼平层室内采买 · 建议速战速决35分钟",
      desc: "清迈本地人百年老市场，一楼集中了最地道便宜的龙眼干、芒果干、草莓干、泰北香肠与花市。",
      recommend: "换酒店途中顺路停靠，只逛一楼入口平层买水果和特产，或由夫妻快进快出采买，老人在门口鲜花巷/咖啡馆坐等。",
      seniorTip: "市场内通道略窄且无空调，安排在上午10:30前凉爽时段，停留不超40分钟。"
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
      mobilityText: "一楼冷气充足 · 鲜花绿植环绕 · 座位宽大",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "river-garden", "cafe"],
      pricePerPerson: "¥80–120/人",
      desc: "湄平河东岸最具艺术气质的鲜花玻璃房餐厅与画廊，满室热带鲜花与油画，氛围优雅静谧。",
      elderDish: "泰式清汤牛肉/鸡肉河粉、腰果鸡丁盖饭、清炒什锦蔬菜、热桂花乌龙/姜茶、低糖胡萝卜蛋糕",
      coupleDish: "招牌鲜花米沙拉（Khao Yam，可不放辣）、冰拿铁、百香果芝士蛋糕",
      recommend: "退房转场河畔酒店的中午，来这里吹着空调赏花吃顿轻盈早午餐，完美过渡到慢度假节奏！",
      seniorTip: "一楼即可享用餐点与赏花，不必登楼看展，门口停车方便。"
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
      mobilityText: "平坦亲水露台 + 室内冷气厅 · 观河绝佳",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "river-garden", "cafe"],
      pricePerPerson: "¥90–135/人",
      desc: "紧贴湄平河水面的现代河景餐厅，傍晚微风吹拂水光粼粼，提供丰富中西餐与温和泰餐。",
      elderDish: "清蒸柠檬鱼（备注免辣变清蒸蒜蓉味）、奶油海鲜意面、泰式鲜虾炒河粉 Pad Thai（不辣）、鲜嫩烤鸡胸沙拉",
      coupleDish: "黑松露菌菇披萨、河畔精酿/鸡尾酒、泰式冬阴功汤",
      recommend: "傍晚17:30落日时分坐在河岸露台微风习习，看着游船缓缓驶过，老人会特别喜欢这份悠闲。",
      seniorTip: "河边傍晚有微风，记得备一件薄披肩，并向店员要点防蚊喷雾。"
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
      desc: "2006年世界园艺博览会旧址，占地逾200英亩！2月初正值百花齐放巅峰，核心兰纳皇家金殿（Ho Kham Luang）气势恢宏，还有巨型恒温兰花温室与各国庭院。",
      recommend: "强烈推荐：入园直接坐【官方随上随下观光电瓶车（仅约20泰铢）】或花几百泰铢包一辆带司机的【私人高尔夫球车】，全程吹风赏花几乎零步行！",
      seniorTip: "全清迈最适合腿脚不便长辈的五星级自然景点！务必重点逛「室内冷气兰花馆」与「皇家金殿前广场」。"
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
      desc: "清迈传奇级米其林推荐餐厅！耗费数十年打造的真实热带雨林瀑布花园，坐落于皇家花园旁仅8分钟车程。",
      elderDish: "椰青焗鲜海鲜（浓香微甜零辣）、菠萝海鲜炒饭、油炸鲈鱼配甜鱼露、蒜炒鲜笋时蔬、清炖豆腐肉末汤",
      coupleDish: "泰北炭烤猪颈肉、青柠烤鱼、酸辣海鲜粉丝",
      recommend: "逛完拉查帕皇家花园顺路来吃午饭，听着瀑布水声在绿荫凉亭里享用大餐，老人一定会疯狂拍照发朋友圈！",
      seniorTip: "强烈建议提前预约靠瀑布水景或室内冷气区座位，中午11:45前到最从容。"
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
      mobilityText: "⭐ 坐游览电瓶车免暴走 · 车上喂长颈鹿",
      desc: "亚洲少见的沉浸式夜间野生动物园！无需自己走路，全程乘敞篷游览电瓶车穿越食草区与猛兽区。",
      recommend: "买一篮胡萝卜（约30泰铢），坐南线食草区电瓶车时，长颈鹿和斑马会把头伸进车窗温柔吃胡萝卜，老人开心得像孩子！",
      seniorTip: "跳过环湖步行道（Jaguar Trail），直接只坐【南线食草区 + 北线猛兽区】两趟电瓶车，全程坐着玩完约1.5小时；晚风凉，务必穿外套！"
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
      mobilityText: "全程静坐观景 · 上下码头台阶需搀扶",
      desc: "乘坐传统长尾木船顺湄平河缓缓漂流，欣赏两岸百年柚木民居与绿荫农家，途中停靠本地有机农庄品尝当季水果与香茅茶。",
      recommend: "如果当天老人不想奔波去夜间动物园，选择下午16:00在河畔坐船吹风看日落，极度松弛惬意。",
      seniorTip: "上下船登船板时由船员与夫妻一左一右搀扶稳当即可，全程坐着不耗体力。"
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
      mobilityText: "全平坦公园步道 · 树荫草坪与长椅充足",
      festival: true,
      desc: "每年2月第一周末清迈鲜花节的绝对主角！公园内化作万花海洋：巨型兰花雕像、郁金香花海、清迈玫瑰、园艺竞赛与大型鲜花花车全部汇聚于此（免费入园）。",
      recommend: "⭐ 独家错峰攻略：2月5日（周五·除夕）上午08:30抢先入园赏花，花最新鲜且人少一半！2月6日（初一）傍晚17:30后可再来赏【夜间灯光花车展】！",
      seniorTip: "公园全平路极好走，但周六上午10点–15点会极度拥挤且周边封路，切记按我们的错峰时段来！"
    },
    nawarat_bridge: {
      id: "nawarat_bridge",
      name: "那瓦拉大桥 & 塔佩路东段（🌺 鲜花节花车观礼点）",
      en: "Nawarat Bridge — Flower Festival Parade Start",
      grabAddress: "Nawarat Bridge, Tha Phae Rd, Chiang Mai",
      cat: "attraction",
      lat: 18.78870,
      lng: 99.00200,
      mobility: "high",
      mobilityText: "⭐ 坐着看花车不挤人 · 距河畔酒店仅3–8分钟",
      festival: true,
      desc: "2027年2月6日（周六·大年初一）清迈鲜花节盛大花车巡游的官方发车起点！几十辆由数万朵真花手工扎成的兰纳皇室花车、泰北民族乐队与盛装舞者由此启程。",
      recommend: "07:20前抵达那瓦拉大桥东侧/桥头，先近距离拍静止待发的绝美花车和盛装舞者，随后找塔佩路东段树荫椅或二楼咖啡馆坐着喝咖啡看巡游，09:45前轻松撤退回酒店！",
      seniorTip: "带两把超轻便携折叠凳 + 遮阳帽 + 饮用水！比去塔佩门挤人堆省力十倍！"
    },
    service_1921: {
      id: "service_1921",
      name: "The Service 1921（安纳塔拉百年洋楼 · 除夕私宴）",
      en: "The Service 1921 Restaurant & Bar (Anantara)",
      grabAddress: "Anantara Chiang Mai Resort, 123 Charoen Prathet Rd",
      cat: "food",
      lat: 18.78160,
      lng: 99.00371,
      mobility: "high",
      mobilityText: "五星级无障碍服务 · 临河百年洋楼 · 可订包间",
      spiceLevel: "mild",
      foodTags: ["zero-spice", "mild-thai", "river-garden", "reunion"],
      pricePerPerson: "¥220–350/人",
      desc: "前身为百年英国领事馆的传奇柚木洋楼，坐落于湄平河畔安纳塔拉度假村内！主打亚洲高端融合菜（粤菜、川菜、越南菜与精致泰菜同桌点齐）。",
      elderDish: "广式清蒸海鱼、慢炖虫草花老火鸡汤、蟹肉炒饭、清炒有机芦笋、越南鲜虾米纸卷",
      coupleDish: "招牌北京烤鸭/泰北香料烤肉、特调领事馆鸡尾酒",
      recommend: "如果想在2027除夕夜给父母办一场永生难忘、既有中式年味又有顶级仪式感的河畔年夜饭，这里是梦幻之选！",
      seniorTip: "有私密优雅的「暗门书房包间」和一楼临河阳台席，建议提前1个月预订一楼座位免爬楼梯。"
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
      mobilityText: "临河平层木栈台 · 傍晚凉爽微风",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "river-garden"],
      pricePerPerson: "¥75–115/人",
      desc: "清迈享誉三十年的河畔地标餐厅，紧邻那瓦拉大桥北侧，傍晚17:30–19:30柔和灯火与轻柔吉他民谣氛围极佳。",
      elderDish: "姜丝清蒸河鱼、菠萝海鲜炒饭、腰果炒鸡丁、炸春卷、蒜蓉炒空心菜",
      coupleDish: "德国脆皮猪肘（招牌）、泰式烤海鲜拼盘、冰鲜生啤",
      recommend: "适合大年初一轻松收官晚宴，菜品跨中泰西选择极广，早点来（17:30）选靠河远离音箱的安静座。",
      seniorTip: "19:30后乐队音量会稍大，建议17:30早吃早享河景晚霞，20:00前悠闲回酒店。"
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
      mobilityText: "平层临河露台 · 近那瓦拉大桥",
      spiceLevel: "mild",
      foodTags: ["mild-thai", "river-garden"],
      pricePerPerson: "¥70–110/人",
      desc: "与 Good View 相邻的经典河畔餐厅，拥有开阔亲水木台与舒缓江景，泰餐西餐皆有，口味老少咸宜。",
      elderDish: "清炒鲜虾蔬菜、泰式不辣炒河粉、烤鸡配土豆泥、鲜椰子水",
      coupleDish: "黄咖喱蟹、炭烤沙爹拼盘、河畔特调饮品",
      recommend: "如果 Good View 靠河座满位，隔壁几步就是 Riverside，无缝切换绝不跑空。",
      seniorTip: "同理建议傍晚17:30–19:00时段用餐，凉爽安静。"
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
      desc: "通体由纯银、镍与铝合金手工锤打雕琢而成的世界罕见银色佛殿，在斜阳下闪烁璀璨银辉，细节美到窒息。",
      recommend: "下午16:30来看柔和金色斜阳洒在银雕殿壁上，院内还能看到银匠现场手工敲打银器。",
      seniorTip: "注意传统习俗规定女性不可进入主银殿内部，但在院外平地绕殿欣赏建筑雕刻本身已足够惊艳！"
    },
    central_airport: {
      id: "central_airport",
      name: "尚泰清迈机场购物中心",
      en: "Central Chiang Mai Airport",
      grabAddress: "Central Chiang Mai Airport, 2 Mahidol Rd",
      cat: "market",
      lat: 18.76924,
      lng: 98.97572,
      mobility: "high",
      mobilityText: "全室内空调电梯 · 距机场仅5分钟 · 可寄存行李",
      desc: "返程日最完美的「候机休息+伴手礼一站式终点站」！负一层 Tops 超市与泰北特产市集（Kad Luang 室内洁净版）空调充足、物美价廉。",
      recommend: "最后补货：青草膏、金枕榴莲干、皇家蜂蜜、手标泰茶、曼谷包；吃顿舒适热午餐后5分钟直接进机场！",
      seniorTip: "一楼服务台支持免费/低价行李寄存，全商场座椅充足、洗手间整洁，老人候机零奔波。"
    }
  };

  // Helper to resolve HOTEL_STAGE_1 / HOTEL_STAGE_2 dynamically
  // 9-Day Dynamic Itinerary (2027.01.30 Sat - 2027.02.07 Sun)
  const DAYS = [
    {
      day: 1,
      date: "1月30日",
      weekday: "周六",
      lunar: "腊月廿三",
      shortTag: "抵达安顿",
      hotelStage: 1,
      title: "初抵清迈 · 宁曼舒缓安顿与粤菜暖胃",
      summary: "落地清迈不赶景点！15分钟商务车直达宁曼电梯酒店休整，傍晚平地漫步宁曼一号，晚餐地道零辣粤菜让长辈肠胃平稳过渡。",
      tips: "💡 落地贴士：在机场出口或酒店旁7-11买大瓶饮用水、温和防蚊喷雾；清迈昼夜温差大，晚间出门给老人加一件薄外套。",
      slots: [
        {
          id: "d1_s1",
          time: "14:00–15:30",
          period: "抵达入住",
          defaultOpt: "opt_arrival",
          options: [
            {
              id: "opt_arrival",
              placeId: "cnx_airport",
              label: "推荐标准",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "机场商务车接机 → 直达阶段一酒店入住",
              reason: "提前约好7座商务车，15分钟点对点入房休息、喝热茶倒节奏",
              overrideDesc: "落地清迈国际机场（CNX）后乘预约7座专车约15分钟直达入住酒店。不急着出门，先让两位老人在房间吹空调小憩或泡澡解乏。"
            }
          ]
        },
        {
          id: "d1_s2",
          time: "16:30–18:00",
          period: "傍晚舒缓",
          defaultOpt: "opt_onenimman",
          options: [
            {
              id: "opt_onenimman",
              placeId: "one_nimman",
              label: "推荐标准",
              modes: ["standard", "mild"],
              title: "宁曼一号广场平地慢逛 & 买热带水果",
              reason: "下楼即达、零台阶，吹傍晚微风顺便买次日水果"
            },
            {
              id: "opt_spa_d1",
              placeId: "lets_relax_nimman",
              label: "省力解乏",
              modes: ["easy", "indoor"],
              title: "Let's Relax 60分钟足底按摩（消航班水肿）",
              reason: "坐着宽大电动躺椅轻柔按脚，坐完飞机最解乏、全程室内冷气"
            },
            {
              id: "opt_maya_d1",
              placeId: "maya_mall",
              label: "超市补给",
              modes: ["indoor"],
              title: "MAYA商场 Rimping 精品超市采买",
              reason: "全室内空调，一次性买齐矿泉水、鲜切芒果、防晒与药妆"
            }
          ]
        },
        {
          id: "d1_s3",
          time: "18:30–20:00",
          period: "暖胃晚餐",
          defaultOpt: "opt_yangzi",
          options: [
            {
              id: "opt_yangzi",
              placeId: "yangzi_jiang",
              label: "老人首选·零辣",
              modes: ["standard", "mild", "easy", "indoor"],
              title: "扬子江酒家 · 地道港式粤菜热汤",
              reason: "距酒店3分钟车程，清蒸鱼、老火汤、手工点心完全零辣，老人落地最踏实"
            },
            {
              id: "opt_ginger_d1",
              placeId: "ginger_farm_nimman",
              label: "米其林清淡泰餐",
              modes: [],
              title: "Ginger Farm Kitchen（One Nimman 店）",
              reason: "步行2分钟即达，米其林必比登有机泰餐，可全桌要求不辣"
            }
          ]
        },
        {
          id: "d1_s4",
          time: "20:30–21:30",
          period: "夜间可选",
          defaultOpt: "opt_hotel_rest_d1",
          options: [
            {
              id: "opt_hotel_rest_d1",
              placeId: "HOTEL_STAGE_1",
              label: "推荐早休",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "全家早回酒店舒睡养精蓄锐",
              reason: "明天周日早上要逛精华「真心市集」，第一晚早睡最重要"
            },
            {
              id: "opt_sat_market",
              placeId: "wua_lai_market",
              label: "💑 夫妻自由夜游",
              modes: [],
              title: "周六夜市（仅夫妻打卡，老人回房休息）",
              reason: "老人安顿好后，夫妻俩打车15分钟感受清迈周六银器街夜市氛围"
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
      title: "周末限定真心市集 · 海南鸡饭与艺术村慢时光",
      summary: "抓住周日清晨最凉爽的黄金两小时逛树荫满满的「真心市集」，中午尝清迈传奇零辣海南鸡饭，午休后漫游治愈艺术村或享受兰纳SPA。",
      tips: "💡 周日专属提醒：真心市集 08:30–10:30 体验最佳，11点后升温且变挤；晚上周日夜市人潮汹涌，老人回酒店休息切勿勉强。",
      slots: [
        {
          id: "d2_s1",
          time: "08:30–11:00",
          period: "上午亮点",
          defaultOpt: "opt_jingjai",
          options: [
            {
              id: "opt_jingjai",
              placeId: "jing_jai",
              label: "周末必去",
              modes: ["standard", "mild"],
              title: "真心市集 Jing Jai Market（清晨树荫早市）",
              reason: "全平地大树荫、座椅极多、水果咖啡文创品质高，老人逛起来毫无压力"
            },
            {
              id: "opt_maya_d2",
              placeId: "maya_mall",
              label: "不想早起/室内",
              modes: ["easy", "indoor"],
              title: "自然醒 + One Nimman/MAYA 空调悠闲早茶",
              reason: "若老人前晚没睡好，省去外出奔波，在酒店附近吹冷气喝咖啡"
            }
          ]
        },
        {
          id: "d2_s2",
          time: "11:30–13:00",
          period: "清淡午餐",
          defaultOpt: "opt_kiet",
          options: [
            {
              id: "opt_kiet",
              placeId: "kiet_ocha",
              label: "古早零辣",
              modes: ["standard", "mild"],
              title: "奇奥查海南鸡饭（白切嫩鸡+冬瓜热汤）",
              reason: "天然100%不辣、鸡肉软嫩、离真心市集10分钟顺路直达"
            },
            {
              id: "opt_baanlandai_d2",
              placeId: "baan_landai",
              label: "强冷气精致泰餐",
              modes: ["easy", "indoor"],
              title: "Baan Landai 兰带私房泰菜（米其林空调厅）",
              reason: "若中午偏热想坐高级空调厅，提前预约一楼座吃不辣精致泰菜"
            }
          ]
        },
        {
          id: "d2_s3",
          time: "13:30–17:30",
          period: "午休 + 下午慢享",
          defaultOpt: "opt_bkw",
          options: [
            {
              id: "opt_bkw",
              placeId: "baan_kang_wat",
              label: "推荐标准",
              modes: ["standard", "mild"],
              title: "回酒店午休至15:45 → Baan Kang Wat 艺术村喝茶",
              reason: "躲过最热时段，16点斜阳下逛小巧木屋艺术村，随处可坐咖啡馆"
            },
            {
              id: "opt_makkha_d2",
              placeId: "makkha_spa",
              label: "老人纯康养",
              modes: ["easy", "indoor"],
              title: "午休后 → Makkha Spa 90分钟温热草药球按摩",
              reason: "彻底解放双脚，全程凉爽静谧兰纳庭院，记得预约一楼房"
            }
          ]
        },
        {
          id: "d2_s4",
          time: "18:30–20:00",
          period: "庭院晚餐",
          defaultOpt: "opt_houseginger",
          options: [
            {
              id: "opt_houseginger",
              placeId: "house_by_ginger",
              label: "推荐标准",
              modes: ["standard", "indoor"],
              title: "The House by Ginger（米其林复古庭院泰餐）",
              reason: "高颜值室内空调老洋房，凤梨炒饭/腰果鸡丁温和美味，氛围极好"
            },
            {
              id: "opt_jth_d2",
              placeId: "jia_tong_heng",
              label: "改吃中餐海鲜",
              modes: ["mild", "easy"],
              title: "谢桐兴潮州酒楼（清蒸海鲜+中式热菜）",
              reason: "若老人想吃熟悉的中式热汤炒菜，一键切到百年潮汕名店"
            }
          ]
        },
        {
          id: "d2_s5",
          time: "20:15–21:30",
          period: "夜间可选",
          defaultOpt: "opt_rest_d2",
          options: [
            {
              id: "opt_rest_d2",
              placeId: "HOTEL_STAGE_1",
              label: "推荐休息",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "回酒店喝热茶泡脚休息",
              reason: "周日夜市水泄不通，老人回酒店舒缓腿脚最安心"
            },
            {
              id: "opt_sunday_mkt",
              placeId: "sunday_market",
              label: "💑 夫妻自由打卡",
              modes: [],
              title: "周日夜市（仅夫妻快逛45分钟）",
              reason: "The House by Ginger 步行5分钟即塔佩门夜市起点，夫妻可顺路体验"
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
      title: "兰纳古韵轻漫游 · 帕辛寺、契迪龙寺与园林SPA",
      summary: "精选古城最经典且全平地无长台阶的两大名寺，车停门口轻松礼佛；中午米其林私房泰餐，下午安排高口碑园林SPA彻底放松。",
      tips: "💡 进寺着装提醒：全家今日穿有袖上衣 + 过膝长裤/长裙，穿一脚蹬软底平底鞋（入殿需脱鞋，一脚蹬老人不用弯腰系鞋带！）。",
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
              reason: "全平石板院落无长台阶，清晨人少清凉，车停侧门步数极少"
            },
            {
              id: "opt_fah_am",
              placeId: "fah_lanna_spa",
              label: "全室内放空",
              modes: ["indoor"],
              title: "上午睡懒觉 → 直接预约 Fah Lanna 晨间SPA",
              reason: "遇下雨或老人腿酸不想逛寺庙，无缝切换园林水疗慢节奏"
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
              reason: "离帕辛寺车程仅3分钟，全程平地树荫长椅多，绕半圈拍照不走回头路"
            },
            {
              id: "opt_thaphae_am",
              placeId: "tha_phae_gate",
              label: "轻松拍合影",
              modes: ["easy"],
              title: "跳过第二座寺 → 塔佩门合影+冷气咖啡馆坐歇",
              reason: "怕连逛两寺审美疲劳/累脚，直接去塔佩门拍张全家福就坐下来喝茶"
            },
            {
              id: "opt_onenimman_d3",
              placeId: "one_nimman",
              label: "避热室内逛店",
              modes: ["indoor"],
              title: "One Nimman 室内文创店 + 咖啡歇脚",
              reason: "全室内吹空调避开日照"
            }
          ]
        },
        {
          id: "d3_s3",
          time: "11:45–13:15",
          period: "精致午餐",
          defaultOpt: "opt_baanlandai_d3",
          options: [
            {
              id: "opt_baanlandai_d3",
              placeId: "baan_landai",
              label: "推荐标准",
              modes: ["standard", "easy", "indoor"],
              title: "Baan Landai 兰带私房泰菜（米其林推荐）",
              reason: "距契迪龙寺仅5分钟，空调典雅，红酒炖猪肋排软烂不辣老人超爱"
            },
            {
              id: "opt_kiet_d3",
              placeId: "kiet_ocha",
              label: "超清淡简餐",
              modes: ["mild"],
              title: "奇奥查海南鸡饭 + 热冬瓜汤",
              reason: "清淡无负担，快速吃完早早回酒店午休"
            }
          ]
        },
        {
          id: "d3_s4",
          time: "15:45–17:45",
          period: "午休后疗愈",
          defaultOpt: "opt_fahlanna",
          options: [
            {
              id: "opt_fahlanna",
              placeId: "fah_lanna_spa",
              label: "推荐康养",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "午休后 → Fah Lanna 古城园林SPA（免费接送）",
              reason: "90分钟温和草药热敷/足底舒缓，彻底缓解前三天舟车劳顿"
            },
            {
              id: "opt_thaphae_pm",
              placeId: "tha_phae_gate",
              label: "日落打卡",
              modes: [],
              title: "塔佩门傍晚柔光全家福 + 护城河畔喝茶",
              reason: "如果昨天已做过SPA，傍晚柔光去塔佩门拍全家福再喝杯下午茶"
            }
          ]
        },
        {
          id: "d3_s5",
          time: "18:30–20:00",
          period: "舒适晚餐",
          defaultOpt: "opt_ginger_d3",
          options: [
            {
              id: "opt_ginger_d3",
              placeId: "ginger_farm_nimman",
              label: "推荐标准",
              modes: ["standard", "easy", "indoor"],
              title: "Ginger Farm Kitchen（宁曼有机泰餐）",
              reason: "回到宁曼酒店旁用餐，吃饱散步2分钟就能上楼休息"
            },
            {
              id: "opt_yangzi_d3",
              placeId: "yangzi_jiang",
              label: "换中餐暖胃",
              modes: ["mild"],
              title: "扬子江酒家（粤菜热粥/清蒸鱼）",
              reason: "连吃两天泰餐后换一顿清鲜粤菜调剂肠胃"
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
      shortTag: "素贴缆车",
      hotelStage: 1,
      title: "素贴山缆车轻祈福 · 绿野仙踪雨林午宴",
      summary: "预约7座舒适包车！坐玻璃斜行缆车2分钟直上双龙寺免爬306级台阶（若老人晕山路可一键切换平地悟孟寺）；中午在梦幻雨林花园餐厅用餐。",
      tips: "💡 今日包车最舒适：安排丰田海狮/阿尔法全天包车；若两位老人平时容易晕盘山路，请果断点击上方「🛋️ 老人省力少步」一键切至零山路的悟孟寺+静心湖！",
      slots: [
        {
          id: "d4_s1",
          time: "08:30–11:15",
          period: "上午核心",
          defaultOpt: "opt_doisuthep",
          options: [
            {
              id: "opt_doisuthep",
              placeId: "doi_suthep",
              label: "推荐·缆车免爬楼",
              modes: ["standard", "mild"],
              title: "素贴山双龙寺（⭐ 乘缆车直达金塔平台）",
              reason: "绕过306级长楼梯坐缆车登顶俯瞰清迈全城！提醒司机平缓慢开防晕车"
            },
            {
              id: "opt_watumong",
              placeId: "wat_umong",
              label: "零山路·极省力",
              modes: ["easy"],
              title: "悟孟寺（平地森林禅寺听风喂鱼）",
              reason: "完全不走盘山弯道！森荫凉爽平地慢逛，怕晕车或膝盖敏感老人首选"
            },
            {
              id: "opt_chom_am",
              placeId: "chom_cafe",
              label: "雨天/避晒",
              modes: ["indoor"],
              title: "睡到自然醒 → 直接去 Chom Cafe 雨林玻璃房喝早茶",
              reason: "若逢山间起雾/下雨，直接在空调玻璃房赏雾气瀑布"
            }
          ]
        },
        {
          id: "d4_s2",
          time: "11:45–13:30",
          period: "花园午宴",
          defaultOpt: "opt_chom",
          options: [
            {
              id: "opt_chom",
              placeId: "chom_cafe",
              label: "推荐标准",
              modes: ["standard", "easy", "indoor"],
              title: "Chom Cafe 绿野仙踪雨林花园餐厅",
              reason: "下山顺路15分钟！冷气室内厅用餐+出门两步仙雾瀑布拍大片"
            },
            {
              id: "opt_yangzi_d4",
              placeId: "yangzi_jiang",
              label: "回宁曼吃粤菜",
              modes: ["mild"],
              title: "下山直回宁曼 · 扬子江酒家点心午茶",
              reason: "想喝广式早茶吃热粥点心，下山15分钟直回酒店旁"
            }
          ]
        },
        {
          id: "d4_s3",
          time: "14:00–17:30",
          period: "午休 + 湖畔落日",
          defaultOpt: "opt_angkaew",
          options: [
            {
              id: "opt_angkaew",
              placeId: "ang_kaew",
              label: "推荐标准",
              modes: ["standard", "mild"],
              title: "回酒店午休至16:15 → 清迈大学静心湖看日落",
              reason: "距宁曼仅8分钟！坐在平整湖畔木椅吹风看素贴山倒影与夕阳"
            },
            {
              id: "opt_hotel_chill_d4",
              placeId: "HOTEL_STAGE_1",
              label: "酒店彻底躺平",
              modes: ["easy", "indoor"],
              title: "下午酒店泳池/房间彻底休整（明早换酒店）",
              reason: "早上逛山已够充实，下午在酒店吹空调午睡、整理行李最省力"
            }
          ]
        },
        {
          id: "d4_s4",
          time: "18:30–20:00",
          period: "海鲜中餐",
          defaultOpt: "opt_jth_d4",
          options: [
            {
              id: "opt_jth_d4",
              placeId: "jia_tong_heng",
              label: "推荐·中式暖胃",
              modes: ["standard", "mild", "easy", "indoor"],
              title: "谢桐兴酒楼（清迈百年潮州海鲜合菜）",
              reason: "米其林推荐！清蒸鲈鱼、蚝仔煎、上汤豆苗，给父母一顿大满足的中式大餐"
            },
            {
              id: "opt_ginger_d4",
              placeId: "ginger_farm_nimman",
              label: "酒店旁懒人餐",
              modes: [],
              title: "酒店楼下 One Nimman 轻松用餐",
              reason: "不想再坐车出门，下楼2分钟搞定晚饭"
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
      shortTag: "转场河畔",
      hotelStage: 2,
      title: "优雅转场湄平河畔 · 花艺午茶与度假村躺平日",
      summary: "今天不赶任何景点！自然醒退房，顺路快买瓦洛洛鲜果特产，在湄平河花艺画廊享用早午餐，14:00 入住后4晚的河畔轻奢度假村彻底进入躺平康养模式。",
      tips: "💡 换酒店无缝策略：提前约好7座车11:00来大堂装行李，先放车上吃完午饭直接开到河畔度假村办理入住，老人全程不用拎一件行李！",
      slots: [
        {
          id: "d5_s1",
          time: "10:15–11:15",
          period: "退房顺路",
          defaultOpt: "opt_warorot",
          options: [
            {
              id: "opt_warorot",
              placeId: "warorot",
              label: "顺路淘鲜果",
              modes: ["standard", "mild"],
              title: "退房顺停 · 瓦洛洛市场一楼快买龙眼干&草莓",
              reason: "在前往河畔酒店必经之路上！只逛平层入口35分钟买新鲜水果和干货"
            },
            {
              id: "opt_direct_woo",
              placeId: "woo_cafe",
              label: "跳过市场·极省力",
              modes: ["easy", "indoor"],
              title: "跳过市场 → 直接去 Woo Cafe 空调花艺画廊坐歇",
              reason: "老人怕市场闷热嘈杂？直接去河畔绝美花艺餐厅吹空调喝早茶"
            }
          ]
        },
        {
          id: "d5_s2",
          time: "11:45–13:30",
          period: "花艺午餐",
          defaultOpt: "opt_woo",
          options: [
            {
              id: "opt_woo",
              placeId: "woo_cafe",
              label: "推荐标准",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "Woo Cafe & Art Gallery（鲜花画廊轻食泰餐）",
              reason: "满屋鲜花绿植冷气十足，清汤牛肉粉与热茶轻盈舒服，吃完正好14点办入住"
            },
            {
              id: "opt_deckone_lunch",
              placeId: "deck_one",
              label: "直接看河景",
              modes: [],
              title: "Deck One 湄平河畔全景午餐",
              reason: "想提早感受湄平河水景微风，中西泰融合口味老少皆宜"
            }
          ]
        },
        {
          id: "d5_s3",
          time: "14:00–17:30",
          period: "入住躺平",
          defaultOpt: "opt_checkin_s2",
          options: [
            {
              id: "opt_checkin_s2",
              placeId: "HOTEL_STAGE_2",
              label: "核心康养·必选",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "办理入住阶段二河畔酒店 · 午睡 + 河畔下午茶发呆",
              reason: "整个下午留给度假村！睡饱午觉、在绿荫草坪/河边喝茶聊天、泡泳池或预约酒店SPA",
              overrideDesc: "正式切换到后4晚的湄平河畔轻奢度假据点！行程已过半，专门空出整整半天不排任何景点，让两位老人彻底恢复元气，迎接接下来的皇家花园与鲜花节！"
            }
          ]
        },
        {
          id: "d5_s4",
          time: "18:00–19:45",
          period: "河畔微风晚餐",
          defaultOpt: "opt_deckone_din",
          options: [
            {
              id: "opt_deckone_din",
              placeId: "deck_one",
              label: "推荐标准",
              modes: ["standard", "mild"],
              title: "Deck One 湄平河岸落日晚餐",
              reason: "水边微风与温柔灯光，可点不辣Pad Thai、烤鱼、意面，氛围极佳"
            },
            {
              id: "opt_hotel_din_d5",
              placeId: "HOTEL_STAGE_2",
              label: "不出酒店·最轻松",
              modes: ["easy", "indoor"],
              title: "直接在河畔度假村内享用河景晚餐",
              reason: "今天彻底不出门，吃完饭慢慢散步回房最惬意"
            },
            {
              id: "opt_goodview_d5",
              placeId: "good_view",
              label: "热闹河岸老店",
              modes: [],
              title: "The Good View 河畔轻音乐餐厅",
              reason: "菜品选择极广，早点17:30来坐临河安静区"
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
      shortTag: "皇家花园",
      hotelStage: 2,
      title: "皇家花园电瓶车赏兰 · 黑森林瀑布午宴 & 夜间动物园",
      summary: "专为老人定制的「全程电瓶车零暴走自然日」！上午坐观光电瓶车畅游2月鲜花巅峰期的皇家花园，中午在黑森林瀑布餐厅大快朵颐，傍晚坐电瓶车近距离喂长颈鹿！",
      tips: "💡 路线超顺（全程包车）：皇家花园、黑森林餐厅、夜间动物园全都在清迈西南角，互相车程仅5–8分钟！下午回酒店睡足2小时再去夜间动物园，晚风微凉一定带外套。",
      slots: [
        {
          id: "d6_s1",
          time: "09:00–11:30",
          period: "上午精华",
          defaultOpt: "opt_royalpark",
          options: [
            {
              id: "opt_royalpark",
              placeId: "royal_park",
              label: "老人满分·电瓶车",
              modes: ["standard", "easy", "mild"],
              title: "拉查帕皇家花园（⭐ 全程观光电瓶车/高尔夫车）",
              reason: "2月初兰花与万花齐放，坐电瓶车赏兰纳金殿和冷气兰花馆，几乎不走路"
            },
            {
              id: "opt_hotel_am_d6",
              placeId: "HOTEL_STAGE_2",
              label: "雨天/宅度假",
              modes: ["indoor"],
              title: "酒店晨间河景慢早 + 室内SPA休整",
              reason: "若遇阴雨或想纯躺平，睡到10点直接出发去黑森林吃午饭"
            }
          ]
        },
        {
          id: "d6_s2",
          time: "11:50–13:30",
          period: "雨林午宴",
          defaultOpt: "opt_khaomao",
          options: [
            {
              id: "opt_khaomao",
              placeId: "khao_mao",
              label: "米其林雨林必吃",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "黑森林瀑布餐厅 Khao Mao-Khao Fang",
              reason: "距皇家花园仅8分钟！参天瀑布热带雨林里吃椰青焗海鲜与菠萝炒饭，有空调区"
            },
            {
              id: "opt_chom_d6",
              placeId: "chom_cafe",
              label: "备选花园餐厅",
              modes: [],
              title: "Chom Cafe 绿野仙踪餐厅（若黑森林满位）",
              reason: "同样在皇家花园附近5分钟车程，仙雾溪流极美"
            }
          ]
        },
        {
          id: "d6_s3",
          time: "14:00–16:30",
          period: "必备午休",
          defaultOpt: "opt_nap_d6",
          options: [
            {
              id: "opt_nap_d6",
              placeId: "HOTEL_STAGE_2",
              label: "充电两小时",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "回湄平河畔酒店吹空调午休",
              reason: "避开下午最热时段，睡个好觉晚上才有精力开心喂长颈鹿"
            }
          ]
        },
        {
          id: "d6_s4",
          time: "17:00–19:45",
          period: "傍晚奇遇",
          defaultOpt: "opt_nightsafari",
          options: [
            {
              id: "opt_nightsafari",
              placeId: "night_safari",
              label: "推荐·电瓶车免走",
              modes: ["standard", "mild"],
              title: "清迈夜间动物园（⭐ 只坐南北两线敞篷电瓶车）",
              reason: "坐在车上亲手拿胡萝卜喂长颈鹿、斑马，跳过步行道全程省力又新奇"
            },
            {
              id: "opt_rivercruise",
              placeId: "river_cruise",
              label: "不坐远车·更柔和",
              modes: ["easy"],
              title: "湄平河傍晚木船游船 + 河畔轻晚餐",
              reason: "不想再开20分钟去郊区？就在酒店附近坐木船顺河吹风看夕阳"
            },
            {
              id: "opt_hotel_spa_d6",
              placeId: "HOTEL_STAGE_2",
              label: "室内纯康养",
              modes: ["indoor"],
              title: "留酒店水疗 + 河畔悠闲晚宴",
              reason: "遇降温或细雨，直接在度假村室内享用舒心热晚餐"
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
      title: "🏮 除夕 & 鲜花节开幕 · 抢先错峰赏花展与团圆年夜饭",
      summary: "2027清迈鲜花节开幕第一天！趁清晨人最少抢先平地漫游农布哈德花海拍全家福，下午酒店休整视频拜年，晚上盛大温馨的「清迈除夕团圆年夜饭」！",
      tips: "🏮 除夕重大提醒：今天上午去农布哈德公园赏花展，比明天周六少一半人、零封路！除夕年夜饭（谢桐兴 / 安纳塔拉 Service 1921 / 扬子江）务必提前 1 个月完成预订！",
      slots: [
        {
          id: "d7_s1",
          time: "08:30–10:45",
          period: "🌺 鲜花节开幕抢先看",
          defaultOpt: "opt_buakhard_fri",
          options: [
            {
              id: "opt_buakhard_fri",
              placeId: "nong_buak_hard",
              label: "强烈推荐·错峰",
              modes: ["standard", "easy", "mild"],
              title: "农布哈德公园鲜花节主会场（开幕首日清晨赏花）",
              reason: "全平地公园，花艺刚布展最新鲜，趁周六大封路前从容赏兰花郁金香拍全家福！"
            },
            {
              id: "opt_woo_fri",
              placeId: "woo_cafe",
              label: "全室内花艺",
              modes: ["indoor"],
              title: "瓦革老街漫游 + Woo Cafe 室内花海喝茶",
              reason: "若上午太晒或想极度清静，在河畔室内鲜花玻璃房赏花歇脚"
            }
          ]
        },
        {
          id: "d7_s2",
          time: "11:45–13:15",
          period: "轻松午餐",
          defaultOpt: "opt_deckone_d7",
          options: [
            {
              id: "opt_deckone_d7",
              placeId: "deck_one",
              label: "轻食留胃给年夜饭",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "Deck One 河畔清淡轻午餐（给年夜饭留肚子）",
              reason: "晚上有丰盛年夜饭，中午吃得清淡舒爽就好，回河畔酒店极近"
            },
            {
              id: "opt_kiet_d7",
              placeId: "kiet_ocha",
              label: "顺路海南鸡饭",
              modes: [],
              title: "奇奥查海南鸡饭（清淡快餐）",
              reason: "逛完农布哈德公园顺路回程吃碗鸡饭热汤，经济轻负担"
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
              title: "河畔酒店午休 · 给国内亲友视频拜年 & 换新衣",
              reason: "养足精神，换上喜庆新衣准备迎接清迈除夕夜团圆宴！"
            }
          ]
        },
        {
          id: "d7_s4",
          time: "18:00–20:30",
          period: "🏮 除夕团圆年夜饭",
          defaultOpt: "opt_eve_jth",
          options: [
            {
              id: "opt_eve_jth",
              placeId: "jia_tong_heng",
              label: "中式年味首选",
              modes: ["standard", "mild", "easy", "indoor"],
              title: "谢桐兴酒楼 · 潮州海鲜大圆桌年夜饭（需提前订）",
              reason: "清蒸大鱼年年有余、脆皮乳猪、蒜蓉大虾、干贝羹，离河畔酒店极近，满满家乡年味！"
            },
            {
              id: "opt_eve_1921",
              placeId: "service_1921",
              label: "顶奢河畔仪式感",
              modes: [],
              title: "The Service 1921（安纳塔拉百年洋楼 · 粤泰合菜私宴）",
              reason: "如果希望除夕夜格外浪漫奢华，百年领事馆洋楼提供精致粤菜+泰菜，就在湄平河畔"
            },
            {
              id: "opt_eve_yangzi",
              placeId: "yangzi_jiang",
              label: "精致港式粤菜宴",
              modes: [],
              title: "扬子江酒家 · 正宗港式粤菜团圆桌",
              reason: "极致清鲜港式蒸鱼炖汤，适合最钟爱广式口味的长辈"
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
      title: "🎊 大年初一 × 清迈鲜花节盛大花车巡游日",
      summary: "全趟旅程的最高潮！因为住湄平河畔，清晨轻松直达花车起点「那瓦拉大桥」，坐着喝咖啡看漫天鲜花花车缓缓巡游，完全避开塔佩门大拥堵；下午午休，傍晚赏灯光花车或悠闲河畔欢聚！",
      tips: "🌺 鲜花节巡游保命贴士：07:00–13:00 塔佩路与护城河大面积封路！切勿打车穿古城；打开地图右上角「🌺 花车巡游路线」即可直观看到整条巡游轨迹与观礼位。带轻便折叠凳、防晒帽和温水！",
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
              label: "⭐ 老人最佳观礼位",
              modes: ["standard", "mild"],
              title: "那瓦拉大桥起点 & 塔佩路东段 · 坐赏百花巡游",
              reason: "距河畔酒店仅3–8分钟！先近距离拍静止花车，再找树荫/咖啡座坐看启程，10点前从容撤退！"
            },
            {
              id: "opt_parade_skip",
              placeId: "HOTEL_STAGE_2",
              label: "不起早·晚赏灯光车",
              modes: ["easy", "indoor"],
              title: "初一睡到自然醒（下午傍晚再去公园看静止灯光花车）",
              reason: "若老人不想早起或怕人多日晒，所有花车巡游后全停在农布哈德公园，傍晚凉爽慢慢看同样震撼！"
            }
          ]
        },
        {
          id: "d8_s2",
          time: "11:00–13:00",
          period: "初一丰盛午膳",
          defaultOpt: "opt_hotel_brunch_d8",
          options: [
            {
              id: "opt_hotel_brunch_d8",
              placeId: "HOTEL_STAGE_2",
              label: "避堵首选",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "回河畔酒店吃早午餐 + 彻底午休（避开中午大封路）",
              reason: "周六中午古城周边严重堵车，回河畔度假村吃顿好饭睡午觉最明智！"
            },
            {
              id: "opt_woo_d8",
              placeId: "woo_cafe",
              label: "河东岸顺路吃",
              modes: [],
              title: "河东岸 Woo Cafe 鲜花早午餐（不受古城封路影响）",
              reason: "在湄平河东侧不用跨河进城，走路或短途车即达"
            }
          ]
        },
        {
          id: "d8_s3",
          time: "16:30–18:00",
          period: "初一下午轻游",
          defaultOpt: "opt_buakhard_lights",
          options: [
            {
              id: "opt_buakhard_lights",
              placeId: "nong_buak_hard",
              label: "🌺 灯光花车静态展",
              modes: ["standard", "mild"],
              title: "农布哈德公园 · 傍晚赏停泊花车与初夜花灯",
              reason: "巡游结束后全部巨型花车都停在公园里亮灯展示，傍晚凉风习习、贴近细看鲜花工艺！"
            },
            {
              id: "opt_silver_d8",
              placeId: "wat_sri_suphan",
              label: "小众精巧打卡",
              modes: ["easy"],
              title: "清迈银庙（傍晚斜阳外观拍照20分钟）",
              reason: "如果昨天已逛够农布哈德公园，顺路看一眼璀璨罕见的纯银佛殿外观"
            },
            {
              id: "opt_spa_d8",
              placeId: "HOTEL_STAGE_2",
              label: "酒店纯放松",
              modes: ["indoor"],
              title: "酒店河畔喝初一新春茶 + 告别SPA",
              reason: "完全不折腾，在河畔听风聊天度过悠闲大年初一"
            }
          ]
        },
        {
          id: "d8_s4",
          time: "18:30–20:15",
          period: "告别收官晚宴",
          defaultOpt: "opt_goodview_d8",
          options: [
            {
              id: "opt_goodview_d8",
              placeId: "good_view",
              label: "推荐河畔欢聚",
              modes: ["standard", "mild"],
              title: "The Good View 湄平河畔收官庆功宴",
              reason: "坐拥湄平河灯火与清风，清蒸鱼、烤猪肘、菠萝炒饭举杯庆祝大年初一！"
            },
            {
              id: "opt_riverside_d8",
              placeId: "riverside_bar",
              label: "隔壁无缝备选",
              modes: [],
              title: "The Riverside 河畔老牌景观餐厅",
              reason: "若 Good View 河景桌满位，隔壁几步无缝平替"
            },
            {
              id: "opt_house_d8",
              placeId: "house_by_ginger",
              label: "室内空调庭院",
              modes: ["easy", "indoor"],
              title: "The House by Ginger 室内典雅泰餐",
              reason: "喜欢安静空调老洋房氛围，用米其林美味为清迈之旅画上句号"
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
      shortTag: "采买返程",
      hotelStage: 2,
      title: "河畔自然醒 · 空调一站采买伴手礼与舒适送机",
      summary: "睡到自然醒吃最后一顿河畔早餐，退房后在距机场仅5分钟的尚泰购物中心吹空调轻松买齐伴手礼、吃饱热午饭，从容候机返程。",
      tips: "💡 返程贴士：液体香薰/青草膏超100ml务必托运；新鲜山竹/芒果不能带入中国海关，请在尚泰超市买真空冻干榴莲干、芒果干、龙眼干与手标泰茶！",
      slots: [
        {
          id: "d9_s1",
          time: "09:00–11:30",
          period: "悠闲退房",
          defaultOpt: "opt_checkout",
          options: [
            {
              id: "opt_checkout",
              placeId: "HOTEL_STAGE_2",
              label: "自然醒退房",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "享用最后一顿湄平河畔早餐 · 从容收拾行李退房",
              reason: "检查护照、老人常用药与充电器，7座送机专车直接来大堂装行李"
            }
          ]
        },
        {
          id: "d9_s2",
          time: "12:00–14:30",
          period: "伴手礼 & 午饭",
          defaultOpt: "opt_central_ap",
          options: [
            {
              id: "opt_central_ap",
              placeId: "central_airport",
              label: "推荐·距机场5分钟",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "尚泰清迈机场购物中心（一站买齐+热午饭+吹空调）",
              reason: "负一层超市与特产区一应俱全、电梯座椅充足，吃完直接5分钟进机场，零焦虑！"
            },
            {
              id: "opt_warorot_d9",
              placeId: "warorot",
              label: "补淘老市场干货",
              modes: [],
              title: "顺路快停瓦洛洛市场补买龙眼干/鲜花干果",
              reason: "若航班在傍晚时间充裕，可最后去老市场补货"
            }
          ]
        },
        {
          id: "d9_s3",
          time: "航班前 2.5h",
          period: "圆满送机",
          defaultOpt: "opt_flyhome",
          options: [
            {
              id: "opt_flyhome",
              placeId: "cnx_airport",
              label: "舒适返程",
              modes: ["standard", "easy", "mild", "indoor"],
              title: "7座专车送抵清迈国际机场（CNX）· 满载花香返程",
              reason: "尚泰过去仅5分钟车程，从容托运办退税（单店满2000泰铢可办VAT退税）",
              overrideDesc: "祝两位长辈和你们一路顺风！2027丁未羊年春节在清迈的鲜花与暖阳中圆满开启，平安凯旋！"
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

  // Packing Checklist Tailored for Late Jan - Early Feb Seniors
  const PACKING_LIST = [
    { id: "pk_jacket", text: "早晚薄羽绒马甲/针织开衫（早晚约15°C，室内冷气足）" },
    { id: "pk_shoes", text: "老人防滑一脚蹬平底软鞋（进寺脱鞋免弯腰系鞋带）" },
    { id: "pk_stool", text: "超轻便携折叠凳 / 折叠拐杖（初一看鲜花节花车神器！）" },
    { id: "pk_sun", text: "宽檐遮阳帽 + 墨镜 + 轻便防晒晴雨伞（白天紫外线强）" },
    { id: "pk_meds", text: "老人常用处方药 + 肠胃药 + 晕车贴（素贴山盘山路备用）" },
    { id: "pk_mask", text: "KN95 透气口罩若干（2月初偶有空气干燥或轻微山雾）" },
    { id: "pk_thermos", text: "轻便保温杯（随时给两位老人倒温热开水）" },
    { id: "pk_cash", text: "泰铢现金（建议备约15,000–20,000泰铢，市集/小费/门票常用）" },
    { id: "pk_temple", text: "进寺过膝长裤/长裙 + 有袖上衣（双龙寺/帕辛寺着装要求）" },
    { id: "pk_apps", text: "手机提前装好 Grab / Bolt 打车、Google Maps 与泰铢汇率App" }
  ];

  return {
    FLOWER_PARADE_ROUTE,
    PARADE_VIEWING_SPOTS,
    HOTELS,
    PLACES,
    DAYS,
    PHRASES,
    PACKING_LIST
  };
})();
