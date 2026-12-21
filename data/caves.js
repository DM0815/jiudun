// Original playable sections. Each node gives horizontal offset (% of span),
// depth (m) and a display radius. Only dimensions in the notes are documented.
// Branches are projected onto the section, not surveyed 3D coordinates.
const caveSections = {
  '九顿天窗': {
    span: 100, temperature: 21,
    source: 'https://caa1993.org.cn/content/86/2683.shtml',
    map: 'https://m.bjnews.com.cn/detail/1698314950129626.html',
    report: 'https://mp.weixin.qq.com/s/Gc56Jh6hug9cc9-NOh9sYQ',
    zh: '南洞约 60 m 处转折。北洞约 40 m 处横向延伸约 20 m，随后进入窄井。连接段约 105–120 m，图中仅展示上段。',
    en: 'South bend at about 60 m. North entrance at 40 m, a 20 m traverse and a narrow shaft. Link at roughly 105–120 m. Upper section only.',
    paths: [
      [[0,0,15],[-10,16,14],[-22,30,10],[-31,44,7],[-34,60,7],[-23,62,7],[-18,84,9],[-8,105,10],[0,112,9]],
      [[0,0,15],[7,17,14],[11,40,8],[21,41,5],[31,42,5],[33,55,4],[34,75,5],[30,94,6],[21,101,7],[12,120,9],[0,112,9]],
      [[-31,44,7],[-43,47,5]],
    ],
    survey: [-43,47], labels: [[-31,44,'南洞石廊'],[31,42,'北洞竖井']],
  },
  '都安吞烈化石洞': {
    span: 65, temperature: 21, visibility: 7,
    source: 'https://www.hellodive.com/news/125.html',
    zh: '洞深约 67 m，能见度约 5–7 m。化石岩壁向下收窄，40 多米处越过岩檐进入较大的空间，上方有树根。',
    en: 'Reported depth about 67 m, visibility 5–7 m. Fossil walls taper toward a lip below 40 m, opening into a wider space. Roots hang overhead.',
    paths: [
      [[0,0,13],[7,9,17],[3,20,14],[-11,31,10],[-17,42,6],[-4,46,7],[14,49,15],[19,54,10]],
      [[3,20,14],[22,16,9],[32,7,7]],
    ],
  },
  '都安太阳天窗': {
    span: 46, source: 'https://www.hellodive.com/news/125.html',
    zh: '半洞内可见天光，斜坡尽头约 30 m 处为狭窄洞口。',
    en: 'Daylight reaches down the slope to a narrow opening at about 30 m.',
    paths: [[[0,0,15],[2,5,14],[15,11,13],[22,17,10],[33,23,8],[35,29,5],[35,30,4]]],
  },
  '真荣田岬青之洞窟': {
    span: 80, source: 'https://www.aruguide.jp/lang_en/about_blue_cave',
    zh: '海蚀洞与外海相通，浅水洞口有明显的蓝色反光。',
    en: 'A shallow sea cave opens to the ocean, with blue light reflected at the mouth.',
    paths: [[[0,0,16],[0,3,17],[-8,6,13],[-23,7,10],[-36,6,12],[-42,4,15]]],
  },
  '塞班蓝洞': {
    span: 72, source: 'https://www.hellodive.com/news/1562813017.html',
    zh: '天坑内三条出海通道，报道深度分别为 10–20、22 和 10–13 m。三门并列投影。',
    en: 'Three sea passages reported at 10–20, 22 and 10–13 m, projected side by side.',
    paths: [
      [[0,0,12],[0,5,17],[0,9,13],[3,14,6],[0,20,7],[0,22,9]],
      [[0,9,13],[-18,11,7],[-31,16,7],[-42,17,10]],
      [[0,9,13],[14,8,7],[30,12,6],[43,12,10]],
    ],
  },
  '卡帕岛燕子洞': {
    span: 58, source: 'https://divemap.be/dive-sites/swallows-cave-vavau.html',
    zh: '入口约宽 6 m、深 4.5 m，洞内展开为大厅，底部约 18 m。',
    en: 'The mouth is about 6 m wide and 4.5 m deep, opening into a hall with a floor near 18 m.',
    paths: [
      [[0,0,11],[-7,4.5,6],[-20,6,9],[-28,9,18],[-24,14,15],[-23,18,10]],
      [[-28,9,18],[-37,4,11]],
    ],
  },
  '大蓝洞': {
    span: 340, source: 'https://www.padi.com/dive-site/belize/the-great-blue-hole/',
    zh: '近圆形海坑直径约 300 m，深逾百米。任务截取上层水域。',
    en: 'A roughly circular marine sinkhole about 300 m across and over 100 m deep. Upper section only.',
    paths: [
      [[0,0,41],[0,12,42],[0,24,39],[0,34,37],[0,42,39]],
      [[0,34,37],[34,36,8],[42,40,6]],
    ],
  },
  '双眼洞': {
    span: 110, source: 'https://alertdiver.eu/en_US/articles/cult-dive-cenote-dos-ojos/',
    zh: '两处相邻天坑，浅层廊道有密集钟乳石。剖面截取天坑之间的洞段。',
    en: 'Two neighbouring cenotes with speleothems in shallow passages. Section between the openings.',
    paths: [
      [[0,0,14],[1,3,13],[8,6,8],[20,7,6],[29,6,7],[39,8,12],[31,10,8]],
      [[39,8,12],[38,4,12],[39,0,14]],
      [[8,6,8],[-12,5,6],[-21,7,7],[-32,6,8]],
    ],
  },
  '雷塞尔泉洞': {
    span: 740, source: 'https://grottomap.org/entrance/2-m6Txm9/ressel',
    map: 'https://plongeesout.ffspeleo.fr/ressel_new.html',
    zh: '两条岩廊分流后汇合，井道分级下落至约 30、45 m，再向 55 m 倾斜。仅显示入口段。',
    en: 'Two galleries rejoin before a stepped shaft to about 30 and 45 m and a slope to 55 m. Entrance section only.',
    paths: [
      [[0,0,9],[1,6,8],[7,12,6],[19,10,6],[31,11,6],[41,17,7],[41,26,8]],
      [[7,12,6],[14,19,5],[28,21,5],[41,17,7]],
      [[41,26,8],[39,30,5],[34,31,5],[34,45,5],[22,55,8]],
    ],
  },
  '达哈卜蓝洞': {
    span: 130, source: 'https://www.deeperblue.com/diving-dahab-blue-hole-arch/',
    zh: '竖向海坑，深拱门约 26 m 长，通向红海外海。只显示上段及拱门。',
    en: 'A vertical sinkhole with an arch roughly 26 m long opening into the Red Sea. Upper shaft and arch only.',
    paths: [
      [[0,0,18],[-4,14,18],[-5,29,16],[-2,43,14],[3,56,12],[15,59,6],[35,59,7]],
      [[35,59,7],[43,46,9],[44,26,8],[43,6,8]],
    ],
  },
  '布拉科纳蓝眼洞': {
    span: 85, source: 'https://website.atlanticstar.cv/diving-the-sites/',
    zh: '报道入口深约 28 m，水下通道通往顶部透光的洞室。',
    en: 'A submerged passage from an entrance at about 28 m leads into a chamber lit from above.',
    paths: [
      [[0,0,11],[-8,10,13],[-8,20,10],[0,28,7],[17,26,6],[29,21,8],[34,14,15]],
      [[34,14,15],[36,5,6],[36,0,5]],
    ],
  },
  '大教堂岩洞': {
    span: 62, source: 'https://www.padi.com/dive-site/republic-of-mauritius/cathedral-5/',
    zh: '毛里求斯西岸海底巨石间有拱门、断崖和洞室。',
    en: 'Arches, drop-offs and chambers between massive boulders off the west coast of Mauritius.',
    paths: [
      [[0,0,16],[-13,8,12],[-21,15,6],[-9,19,6],[7,17,13],[19,21,6],[29,24,12]],
      [[7,17,13],[12,11,6],[30,13,7],[29,24,12]],
    ],
  },
  'Cave': {
    practice: true, span: 65,
    source: 'https://divemap.be/dive-sites/cave-matinloc-el-nido.html',
    zh: '马廷洛克岛潜点资料只标注约 30 m 的深度，洞内结构未知。此处为虚构练习场。',
    en: 'The Matinloc listing gives a site depth of about 30 m. The cave layout is unknown. This is a fictional practice area.',
    paths: [[[0,0,14],[-7,9,12],[-24,14,8],[-31,22,7],[-18,28,10],[-6,30,13]]],
  },
  // Additional sections
  "Cenote Angelita": {
    "span": 90,
    "source": "https://advanceddivermagazine.com/articles/angelita/angelita.html",
    "map": "https://www.cenoteangelita.com/cenote_maps.htm",
    "zh": "圆形石灰岩竖井深约62米，约30米处的硫化氢云层环绕碎屑锥，枯树枝伸出云面。",
    "en": "The circular limestone shaft reaches about 62 m. At 30 m a hydrogen sulfide cloud surrounds a debris cone, with dead branches protruding above it.",
    "targetEn": "Dead trees on the cone above the sulfide cloud",
    "paths": [[[0, 0, 10], [-3, 6, 15], [-3, 14, 18], [-2, 21, 18], [2, 26, 15], [7, 30, 12]]],
    "targetName": "硫化氢云中的枯树锥顶"
  },
  "Viroi Underwater Cave": {
    "span": 150,
    "source": "https://xray-mag.com/content/viroit-cave-cave-diving-albania",
    "map": "https://gnj.org.pl/image/412",
    "zh": "泉湖斜坡下约30米见洞口，长廊尽头扩成大厅，转入陡直竖井。仅绘至考察队记录的60米。",
    "en": "A sloping spring lake leads to an entrance at about 30 m. A long corridor opens into a chamber and a vertical shaft. The profile stops at the team's 60 m observation.",
    "targetEn": "Two-tone rock shaft beneath the chamber",
    "paths": [[[0, 0, 10], [3, 14, 15], [9, 22, 13], [16, 26, 5], [21, 29, 8], [26, 29, 11], [31, 32, 13], [36, 39, 7], [36, 48, 7], [36, 60, 8]], [[31, 32, 13], [32, 24, 6], [32, 15, 6], [34, 6, 6], [35, 1, 5]]],
    "targetName": "大厅下方的双色岩壁竖井"
  },
  "Julian Rocks": {
    "span": 52,
    "source": "https://www.sundive.com.au/pages/the-dive-site",
    "map": "https://www.sundive.com.au/pages/the-dive-site",
    "zh": "选取礁群的鳕鱼洞（Cod Hole）。贯穿岩体的通道从约15米斜降至18米，洞外约20米处转为沙底。",
    "en": "The profile covers Cod Hole at Julian Rocks. The swim-through slopes from about 15 to 18 m, with a sandy bottom beyond at about 20 m.",
    "targetEn": "Sand trench beyond Cod Hole",
    "paths": [[[0, 0, 10], [-1, 7, 15], [-5, 12, 12], [-10, 15, 8], [-19, 16, 7], [-26, 17, 7], [-32, 18, 9], [-41, 20, 15]]],
    "targetName": "鳕鱼洞外的沙沟"
  },
  "Looking Glass": {
    "span": 110,
    "source": "https://dive.michaelmcfadyenscuba.info/looking-glass-island/",
    "zh": "贯岛裂隙长约40至50米，宽5至10米，多数段顶部敞开。入口内有短洞，底部从约12米渐深至18米。",
    "en": "A mostly open-topped cleft cuts 40–50 m through the island and is 5–10 m wide. A short swim-through lies inside the entrance. The floor deepens from about 12 to 18 m.",
    "targetEn": "Twin walls at the far end of the island cleft",
    "paths": [[[0, 0, 10], [0, 8, 13], [-2, 15, 13], [2, 13, 9], [6, 12, 6], [12, 12, 7], [21, 14, 9], [30, 15, 7], [37, 17, 9], [44, 18, 14]]],
    "targetName": "贯岛裂隙尽头的双壁"
  },
  "Dean's Blue Hole": {
    "span": 120,
    "source": "https://verticalblue.net/deans-blue-hole",
    "map": "https://www.bahamascaves.com/exploration/deans-blue-hole/",
    "zh": "水面开口约45×55米，10至15米深处岩台将井口缩至25×35米，下方扩成直径至少100米的大厅。仅绘上段。",
    "en": "The 45 × 55 m opening narrows at ledges 10–15 m down to 25 × 35 m, then widens into a chamber at least 100 m across. Only the upper section is shown.",
    "targetEn": "Chamber wall beneath the neck ledges",
    "paths": [[[0, 0, 10], [0, 5, 12], [0, 10, 8], [0, 15, 7], [3, 21, 13], [10, 28, 18], [22, 36, 18], [34, 42, 16], [42, 45, 9]]],
    "targetName": "井颈岩台下的大厅侧壁"
  },
  "Bätterichhöhle": {
    "span": 375,
    "source": "http://cavediver.ch/hoehlentauchen/projekte/baetterich/index.html",
    "map": "http://www.cavediver.ch/_downloads/Baetterich_Neu.pdf",
    "zh": "图恩湖下21米是碎块间窄缝，首廊下至32米，距入口约110米处回升至22米，再骤降至47米并接大裂隙。",
    "en": "A narrow opening among blocks at 21 m in Lake Thun leads down to 32 m. About 110 m in, the passage rises to 22 m, then drops to 47 m at the Great Fissure.",
    "targetEn": "Vertical walls of the Great Fissure",
    "paths": [[[0, 0, 10], [-3, 12, 12], [-6, 21, 5], [-10, 28, 6], [-16, 32, 7], [-26, 30, 6], [-35, 22, 7], [-38, 31, 6], [-41, 47, 8], [-43, 41, 11], [-44, 30, 14], [-44, 21, 11]]],
    "targetName": "大裂隙的竖直岩壁"
  },
  "Grotte de Vallorbe": {
    "span": 290,
    "source": "https://www.ssslib.ch/JJBolanz/mon-premier-portage-a-vallorbe/",
    "map": "https://www.ssslib.ch/JJBolanz/wp-content/uploads/2021/12/Vallorbe_Etat_2021.pdf",
    "zh": "选取洞内的绝望虹吸段，测图长193米、深57米。大块崩石堆积，通道陡降至低点后回升。",
    "en": "The Désespoir sump inside the cave measures 193 m long and 57 m deep on the survey. The passage drops steeply through large fallen blocks before rising again.",
    "targetEn": "Boulder slope above the sump low point",
    "paths": [[[0, 0, 10], [2, 12, 11], [4, 27, 9], [9, 39, 7], [13, 54, 6], [16, 57, 5], [19, 48, 6], [24, 40, 7], [32, 32, 7], [40, 21, 6], [45, 8, 7]]],
    "targetName": "虹吸低点上方的崩石坡"
  },
  "Creugenat": {
    "span": 285,
    "source": "https://plongeesout.ffspeleo.fr/sites/monde/suisse/creugenat.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/monde/suisse/creugenat%20plan.jpg",
    "zh": "平面图中第一虹吸段自约84米里程延至210米，弯向佩罗讷医生厅。水深未标，起伏为游戏推演。",
    "en": "The plan shows sump 1 curving toward Salle du Docteur Albert Péronne between roughly 84 and 210 m from the entrance. The depth profile is interpretive.",
    "targetEn": "Pool opening into Salle du Docteur Albert Péronne",
    "paths": [[[0, 0, 10], [-3, 4, 7], [-8, 7, 6], [-14, 8, 7], [-21, 8, 8], [-29, 6, 6], [-38, 4, 7], [-44, 1, 13]]],
    "targetName": "佩罗讷医生厅的水面出口"
  },
  "las Cuevas": {
    "span": 38,
    "source": "https://openwateratlas.com/es/buceo/colombia/las-cuevas/",
    "zh": "指定坐标可确认圣安德烈斯岛蓬塔埃文斯附近的礁石洞穴，洞深与长度缺测，仅示意礁面至洞口。",
    "en": "The coordinates identify reef caves near Punta Evans on San Andrés. Depth and length are undocumented. The approach to the opening is schematic.",
    "targetEn": "Reef cave mouth",
    "paths": [[[0, 0, 10], [4, 3, 13], [14, 5, 12], [24, 8, 10], [32, 10, 9], [39, 11, 7]]],
    "targetName": "礁岩洞口"
  },
  "Cueva de los peces": {
    "span": 675,
    "source": "https://www.shaunyeophotography.com/post/cuba-cave-diving-expedition",
    "zh": "三个塌陷水潭由裂隙相连。中潭至主潭约300米，裂隙平均深约32米，局部达37米，主潭深约60至70米。",
    "en": "A fissure connects three collapse pools. The roughly 300 m traverse from the middle pool to the main pool averages 32 m deep and reaches 37 m. The main pool is 60–70 m deep.",
    "targetEn": "Daylight in the main pool beyond the fissure",
    "paths": [[[0, 0, 10], [1, 13, 11], [2, 25, 9], [5, 31, 7], [13, 32, 6], [20, 33, 5], [25, 37, 5], [30, 33, 6], [37, 31, 7], [42, 29, 14], [44, 20, 18]]],
    "targetName": "长裂隙尽头的主潭天光"
  },
  "Cueva El Brinco": {
    "span": 50,
    "source": "https://stranypotapecske.cz/lokality/lokaldet.asp?lok=1243",
    "zh": "入口约2×3米，浅处约3米深有连通气室的小洞，瓶颈下方扩展为宽厅，岩壁有钟乳石。仅绘上段。",
    "en": "A roughly 2 × 3 m entrance has a shallow connection at 3 m to an air pocket. Below the bottleneck a chamber widens around walls bearing stalactites. Only the upper part is shown.",
    "targetEn": "Stalactite wall of the bottle-shaped chamber",
    "paths": [[[0, 0, 10], [0, 3, 5], [-1, 7, 6], [-3, 12, 11], [-8, 17, 16], [-13, 22, 18], [-22, 25, 14]], [[0, 3, 5], [6, 3, 5], [11, 2, 6], [14, 0, 7]]],
    "targetName": "瓶形洞厅的钟乳石壁"
  },
  "Abu Ramada Cave": {
    "span": 48,
    "source": "https://71guardians.com/dive-sites/abu-ramada-cave/",
    "zh": "阿布拉马达东南礁的贯通短洞，两端敞开。潜水记录称洞长约10米，上口深约38米，下口约48米。",
    "en": "On Abu Ramada’s southeastern reef, a short passage opens at both ends. Dive reports describe a roughly 10 m tunnel from an upper opening at 38 m to a lower one at 48 m.",
    "targetEn": "Lower opening of the deep reef tunnel",
    "paths": [[[0, 0, 10], [5, 11, 16], [11, 23, 15], [17, 32, 12], [21, 38, 6], [23, 42, 5], [26, 46, 5], [30, 48, 10]]],
    "targetName": "深礁贯通洞下口"
  },
  "Canyon": {
    "span": 120,
    "source": "https://www.sinaidivers.com/en/backpackers-dahab/dive-sites/",
    "map": "https://www.scubaplanetdahab.com/en/dive-sites/canyon/",
    "zh": "达哈卜礁缝上方大部合拢，约12米深有浅洞，20米处碗状开口下方底深约30米，深端狭口约52米。图为潜点示意。",
    "en": "Much of this Dahab reef fissure is roofed over. A shallow grotto lies at 12 m, a bowl at 20 m opens onto a floor at 30 m, and the deep slit is near 52 m. Site sketch.",
    "targetEn": "Backlit slit at the deep end",
    "paths": [[[0, 0, 10], [2, 8, 11], [5, 15, 10], [6, 20, 8], [6, 26, 13], [10, 30, 14], [19, 33, 9], [24, 39, 7], [33, 44, 6], [39, 52, 5]], [[6, 26, 13], [-5, 24, 8], [-15, 19, 6], [-21, 15, 7], [-25, 12, 10]]],
    "targetName": "深端狭缝的透光轮廓"
  },
  "Ras Malah": {
    "span": 50,
    "source": "https://divemap.be/dive-sites/ras-malah-sinai.html",
    "zh": "西奈岬角礁壁的洞段位于8至15米深处，外礁延至约20米。仅有潜点记录，洞长和内部走向未核实。",
    "en": "A cavern section lies 8–15 m deep off this Sinai headland, above a reef reaching about 20 m. Only a site record was found. Length and interior alignment are unverified.",
    "targetEn": "Cavern mouth in the headland reef",
    "paths": [[[0, 0, 10], [-1, 4, 11], [-3, 8, 12], [-9, 10, 12], [-15, 12, 10], [-19, 14, 9]]],
    "targetName": "岬角礁壁洞口"
  },
  "St John's Caves": {
    "span": 140,
    "source": "https://www.emperordivers.com/blog/diving-in-st-johns-caves-is-a-photographers-dream/",
    "map": "https://patandpaulharvey.blogspot.com/2012/09/dive-9-st-johns-caves-umm-khararim.html",
    "zh": "红海南部浅礁内，珊瑚隧道与洞厅交错，深约5至20米。宽窄不同的通道通向中央潟湖，顶隙透光。图为潜点示意。",
    "en": "Coral tunnels and chambers interconnect at depths of about 5–20 m. Passages of different widths lead to a central lagoon, with sunlight filtering through roof gaps. Site sketch.",
    "targetEn": "Sunbeams through the coral arch at the lagoon",
    "paths": [[[0, 0, 10], [0, 6, 11], [1, 12, 9], [8, 13, 7], [14, 12, 11], [21, 11, 6], [27, 9, 12], [34, 8, 7], [41, 6, 14]], [[1, 12, 9], [7, 15, 8], [14, 16, 6], [22, 16, 5], [30, 14, 7], [36, 11, 6], [41, 6, 14]]],
    "targetName": "潟湖出口的珊瑚拱门光束"
  },
  "The Caves": {
    "span": 70,
    "source": "https://www.circledivers.com/diving-in-dahab/dive-sites/the-caves-dahab-dive-site",
    "map": "https://www.scubaplanetdahab.com/en/dive-sites/the-caves/",
    "zh": "达哈卜以南的沙坡两侧各有一处敞口礁檐。左侧从约3米延至20米深，右侧檐壁覆有黑珊瑚和海绵。图为潜点示意。",
    "en": "Two open reef overhangs flank a sandy slope south of Dahab. The left spans depths of about 3–20 m. Black corals and sponges cover the right overhang. Site sketch.",
    "targetEn": "Deep reef overhang left of the sand slope",
    "paths": [[[0, 0, 10], [0, 3, 12], [-6, 5, 13], [-13, 9, 16], [-20, 14, 14], [-25, 18, 12], [-31, 20, 10]], [[0, 3, 12], [7, 5, 10], [16, 6, 14], [24, 6, 13], [29, 5, 8]]],
    "targetName": "沙坡左侧的深切礁檐"
  },
  "la Pedrosa": {
    "span": 175,
    "source": "https://www.costabravadivers.com/es/zonas-de-buceo/costa-del-montgri/illa-pedrosa/",
    "map": "https://docs.hoobaweb.com/2362/cala-pedrosa-1525414-5.pdf",
    "zh": "穿岛隧道长约70米，两端深18和24米。顶壁多处开裂透光，近出口有从22米深处升至12米的宽竖井。图为潜点示意。",
    "en": "A roughly 70 m tunnel crosses the islet between depths of 18 and 24 m. Light enters through roof gaps. A broad chimney near the exit rises from 22 to 12 m. Site sketch.",
    "targetEn": "Sunlit vault at the island tunnel exit",
    "paths": [[[0, 0, 10], [0, 10, 10], [1, 18, 9], [9, 19, 12], [18, 20, 13], [26, 21, 10], [33, 22, 12], [41, 24, 10]], [[33, 22, 12], [33, 19, 9], [32, 15, 9], [32, 12, 10]]],
    "targetName": "穿岛隧道出口的透光拱顶"
  },
  "Émergence de Meyraguet": {
    "span": 120,
    "source": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/meyraguet.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/Meyraguet%20topo.gif",
    "zh": "仅绘第一潜水段，长约50米，最大水深5米，末端上升至两段之间的气室，气体不可呼吸。",
    "en": "Only the first sump is shown. It runs about 50 m, reaches 5 m deep and rises to an air bell with an unbreathable atmosphere between the two sumps.",
    "targetEn": "Reflections beneath the air bell",
    "paths": [[[0, 0, 10], [-3, 2, 9], [-10, 4, 8], [-19, 5, 9], [-28, 4.8, 8], [-35, 3.6, 9], [-40, 1.8, 11], [-41, 0.5, 13]]],
    "targetName": "气室下方的水面倒影"
  },
  "Émergence du Bestouan": {
    "span": 150,
    "source": "https://souterraine.ffessm.fr/uploads/media/docs/0001/04/81aef0878381870bb869f965fbda3305b041b688.pdf",
    "map": "https://www.karsteau.fr/telechargement/CAVALERAARFIBGILLIKdF.pdf",
    "zh": "卡西斯海岸主口深约1米，浅窄段长约30米，接竖井至15米深。井底通道宽3至6米、高3至4米，后段深20至24米。",
    "en": "The main outlet at Cassis lies 1 m deep. A narrow 30 m passage leads to a shaft down to 15 m. The gallery widens to 3–6 m, stands 3–4 m high and reaches 20–24 m depth.",
    "targetEn": "Clay-floored gallery beyond the shaft",
    "paths": [[[0, 0, 10], [2, 1, 5], [11, 1.6, 5], [18, 1.4, 5], [22, 2, 6], [22, 9, 7], [23, 15, 10], [29, 19, 9], [35, 22, 8], [41, 21, 9]]],
    "targetName": "井底展宽的黏土底长廊"
  },
  "Gouffre de Cabouy": {
    "span": 180,
    "source": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/Cabouy/Cabouy.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/Cabouy/cabouy_poumeyssen_coupe.pdf",
    "zh": "泉池直径20至25米，15米深处洞口宽6米、高4米。碎石坡下至31米深，距入口40米处展开为带侵蚀槽的椭圆廊道。",
    "en": "A 20–25 m pool opens into a 6 m wide, 4 m high portal at 15 m depth. The rubble slope reaches 31 m and gives way 40 m inside to an oval gallery with an erosion channel.",
    "targetEn": "Central erosion channel in the oval gallery",
    "paths": [[[0, 0, 10], [0, 6, 15], [3, 11, 11], [6, 15, 6], [12, 21, 7], [19, 27, 8], [26, 31, 10], [34, 30, 14], [41, 29, 13]]],
    "targetName": "椭圆廊道中央的侵蚀槽"
  },
  "Grotte à corail": {
    "span": 70,
    "source": "https://www.atollplongee.com/spots/la-grotte-a-corail-ile-maire/",
    "map": "http://scubaspot.free.fr/sites/maire-grotte-corail.html",
    "zh": "马伊尔岛南侧两洞口通往顶部敞开的大厅，顶缘覆红珊瑚。当地潜店记两口深12和16米，约8米处开向外海。图为示意。",
    "en": "Two openings south of Maïre lead to an open-roofed chamber edged with red coral. Atoll reports entrances at 12 and 16 m and an upper opening at about 8 m. Site sketch.",
    "targetEn": "Red coral fringing the roof opening",
    "paths": [[[0, 0, 10], [2, 7, 10], [5, 12, 8], [13, 13, 8], [21, 13, 15], [28, 12, 18], [34, 9, 12], [36, 8, 10]], [[21, 13, 15], [16, 16, 8], [8, 16, 7], [-2, 16, 10]]],
    "targetName": "天窗边缘的红珊瑚檐"
  },
  "Grotte Arc en Ciel": {
    "span": 82,
    "source": "https://www.atollplongee.com/spots/la-grotte-arc-en-ciel/",
    "zh": "雅尔岛小湾内有约5米深的水池，通向长约30米的微弯隧道。前段较暗，出口光束摇曳，出口岩块上下分别深约14和17米。",
    "en": "A 5 m deep pool on Jarre leads to a gently bending tunnel about 30 m long. A dim entrance gives way to shifting sunbeams at the exit, where a block spans depths of 14–17 m.",
    "targetEn": "Shifting sunbeams beyond the bend",
    "paths": [[[0, 0, 10], [-2, 5, 13], [-7, 7, 7], [-16, 9, 8], [-24, 10, 10], [-29, 12, 9], [-36, 13, 12], [-41, 14, 11]]],
    "targetName": "弯道尽头的彩虹光束"
  },
  "Grotte de la Triperie": {
    "span": 90,
    "source": "https://planete-marseille.com/fiche/grotte-de-la-triperie-calanques-marseille/",
    "zh": "特里佩里湾海洞自17米深的入口向内升至约3米。厚达数米的石笋沉积层受侵蚀，形成洞中洞。",
    "en": "The sea cave in the Calanque de la Triperie rises inward from a 17 m deep entrance to about 3 m. Erosion hollowed a cave within a stalagmitic floor several metres thick.",
    "targetEn": "Eroded inner cavity in the stalagmitic floor",
    "paths": [[[0, 0, 10], [-1, 8, 10], [0, 15, 10], [4, 17, 8], [12, 15, 13], [19, 12, 14], [24, 9, 8], [29, 7, 7], [35, 4.5, 12], [39, 3, 10]]],
    "targetName": "厚石笋层中的侵蚀内洞"
  },
  "Grotte Mystérieuse": {
    "span": 50,
    "source": "https://www.atollplongee.com/spots/site-des-pharillons/",
    "zh": "雅尔岛南侧岩隧道入口按当地潜店记录深12米，口内有竖井通向露天岩池。主洞光线渐暗，转弯处重见出口亮光。",
    "en": "Atoll places the entrance to this tunnel on southern Jarre at 12 m. A shaft just inside rises to an open rock pool. The tunnel darkens before a bend reveals the bright exit.",
    "targetEn": "Sunlit portal beyond the dark bend",
    "paths": [[[0, 0, 10], [0, 6, 10], [1, 12, 9], [12, 12, 10], [20, 13, 7], [26, 14, 6], [30, 13, 7], [36, 11, 9], [41, 10, 12]], [[12, 12, 10], [13, 9, 6], [14, 5, 6], [15, 2, 8], [16, 0, 12]]],
    "targetName": "暗弯后的透光洞口"
  },
  "Résurgence de la Landenouse": {
    "span": 80,
    "source": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/landenouse.htm",
    "map": "https://thehiddenriverproject.org/downloads/Landenouse-FR.pdf",
    "zh": "仅绘入口段。池底从3米深陡降至6米，碎石斜缝高0.8至1.3米，在12米深处接长约350米的近水平廊道。",
    "en": "Entrance section only. A step drops from 3 to 6 m below the pool surface. A rubble-filled slot 0.8–1.3 m high slopes into a nearly level 350 m gallery at 12 m depth.",
    "targetEn": "Longitudinal roof fissure in the bedding-plane gallery",
    "paths": [[[0, 0, 10], [0, 3, 9], [0, 6, 6], [-5, 8, 5], [-10, 10.5, 5], [-13, 12, 6], [-21, 12.2, 10], [-31, 11.9, 11], [-39, 12, 13]]],
    "targetName": "层面廊道顶部的纵向裂缝"
  },
  "Source de Combe Nègre": {
    "span": 550,
    "source": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/combe%20negre.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/combe%20negre%20plan.JPG",
    "zh": "入口管道不足1米。前两段虹吸长70米和50米，均深2米；第三段深3米，约80米处与3×3米的水道相交。",
    "en": "A sub-metre entrance leads to 70 m and 50 m sumps, both 2 m deep. The third reaches 3 m and intersects a 3 × 3 m passage about 80 m in.",
    "targetEn": "Third sump passage junction",
    "paths": [[[0, 0, 10], [2, 1, 5], [7, 2, 5], [12, 1, 6], [13, 0, 7], [15, 0, 7], [19, 2, 8], [24, 0, 7], [27, 0, 5], [30, 2, 6], [37, 3, 7], [42, 3, 15]]],
    "targetName": "第三虹吸段的水道交汇口"
  },
  "Source de la Finou": {
    "span": 670,
    "source": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/finou.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/finou%20coupe.JPG",
    "zh": "首段虹吸沿卵石坡降至30米，宽廊缓降至33米，延伸约150米后穿过小孔，接一段上升竖井。",
    "en": "The first sump descends a pebble slope to 30 m. A broad gallery deepens to 33 m and runs about 150 m to a small opening and an ascending shaft.",
    "targetEn": "Narrow window on the rising passage",
    "paths": [[[0, 0, 10], [-4, 18, 8], [-8, 30, 10], [-14, 32, 12], [-24, 33, 13], [-28, 27, 6], [-30, 33, 9], [-36, 32, 7], [-37, 22, 5], [-41, 22, 5], [-43, 12, 5]]],
    "targetName": "上升段的狭窄岩孔"
  },
  "Source de l'Esperelle": {
    "span": 600,
    "source": "https://heraultcavediving.blogspot.com/2011/09/esperelle.html",
    "zh": "米约供水泉的入口是曲折窄裂隙，通向竖井，约65米深处有尖锐崩塌岩块堆积。",
    "en": "At Millau’s water supply spring, a narrow winding rift leads to a shaft with a choke of jagged breakdown at about 65 m.",
    "targetEn": "Jagged breakdown at the shaft bottom",
    "paths": [[[0, 0, 10], [7, 3, 6], [15, 8, 5], [23, 7, 6], [31, 12, 6], [39, 14, 13], [40, 26, 14], [39, 44, 12], [40, 58, 10], [42, 65, 6]]],
    "targetName": "井底尖棱崩石堆"
  },
  "Source de Marnade": {
    "span": 630,
    "source": "https://grottomap.org/entrance/KRClxRwp/marnade",
    "map": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/gard/Marnade%20coupe.JPG",
    "zh": "首段虹吸长362米。3米深处的卡石下接裂隙井，主廊宽3至6米、深28至33米，约150米处折转为圆廊。",
    "en": "In the 362 m first sump, a wedged block at 3 m precedes a fissure shaft. The main passage is 3–6 m wide and 28–33 m deep, rounding out after a dogleg at 150 m.",
    "targetEn": "Round clay-floored passage beyond the dogleg",
    "paths": [[[0, 0, 10], [1, 3, 5], [1, 10, 7], [2, 15, 11], [4, 20, 6], [5, 29, 9], [10, 33, 10], [14, 30, 11], [21, 28, 9], [23, 29, 10], [33, 29, 10], [44, 29, 10]], [[14, 30, 11], [14, 24, 8], [13, 17, 6], [13, 12, 5]]],
    "targetName": "折弯后的圆形泥底廊道"
  },
  "Goule de Marcenac": {
    "span": 400,
    "source": "https://spelunca.ffspeleo.fr/200906_Spelunca_114.pdf#page=13",
    "map": "https://spelunca.ffspeleo.fr/200906_Spelunca_114.pdf#page=14",
    "zh": "首段虹吸长200米，黏土底分两级降至15米深。约130米处裂隙升到2米深的气室，又落至10米，末端分岔。",
    "en": "The 200 m first sump steps down over clay to 15 m. At 130 m a fracture rises to an air bell at 2 m, then drops to 10 m before a fork near the end.",
    "targetEn": "Air bell atop the fracture",
    "paths": [[[0, 0, 10], [5, 0, 9], [10, 1, 8], [11, 5, 7], [24, 9, 7], [25, 15, 8], [29, 14, 8], [30, 2, 10], [31, 10, 7], [40, 10, 7], [41, 5, 8], [42, 3, 9]]],
    "targetName": "裂隙顶部的气室"
  },
  "Gouffre de Saint-Sauveur (résurgence)": {
    "span": 940,
    "source": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/saint%20sauveur.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/saint%20sauveur%20coupe%202005.jpg",
    "zh": "泉池下15米处的砂砾裂缝收窄至24米深的瓶颈，随后廊道展宽，约200米处深68米，低点72米后回升至井口。",
    "en": "A gravelly fissure at 15 m narrows to a restriction at 24 m. The passage widens, reaches 68 m about 200 m in, dips to 72 m and rises to a shaft head.",
    "targetEn": "Shaft lip beyond the deep gallery",
    "paths": [[[0, 0, 10], [-2, 15, 9], [-6, 24, 5], [-9, 31, 7], [-15, 45, 8], [-20, 68, 11], [-27, 72, 11], [-34, 70, 10], [-41, 68, 8]]],
    "targetName": "深廊回升处的竖井口"
  },
  "Fontaine de la Burle": {
    "span": 230,
    "source": "https://cds12.org/images/DocumentsPDF/Baumas/Baumas_2016.optimise.pdf#page=353",
    "map": "https://cds12.org/images/DocumentsPDF/Baumas/Baumas_2016.optimise.pdf#page=357",
    "zh": "崩石下的裂隙井直落至22米深的卵石底，过岩阶后廊道降到39米，再回升到31米深的分岔口。",
    "en": "A shaft beneath breakdown drops to a pebble floor at 22 m. Beyond a ledge the gallery descends to 39 m, then rises to a fork at 31 m.",
    "targetEn": "Blade-like eroded ridge at the fork",
    "paths": [[[0, 0, 10], [3, 4, 5], [3, 6, 12], [3, 14, 15], [3, 22, 10], [5, 24, 8], [11, 28, 7], [20, 26, 12], [23, 34, 9], [29, 39, 10], [31, 33, 6], [42, 31, 8]]],
    "targetName": "分岔口的刀锋状侵蚀岩脊"
  },
  "Porche des Eaux Mortes": {
    "span": 120,
    "source": "https://souterraine.ffessm.fr/uploads/media/docs/0001/04/22e770455da04a89f0a02ef314ea91c2886f2c45.pdf#page=44",
    "map": "https://souterraine.ffessm.fr/uploads/media/docs/0001/04/22e770455da04a89f0a02ef314ea91c2886f2c45.pdf#page=44",
    "zh": "地下河的季节性溢流口。首段虹吸长50米、深5米，另一端接黑红走廊，之后才是第二段虹吸。",
    "en": "This seasonal underground river overflow has a 50 m first sump reaching 5 m. It opens into the Black and Red Corridor before the second sump.",
    "targetEn": "Submerged opening to the Black and Red Corridor",
    "paths": [[[0, 0, 10], [-6, 2, 10], [-16, 4, 9], [-24, 5, 9], [-33, 4, 9], [-41, 1, 10]]],
    "targetName": "黑红走廊前的水下出口"
  },
  "Grotte de Bange (Entrée S)": {
    "span": 245,
    "source": "https://ffessm-est.fr/spots/grotte-de-bange-entree-sud/",
    "map": "https://souterraine.ffessm.fr/uploads/media/docs/0001/04/22e770455da04a89f0a02ef314ea91c2886f2c45.pdf#page=44",
    "zh": "南入口下方51米是游客湖。以湖面为零点，上游第四虹吸长100米、深8米，通至三友厅；下游第三虹吸深25米。",
    "en": "Lac des Touristes lies 51 m below the south entrance. From lake level, upstream sump 4 runs 100 m at up to 8 m depth to the Three Friends Chamber. Downstream sump 3 reaches 25 m.",
    "targetEn": "Submerged threshold of the Three Friends Chamber",
    "paths": [[[0, 0, 10], [5, 3, 9], [13, 6, 9], [22, 8, 9], [32, 6, 8], [38, 3, 9], [41, 1, 11]]],
    "targetName": "三友厅的水下门槛"
  },
  "Baume des Anges": {
    "span": 1350,
    "source": "https://plongeesout.ffspeleo.fr/sites/provence/vaucluse/anges.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/provence/vaucluse/anges%20coupe%202007.gif",
    "zh": "首段虹吸长630米，先降至46米再短暂回升至40米，随后长坡下探。剖面标低点97米，探潜记录为101米。",
    "en": "The 630 m first sump dips to 46 m, rises briefly to 40 m and descends a long slope. The section marks the low point at 97 m and a dive report records 101 m.",
    "targetEn": "Rising rock slope beyond the deep trough",
    "paths": [[[0, 0, 8], [5, 18, 6], [6, 32, 5], [10, 46, 6], [13, 40, 6], [18, 61, 6], [23, 78, 6], [27, 97, 7], [33, 72, 6], [38, 48, 5], [42, 21, 5]]],
    "targetName": "深槽另一侧的上升岩坡"
  },
  "Gouffre de Poumayssen": {
    "span": 1100,
    "source": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/PouMeyssen/PouMeyssen.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/PouMeyssen/Topos/poumeyssen_amont_coupe.pdf",
    "zh": "碎石锥在10米深处接入崩塌厅，上下游分流。上游前400米多在16至20米深，约475米处升至9米。",
    "en": "A debris cone reaches a breakdown chamber at 10 m where upstream and downstream passages diverge. The upstream gallery lies mostly at 16–20 m for 400 m, rising to 9 m at 475 m.",
    "targetEn": "Shallow crest of the upstream gallery",
    "paths": [[[0, 0, 10], [1, 3, 6], [2, 10, 15], [5, 17, 10], [11, 18, 11], [18, 20, 10], [28, 17, 9], [36, 19, 9], [40, 13, 10], [43, 9, 10]], [[2, 10, 15], [-2, 14, 10], [-12, 18, 9], [-22, 20, 10], [-25, 9, 6], [-28, 5, 7], [-30, 16, 9], [-35, 18, 10]]],
    "targetName": "上游廊道的浅脊"
  },
  "Fontaine Saint-Georges": {
    "span": 820,
    "source": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/ST_Georges_Montvalent/ST_Georges_Montvalent.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/ST_Georges_Montvalent/Topos/St_Georges_1-1000_v1.2.pdf",
    "zh": "泉池下10米处有宽5米、高2米的入口，卵石坡陡降至29米，随后展为宽15米、高10米的黏土底大廊，约350米后通高顶气室。",
    "en": "A 5 m wide, 2 m high opening at 10 m drops over pebbles to 29 m. The clay-floored gallery widens to 15 m and rises to 10 m high, reaching a lofty air chamber about 350 m in.",
    "targetEn": "Broad clay-floored gallery below the air chamber",
    "paths": [[[0, 0, 10], [-2, 10, 6], [-5, 29, 14], [-8, 22, 14], [-16, 19, 13], [-22, 12, 12], [-27, 8, 10], [-32, 14, 10], [-39, 15, 11], [-42, 12, 12], [-43, 5, 15]]],
    "targetName": "高顶气室下的黏土底宽廊"
  },
  "Émergence de la Pescalerie": {
    "span": 390,
    "source": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/pescalerie.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/pescalerie%20plan.JPG",
    "zh": "崖脚泉池后首段虹吸深17米，探潜记录长170米，平面图标180米。前段有浅点，随后经约10米竖井下探。",
    "en": "The first sump behind the cliff-foot pool reaches 17 m. The dive account gives 170 m and the plan 180 m. An early rise is followed by a shaft of about 10 m.",
    "targetEn": "Deep bend in the first sump",
    "paths": [[[0, 0, 10], [2, 6, 8], [7, 5, 8], [12, 9, 8], [18, 1, 9], [20, 4, 8], [21, 14, 7], [29, 15, 8], [36, 16, 8], [40, 17, 8]]],
    "targetName": "首段虹吸的深部折弯"
  },
  "Trou Madame": {
    "span": 230,
    "source": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/trou%20madame.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/trou%20madame%20coupe.JPG",
    "zh": "第一虹吸段长95米，最深5米，宽约10米、高约5米。宽缓的水下廊道末端上拱，形成大气室。",
    "en": "The first sump runs 95 m and reaches 5 m deep. The broad passage, about 10 m wide and 5 m high, rises into a large air bell.",
    "targetEn": "Vault beneath the large air bell",
    "paths": [[[0, 0, 10], [3, 2.8, 12], [7, 4.6, 15], [15, 4.9, 14], [24, 5, 15], [33, 4.8, 14], [37, 4, 12], [41, 1.3, 17]]],
    "targetName": "大气室下的拱顶"
  },
  "Font del Truffe": {
    "span": 380,
    "source": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/Font%20del%20Truffe/Font%20del%20Truffe.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/lot/Font%20del%20Truffe/img/font%20del%20truffe%20coupe.jpg",
    "zh": "巨石堵住部分入口，小室后是低矮窄口。第一虹吸段长160米，中段井坎下探至13米，后段逐渐回升。",
    "en": "A boulder partly blocks the entrance. A small chamber and a low slot lead into the 160 m first sump, which drops to 13 m near midcourse and rises gradually.",
    "targetEn": "Broad gallery below the drop",
    "paths": [[[0, 0, 10], [-2, 3, 5], [-4, 5, 10], [-6, 6, 5], [-15, 6, 10], [-18, 7, 9], [-20, 13, 12], [-24, 12, 13], [-29, 9, 10], [-34, 9.5, 8], [-39, 5, 10], [-41, 1.5, 9]]],
    "targetName": "井坎下方的宽廊"
  },
  "Grotte de la Passerelle": {
    "span": 365,
    "source": "http://sgcaf.free.fr/pages/plongee/plongee_classiques_passerelle.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/raba/isere/passerelle%20topo.gif",
    "zh": "第一虹吸段长185米，起于淹没的竖井，经过岩石夹弯，后段下探至32米，再陡升至气室。",
    "en": "The 185 m first sump begins in a flooded shaft. A rocky dogleg precedes a descent to 32 m and a steep rise to an air bell.",
    "targetEn": "Ascending fissure beyond the deep trough",
    "paths": [[[0, 0, 10], [1, 9, 9], [1, 19, 10], [3, 25, 13], [11, 21, 13], [16, 21, 8], [19, 16, 5], [21, 21, 8], [30, 29, 9], [34, 32, 10], [39, 26, 8], [43, 6, 9]]],
    "targetName": "深槽尽头的上升裂隙"
  },
  "Foux de Pompignan": {
    "span": 340,
    "source": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/gard/Pompignan.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/roussilon-pyrenees/gard/Pompignan%20topo01.jpg",
    "zh": "碎石坡经窄口和2米落差进入裂隙。约75米处分出绕行支洞，120米处为深约20米的黏土扁廊，后接上升厅。",
    "en": "A rubble slope, pinch and 2 m drop lead to a fissure. A bypass splits off around 75 m in. A low clay passage at 120 m, about 20 m deep, leads to a rising chamber.",
    "targetEn": "Rising chamber beyond the clay slot",
    "paths": [[[0, 0, 10], [-5, 3, 6], [-6, 5, 12], [-13, 9, 9], [-22, 14, 7], [-24, 14, 5], [-29, 13, 6], [-33, 18, 8], [-35, 20, 5], [-40, 19, 5], [-42, 17, 13], [-42, 8, 10]], [[-22, 14, 7], [-23, 9, 11], [-27, 12, 8], [-29, 13, 6]]],
    "targetName": "黏土扁廊后的上升厅"
  },
  "Douix de Châtillon": {
    "span": 375,
    "source": "https://plongeesout.ffspeleo.fr/sites/raba/cote%20dor/douix%20chatillon.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/raba/cote%20dor/douix%20chatillon%20coupe.gif",
    "zh": "入口斜坡收窄后降至17米深。约75米处有气室，后续宽5米、高3米的通道通向约160米处的塌石堆。",
    "en": "The entrance slope narrows and drops to 17 m. Beyond air bells about 75 m in, a gallery 5 m wide and 3 m high leads to a boulder choke near 160 m.",
    "targetEn": "Boulder choke at the end of the gallery",
    "paths": [[[0, 0, 10], [4, 6, 10], [8, 14, 5], [10, 16, 7], [16, 17, 8], [18, 16, 9], [20, 7, 6], [23, 6, 10], [30, 10, 10], [36, 9, 9], [40, 8, 9], [43, 6, 6]], [[18, 16, 9], [18, 11, 6], [17, 5, 5], [17, 0, 8]]],
    "targetName": "廊道末端的塌石堆"
  },
  "Goul de la Tannerie": {
    "span": 1800,
    "source": "https://plongeesout.ffspeleo.fr/sites/raba/ardeche/goul%20tannerie.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/raba/ardeche/goul%20tannerie%20coupe_209.GIF",
    "zh": "前100米廊道仅高约0.8米、宽3米，峡槽上有气室。约700米处转入阶梯竖井，至804米处深约60米。",
    "en": "The first 100 m are about 0.8 m high and 3 m wide, with an air bell over a canyon. A stepped shaft begins around 700 m in and reaches 60 m deep at 804 m.",
    "targetEn": "Bend at the foot of the stepped shaft",
    "paths": [[[0, 0, 9], [1, 7, 4], [5.6, 9, 3], [7.4, 9, 3], [7.6, 13, 5], [10, 11, 4], [17, 11, 4], [24, 8, 4], [25, 12, 4], [30, 8, 4], [36, 6, 4], [39, 9, 5], [39.5, 17, 4], [42.5, 29, 4], [42.5, 49, 4], [44, 60, 7]]],
    "targetName": "阶梯井底的转折"
  },
  "Archangelos Cave": {
    "span": 24,
    "source": "https://wanderlog.com/place/details/3873899/archangelos-cave",
    "zh": "罗得岛格兰德布卢湾的海蚀岩拱连通隐蔽卵石滩。未见洞长和水深实测值，剖面尺度为游戏估算。",
    "en": "A coastal rock arch by Grande Blue on Rhodes opens toward a sheltered pebble beach. No surveyed length or depth was found. The game scale is estimated.",
    "targetEn": "Pebble shallows beyond the arch",
    "paths": [[[0, 0, 10], [6, 0.9, 15], [13, 1.5, 16], [24, 1.3, 13], [32, 1, 14], [39, 0.5, 12]]],
    "targetName": "岩拱外的卵石浅滩"
  },
  "St. George Cave": {
    "span": 38,
    "source": "https://www.scubakreta.com/our-diving-spots",
    "zh": "圣乔治教堂下的岩壁起点有一处浅洞，长15米、宽3米、水深3米，尽头的天窗照亮洞内。",
    "en": "A shallow cave at the start of the wall below St. George’s church is 15 m long, 3 m wide and 3 m deep. A skylight illuminates the far end.",
    "targetEn": "Shaft of light at the far skylight",
    "paths": [[[0, 0, 10], [-2, 1.4, 11], [-3, 2.8, 10], [-16, 3, 10], [-30, 3, 10], [-39, 2.7, 11], [-42, 1.8, 12]]],
    "targetName": "洞尾天窗光束"
  },
  "Banjol": {
    "span": 95,
    "source": "http://reiseinfo-kroatien.com/ger/freizeit_sport/tauchen/istrien/banjol/banjol.html",
    "zh": "罗维尼外海小岛的上层洞口深约5米，向岛心延伸约40米后洞顶敞开，阳光照亮碎石底和岩壁。",
    "en": "The upper grotto off Rovinj opens at about 5 m depth. Roughly 40 m toward the island centre, a roof opening lights the gravel floor and rock walls.",
    "targetEn": "Sunlit gravel floor of the chamber",
    "paths": [[[0, 0, 10], [1, 2, 13], [2, 5, 9], [13, 5, 8], [25, 4.9, 8], [33, 4.7, 10], [39, 4.3, 15], [44, 3.8, 18]], [[39, 4.3, 15], [40, 3.1, 14], [41, 1.6, 12], [41, 0, 10]]],
    "targetName": "透光洞厅的碎石底"
  },
  "Grotte Vrbnik": {
    "span": 90,
    "source": "https://www.dive-loft-krk.com/diving-center/#tauchplaetze",
    "zh": "克尔克岛弗尔布尼克洞口深13米，岩壁覆有海绵。当地潜店记录洞道向内约35米，竖井通至海面。",
    "en": "The sponge-covered entrance at Vrbnik on Krk is 13 m deep. The local dive centre reports about 35 m of inward passage with a chimney reaching the sea surface.",
    "targetEn": "Inner wall lit by the chimney",
    "paths": [[[0, 0, 10], [-1, 6, 15], [-3, 13, 8], [-12, 13, 10], [-22, 12, 14], [-32, 12, 12], [-42, 12, 10]], [[-22, 12, 14], [-22, 8, 9], [-23, 4, 6], [-23, 0, 5]]],
    "targetName": "竖井光束映照的内壁"
  },
  "Medova Buža": {
    "span": 145,
    "source": "https://mobydick-diving.com/en/locations/",
    "zh": "拉布岛海洞入口水深约4米，向内延伸约60米，四厅中三厅有空气，末厅可见钟乳石和石笋。",
    "en": "The entrance on Rab is about 4 m deep. The cave extends roughly 60 m inland through four chambers, three with air pockets. Stalactites and stalagmites adorn the last chamber.",
    "targetEn": "Stalactites and stalagmites in the final chamber",
    "paths": [[[0, 0, 10], [2, 4, 9], [8, 1.2, 17], [13, 3.3, 6], [18, 1.5, 14], [22, 3.4, 5], [27, 3.6, 11], [31, 3.7, 6], [36, 2.2, 12], [41, 1.1, 17]]],
    "targetName": "末厅的钟乳石与石笋"
  },
  "Boo Window": {
    "span": 32,
    "source": "https://www.sunrise-divers.com/dive-sites/raja-ampat/",
    "zh": "米苏尔东南侧大礁岩的南端有天然岩窗，从海面延伸至约5米深，周围岩石覆有软珊瑚。",
    "en": "A natural window at the southern end of the large rock southeast of Misool extends from the surface to about 5 m deep. Soft corals cover the surrounding rocks.",
    "targetEn": "Natural rock window framed by soft corals",
    "paths": [[[0, 0, 10], [-6, 2.2, 15], [-14, 4.8, 17], [-24, 4.2, 16], [-30, 3.2, 14], [-39, 2.5, 18]]],
    "targetName": "软珊瑚环绕的天然岩窗"
  },
  "Cave Lagoon": {
    "span": 100,
    "source": "https://divemap.be/dive-sites/cave-lagoon-raja-ampat.html",
    "zh": "四王群岛的石灰岩洞道通往避风泻湖，洞内可见光柱。潜点深约25米，洞道长度和具体水深未见测值。",
    "en": "A limestone passage in Raja Ampat opens into a sheltered lagoon, with shafts of light inside. The site reaches about 25 m. Passage length and depths are undocumented.",
    "targetEn": "Light shafts at the lagoon opening",
    "paths": [[[0, 0, 10], [2, 5, 13], [8, 8, 11], [14, 9, 9], [23, 9, 11], [30, 8, 12], [38, 6, 16]]],
    "targetName": "泻湖洞口的水下光柱"
  },
  "Grotta dei Gamberi": {
    "span": 150,
    "source": "https://www.orcadivingustica.com/it/siti-di-immersione/grotta-dei-gamberi",
    "map": "https://www.centrostudiustica.it/images/PDF/pdf-copertine-rivista-lettera/Lettera-N.44-45/L44-45_Natu_UsticaGrotte_Cafiero.pdf",
    "zh": "乌斯蒂卡岛40米深处的洞口宽6米、高不足2米。圆厅直径逾30米、拱顶近10米高，窄廊上通约24米深的出口。",
    "en": "At Ustica the entrance at 40 m is 6 m wide and under 2 m high. A round hall over 30 m across and nearly 10 m high narrows into a rising corridor with an exit at about 24 m.",
    "targetEn": "Upper opening at the end of the narrow corridor",
    "paths": [[[0, 0, 10], [-1, 17, 15], [1, 32, 13], [4, 39, 5], [9, 36, 11], [16, 35, 13], [24, 35, 11], [29, 34, 6], [34, 30, 5], [40, 26, 6], [44, 24, 9]]],
    "targetName": "窄廊尽头的上层出口"
  },
  "Grotta di San Francesco": {
    "span": 50,
    "source": "https://www.mondosommerso.org/immersioni/sardegna-poltu-quatu/127-il-grottino-di-san-francesco.html",
    "zh": "卡普雷拉岛东北岬角的贯通洞，入口约深10米，拱顶跨度约7至8米，通道上倾约20米后在水深5米处开口。",
    "en": "A passage through a headland in northeast Caprera rises from an entrance at about 10 m, with a 7–8 m arch, to an opening at 5 m after roughly 20 m.",
    "targetEn": "Sunlit shallow arch through the headland",
    "paths": [[[0, 0, 10], [0, 5, 13], [-4, 10, 17], [-14, 9, 15], [-24, 8, 13], [-33, 6, 12], [-44, 5, 16]]],
    "targetName": "岬角浅水透光拱门"
  },
  "Buco della Sovaglia": {
    "span": 320,
    "source": "https://plongeesout.ffspeleo.fr/sites/monde/suisse/sovaglia.htm",
    "map": "https://plongeesout.ffspeleo.fr/sites/monde/suisse/buco%20della%20sovaglia%20coupe.JPG",
    "zh": "坐标在瑞士罗维奥。约20米竖井接起伏窄廊，随后扩成斜厅，深段再收窄。2003年剖面绘至约55米深。",
    "en": "The coordinates place this spring in Rovio, Switzerland. A roughly 20 m shaft leads to an undulating constriction, a sloping chamber and a narrowing lower passage. The 2003 profile reaches about 55 m depth.",
    "targetEn": "Deep constriction below the sloping chamber",
    "paths": [[[0, 0, 10], [0, 9, 11], [0, 17, 8], [4, 21, 5], [9, 24, 5], [12, 19, 5], [16, 18, 6], [21, 24, 10], [25, 32, 6], [37, 41, 6], [43, 49, 5], [44, 55, 5]]],
    "targetName": "斜厅下方的深部窄口"
  },
  "Sorgente Bossi-Sorgente Bossi": {
    "span": 240,
    "source": "https://www.prometeoricerche.eu/gigi/Report/bossi_1992.htm",
    "map": "http://cavediver.ch/hoehlentauchen/projekte/sorgente_bossi/index.html",
    "zh": "坐标在瑞士阿罗尼奥。入口低窄，15米深后呈三角形，裂隙在50米深处扩为竖井，60米处分支，主虹吸管经89米深的窄口陡升。",
    "en": "The coordinates are in Arogno, Switzerland. A low entrance opens into a triangular gallery below 15 m. A fissure widens into a shaft at 50 m, with a branch at 60 m. The main sump rises steeply beyond a constriction at 89 m.",
    "targetEn": "Rising shaft beyond the deep gravel constriction",
    "paths": [[[0, 0, 10], [2, 7, 5], [5, 15, 6], [12, 33, 8], [14, 50, 12], [17, 55, 6], [20, 60, 9], [32, 73, 7], [34, 83, 6], [37, 89, 5], [40, 80, 8], [43, 59, 10]], [[20, 60, 9], [14, 54, 5], [6, 42, 5], [-2, 32, 6], [-7, 17, 5], [-10, 1, 8]]],
    "targetName": "深部砾石窄口后的上升井"
  },
  "Billinghurst Cave": {
    "span": 270,
    "source": "https://alertdiver.eu/en_US/articles/exploring-billinghurst-cave/",
    "zh": "入口约宽30米、高20米，最深27米。约100米长的隧洞末段堆有崩石，侧面上升至带7米和3米两级岩台的穹厅。",
    "en": "The entrance is about 30 m wide and 20 m high, with a maximum depth of 27 m. A roughly 100 m tunnel ends in fallen blocks. One side rises into a dome with terraces at 7 and 3 m.",
    "targetEn": "Twin rock terraces beneath the dome",
    "paths": [[[0, 0, 10], [0, 10, 15], [3, 19, 18], [12, 23, 14], [24, 24, 13], [33, 22, 10], [38, 18, 7], [39, 12, 8], [41, 7, 13], [44, 3, 16]]],
    "targetName": "穹厅的双层岩台"
  },
  "Calypso Cave": {
    "span": 95,
    "source": "https://www.atlantisgozo.com/dive-sites/calypso-tunnel/",
    "zh": "按戈佐岛北岸同名潜点匹配，公开定位有偏差。约21米和30至32米深的横缝通向逾30米的洞厅，坍顶留下双孔石桥。",
    "en": "Matched by name to the north Gozo dive site. Published pins vary. Horizontal slots at about 21 and 30–32 m lead into a chamber over 30 m long. A rock bridge separates two roof collapses.",
    "targetEn": "Rock bridge between the two roof openings",
    "paths": [[[0, 0, 10], [1, 12, 12], [2, 21, 8], [7, 21, 5], [13, 22, 7], [20, 25, 13], [29, 24, 17], [36, 22, 14], [43, 19, 10]], [[2, 21, 8], [1, 27, 9], [4, 31, 6], [11, 31, 5], [16, 29, 9], [20, 25, 13]]],
    "targetName": "坍顶双孔间的石桥"
  },
  "Cave of Wheat": {
    "span": 260,
    "source": "https://tahtilbahar.com/sites/rasilkanun",
    "zh": "戈佐岛北岸岬角有朝西北的大洞口，外侧巨石间形成短而明亮的穿洞，邻近岩壁下延逾30米。仅画洞口和近岸巨石。",
    "en": "The north Gozo headland has a large northwest-facing cave mouth and short sunlit gaps between boulders. The nearby wall drops beyond 30 m. Only the entrance and boulders are depicted.",
    "targetEn": "Sunlit gap between boulders by the cave mouth",
    "paths": [[[0, 0, 10], [-3, 5, 17], [-10, 7, 14], [-19, 9, 12], [-27, 11, 7], [-33, 12, 5], [-40, 13, 10]]],
    "targetName": "洞口巨石间的透光岩隙"
  },
  "Inland Sea tunnel, Dwejra": {
    "span": 200,
    "source": "https://maltadives.com/sites/inlandseatunnel-dwejra/en",
    "zh": "约80米长的直壁水道贯通泻湖和外海，水面敞开，卵石底由湖侧水深3米降至海侧26米，出口散布巨石。",
    "en": "This roughly 80 m tunnel has vertical walls and a continuous water surface. Its pebble floor slopes from 3 m on the lagoon side to 26 m at the boulder-strewn seaward opening.",
    "targetEn": "Boulders at the seaward opening",
    "paths": [[[0, 0, 10], [3, 1, 8], [6, 2, 7], [12, 4, 9], [20, 7, 12], [30, 12, 15], [38, 17, 17], [43, 21, 15], [46, 22, 13]]],
    "targetName": "外海洞口的巨石群"
  },
  "Cenote Dos Pisos": {
    "span": 300,
    "source": "https://cave-ha.com/2024/06/02/dos-pisos-cenote/",
    "map": "https://cave-ha.com/2024/06/02/dos-pisos-cenote/",
    "zh": "入口约60米为狭窄淤泥廊，往内渐宽，可见白色洞穴沉积物和丁字岔口。洞系平均水深约6米，最大24.4米。",
    "en": "The first 60 m are narrow and silty. The passage widens, with white speleothems and a T-junction. The system averages about 6 m in depth and reaches 24.4 m.",
    "targetEn": "White speleothems in the broad gallery",
    "paths": [[[0, 0, 10], [2, 3, 7], [6, 5, 5], [13, 5.5, 5], [20, 6, 6], [25, 6.5, 9], [31, 6, 12], [38, 7, 14], [45, 6, 15]], [[31, 6, 12], [31, 4.5, 7], [36, 3.5, 8], [43, 3, 9]]],
    "targetName": "宽廊中的白色洞穴沉积物"
  },
  "Grottes du Tahara": {
    "span": 90,
    "source": "https://divemap.be/dive-sites/grottes-du-tahara-tahiti.html",
    "zh": "塔希提岛东北岸的火山岩壁有一系列浅洞与悬岩，水深约10至12米起，延至25米，洞内仍见自然光。各洞连通性未明。",
    "en": "Volcanic alcoves and overhangs on Tahiti’s northeast coast extend from about 10–12 m to 25 m depth, with daylight visible. Connections between cavities are undocumented.",
    "targetEn": "Daylight beneath the deeper volcanic overhang",
    "paths": [[[0, 0, 10], [1, 6, 14], [4, 11, 14], [13, 12, 11], [7, 15, 9], [5, 19, 12], [11, 22, 14], [20, 24, 10]]],
    "targetName": "深处悬岩下的自然光带"
  },
  "Chandelier Cave": {
    "span": 125,
    "source": "https://www.fishnfins.com/index.php/dive-palau/dive-sites-palau/koror-lagoon/144-chandelier-cave",
    "map": "https://www.splash-palau.com/jp/fundiving/pointmap/ChandelierCave.html",
    "zh": "帕劳马拉卡尔港的石灰岩洞，入口深约4米、直径约3米。四座水厅各有气室，钟乳石垂入水中，第五厅在水面以上。",
    "en": "In Palau’s Malakal Harbor, an opening about 3 m across at 4 m depth leads into four flooded limestone chambers with air pockets and pendants of stalactites. A fifth chamber is dry.",
    "targetEn": "Chandelier stalactites in the last flooded chamber",
    "paths": [[[0, 0, 10], [1, 3, 10], [4, 4, 7], [9, 6, 17], [14, 7, 7], [19, 4, 16], [24, 6, 7], [29, 3, 15], [34, 5, 6], [40, 3, 16], [44, 1.5, 13]]],
    "targetName": "末座水厅的吊灯状钟乳石"
  },
  "Siaes Tunnel": {
    "span": 225,
    "source": "https://www.fishnfins.com/index.php/dive-palau/dive-sites-palau/ulong-dives/142-siaes-tunnel",
    "map": "https://www.splash-palau.com/en/divetour/diving-point/SiaesTunnel.html",
    "zh": "乌隆岛西北的峭壁隧道贯穿礁体约90米，入口顶约深35米，侧壁开两扇大窗，出口上缘约深27米。",
    "en": "Northwest of Ulong, a roughly 90 m tunnel pierces the reef wall. The entrance roof lies near 35 m, with two large side windows and an exit rising to about 27 m.",
    "targetEn": "Rising exit of the twin-window tunnel",
    "paths": [[[0, 0, 10], [-2, 16, 14], [0, 30, 12], [2, 36, 8], [9, 38, 10], [17, 38, 14], [23, 37, 10], [31, 35, 15], [38, 32, 11], [42, 28, 13]]],
    "targetName": "双窗隧道的上坡出口"
  },
  "Temple of Doom": {
    "span": 260,
    "source": "https://www.uw360.asia/the-black-hole/",
    "map": "https://www.splash-palau.com/en/divetour/diving-point/BlueHoles.html",
    "zh": "蓝洞大厅约23米深处有近1米宽的窄口，通往长约80至100米、宽约15米的曲折内厅。顶深18米，底深42米，深处有沟谷。",
    "en": "A roughly 1 m opening at 23 m in Blue Holes leads to a winding hall estimated at 80–100 m long and 15 m wide. The roof is at 18 m and the floor at 42 m, with canyon-like relief farther in.",
    "targetEn": "Canyon on the inner chamber floor",
    "paths": [[[0, 0, 10], [0, 9, 8], [2, 17, 15], [6, 21, 16], [10, 23, 5], [13, 28, 10], [19, 31, 18], [26, 32, 18], [32, 30, 16], [38, 34, 15], [44, 39, 10]]],
    "targetName": "内厅底部的沟谷"
  },
  "Cave Reef": {
    "span": 45,
    "source": "https://divemap.be/dive-sites/cave-reef-red-sea.html",
    "zh": "红海石灰岩礁内有隧道和较大洞室，潜点水深约20米。洞室尺寸和通道长度缺少测绘资料。",
    "en": "Tunnels and larger chambers cut through the Red Sea reef limestone. The site reaches about 20 m. Chamber dimensions and passage lengths are undocumented in the available account.",
    "targetEn": "Limestone reef chamber",
    "paths": [[[0, 0, 10], [-3, 7, 13], [-8, 13, 10], [-15, 15, 7], [-23, 16, 8], [-31, 17, 14]]],
    "targetName": "石灰岩礁洞室"
  },
  "Maya Cave - Ta Ma Ya": {
    "span": 250,
    "source": "https://www.oceanzonedivers.com/diving/caves/phi-phi-cave-diving.html",
    "zh": "玛雅湾南角洞口深约12米，厅中巨柱分隔两路，左侧净高仅2至3米，右侧较宽敞，距洞口约100米处在巨型钟乳石间汇合。",
    "en": "At the south corner of Maya Bay the entrance lies at about 12 m. A pillar divides the hall into a low left passage with 2–3 m clearance and a roomier right one. They rejoin among stalactites about 100 m in.",
    "targetEn": "Giant stalactites at the passage junction",
    "paths": [[[0, 0, 10], [1, 6, 13], [3, 12, 14], [9, 10, 16], [14, 9, 12], [19, 7, 14], [27, 6, 15], [35, 7, 14], [41, 9, 13], [43, 9, 15]], [[14, 9, 12], [19, 10.5, 8], [27, 11, 8], [35, 10.5, 9], [41, 9, 13]]],
    "targetName": "汇合处的巨型钟乳石"
  },
  "Samaesan Hole": {
    "span": 340,
    "source": "https://thaitecdiver.com/samaesan-hole/",
    "map": "https://commons.wikimedia.org/wiki/File:Samaesan_Hole_Map.jpg",
    "zh": "泰国湾的敞口海底深坑，坑壁陡峭，最深处约85至100米，坑底有细泥。",
    "en": "An open, steep-sided seabed depression in the Gulf of Thailand reaches about 85–100 m and has a silty bottom.",
    "targetEn": "Silty crater floor below the steep wall",
    "paths": [[[0, 0, 10], [1, 23, 18], [3, 45, 18], [5, 60, 17], [9, 72, 16], [14, 80, 15], [22, 85, 16], [33, 85, 17]]],
    "targetName": "陡壁下的淤泥坑底"
  },
  "Blue Grotto Spring": {
    "span": 85,
    "source": "https://divebluegrotto.com/about/",
    "map": "https://divebluegrotto.com/wp-content/uploads/2024/04/Grotto-Map.pdf",
    "zh": "威利斯顿泉池连接宽口上洞，入口约深9至12米，自然光区后缘约深18米，洞顶可见两处天然层面裂隙，下室无自然光。",
    "en": "The Williston basin opens into a broad upper cavern at 9–12 m. Its daylight zone reaches about 18 m, with two natural bedding-plane openings in the roof. The lower chamber is dark.",
    "targetEn": "Bedding-plane opening above Peace Rock",
    "paths": [[[0, 0, 10], [4, 5, 14], [12, 9, 16], [18, 11, 14], [25, 13, 17], [31, 15, 18], [37, 16, 13], [40, 14, 10], [40, 12, 6]]],
    "targetName": "和平岩上方的层面裂隙"
  },
  "Eagle's Nest": {
    "span": 135,
    "source": "https://waterpixels.net/wp-archive/topic/35775-eagles-nest-cave-florida/",
    "map": "https://www.floridacaves.com/eaglessideview.pdf",
    "zh": "池底竖井约从9米深处降至21米，豁然开入巨厅。中央碎石堆顶部深约40米，两侧分别通向上游和下游洞道。",
    "en": "A shaft drops from about 9 m in the pond to a vast hall at 21 m. The central debris mound crests near 40 m, with upstream and downstream tunnels on opposite sides.",
    "targetEn": "Low rock lip at the downstream opening",
    "paths": [[[0, 0, 10], [3, 5, 12], [4, 9, 6], [4, 16, 5], [4, 21, 7], [4, 29, 16], [4, 37, 18], [14, 43, 16], [25, 50, 13], [33, 56, 9], [39, 60, 5]], [[4, 37, 18], [-8, 43, 17], [-19, 49, 15], [-29, 54, 13], [-39, 58, 12]]],
    "targetName": "下游洞口的低矮岩檐"
  },
  "Vortex Spring": {
    "span": 234,
    "source": "https://vortexspring.com/diving/",
    "map": "https://www.floridacaves.com/vortex.htm",
    "zh": "斜坡泉池下方约15米深处的洞口约2.7×3.7米。通道水平延伸约91米，在约35米深处到达钢琴厅的栅门。",
    "en": "A sloping basin leads to a roughly 2.7 × 3.7 m opening at 15 m. The passage extends about 91 m horizontally to the gate in the Piano Room at roughly 35 m.",
    "targetEn": "Piano Room rock wall and gate",
    "paths": [[[0, 0, 10], [-2, 5, 14], [-5, 8, 10], [-5, 15, 6], [-7, 21, 7], [-13, 24, 10], [-21, 28, 9], [-30, 31, 7], [-37, 33, 9], [-41, 34, 13], [-44, 35, 10]]],
    "targetName": "钢琴厅的岩壁与栅门"
  },
  "Dave's Caves": {
    "span": 32,
    "source": "https://en.wikivoyage.org/wiki/Diving_the_Cape_Peninsula_and_False_Bay/Partridge_Point",
    "map": "https://commons.wikimedia.org/wiki/File:Daves_Caves_detail.png",
    "zh": "鹧鸪角海带林中，露出水面的花岗岩下有浅洞，周围深约9米以内。北面与西面相通，顶有小气囊，南侧另有低岩檐。",
    "en": "In the Partridge Point kelp forest, shallow caves lie beneath exposed granite in water up to about 9 m deep. The north–west swim-through traps air in its roof, with a lower overhang on the south side.",
    "targetEn": "Air pocket beneath the granite dome",
    "paths": [[[0, 0, 10], [1, 3, 13], [-4, 6, 12], [-10, 7.5, 10], [-18, 7, 7], [-26, 6, 11], [-31, 5, 15], [-32, 4, 9]]],
    "targetName": "花岗岩穹顶下的气囊"
  },
  "Justins Caves": {
    "span": 55,
    "source": "https://en.wikivoyage.org/wiki/Diving_the_Cape_Peninsula_and_False_Bay/Justins_Caves",
    "map": "https://commons.wikimedia.org/wiki/File:Justins_Caves_route.png",
    "zh": "北奥德克拉尔巨型花岗岩块之间有窄缝和穿洞，海床一般深8至13米。主洞从近岸一侧向北分叉，形成两个出口。",
    "en": "Huge granite boulders at North Oudekraal form narrow gaps and swim-throughs over a seabed generally 8–13 m deep. The main passage forks from its shoreward entrance into two northern exits.",
    "targetEn": "Forked rock arch on the north side of the main passage",
    "paths": [[[0, 0, 10], [2, 4, 14], [6, 8, 10], [12, 9, 7], [19, 9.5, 12], [24, 9, 10], [30, 8, 7], [36, 7, 9], [42, 7, 12]], [[24, 9, 10], [29, 10.5, 7], [35, 11.5, 8], [42, 11, 11]]],
    "targetName": "主洞北侧的分叉岩拱"
  },
  "M&M Cave": {
    "span": 43,
    "source": "https://en.wikivoyage.org/wiki/Diving_the_Cape_Peninsula_and_False_Bay/Star_Wall",
    "map": "https://commons.wikimedia.org/wiki/File:M%26M_Pinnacles_detail_map.png",
    "zh": "星墙东北的岩峰从深约24米的沙地边缘升至10米。峰与洞石之间有数米宽的近垂直岩隙，裂隙下端的巨石底部藏有洞穴。",
    "en": "Northeast of Star Wall, pinnacles rise from the sand margin at about 24 m to 10 m. A near-vertical gap several metres wide separates them from the cave rocks, with cavities beneath the boulders.",
    "targetEn": "Boulder cave at the foot of the cleft",
    "paths": [[[0, 0, 10], [-4, 7, 15], [-10, 10, 11], [-12, 13, 8], [-12, 18, 7], [-13, 22, 7], [-19, 23, 9], [-26, 22, 6], [-33, 21.5, 10]]],
    "targetName": "岩隙底部的巨石洞口"
  },
  "North Paw Cave Rock": {
    "span": 50,
    "source": "https://en.wikivoyage.org/wiki/Diving_the_Cape_Peninsula_and_False_Bay/North_Paw",
    "map": "https://commons.wikimedia.org/wiki/File:Map_of_CT_dive_site_North_Paw_cave_rock.png",
    "zh": "约20×10米的花岗岩巨石由三点支撑，岩顶深约15米，洞底低处约22米。中央凹拱高约4至5米，北口小，东西两拱宽。",
    "en": "A roughly 20 × 10 m granite boulder rests on three points. Its top is at 15 m and the cave floor reaches 22 m. The central vault rises 4–5 m, with a small north arch and broad east and west arches.",
    "targetEn": "Three-point granite vault",
    "paths": [[[0, 0, 10], [1, 9, 15], [3, 15, 12], [6, 20, 9], [9, 21, 5], [16, 20.5, 7], [23, 20, 10], [29, 19, 11]]],
    "targetName": "三点支撑的花岗岩凹拱"
  },
  "Sven's Caves": {
    "span": 66,
    "source": "https://en.wikivoyage.org/wiki/Diving_the_Cape_Peninsula_and_False_Bay/Hakka_Reef",
    "map": "https://commons.wikimedia.org/wiki/File:Middelmas_and_Hakka_Reef_map.png",
    "zh": "哈卡礁主峰从深约18米升至8米，周边深沟交错。峰群南侧约20米深处有多处深岩檐和贯通的石洞。",
    "en": "A pinnacle on Hakka Reef rises from about 18 m to 8 m amid deep gullies. Deep overhangs and swim-throughs lie around 20 m on the south side of the pinnacle group.",
    "targetEn": "Deep overhang south of the pinnacles",
    "paths": [[[0, 0, 10], [2, 7, 14], [8, 10, 10], [10, 15, 8], [15, 18, 12], [22, 19, 8], [28, 20, 6], [34, 19, 12], [40, 19.5, 10]]],
    "targetName": "岩峰南侧的深悬檐"
  },
};
