"use strict";

const STAT_KEYS = ["output", "reaction", "supply", "armor", "precision"];
const STAT_LABELS = {
  output: "出力",
  reaction: "反應",
  supply: "供能",
  armor: "裝甲",
  precision: "精準",
};

const STAT_DESCRIPTIONS = {
  output: "影響造成傷害的基礎強度。",
  reaction: "影響行動條累積速度與出手頻率。",
  supply: "影響真氣上限、回氣、治療與護盾效率。",
  armor: "影響生命與承受傷害的能力。",
  precision: "影響穩定輸出、標定與火器類招式效率。",
};

const CLASS_ROLE_TONES = {
  tianshu: "tank",
  tang: "heal",
  chanlin: "tank",
  leishi: "damage",
  xinhuo: "tank",
  wangchuan: "damage",
  emei: "heal",
  furnace: "damage",
};

const RARITIES = [
  { id: "white", name: "凡才", total: 20, growth: 2, cost: 1, rate: 44 },
  { id: "green", name: "良才", total: 25, growth: 3, cost: 3, rate: 30 },
  { id: "blue", name: "俊才", total: 30, growth: 5, cost: 8, rate: 20 },
  { id: "orange", name: "奇才", total: 35, growth: 7, cost: 20, rate: 5 },
  { id: "red", name: "天才", total: 40, growth: 8, cost: 30, rate: 1 },
];

const GENDERS = {
  male: "男",
  female: "女",
};

const HIRE_BASE_COST = 80;
const RECRUIT_LOCK_COST = 300;
const BATTLE_TICK_MS = 60;
const BATTLE_TICK_SCALE = BATTLE_TICK_MS / 140;
const SAVE_KEY = "liyuan_v008_playtest_save_v1";
const CURRENT_SAVE_VERSION = 1;
const APP_VERSION = "v008.0.1";

const ENEMY_DROP_PROFILE = {
  wolf: { money: 13, material: 6 },
  scorpion: { money: 10, material: 10 },
  slime: { money: 8, material: 12 },
  raider: { money: 16, material: 5 },
  machine: { money: 18, material: 12 },
};

const COMMISSION_DATA = {
  sand_patrol: {
    name: "黑水砂原巡察",
    summary: "完成任意 3 場黑水砂原戰鬥。",
    target: 3,
    reward: { money: 120, material: 0 },
  },
};

const YAO_HENGZHOU_LINES = [
  "義體不是替人多裝幾根骨頭。真正難的是讓出力、反應、供能、裝甲、精準都跟原本的內息合拍。",
  "離淵的武學早就不是純肉身功夫。丹田迴路只是爐心，義體是外骨，招式才是把兩者接成一口氣的法門。",
  "有些人嫌義體粗。那是他們只看見鋼，沒看見鋼裡面流的氣。",
  "一名好武者升級義體，不是為了變成機器，是為了讓每一式都少一分遲滯。",
  "供能太弱的人，招式還沒走完就斷氣；裝甲太薄的人，招式再妙也撐不到第二輪。",
  "反應不是單純跑得快。它決定你的身體能不能追上你腦子裡那一招。",
  "精準是火器的眼，也是手術刀的刃。沒有精準，再大的出力也只是把戰場弄得更亂。",
  "出力過盛而迴路不穩，最容易把自己震傷。黑水砂原上多的是這種半桶水的殘骸。",
  "翠穹工房小歸小，爐子還算聽話。只要有資材，我能把你的人調到能活著回來。",
  "義體強化別只盯著傷害。站得住、回得來、下一場還能出戰，這才叫戰力。",
  "丹田迴路像水脈，義體像堤岸。水脈亂了，堤岸再厚也只是等著崩。",
  "武俠講一口氣。賽博講一組參數。離淵的麻煩就在於，兩邊都對。",
  "老派高手說力從地起，新派工程師說力從爐起。我看都沒錯，差別只在你把地和爐接在哪裡。",
  "別把強化當買賣看。每一次調校都會改變一個人出招的習慣。",
  "有些門派怕我們工房把武學做俗了。可真正俗的不是義體，是只會守著祖訓卻救不了人的手。",
  "資材別亂花。先補隊伍短板，再追求漂亮數字，這是工房能給你的最便宜忠告。",
];

const YAO_FEIJIAN_LINES = [
  "華山軍工的氣宗走能量攻擊，不等於只能遠射；近身放出、護體爆發、光束壓制，全都看輸出與控能。",
  "劍宗以前鑄劍，後來戰場變了，就開始做更精密、更能穿透、更吃高級礦材的彈體。",
  "離淵的礦物不是想挖就有。高級彈體打出去就沒了，損失的不是錢，是本來就稀缺的材料。",
  "所以有人問：如果好礦太少，那能不能別把它做成一次性彈藥？讓一把劍飛出去，殺完，再回來。",
  "飛劍不是古典御劍。它是劍形高機動飛行器，是劍宗想替物理兵器找出的另一條路。",
  "它不是飛起來就叫飛劍。飛彈也會飛，沒人會叫它劍。",
  "一塊鐵飛過去也能殺人。那不叫劍，那叫彈體。",
  "浮舟已經能飛、能突刺、能劈斬、能迴旋，也能收回。機體能做到的，我都逼它做到了。",
  "飛劍最後卡住的不是推進，也不是劍身。是演算力。沒有人能在戰場上即時算完那麼密的劍路。",
  "當代電子腦算不完連續變招，我只能先把預設劍路寫進控制模組。",
  "預設劍路能讓浮舟動，但那還不是活的劍。它會執行，不會臨場判斷。",
  "紀弦第一次讓浮舟不是照著預設軌道動，而是重新被使用。那一下我看了三十年。",
  "你問有槍不用，為什麼要飛劍？槍很好，氣宗那些傢伙也很強。可我想做的是劍，不是更便宜的槍。",
  "理由？哪有那麼多理由。我就是想把它做出來。",
  "別跟我談收益。談收益我三十年前就該把這堆稀缺礦材交回庫房。",
  "劍宗也好，氣宗也好，誰聲勢大不重要。重要的是浮舟現在真的動過。",
  "我不是想證明自己比誰高明。我只是想知道，飛劍到底能不能成。",
  "如果哪天你撿到異常穩定的劍核，先拿來給我看。不要問原因，我會睡不著。",
];

const YAO_FACTION_LINES = [
  "天樞派的人說話像在排陣，連喝茶都要先標定杯緣。好處是他們的迴路圖紙通常乾淨得像官文。",
  "唐家醫毒最麻煩。別人送來義體是修磨損，他們送來的東西我還得先問一句：這玩意兒有沒有毒。",
  "禪林寺的師父們嘴上說四大皆空，實際上對裝甲厚度很有意見。每次都說隨緣，最後都要加厚。",
  "雷氏火器很好合作，圖紙清楚，需求直接。唯一的問題是他們總覺得能用爆炸解決的事，就不該浪費腦子。",
  "薪火幫的人常把義體用到我看不出原廠結構。窮是窮了點，但他們最知道一塊廢料能救幾條命。",
  "忘川渡的裝備最討厭，要求輕、靜、狠，還不能留下維修紀錄。好像工房的人不用睡覺。",
  "峨眉派挑剔得很，連縫線角度都要問會不會影響經絡流向。可她們挑得對，所以我通常只在心裡罵。",
  "華山軍工自己的毛病我也清楚：太相信規格，太喜歡把人當成承載平台。人在戰場上不是平台，是會怕、會痛、會硬撐的東西。",
  "森羅學會的人問問題問到爐火都快熄了。不過他們有時候真能從一句廢話裡翻出關鍵資料。",
  "百川商會最懂成本，也最不懂什麼叫別在關鍵零件上省錢。每次報價談完，我都想把算盤熔掉。",
];

const CLASS_DATA = {
  tianshu: {
    name: "天樞派",
    role: "標定 / 防壁",
    main: ["precision", "supply"],
    secondary: ["reaction", "armor"],
    surnames: ["沈", "陸", "溫", "周", "羅", "葉", "何"],
    skills: [
      skill("tianshu_mark", "觀局印", 1, "標定一名敵人，全隊打它更準、更痛。", 8),
      skill("tianshu_suppress", "玄機壓制", 5, "攻擊標定敵人並破甲。", 12),
      passive("tianshu_calibrate", "雲圖校準", 10, "命中標定目標回真氣，隊友打標定目標可能獲得防壁。"),
      skill("tianshu_barrier", "定勢防壁", 15, "全隊防壁，降低接下來的傷害。", 18),
    ],
  },
  tang: {
    name: "唐家醫毒",
    role: "醫毒 / 治療",
    main: ["supply", "precision"],
    secondary: ["reaction", "armor"],
    surnames: ["唐"],
    skills: [
      skill("tang_poison", "淬毒針", 1, "單體上毒，造成持續傷害。", 8),
      skill("tang_heal", "解藥散", 5, "治療一名友方，清除一層負面。", 14),
      passive("tang_reflux", "醫毒回流", 10, "清除負面轉護盾，攻擊中毒敵人回真氣。"),
      skill("tang_convert", "逆方成藥", 15, "引爆敵方毒層造成傷害，並治療全隊。", 22),
    ],
  },
  chanlin: {
    name: "禪林寺",
    role: "防護 / 淨化",
    main: ["armor", "supply"],
    secondary: ["output", "reaction"],
    surnames: ["慧", "法", "明", "淨", "覺", "常", "定"],
    skills: [
      skill("chanlin_guard", "不動身", 1, "自身變硬並提高受擊機率。", 8),
      skill("chanlin_heal", "生律掌", 5, "治療生命最低友方，前排額外加裝甲。", 14),
      passive("chanlin_bone", "苦修骨", 10, "受傷後提高受治療量與抗控制。"),
      skill("chanlin_cleanse", "明王淨界", 15, "全隊清負面並獲得護盾。", 22),
    ],
  },
  leishi: {
    name: "雷氏火器",
    role: "火器 / 橫列",
    main: ["output", "precision"],
    secondary: ["armor", "reaction"],
    surnames: ["雷"],
    skills: [
      skill("lei_shot", "定樁射", 1, "高命中單體穩定傷害。", 8),
      skill("lei_row", "橫列掃射", 5, "攻擊敵方一整條橫列。", 16),
      passive("lei_recoil", "後座校正", 10, "站後時出力提高，連續輸出更穩。"),
      skill("lei_grenade", "破甲榴彈", 15, "範圍爆破並破甲，適合打頭目。", 24),
    ],
  },
  xinhuo: {
    name: "薪火幫",
    role: "護航 / 承傷",
    main: ["armor", "output"],
    secondary: ["supply", "reaction"],
    surnames: ["馬", "梁", "鄭", "熊", "宋", "關", "石"],
    skills: [
      skill("xinhuo_punch", "打狗開路", 1, "攻擊並吸引火力，前排時減傷。", 8),
      skill("xinhuo_cover", "破蓑擋刀", 5, "替低血友方承受下一次部分傷害。", 12),
      passive("xinhuo_comrade", "同路人", 10, "友方受擊加士氣，替人承傷回真氣。"),
      skill("xinhuo_shield", "群丐結陣", 15, "全隊護盾與士氣增益。", 20),
    ],
  },
  wangchuan: {
    name: "忘川渡",
    role: "刺殺 / 追擊",
    main: ["reaction", "precision"],
    secondary: ["output", "supply"],
    surnames: ["白", "林", "方", "夜", "段", "顧", "岑"],
    skills: [
      skill("wang_stab", "渡影刺", 1, "刺殺低血、後列或標定敵人。", 8),
      skill("wang_vanish", "失蹤步", 5, "提高迴避並降低被打機率。", 10),
      passive("wang_receipt", "無聲收件", 10, "擊殺或助攻回真氣並追擊。"),
      skill("wang_mark", "忘川點名", 15, "點名敵人，全隊更容易打它，忘川追加追擊。", 18),
    ],
  },
  emei: {
    name: "峨眉派",
    role: "修復 / 校位",
    main: ["supply", "precision"],
    secondary: ["reaction", "armor"],
    surnames: ["沈", "蘇", "柳", "阮", "程", "許", "辛"],
    skills: [
      skill("emei_repair", "微械修補", 1, "治療一名友方，或補強護盾。", 10),
      skill("emei_reposition", "牽絲校位", 5, "調整友方前後排並給迴避。", 12),
      passive("emei_compensate", "精密補償", 10, "友方閃避、格擋或護盾吸傷時回真氣。"),
      skill("emei_stabilize", "義體穩態", 15, "全隊小治療與抗控制，低裝甲者加護盾。", 22),
    ],
  },
  furnace: {
    name: "華山軍工",
    role: "重火力 / 過熱",
    main: ["output", "armor"],
    secondary: ["supply", "precision"],
    surnames: ["姚", "任", "韓", "祝", "段", "高", "鐵"],
    skills: [
      skill("furnace_hit", "梅光震擊", 1, "高熱能量單體攻擊，對大型敵人更痛。", 10),
      skill("furnace_charge", "梅芯充能", 5, "為能量迴路蓄能，下一次能量爆發更痛，但自身裝甲下降。", 10),
      passive("furnace_heat", "寒梅散熱", 10, "能量武器累積過熱，未滿增傷，滿了降裝甲。"),
      skill("furnace_war", "梅華綻放", 15, "2x2 範圍能量爆發，蓄能後追加破甲。", 28),
    ],
  },
};

const SKILL_DETAILS = {
  tianshu_mark: {
    function: "標定最大生命敵人，使全隊打它更準、更痛。",
    power: "無直接傷害；標定目標受傷 +16%。",
    stat: "精準 / 供能",
  },
  tianshu_suppress: {
    function: "攻擊標定優先目標，並賦予破甲 2 層。",
    power: "單體攻勢 0.82x；破甲後敵方裝甲折減。",
    stat: "出力 / 精準",
  },
  tianshu_calibrate: {
    function: "命中標定目標時回復真氣，強化標定循環。",
    power: "被動；命中標定目標真氣 +7。",
    stat: "供能 / 精準",
  },
  tianshu_barrier: {
    function: "全隊獲得防壁，降低接下來承傷風險。",
    power: "全隊護盾 18 + 供能 x1.4。",
    stat: "供能",
  },
  tang_poison: {
    function: "單體上毒 2 層，持續削血並建立醫毒連動。",
    power: "單體攻勢 0.55x；毒層每跳造成持續傷害。",
    stat: "精準 / 供能",
  },
  tang_heal: {
    function: "治療生命最低友方，並補一層防護。",
    power: "治療 24 + 供能 x2.2；額外護盾 6 + 供能 x0.4。",
    stat: "供能",
  },
  tang_reflux: {
    function: "清負面與攻擊中毒目標時回收資源。",
    power: "被動；攻擊中毒敵人真氣 +4。",
    stat: "供能 / 精準",
  },
  tang_convert: {
    function: "引爆敵方毒層造成傷害，並把毒勢轉成全隊治療。",
    power: "每層毒造成 5 + 供能 x0.4；全隊回復 8 + 毒層 x4。",
    stat: "供能",
  },
  chanlin_guard: {
    function: "轉為前排承傷，獲得護盾與減傷。",
    power: "自身護盾 12 + 裝甲 x1.5；防禦態 3 層。",
    stat: "裝甲",
  },
  chanlin_heal: {
    function: "治療生命最低友方，前排目標額外加裝甲護盾。",
    power: "治療 26 + 供能 x2.4；前排額外護盾 8 + 供能。",
    stat: "供能 / 裝甲",
  },
  chanlin_bone: {
    function: "受傷後把部分損傷轉為護盾，提高續戰。",
    power: "被動；承受傷害後獲得傷害值 12% 護盾。",
    stat: "裝甲",
  },
  chanlin_cleanse: {
    function: "全隊清場式防護，重整隊伍狀態。",
    power: "全隊護盾 12 + 供能。",
    stat: "供能",
  },
  lei_shot: {
    function: "高命中單體射擊，優先打標定目標。",
    power: "單體攻勢 1.00x。",
    stat: "出力 / 精準",
  },
  lei_row: {
    function: "選擇敵人最多的橫列掃射，可命中大型敵人的佔列。",
    power: "每名敵人橫列攻勢 0.72x。",
    stat: "出力 / 精準",
  },
  lei_recoil: {
    function: "後排火器姿態更穩，放大輸出位置收益。",
    power: "被動；後排出力再 +12%。",
    stat: "出力 / 精準",
  },
  lei_grenade: {
    function: "小範圍爆破並破甲，適合清群與打頭目。",
    power: "範圍攻勢 0.92x；最多 4 名敵人，破甲 2 層。",
    stat: "出力 / 精準",
  },
  xinhuo_punch: {
    function: "前排護路攻擊，吸引火力並進入防禦態。",
    power: "單體攻勢 0.72x；防禦態 2 層。",
    stat: "裝甲 / 出力",
  },
  xinhuo_cover: {
    function: "替低血友方承受下一次部分傷害。",
    power: "自身護盾 8 + 裝甲；替目標承受 55% 傷害。",
    stat: "裝甲",
  },
  xinhuo_comrade: {
    function: "替人承傷與隊友受擊時推動士氣循環。",
    power: "被動；承傷時回真氣，隊伍受擊提高士氣。",
    stat: "裝甲 / 供能",
  },
  xinhuo_shield: {
    function: "全隊護盾與士氣增益，拉高隊伍穩定度。",
    power: "全隊護盾 16 + 裝甲 x1.1；士氣 +5。",
    stat: "裝甲",
  },
  wang_stab: {
    function: "刺殺低血、後列或標定敵人，收割能力高。",
    power: "單體攻勢 0.95x；目標低於 45% 生命時 1.35x。",
    stat: "出力 / 精準",
  },
  wang_vanish: {
    function: "退至後排並提高迴避，準備下一輪輸出。",
    power: "迴避 3 層；無直接傷害。",
    stat: "反應",
  },
  wang_receipt: {
    function: "擊殺或助攻後回氣並追擊，推動連續收割。",
    power: "被動；擊殺觸發追擊 0.30x，標定擊殺 0.42x。",
    stat: "反應 / 出力",
  },
  wang_mark: {
    function: "點名高威脅敵人，全隊更容易集中處理。",
    power: "單體攻勢 0.45x；附加標定。",
    stat: "精準 / 出力",
  },
  emei_repair: {
    function: "治療生命最低友方，穩定隊伍血線。",
    power: "治療 22 + 供能 x2.0。",
    stat: "供能",
  },
  emei_reposition: {
    function: "調整低血友方前後排，並給予迴避。",
    power: "迴避 2 層；無直接傷害。",
    stat: "反應 / 供能",
  },
  emei_compensate: {
    function: "閃避、格擋或護盾吸傷時回真氣。",
    power: "被動；觸發補償時真氣 +3。",
    stat: "供能 / 反應",
  },
  emei_stabilize: {
    function: "全隊小治療，低裝甲者額外補盾。",
    power: "全隊治療 10 + 供能；低裝甲者護盾 8 + 供能。",
    stat: "供能",
  },
  furnace_hit: {
    function: "以高熱能量聚束打擊單體目標，對大型敵人更容易命中要害。",
    power: "單體能量攻勢 1.00x；大型敵人 1.30x。",
    stat: "出力 / 精準",
  },
  furnace_charge: {
    function: "為能量迴路蓄能，下一次梅華綻放威力提高但自身降防。",
    power: "蓄能後下次高階能量攻勢 +45%；自身裝甲短降。",
    stat: "供能 / 裝甲",
  },
  furnace_heat: {
    function: "能量武器連續放出會累積過熱，短期增傷，過滿會降裝甲。",
    power: "被動；每層過熱約 +5% 出力，滿 4 層清空並降防。",
    stat: "出力 / 裝甲",
  },
  furnace_war: {
    function: "對 2x2 區域放出能量爆發，蓄能後造成大破壞。",
    power: "範圍能量攻勢 1.05x；蓄能時 1.45x，最多 4 名敵人並破甲。",
    stat: "出力 / 精準",
  },
};

const GIVEN_A = ["衡", "照", "鳴", "青", "承", "既", "知", "雲", "素", "玄", "映", "守", "聞", "定", "折", "遙"];
const GIVEN_B = ["舟", "溪", "砂", "陵", "燈", "川", "枝", "岳", "霜", "策", "微", "珂", "弦", "白", "塵", "安"];

function skill(id, name, level, summary, qi) {
  return { id, name, level, summary, qi, type: "active" };
}

function passive(id, name, level, summary) {
  return { id, name, level, summary, type: "passive" };
}

const state = {
  showTitle: true,
  view: "town",
  money: 900,
  material: 120,
  refreshCounter: 0,
  maxClearedLevel: 0,
  selectedMemberId: null,
  skillTab: "equipment",
  lastUpgradeId: null,
  recruits: [],
  candidates: [],
  party: [null, null, null, null],
  inventory: [],
  townTalkers: [],
  activeTownTalkerId: null,
  activeRecruitTalkIndex: null,
  activeRecruitTalkText: "",
  workshopTalkEntry: null,
  tutorials: {
    firstTownPlaces: false,
    firstSkillUnlock: false,
  },
  battle: null,
  battleTimer: null,
  battleSpeed: 1,
  autoRepeat: false,
  autoRepeatTimer: null,
  lastBattleLevel: 1,
  commissions: {
    sand_patrol: { accepted: false, progress: 0, completed: false, claimed: false },
  },
};

function init() {
  if (loadGame()) {
    render();
    return;
  }
  seedNewGame();
  render();
}

function seedNewGame() {
  state.view = "town";
  state.money = 900;
  state.material = 120;
  state.refreshCounter = 0;
  state.maxClearedLevel = 0;
  state.selectedMemberId = null;
  state.skillTab = "equipment";
  state.lastUpgradeId = null;
  state.battle = null;
  state.battleSpeed = 1;
  state.autoRepeat = false;
  state.lastBattleLevel = 1;
  state.commissions = {
    sand_patrol: { accepted: false, progress: 0, completed: false, claimed: false },
  };
  const initialNames = usedNameParts();
  state.recruits = [
    createCharacter("xinhuo", "green", initialNames),
    createCharacter("tang", "green", initialNames),
    createCharacter("leishi", "white", initialNames),
    createCharacter("tianshu", "white", initialNames),
  ];
  state.party = state.recruits.map((m) => m.id);
  state.inventory = [];
  state.townTalkers = [];
  state.activeTownTalkerId = null;
  state.activeRecruitTalkIndex = null;
  state.activeRecruitTalkText = "";
  state.workshopTalkEntry = null;
  state.tutorials = {
    firstTownPlaces: false,
    firstSkillUnlock: false,
  };
  state.selectedMemberId = state.recruits[0].id;
  generateCandidates();
}

function saveGame() {
  try {
    const save = {
      version: CURRENT_SAVE_VERSION,
      view: state.view === "battle" ? "map" : state.view,
      money: state.money,
      material: state.material,
      refreshCounter: state.refreshCounter,
      maxClearedLevel: state.maxClearedLevel,
      selectedMemberId: state.selectedMemberId,
      recruits: state.recruits,
      candidates: state.candidates,
      party: state.party,
      inventory: state.inventory,
      tutorials: state.tutorials,
      commissions: state.commissions,
      battleSpeed: state.battleSpeed,
      lastBattleLevel: state.lastBattleLevel,
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch (error) {
    console.warn("Save failed", error);
  }
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const save = migrateSave(JSON.parse(raw));
    if (!save) return false;
    state.view = save.view && save.view !== "battle" ? save.view : "town";
    state.money = save.money;
    state.material = save.material;
    state.refreshCounter = save.refreshCounter;
    state.maxClearedLevel = save.maxClearedLevel;
    state.recruits = save.recruits;
    state.candidates = save.candidates;
    state.party = save.party;
    state.inventory = save.inventory;
    state.tutorials = save.tutorials;
    state.selectedMemberId = save.selectedMemberId;
    state.lastUpgradeId = null;
    state.battle = null;
    state.battleTimer = null;
    state.battleSpeed = save.battleSpeed;
    state.autoRepeat = false;
    state.autoRepeatTimer = null;
    state.lastBattleLevel = save.lastBattleLevel;
    state.commissions = save.commissions;
    if (!state.candidates.length) generateCandidates();
    saveGame();
    return true;
  } catch (error) {
    console.warn("Load failed", error);
    return false;
  }
}

function migrateSave(save) {
  if (!save || typeof save !== "object") return null;
  const recruits = normalizeMemberList(save.recruits, false);
  if (!recruits.length) return null;
  const recruitIds = new Set(recruits.map((member) => member.id));
  const candidates = normalizeMemberList(save.candidates, true).slice(0, 3);
  const party = Array.isArray(save.party) ? save.party.slice(0, 4).map((id) => recruitIds.has(id) ? id : null) : [null, null, null, null];
  while (party.length < 4) party.push(null);
  const selectedMemberId = recruitIds.has(save.selectedMemberId) ? save.selectedMemberId : recruits[0].id;
  return {
    version: CURRENT_SAVE_VERSION,
    view: validView(save.view),
    money: safeNumber(save.money, 900, 0),
    material: safeNumber(save.material, 120, 0),
    refreshCounter: safeNumber(save.refreshCounter, 0, 0),
    maxClearedLevel: Math.min(20, safeNumber(save.maxClearedLevel, 0, 0)),
    selectedMemberId,
    recruits,
    candidates,
    party,
    inventory: Array.isArray(save.inventory) ? save.inventory : [],
    tutorials: normalizeTutorials(save.tutorials),
    commissions: normalizeCommissions(save.commissions),
    battleSpeed: save.battleSpeed === 2 ? 2 : 1,
    lastBattleLevel: Math.min(20, Math.max(1, safeNumber(save.lastBattleLevel, 1, 1))),
  };
}

function normalizeTutorials(tutorials) {
  return {
    firstTownPlaces: !!tutorials?.firstTownPlaces,
    firstSkillUnlock: !!tutorials?.firstSkillUnlock,
  };
}

function normalizeMemberList(list, candidate) {
  if (!Array.isArray(list)) return [];
  return list.map((member) => normalizeMember(member, candidate)).filter(Boolean);
}

function normalizeMember(member, candidate = false) {
  if (!member || typeof member !== "object" || !CLASS_DATA[member.classId]) return null;
  const rarity = getRarity(member.rarity) || getRarity("white");
  const normalized = {
    ...member,
    id: typeof member.id === "string" && member.id ? member.id : cryptoRandomId(),
    name: typeof member.name === "string" && member.name ? member.name : randomName(CLASS_DATA[member.classId]),
    gender: normalizeGender(member.gender),
    classId: member.classId,
    rarity: rarity.id,
    tier: safeNumber(member.tier, 1, 1),
    level: safeNumber(member.level, 1, 1),
    stats: normalizeStats(member.stats),
    equippedActive: normalizeEquippedActives(member),
    equippedPassive: normalizeEquippedPassive(member),
    front: typeof member.front === "boolean" ? member.front : member.classId === "xinhuo" || member.classId === "chanlin",
    recruitCost: safeNumber(member.recruitCost, HIRE_BASE_COST * rarity.cost, 0),
    equipment: normalizeEquipment(member.equipment),
  };
  if (candidate) normalized.locked = !!member.locked;
  return normalized;
}

function normalizeStats(stats) {
  const source = stats && typeof stats === "object" ? stats : {};
  return Object.fromEntries(STAT_KEYS.map((key) => [key, safeNumber(source[key], 1, 1)]));
}

function normalizeGender(gender) {
  return GENDERS[gender] ? gender : Math.random() < 0.5 ? "male" : "female";
}

function normalizeEquippedActives(member) {
  const knownActiveIds = new Set((CLASS_DATA[member.classId]?.skills || [])
    .filter((skillData) => skillData.type === "active" && skillData.level <= safeNumber(member.level, 1, 1))
    .map((skillData) => skillData.id));
  const equipped = Array.isArray(member.equippedActive)
    ? member.equippedActive.filter((id) => knownActiveIds.has(id)).slice(0, 4)
    : [];
  return equipped.length ? equipped : [...knownActiveIds].slice(0, 4);
}

function normalizeEquippedPassive(member) {
  const knownPassiveIds = new Set((CLASS_DATA[member.classId]?.skills || [])
    .filter((skillData) => skillData.type === "passive" && skillData.level <= safeNumber(member.level, 1, 1))
    .map((skillData) => skillData.id));
  return knownPassiveIds.has(member.equippedPassive) ? member.equippedPassive : null;
}

function normalizeEquipment(equipment) {
  return {
    weapon: equipment?.weapon || null,
    chip1: equipment?.chip1 || null,
    chip2: equipment?.chip2 || null,
  };
}

function normalizeCommissions(commissions) {
  return {
    sand_patrol: {
      accepted: !!commissions?.sand_patrol?.accepted,
      progress: Math.max(0, Math.min(COMMISSION_DATA.sand_patrol.target, safeNumber(commissions?.sand_patrol?.progress, 0, 0))),
      completed: !!commissions?.sand_patrol?.completed,
      claimed: !!commissions?.sand_patrol?.claimed,
    },
  };
}

function validView(view) {
  const allowed = ["town", "camp", "tavern", "workshop", "workshopUpgrade", "notice", "map"];
  return allowed.includes(view) ? view : "town";
}

function safeNumber(value, fallback, min = -Infinity) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.max(min, Math.floor(number));
}

function resetSavedGame() {
  if (!confirm("確定要重置 v008 測試資料？")) return;
  if (state.battleTimer) clearInterval(state.battleTimer);
  if (state.autoRepeatTimer) clearTimeout(state.autoRepeatTimer);
  state.battleTimer = null;
  state.autoRepeatTimer = null;
  localStorage.removeItem(SAVE_KEY);
  state.recruits = [];
  state.candidates = [];
  state.party = [null, null, null, null];
  seedNewGame();
  saveGame();
  render();
  updateTopbar();
}

function createCharacter(classId, rarityId = null, usedNames = null) {
  const cls = CLASS_DATA[classId];
  const rolledRarityId = rarityId || rollRarity();
  const rarity = RARITIES.find((r) => r.id === rolledRarityId);
  const total = rarity.total;
  const stats = allocateStats(total, cls);
  const name = randomName(cls, usedNames);
  const character = {
    id: cryptoRandomId(),
    name,
    gender: normalizeGender(),
    classId,
    rarity: rarity.id,
    tier: 1,
    level: 1,
    stats,
    equippedActive: [],
    equippedPassive: null,
    equipment: { weapon: null, chip1: null, chip2: null },
    front: classId === "xinhuo" || classId === "chanlin",
    recruitCost: HIRE_BASE_COST * rarity.cost,
  };
  if (usedNames) addUsedName(usedNames, name);
  autoEquip(character);
  return character;
}

function cryptoRandomId() {
  return "c" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

function rollRarity() {
  const roll = Math.random() * 100;
  let acc = 0;
  for (const r of RARITIES) {
    acc += r.rate;
    if (roll <= acc) return r.id;
  }
  return "white";
}

function allocateStats(total, cls) {
  const stats = Object.fromEntries(STAT_KEYS.map((k) => [k, 1]));
  let remaining = total - STAT_KEYS.length;
  while (remaining > 0) {
    const bucket = Math.random();
    const key = bucket < 0.68
      ? randomOf(cls.main)
      : bucket < 0.9
        ? randomOf(cls.secondary)
        : randomOf(STAT_KEYS);
    stats[key] += 1;
    remaining -= 1;
  }
  return stats;
}

function randomName(cls, usedNames = null) {
  const used = usedNames || usedNameParts();
  let fallback = "";
  for (let attempt = 0; attempt < 120; attempt += 1) {
    const surname = randomOf(cls.surnames);
    const given = randomOf(GIVEN_A) + randomOf(GIVEN_B);
    const name = surname + given;
    if (!fallback) fallback = name;
    if (!used.full.has(name) && !used.given.has(given)) return name;
  }
  return fallback || randomOf(cls.surnames) + randomOf(GIVEN_A) + randomOf(GIVEN_B);
}

function usedNameParts() {
  const used = { full: new Set(), given: new Set() };
  [
    ...(state?.recruits || []),
    ...(state?.candidates || []),
    ...(state?.townTalkers || []),
    ...fixedTownNpcNames().map((name) => ({ name })),
  ].forEach((item) => {
    if (item?.name) addUsedName(used, item.name);
  });
  return used;
}

function addUsedName(used, name) {
  used.full.add(name);
  if (name.length >= 2) used.given.add(name.slice(1));
}

function fixedTownNpcNames() {
  return ["羅知微", "溫素策", "何映川", "梁阿照", "馬青舟", "辛守安", "周定陵", "柳承枝", "陸聞白", "程既安", "任折砂"];
}

function randomOf(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function shuffled(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function getRarity(id) {
  return RARITIES.find((r) => r.id === id);
}

function getMember(id) {
  return state.recruits.find((m) => m.id === id);
}

function knownSkills(member, type = null) {
  const all = CLASS_DATA[member.classId].skills.filter((s) => s.level <= member.level);
  return type ? all.filter((s) => s.type === type) : all;
}

function autoEquip(member) {
  const actives = knownSkills(member, "active").slice(0, 4).map((s) => s.id);
  member.equippedActive = actives;
  const passiveSkill = knownSkills(member, "passive")[0];
  member.equippedPassive = passiveSkill ? passiveSkill.id : null;
}

function generateCandidates() {
  const classIds = Object.keys(CLASS_DATA);
  const used = usedNameParts();
  state.candidates = [0, 1, 2].map((index) => {
    const current = state.candidates[index];
    if (current?.locked) {
      addUsedName(used, current.name);
      return current;
    }
    return createCharacter(randomOf(classIds), null, used);
  });
}

function render() {
  document.getElementById("app").classList.toggle("title-mode", state.showTitle);
  updateTopbar();
  const view = document.getElementById("view");
  if (state.showTitle) {
    view.innerHTML = titleTemplate();
    bindEvents();
    return;
  }
  if (state.view === "town") ensureTownTalkers();
  else state.activeTownTalkerId = null;
  if (state.view === "town") view.innerHTML = townTemplate();
  if (state.view === "camp") view.innerHTML = campTemplate();
  if (state.view === "tavern") view.innerHTML = tavernTemplate();
  if (state.view === "workshop") view.innerHTML = workshopTemplate();
  if (state.view === "workshopUpgrade") view.innerHTML = workshopUpgradeTemplate();
  if (state.view === "notice") view.innerHTML = noticeTemplate();
  if (state.view === "map") view.innerHTML = mapTemplate();
  if (state.view === "battle") view.innerHTML = battleTemplate();
  bindEvents();
  if (state.view !== "battle") saveGame();
  requestAnimationFrame(showPendingTutorials);
}

function titleTemplate() {
  return `
    <section class="title-screen" data-start-game>
      <div class="title-mark">
        <div class="title-eyebrow">v008 Prototype</div>
        <h1>離淵：大荒紀</h1>
        <div class="title-line"></div>
        <p>點擊以開始遊戲</p>
      </div>
      <div class="title-version">${APP_VERSION}</div>
    </section>
  `;
}

function showPendingTutorials() {
  if (document.querySelector(".tutorial-overlay")) return;
  if (state.view === "town" && !state.tutorials.firstTownPlaces) {
    showTutorial({
      target: ".town-menu",
      title: "聚落場所",
      body: "這裡是主要行動入口。戰術營帳整備隊伍，工房強化成員，酒館招募人才，告示承接委託，出戰前往戰場。右下角重置資料只在想重新開始時使用。",
      onConfirm: () => {
        state.tutorials.firstTownPlaces = true;
        saveGame();
      },
    });
  }
}

function showTutorial({ target, title, body, onConfirm }) {
  const targetEl = typeof target === "string" ? document.querySelector(target) : target;
  if (!targetEl) {
    if (onConfirm) onConfirm();
    return;
  }
  const rect = targetEl.getBoundingClientRect();
  const pad = 8;
  const frame = {
    left: Math.max(8, rect.left - pad),
    top: Math.max(8, rect.top - pad),
    width: Math.min(window.innerWidth - 16, rect.width + pad * 2),
    height: Math.min(window.innerHeight - 16, rect.height + pad * 2),
  };
  const noteWidth = Math.min(420, window.innerWidth - 28);
  const noteLeft = Math.max(14, (window.innerWidth - noteWidth) / 2);
  const noteTop = Math.max(14, (window.innerHeight - 180) / 2);
  const overlay = document.createElement("div");
  overlay.className = "tutorial-overlay";
  overlay.innerHTML = `
    <div class="tutorial-dim"></div>
    <div class="tutorial-frame" style="left:${frame.left}px;top:${frame.top}px;width:${frame.width}px;height:${frame.height}px;"></div>
    <div class="tutorial-note" style="left:${noteLeft}px;top:${noteTop}px;width:${noteWidth}px;">
      <b>${title}</b>
      <p>${body}</p>
      <button class="tutorial-confirm">確認</button>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector(".tutorial-confirm").addEventListener("click", () => {
    overlay.remove();
    if (onConfirm) onConfirm();
  });
}

function updateTopbar() {
  document.getElementById("locationTitle").textContent = currentLocationTitle();
  document.getElementById("moneyText").textContent = state.money;
  document.getElementById("materialText").textContent = state.material;
  document.getElementById("progressText").textContent = `Lv${Math.min(state.maxClearedLevel + 1, 20)}`;
}

function currentLocationTitle() {
  if (state.view === "battle" && state.battle) return `黑水砂原 Lv${state.battle.level}`;
  return {
    town: "翠穹聚落",
    camp: "戰術營帳",
    tavern: "酒館",
    workshop: "工房",
    workshopUpgrade: "義體強化",
    notice: "告示欄",
    map: "黑水砂原",
  }[state.view] || "翠穹聚落";
}

function ensureTownTalkers() {
  if (state.townTalkers.length === 3) return;
  const talkers = shuffled(partyMembers()).slice(0, 3).map((member) => ({
    id: `member-${member.id}`,
    type: "member",
    name: member.name,
    subtitle: CLASS_DATA[member.classId].name,
    classId: member.classId,
    tone: roleToneClass(member.classId),
    lines: memberTownLines(member),
    lineIndex: 0,
  }));
  const npcs = shuffled(createTownNpcPool());
  while (talkers.length < 3 && npcs.length) talkers.push(npcs.shift());
  state.townTalkers = talkers;
  state.activeTownTalkerId = null;
}

function refreshTownTalkers() {
  state.townTalkers = [];
  state.activeTownTalkerId = null;
}

function memberTownLines(member) {
  const cls = CLASS_DATA[member.classId];
  const bestStat = STAT_KEYS.slice().sort((a, b) => member.stats[b] - member.stats[a])[0];
  const lines = {
    tianshu: [
      `黑水砂原的動向很亂，我會先把威脅最高的目標標出來。`,
      `我的${STAT_LABELS[bestStat]}還能再校準，下一場會看得更準。`,
      `若學了新招，記得去戰術營帳調整技能優先序，不然實戰未必會先用。`,
      genderedLine(member, `陣勢別急著推，我先算清敵群站位。`, `陣勢別急著推，我先把敵群站位算清楚。`),
    ],
    tang: [
      `砂原的毒性不單純，唐家的藥囊最好出戰前補滿。`,
      `我會盯著隊伍血線，別讓傷口拖到毒氣裡。`,
      `治療手越早升級越穩，工房的強化不要只留給輸出。`,
      genderedLine(member, `毒能救人，也能殺人，差別只在下手的分寸。`, `毒能救人，也能殺人，分寸我會拿捏。`),
    ],
    chanlin: [
      `若要深入砂原，前排得先站穩，心也得穩。`,
      `我這身骨還撐得住，工房強化後能替隊伍擋更久。`,
      `把能承傷的人放在防護位，敵人的火力會比較常打到他身上。`,
      genderedLine(member, `站我身後，砂原要吞人也得先過我這關。`, `站我身後，砂原要吞人，也得先過我這關。`),
    ],
    leishi: [
      `砂風會影響彈道，但雷氏火器還是能掃出一條路。`,
      `只要給我後排位置，我能把整列敵人壓下去。`,
      `後排能放大攻勢，但被打到時也別指望站得太久。`,
      genderedLine(member, `彈匣檢過了，下一場別讓我站錯排。`, `彈匣檢過了，下一場位置排好就行。`),
    ],
    xinhuo: [
      `路不好走就慢點走，我先頂在前面。`,
      `護航的人不能倒太快，該強化就先強化。`,
      `隊伍撐不住時先去工房，硬闖只會把補給磨光。`,
      genderedLine(member, `我皮厚，先讓我挨，別讓後排被撕開。`, `我撐前面，後排別被撕開就好。`),
    ],
    wangchuan: [
      `砂原越亂，越容易找到該消失的人。`,
      `讓我站後排，等對方露出破綻就夠了。`,
      `出手順序很要命，戰術營帳裡排在前面的主動技會優先判斷。`,
      genderedLine(member, `別問我怎麼進去，問我什麼時候回來。`, `別問我怎麼進去，等我回來就知道。`),
    ],
    emei: [
      `義體接點有砂蝕痕跡，出戰前最好檢查一輪。`,
      `我能修補傷勢，但隊伍位置也要配好。`,
      `隊員學會新技能後，先看技能說明和影響屬性，再決定要不要裝上。`,
      genderedLine(member, `我先看接口，話等修完再說。`, `我先看接口，修完再慢慢說。`),
    ],
    furnace: [
      `氣宗主流是能量攻擊，輸出、蓄能、散熱，一樣都不能亂。`,
      `過熱還壓得住，下一次梅光會更重。`,
      `大型敵人吃範圍能量爆發很虧，遇到頭目時技能搭配比硬升一級更重要。`,
      genderedLine(member, `出力不夠就充能，撐不住才叫問題。`, `出力不夠就充能，但別讓爐心亂跳。`),
    ],
  };
  return shuffled(lines[member.classId] || [`${cls.name}的人不怕砂原，只怕準備不足。`]).slice(0, 3);
}

function genderedLine(member, maleLine, femaleLine) {
  return member.gender === "female" ? femaleLine : maleLine;
}

function recruitTalkLine(member) {
  const lines = {
    tianshu: [
      `我擅長標定與防壁，隊裡缺戰術眼就帶我走。`,
      genderedLine(member, `給我一個穩定位置，我能把敵群拆清楚。`, `給我一個穩定位置，我會把敵群拆清楚。`),
      `打大型敵人時，先標出核心會省很多力。`,
    ],
    tang: [
      `唐家的醫毒都能救場，隊裡缺治療可以考慮我。`,
      genderedLine(member, `毒不是只拿來殺人的，也能把局勢拖回來。`, `毒不只拿來殺人，也能把局勢拖回來。`),
      `我能處理毒勢，也能把傷口壓住。`,
    ],
    chanlin: [
      `我站前排，隊伍才有喘息的空間。`,
      genderedLine(member, `要硬碰頭目，先讓我把防線架起來。`, `要硬碰頭目，先讓我把防線架起來。`),
      `禪林的功夫不怕慢，只怕隊伍心急。`,
    ],
    leishi: [
      `雷氏火器重在火線壓制，後排越穩我打得越準。`,
      genderedLine(member, `給我後排，我替你把橫列掃乾淨。`, `給我後排，我替你把橫列掃乾淨。`),
      `遇到成排敵人時，我的價值會很明顯。`,
    ],
    xinhuo: [
      `我能護航承傷，隊伍缺前排就找我。`,
      genderedLine(member, `路不好走，我先扛著。`, `路不好走，我先扛著。`),
      `後排要能輸出，前面就得有人站住。`,
    ],
    wangchuan: [
      `忘川渡的人不擅長站著挨打，擅長讓對方先倒。`,
      genderedLine(member, `標定或殘血目標交給我，別浪費時間。`, `標定或殘血目標交給我，別浪費時間。`),
      `隊伍缺收割手的話，我能補上這一段。`,
    ],
    emei: [
      `我能修補義體，也能幫隊伍調整位置。`,
      genderedLine(member, `別只看傷害，能把隊伍拉回來也很重要。`, `別只看傷害，能把隊伍拉回來也很重要。`),
      `站位亂了，我能把人牽回該在的位置。`,
    ],
    furnace: [
      `華山軍工的能量兵裝很直白，調律、充能、放出。`,
      genderedLine(member, `我打大型目標更順手，但別讓散熱閾值爆掉。`, `我打大型目標更順手，但別讓散熱閾值爆掉。`),
      `隊伍缺爆發出力，就把資源投在我身上。`,
    ],
  };
  return randomOf(lines[member.classId] || [`${CLASS_DATA[member.classId].name}出身，能補上隊伍缺口。`]);
}

function createTownNpcPool() {
  const scholars = [
    ["羅知微", "森羅學會記錄員", ["學會的人說，黑水砂原的夜間讀數這幾天一直在跳。", "如果要追查異常，先從已開放的低階戰場累積資料比較穩。", "同一關重打也有價值，樣本量夠了才看得出變化。"]],
    ["溫素策", "森羅學會測繪員", ["砂原外緣多了幾處新陷坑，像是底下有東西在移動。", "出戰路線是逐級推進的，打過的節點可以回頭重打。", "每五級的頭目節點別硬碰，先看隊伍有沒有補強。"]],
    ["何映川", "森羅學會採樣員", ["採回來的黑砂會吸附微弱真氣，這不太像自然沉積。", "毒蠍和機械殘骸的素材反應不同，之後也許能接工房鍛造。", "如果戰報顯示死裡逃生，那份樣本通常也不太乾淨。"]],
  ];
  const residents = [
    ["梁阿照", "翠穹聚落居民", ["昨晚又有人聽見砂原裡傳來狼嚎，離聚落比以前近。", "狼群不會單獨亂跑，碰上狼王前最好把前排練硬些。", "聽說站防護位的人比較容易被盯上，這事你們自己掂量。"]],
    ["馬青舟", "巡荒口搬運人", ["商隊最近都繞路，寧願多花半天也不想貼著黑水走。", "酒館候選不會招一個補一個，要等出戰三次後整批換人。", "看上好苗子又沒錢，先鎖住，別等刷新後才後悔。"]],
    ["辛守安", "翠穹聚落醫工", ["回來的人身上常有細小割傷，像被砂子磨過一整夜。", "治療手不是擺著好看的，隊伍血線不穩就先補治療。", "工房強化不只加傷害，裝甲和供能也會救命。"]],
    ["周定陵", "聚落哨手", ["哨塔看見過幾次藍白閃光，不像雷，也不像槍火。", "黑水那邊不平靜，推到頭目節點前先整理隊伍。", "後排打得痛，可真被打穿時也倒得快。"]],
    ["柳承枝", "翠穹聚落嚮導", ["酒館候選不會招一個補一個，要等出戰三次後整批換人。", "戰術營帳裡能調整隊伍配置，別只看等級。", "新技能學了不代表會用，技能優先序要自己整備。"]],
    ["陸聞白", "巡荒口整備員", ["戰報出現死裡逃生或戰敗時，多半該回工房補強了。", "如果下一關打得太吃力，重打舊關卡攢資源也行。", "工房現在做的是成員強化，裝備鍛造還沒開。"]],
    ["程既安", "戰術營帳書記", ["戰術營帳裡能調整技能優先序，排越前面的主動技越早被考慮。", "主動技能不是越多越好，順序錯了會拖節奏。", "前後排可以在戰鬥中點名條切換，但出戰前先排好更穩。"]],
    ["任折砂", "工房助手", ["升級會提高義體素質，出力、反應、供能、裝甲、精準都會影響戰鬥。", "缺輸出看出力和精準，缺續戰看裝甲和供能。", "反應高的人行動條跑得快，出手頻率也會更好看。"]],
  ];
  return [...scholars, ...residents].map(([name, subtitle, lines], index) => ({
    id: `npc-${index}-${name}`,
    type: "npc",
    name,
    subtitle,
    tone: "role-civilian",
    lines: shuffled(lines).slice(0, 3),
    lineIndex: 0,
  }));
}

function townTemplate() {
  return `
    <section class="screen town">
      <nav class="town-menu panel">
        <div class="town-menu-main">
          <button data-view="camp"><b>戰術營帳</b><br><span class="muted">調整隊伍配置</span></button>
          <button data-view="workshop"><b>工房</b><br><span class="muted">成員強化</span></button>
          <button data-view="tavern"><b>酒館</b><br><span class="muted">招募新成員</span></button>
          <button data-view="notice"><b>告示</b><br><span class="muted">承接委託</span></button>
        </div>
        <button class="sortie-button" data-view="map"><b>出戰</b></button>
      </nav>
      <section class="large-panel town-dashboard">
        <div class="panel-title town-talk-title"><span>聚落人聲</span><span class="muted">點選對象交談</span></div>
        <div class="town-talk-grid">
          ${state.townTalkers.map(townTalkerCard).join("")}
        </div>
        <div class="reset-save-zone">
          <p>測試版會在這台機器保留進度；想重新開始時，可清空資料重來。</p>
          <button class="reset-save-button" data-reset-save>重置資料</button>
        </div>
      </section>
    </section>
  `;
}

function townTalkerCard(talker) {
  const active = talker.id === state.activeTownTalkerId ? "active" : "";
  return `
    <button class="town-talker ${active} ${talker.tone}" data-town-talk="${talker.id}">
      <span class="talker-avatar">${talker.name.slice(0, 1)}</span>
      <span class="talker-main">
        <b>${talker.name}</b>
        <span class="town-talker-tags">${townTalkerTag(talker)}</span>
      </span>
      ${active ? townDialogue(talker) : ""}
    </button>
  `;
}

function townTalkerTag(talker) {
  if (talker.classId) return classTag(talker.classId);
  const tagClass = talker.subtitle.includes("森羅學會") ? "class-tag" : "role-feature";
  return `<span class="meta-tag ${tagClass}">${talker.subtitle}</span>`;
}

function townDialogue(talker) {
  const line = talker.lines?.[talker.lineIndex || 0] || "";
  return `
    <div class="town-dialogue">
      <p>「${line}」</p>
    </div>
  `;
}

function campTemplate() {
  const selected = getMember(state.selectedMemberId) || state.recruits[0];
  if (selected && !state.selectedMemberId) state.selectedMemberId = selected.id;
  return `
    <section class="screen camp management-screen">
      ${settlementNav("camp")}
      <section class="panel combat-side">
        <div class="panel-title"><span>成員一覽</span></div>
        <div class="list roster-drop" data-roster-drop>
          ${state.recruits.map(memberCard).join("")}
        </div>
      </section>
      <section class="panel">
        <div class="panel-title"><span>出戰隊伍</span><span class="muted">拖曳角色到位置</span></div>
        <div class="party-slots">
          ${state.party.map((id, index) => partySlot(id, index)).join("")}
        </div>
      </section>
      <section class="panel combat-side">
        ${selected ? memberDetail(selected) : `<p class="muted">尚未選擇角色。</p>`}
      </section>
      <button class="back-button" data-view="town">返回</button>
    </section>
  `;
}

function settlementNav(active) {
  return `
    <nav class="management-nav">
      <button class="${active === "town" ? "active" : ""}" data-view="town">翠穹聚落</button>
      <button class="${active === "camp" ? "active" : ""}" data-view="camp">戰術營帳</button>
      <button class="${active === "workshop" ? "active" : ""}" data-view="workshop">工房</button>
      <button class="${active === "tavern" ? "active" : ""}" data-view="tavern">酒館</button>
      <button class="${active === "notice" ? "active" : ""}" data-view="notice">告示</button>
    </nav>
  `;
}

function memberCard(member) {
  const rarity = getRarity(member.rarity);
  const selected = member.id === state.selectedMemberId ? "selected" : "";
  return `
    <div class="member-card ${selected}" draggable="true" data-member-id="${member.id}">
      <div class="member-name role-strip ${roleToneClass(member.classId)}">
        <span class="name-with-level"><b>${member.name}</b>${levelBadge(member)}</span>
        <span class="rarity-${member.rarity}">${rarity.name}</span>
      </div>
      <div class="member-tags">
        ${classTag(member.classId)}
        ${roleFeatureTags(member.classId)}
      </div>
    </div>
  `;
}

function partySlot(id, index) {
  const member = id ? getMember(id) : null;
  if (!member) {
    return `<div class="party-slot empty" data-slot="${index}">隊伍位置 ${index + 1}</div>`;
  }
  return `
    <div class="party-slot" data-slot="${index}" data-party-member-id="${member.id}">
      <div class="member-name role-strip ${roleToneClass(member.classId)}" draggable="true" data-party-drag="${index}">
        <span class="name-with-level"><b>${member.name}</b>${levelBadge(member)}</span>
        <button data-remove-slot="${index}">離隊</button>
      </div>
      <div class="member-tags">
        ${classTag(member.classId)}
        ${roleFeatureTags(member.classId)}
        <span class="${member.front ? "stance-front" : "stance-back"}">${stanceLabel(member)}</span>
      </div>
      <div class="sub equipment-reserved"></div>
    </div>
  `;
}

function memberDetail(member) {
  const cls = CLASS_DATA[member.classId];
  const rarity = getRarity(member.rarity);
  return `
    <div class="panel-title role-strip ${roleToneClass(member.classId)}"><span class="name-with-level"><b>${member.name}</b>${levelBadge(member)}</span><span class="rarity-${member.rarity}">${rarity.name}</span></div>
    <div class="row">
      ${classTag(member.classId, "tag")}
      ${roleFeatureTags(member.classId, "tag")}
      <span class="tag ${member.front ? "stance-front" : "stance-back"}">${stanceLabel(member)}</span>
      <button data-toggle-stance="${member.id}">${member.front ? "切支援" : "切防護"}</button>
    </div>
    <div class="detail-grid" style="margin-top: 12px;">
      ${STAT_KEYS.map((key) => statBox(member, key)).join("")}
    </div>
    ${skillPriorityPanel(member)}
    ${skillPager(member, cls)}
  `;
}

function skillPriorityPanel(member) {
  return `
    <div class="equipment-panel">
      <div class="panel-title"><span>技能優先序</span><span class="muted">第 4 格升階後解鎖</span></div>
      <div class="equip-slots">
        ${[0, 1, 2, 3].map((i) => equipSlot(member, i)).join("")}
      </div>
    </div>
  `;
}

function equipmentPanel() {
  return `
    <div class="equipment-panel">
      <div class="equipment-slots">
        <div class="equipment-slot"><span>武器</span><b>空</b></div>
        <div class="equipment-slot"><span>強化晶片1</span><b>空</b></div>
        <div class="equipment-slot"><span>強化晶片2</span><b>空</b></div>
      </div>
    </div>
  `;
}

function skillPager(member, cls) {
  const tab = ["equipment", "active", "passive"].includes(state.skillTab) ? state.skillTab : "equipment";
  const activeSkills = cls.skills.filter((s) => s.type === "active");
  const passiveSkills = cls.skills.filter((s) => s.type === "passive");
  return `
    <div class="skills" data-skill-pager>
      <div class="skill-tabs">
        <button class="${tab === "equipment" ? "active" : ""}" data-skill-tab="equipment">裝備</button>
        <button class="${tab === "active" ? "active" : ""}" data-skill-tab="active">主動技能</button>
        <button class="${tab === "passive" ? "active" : ""}" data-skill-tab="passive">被動技能</button>
      </div>
      <div class="skill-page ${tab === "equipment" ? "active" : ""}" data-skill-page="equipment">
        ${equipmentPanel()}
      </div>
      <div class="skill-page ${tab === "active" ? "active" : ""}" data-skill-page="active">
        ${activeSkills.map((s) => skillRow(member, s)).join("")}
      </div>
      <div class="skill-page ${tab === "passive" ? "active" : ""}" data-skill-page="passive">
        ${passiveSkills.map((s) => skillRow(member, s)).join("")}
      </div>
    </div>
  `;
}

function skillRow(member, s) {
  const locked = member.level < s.level;
  const equipped = s.type === "active"
    ? member.equippedActive.includes(s.id)
    : member.equippedPassive === s.id;
  const detail = skillDetail(s);
  return `
    <div class="skill-row ${locked ? "locked" : ""} ${equipped ? "equipped" : ""}" data-skill-id="${s.id}" data-member-skill="${member.id}" title="${detail.function}">
      <div class="skill-head">
        <b>${s.name}</b>
        <span>${locked ? `Lv${s.level}` : s.type === "active" ? `真氣 ${s.qi}` : "被動"}</span>
      </div>
      <div class="skill-detail">
        <p>${detail.function}</p>
        <div class="skill-metrics">
          <span><i>效果</i>${detail.power}</span>
          <span><i>主屬</i>${slashTags(detail.stat, "skill-stat-tags")}</span>
        </div>
      </div>
      ${locked ? `<div class="skill-unlock">Lv${s.level} 解鎖</div>` : ""}
    </div>
  `;
}

function skillDetail(skillData) {
  return SKILL_DETAILS[skillData.id] || {
    function: skillData.summary,
    power: skillData.type === "active" ? "依技能公式計算。" : "被動效果。",
    stat: "依門派主屬性",
  };
}

function slashTags(text, extraClass = "") {
  const parts = String(text)
    .split("/")
    .map((item) => item.trim())
    .filter(Boolean);
  if (parts.length <= 1) return text;
  return `<span class="slash-tags ${extraClass}">${parts.map((item) => `<b>${item}</b>`).join("")}</span>`;
}

function equipSlot(member, index) {
  if (index === 3) return `<div class="equip-slot locked-slot" title="二階解鎖"><span class="lock-icon" aria-hidden="true"></span></div>`;
  const skillId = member.equippedActive[index];
  return `<div class="equip-slot ${skillId ? "filled" : ""}">${skillId ? skillName(skillId) : `技能 ${index + 1}`}</div>`;
}

function skillName(id) {
  for (const cls of Object.values(CLASS_DATA)) {
    const found = cls.skills.find((s) => s.id === id);
    if (found) return found.name;
  }
  return "未知技能";
}

function classTag(classId, extraClass = "") {
  const cls = CLASS_DATA[classId];
  return `<span class="meta-tag class-tag ${extraClass}" title="${classDescription(classId)}">${cls.name}</span>`;
}

function roleFeatureTags(classId, extraClass = "") {
  return CLASS_DATA[classId].role
    .split("/")
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => `<span class="meta-tag role-feature ${extraClass}">${item}</span>`)
    .join("");
}

function stanceLabel(member) {
  return member.front ? "防護" : "支援";
}

function levelBadge(member) {
  return `<span class="level-tag level-inline">一階 Lv${member.level}</span>`;
}

function tierBadge(member) {
  return `<span class="level-tag level-inline">一階</span>`;
}

function tavernTemplate() {
  return `
    <section class="screen management-screen">
      ${settlementNav("tavern")}
      <section class="large-panel workshop-panel">
        <div class="panel-title"><span>酒館招募</span></div>
        <p class="muted">每次出現 3 名候選。出戰 3 次後自動刷新。鎖定候選會保留到解鎖為止。</p>
        <div class="tavern-refresh">招募刷新：<b>${state.refreshCounter}/3</b> 出戰</div>
        <div class="town-brief">
          ${state.candidates.map((c, i) => recruitCard(c, i)).join("")}
        </div>
      </section>
      <button class="back-button" data-view="town">返回</button>
    </section>
  `;
}

function recruitCard(member, index) {
  if (!member) {
    return `
      <div class="brief-card recruit-card recruit-empty">
        <div class="empty-mark">已招募</div>
        <p class="muted">候選席暫空，出戰三次後酒館會整批刷新。</p>
      </div>
    `;
  }
  const rarity = getRarity(member.rarity);
  const cls = CLASS_DATA[member.classId];
  const locked = !!member.locked;
  const canLock = locked || state.money >= RECRUIT_LOCK_COST;
  const talking = state.activeRecruitTalkIndex === index && state.activeRecruitTalkText;
  return `
    <div class="brief-card recruit-card ${locked ? "locked-candidate" : ""}">
      <div class="member-name role-strip recruit-talk-name ${roleToneClass(member.classId)}" data-recruit-talk="${index}">
        <span class="name-with-level"><b>${member.name}</b>${levelBadge(member)}</span>
        <span class="rarity-${member.rarity}">${rarity.name}</span>
        ${talking ? `<div class="recruit-talk-bubble">「${state.activeRecruitTalkText}」</div>` : ""}
      </div>
      <div class="recruit-meta tag-line">
        ${classTag(member.classId, "tag")}
        <span class="hire-cost">招募 <b>${member.recruitCost}</b></span>
      </div>
      <div class="recruit-role tag-line">${roleFeatureTags(member.classId)}</div>
      <div class="detail-grid recruit-stats">
        ${STAT_KEYS.map((key) => statBox(member, key)).join("")}
      </div>
      <div class="recruit-actions">
        <button data-recruit="${index}" ${state.money < member.recruitCost ? "disabled" : ""}>招募</button>
        <button class="lock-candidate-button ${locked ? "is-locked" : ""}" data-lock-candidate="${index}" ${canLock ? "" : "disabled"}>
          ${locked ? "解鎖" : "鎖定"}
        </button>
      </div>
    </div>
  `;
}

function statBox(member, key) {
  return `<div class="stat" title="${STAT_DESCRIPTIONS[key]}">${STAT_LABELS[key]}<b>${member.stats[key]}</b></div>`;
}

function classDescription(classId) {
  const cls = CLASS_DATA[classId];
  if (!cls) return "";
  const main = cls.main.map((key) => STAT_LABELS[key]).join("、");
  const secondary = cls.secondary.map((key) => STAT_LABELS[key]).join("、");
  return `${cls.name}：${cls.role.replace(/\s*\/\s*/g, "、")}。主屬性 ${main}；副屬性 ${secondary}。`;
}

function roleToneClass(classId) {
  return `role-${CLASS_ROLE_TONES[classId] || "damage"}`;
}

function workshopTemplate() {
  return `
    <section class="screen management-screen">
      ${settlementNav("workshop")}
      <section class="large-panel">
        <div class="panel-title"><span>工房</span></div>
        <p class="muted">成員強化。第一版先開放義體強化，後續接裝備鍛造與強化晶片。</p>
        <div class="workshop-menu">
          <button class="workshop-option" data-view="workshopUpgrade">
            <b>義體強化</b>
            <span>進入成員升級介面，消耗貨幣與資材提高五素質。</span>
          </button>
          <button class="workshop-option locked-workshop-option" disabled>
            <b>裝備鍛造</b>
            <span>尚未開放。後續接武器與強化晶片。</span>
          </button>
        </div>
        ${yaoHengzhouPanel()}
      </section>
      <button class="back-button" data-view="town">返回</button>
    </section>
  `;
}

function yaoHengzhouPanel() {
  const dialogue = state.workshopTalkEntry;
  const active = !!dialogue;
  const line = active ? dialogue.line : "......";
  return `
    <div class="workshop-contact ${active ? "active" : ""}" data-workshop-talk>
      <div class="talker-avatar workshop-avatar">姚</div>
      <div class="workshop-contact-main">
        <div class="workshop-contact-head">
          <b>姚衡舟</b>
          <span class="meta-tag class-tag">華山軍工</span>
          <span class="meta-tag role-feature">翠穹工房負責人</span>
        </div>
        <div class="workshop-dialogue ${active ? "" : "idle-dialogue"}">
          <p>「${line}」</p>
        </div>
      </div>
    </div>
  `;
}

function yaoDialoguePool() {
  return [
    ...YAO_HENGZHOU_LINES.map((line) => ({ topic: "義體武俠", tone: "workshop", line })),
    ...YAO_FEIJIAN_LINES.map((line) => ({ topic: "飛劍執念", tone: "feijian", line })),
    ...YAO_FACTION_LINES.map((line) => ({ topic: "門派吐槽", tone: "faction", line })),
  ];
}

function yaoDialogueEntry(index) {
  const pool = yaoDialoguePool();
  return pool[((index % pool.length) + pool.length) % pool.length] || { topic: "工房", tone: "workshop", line: "" };
}

function randomYaoDialogue() {
  const pool = yaoDialoguePool();
  if (!pool.length) return null;
  const candidates = pool.filter((entry) => entry.line !== state.workshopTalkEntry?.line);
  const source = candidates.length ? candidates : pool;
  return source[Math.floor(Math.random() * source.length)];
}

function workshopUpgradeTemplate() {
  return `
    <section class="screen management-screen">
      ${settlementNav("workshop")}
      <section class="large-panel">
        <div class="panel-title"><span>義體強化</span></div>
        <p class="muted">第一測試版只開放一階 Lv20。升級會提高五素質，Lv5 / Lv10 / Lv15 會解鎖技能。</p>
        <div class="list" style="max-height: calc(100vh - 210px);">
          ${state.recruits.map(workshopRow).join("")}
        </div>
      </section>
      <button class="back-button" data-view="workshop">返回工房</button>
    </section>
  `;
}

function workshopRow(member) {
  const cost = upgradeCost(member);
  const canUpgrade = member.level < 20 && state.money >= cost.money && state.material >= cost.material;
  const upgraded = member.id === state.lastUpgradeId ? "upgrade-success" : "";
  const rarity = getRarity(member.rarity);
  return `
    <div class="member-card workshop-card ${upgraded}">
      <div class="workshop-identity">
        <div class="workshop-level">
          <span>Lv</span>
          <b>${member.level}</b>
        </div>
        <div>
          <div class="member-name role-strip ${roleToneClass(member.classId)}">
            <span class="name-with-level"><b>${member.name}</b>${tierBadge(member)}</span>
            <span class="rarity-${member.rarity}">${rarity.name}</span>
          </div>
          <div class="member-tags">
            ${classTag(member.classId)}
            ${roleFeatureTags(member.classId)}
          </div>
        </div>
      </div>
      <div class="upgrade-cost">
        <span class="${state.money >= cost.money ? "cost-ok" : "cost-bad"}">貨幣 <b>${cost.money}</b></span>
        <span class="${state.material >= cost.material ? "cost-ok" : "cost-bad"}">資材 <b>${cost.material}</b></span>
        <span class="cost-growth">成長 <b>+${getRarity(member.rarity).growth}</b></span>
      </div>
      <button class="upgrade-button" data-upgrade="${member.id}" ${canUpgrade ? "" : "disabled"}>升級</button>
    </div>
  `;
}

function upgradeCost(member) {
  const rarityCost = getRarity(member.rarity).cost;
  return {
    money: Math.floor(28 * rarityCost + member.level * 10),
    material: Math.floor(8 * Math.sqrt(rarityCost) + member.level * 4),
  };
}

function noticeTemplate() {
  const patrol = state.commissions.sand_patrol;
  const patrolData = COMMISSION_DATA.sand_patrol;
  const patrolStatus = patrol.completed
    ? "已完成"
    : patrol.accepted
      ? `進行中 ${patrol.progress}/${patrolData.target}`
      : "可承接";
  return `
    <section class="screen management-screen">
      ${settlementNav("notice")}
      <section class="large-panel">
        <div class="panel-title"><span>告示委託</span></div>
        <div class="town-brief">
          <div class="brief-card commission-card">
            <b>${patrolData.name}</b>
            <p>${patrolData.summary} 獎勵貨幣 ${patrolData.reward.money}。</p>
            <span class="tag ${patrol.accepted ? "active" : ""}">${patrolStatus}</span>
            <button data-commission="sand_patrol" ${patrol.accepted || patrol.completed ? "disabled" : ""}>承接</button>
          </div>
          <div class="brief-card"><b>毒囊回收</b><p>擊敗蠍類敵人。後續接素材與萬象事典。</p><span class="tag">占位</span></div>
          <div class="brief-card"><b>砂原頭目紀錄</b><p>擊敗 Lv5 / Lv10 / Lv15 / Lv20 頭目節點。</p><span class="tag">占位</span></div>
        </div>
      </section>
      <button class="back-button" data-view="town">返回</button>
    </section>
  `;
}

function mapTemplate() {
  return `
    <section class="screen map-screen">
      <section class="large-panel">
        <div class="panel-title"><span>黑水砂原</span></div>
        <div class="map-path">
          ${Array.from({ length: 20 }, (_, i) => stageNode(i + 1)).join("")}
        </div>
      </section>
      <aside class="panel">
        <div class="panel-title"><span>地區說明</span></div>
        <p>黑水砂原只先開 Lv1-Lv20。每個 Lv5 是頭目怪。已獲勝關卡可重複挑戰。</p>
        <p class="muted">怪物配置目前包含砂狼、毒蠍、腐光史萊姆、荒路殘兵與四個頭目節點。</p>
      </aside>
      <button class="back-button" data-view="town">回到翠穹聚落</button>
    </section>
  `;
}

function stageNode(level) {
  const unlocked = level <= state.maxClearedLevel + 1;
  const cleared = level <= state.maxClearedLevel;
  const boss = level % 5 === 0;
  const title = boss ? bossName(level) : "砂原遭遇戰";
  return `
    <div class="stage-node ${unlocked ? "unlocked" : "locked"} ${cleared ? "cleared" : ""} ${boss ? "boss" : ""}" data-stage="${unlocked ? level : ""}">
      <div class="stage-title"><b>Lv${level}</b> ${title}</div>
      <div class="stage-state ${cleared ? "repeat" : ""}">${cleared ? "重複" : unlocked ? "可挑戰" : "未開放"}</div>
      ${boss ? `<span class="tag">頭目</span>` : ""}
    </div>
  `;
}

function bossName(level) {
  return { 5: "黑砂狼王", 10: "鋼尾毒蠍", 15: "腐光母核", 20: "砂原改命機" }[level];
}

function partyMembers() {
  return state.party.map(getMember).filter(Boolean);
}

function startBattle(level, autoRepeat = false) {
  const party = partyMembers();
  if (party.length === 0) {
    alert("戰術營帳中至少需要 1 名隊員。");
    return;
  }
  if (state.autoRepeatTimer) clearTimeout(state.autoRepeatTimer);
  state.autoRepeatTimer = null;
  state.lastBattleLevel = level;
  state.autoRepeat = autoRepeat;
  state.view = "battle";
  state.battle = {
    level,
    feed: [],
    allies: party.map(cloneCombatant),
    enemies: createEnemies(level),
    morale: 0,
    flowClock: 0,
    castVfx: null,
    rangeVfx: null,
    over: false,
    stats: { interrupts: 0, shields: 0, marks: 0, poison: 0, kills: 0 },
  };
  addFeed(`隊伍抵達黑水砂原 Lv${level}，遭遇敵群。`, "gold");
  render();
  if (state.battleTimer) clearInterval(state.battleTimer);
  state.battleTimer = setInterval(tickBattle, BATTLE_TICK_MS);
}

function cloneCombatant(member) {
  const maxHp = maxHpOf(member);
  const maxQi = maxQiOf(member);
  return {
    sourceId: member.id,
    name: member.name,
    classId: member.classId,
    level: member.level,
    stats: { ...member.stats },
    hp: maxHp,
    maxHp,
    qi: Math.floor(maxQi * 0.5),
    maxQi,
    action: Math.random() * 25,
    front: member.front,
    shield: 0,
    guard: 0,
    evade: 0,
    cover: null,
    heat: 0,
    charged: false,
    castFx: 0,
    hitFx: 0,
    healFx: 0,
    speechFx: 0,
    speechText: "",
    activeSkillIds: member.equippedActive.length ? [...member.equippedActive] : knownSkills(member, "active").map((s) => s.id),
    passiveId: member.equippedPassive,
  };
}

function maxHpOf(member) {
  return 70 + member.stats.armor * 9 + member.level * 5;
}

function maxQiOf(member) {
  return 35 + member.stats.supply * 5;
}

function createEnemies(level) {
  const enemies = [];
  const boss = level % 5 === 0;
  const occupied = [];
  if (boss) {
    const bossType = bossEnemyType(level);
    const bossPos = reserveEnemyPosition(2, 2, occupied);
    enemies.push(makeEnemy(bossName(level), level, bossType, bossPos.x, bossPos.y, 2, 2));
    for (const type of bossSupportTypes(level)) {
      const pos = reserveEnemyPosition(1, 1, occupied);
      enemies.push(makeEnemy(enemyTypeName(type), level, type, pos.x, pos.y, 1, 1));
    }
    return enemies;
  }
  const count = 3 + Math.min(3, Math.floor(level / 4));
  const types = encounterTypes(level, count);
  for (let i = 0; i < count; i++) {
    const type = types[i % types.length];
    const pos = reserveEnemyPosition(1, 1, occupied);
    enemies.push(makeEnemy(enemyTypeName(type), level, type, pos.x, pos.y, 1, 1));
  }
  return enemies;
}

function encounterTypes(level, count) {
  const themes = [
    ["wolf", "wolf", "wolf", "scorpion"],
    ["scorpion", "scorpion", "scorpion", "slime"],
    ["slime", "slime", "slime", "wolf"],
    ["raider", "raider", "raider", "machine"],
    ["machine", "machine", "raider", "raider"],
  ];
  const pool = themes[(level + Math.floor(Math.random() * themes.length)) % themes.length];
  return Array.from({ length: count }, (_, index) => pool[index % pool.length]);
}

function bossSupportTypes(level) {
  return {
    5: ["wolf", "wolf"],
    10: ["scorpion", "scorpion"],
    15: ["slime", "slime"],
    20: ["machine", "machine"],
  }[level] || [bossEnemyType(level), bossEnemyType(level)];
}

function reserveEnemyPosition(w, h, occupied) {
  const options = [];
  for (let y = 0; y <= 4 - h; y++) {
    for (let x = 0; x <= 4 - w; x++) {
      const rect = { x, y, w, h };
      if (!occupied.some((item) => rectsOverlap(rect, item))) options.push(rect);
    }
  }
  const picked = randomOf(options) || { x: 0, y: 0, w, h };
  occupied.push(picked);
  return picked;
}

function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function bossEnemyType(level) {
  return { 5: "wolf", 10: "scorpion", 15: "slime", 20: "machine" }[level] || "wolf";
}

function enemyTypeName(type) {
  return { wolf: "砂狼", scorpion: "毒蠍", slime: "腐光史萊姆", raider: "荒路殘兵", machine: "砂原機兵" }[type];
}

function makeEnemy(name, level, type, x, y, w, h) {
  const boss = w > 1 || h > 1;
  const base = boss ? 120 : 45;
  const drops = enemyDrops(type, level, boss);
  return {
    id: cryptoRandomId(),
    name,
    type,
    level,
    x,
    y,
    w,
    h,
    hp: base + level * (boss ? 28 : 10),
    maxHp: base + level * (boss ? 28 : 10),
    action: Math.random() * 20,
    stats: {
      output: 4 + Math.floor(level / 2) + (boss ? 5 : 0),
      reaction: 4 + (type === "wolf" ? 4 : 0) + Math.floor(level / 6),
      armor: 3 + (type === "machine" ? 6 : type === "slime" ? 3 : 0) + Math.floor(level / 8),
      precision: 4 + (type === "scorpion" ? 3 : 0),
    },
    marked: false,
    poisoned: 0,
    armorDown: 0,
    castFx: 0,
    hitFx: 0,
    drops,
  };
}

function enemyDrops(type, level, boss) {
  const profile = ENEMY_DROP_PROFILE[type] || ENEMY_DROP_PROFILE.raider;
  const levelScale = 1 + level * 0.11;
  const bossScale = boss ? 5.2 : 1;
  return {
    money: Math.round(profile.money * levelScale * bossScale),
    material: Math.round(profile.material * levelScale * bossScale),
  };
}

function battleTemplate() {
  const battle = state.battle;
  return `
    <section class="screen battle speed-${state.battleSpeed}">
      ${state.autoRepeat ? `<div class="auto-repeat-float">自動中</div>` : ""}
      <section class="panel combat-side">
        <div class="panel-title"><span>我方隊伍</span></div>
        ${battle.allies.map(allyCard).join("")}
      </section>
      <section class="panel enemy-board-wrap">
        <div class="board-meta">
          <div><b>黑水砂原 Lv${battle.level}</b></div>
          <div class="tag">士氣 ${battle.morale}</div>
        </div>
        <div class="enemy-board">
          ${boardCells(battle.enemies)}
        </div>
        <div class="battle-actions">
          <span class="muted">點擊我方名條可調整站位。</span>
          <button class="speed-toggle ${state.battleSpeed === 2 ? "is-active" : ""}" data-speed-toggle>${state.battleSpeed === 2 ? "恢復 1倍速" : "2倍速演出"}</button>
        </div>
      </section>
      <section class="panel combat-side">
        <div class="panel-title"><span>戰況紀錄</span><span class="muted">Combat Feed</span></div>
        <div class="feed">${battle.feed.map((f) => `<div class="feed-chip ${f.kind}">${formatFeedText(f.text)}</div>`).join("")}</div>
      </section>
      <button class="back-button battle-back" data-retreat>撤回</button>
    </section>
  `;
}

function allyStatusTags(ally) {
  const tags = [];
  const shield = Math.floor(ally.shield || 0);
  const heat = ally.heat || 0;
  if (shield > 0) tags.push(`<span class="combat-status-tag status-shield">護盾 ${shield}</span>`);
  if (ally.classId === "furnace" || heat > 0) tags.push(`<span class="combat-status-tag status-heat">過熱 ${heat}/4</span>`);
  return tags.length ? `<div class="combat-status-row">${tags.join("")}</div>` : "";
}

function allyCard(ally) {
  return `
    <div class="ally-card ${ally.front ? "front" : ""} ${ally.hp <= 0 ? "dead" : ""} ${fxClass(ally)}" data-ally-stance="${ally.sourceId}">
      ${ally.speechFx > 0 ? `<div class="skill-bubble">${ally.speechText}</div>` : ""}
      <div class="name-line role-strip ${roleToneClass(ally.classId)}">
        <span class="portrait">${ally.name.slice(0, 1)}</span>
        <div>
          <b>${ally.name}</b>
          <div class="combat-idline">
            <span class="combat-faction-tag">${CLASS_DATA[ally.classId].name}</span>
            <span class="combat-level-tag">Lv${ally.level || 1}</span>
          </div>
        </div>
      </div>
      ${combatBar("hp", ally.hp, ally.maxHp)}
      ${combatBar("qi", ally.qi, ally.maxQi)}
      ${combatBar("act", ally.action, 100)}
      ${allyStatusTags(ally)}
    </div>
  `;
}

function combatBar(type, value, max) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return `<div class="bar"><div class="bar-fill ${type}" style="width:${pct}%"></div></div>`;
}

function boardCells(enemies) {
  let html = "";
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const front = x === 0 ? "front-edge" : "";
      const flow = x === 0 ? ` ${frontEdgeFlowStyle(y)}` : "";
      html += `<div class="cell ${front}" data-cell="${x}-${y}" style="grid-column:${x + 1}; grid-row:${y + 1};${flow}"></div>`;
    }
  }
  return html + rangeVfxTemplate(state.battle?.rangeVfx) + enemies.filter((e) => e.hp > 0).map(enemyToken).join("");
}

function frontEdgeFlowStyle(row) {
  const t = (((state.battle?.flowClock || 0) * BATTLE_TICK_MS / 1050) + row * 0.09) % 1;
  const a = arrowFlowState(t);
  const b = arrowFlowState((t + 0.52) % 1);
  return `--arrow-a-x:${a.x}px;--arrow-a-opacity:${a.opacity};--arrow-b-x:${b.x}px;--arrow-b-opacity:${b.opacity};`;
}

function arrowFlowState(t) {
  const x = Math.round(18 - 52 * t);
  const opacity = t < 0.22 ? t / 0.22 * 0.9 : Math.max(0, (1 - t) / 0.78 * 0.9);
  return { x, opacity: opacity.toFixed(2) };
}

function castVfxTemplate(fx) {
  if (!fx) return "";
  const p = 1 - Math.max(0, fx.ttl) / (fx.maxTtl || 1);
  const opacity = Math.max(0, 1 - p).toFixed(2);
  const scale = (0.86 + p * 0.28).toFixed(2);
  const sweep = Math.round(-42 + p * 126);
  return `
    <div class="skill-vfx skill-vfx-${fx.kind}" style="--vfx-opacity:${opacity};--vfx-scale:${scale};--vfx-sweep:${sweep}%;">
      <span>${escapeHtml(fx.label)}</span>
      <i></i><i></i><i></i>
    </div>
  `;
}

function rangeVfxTemplate(fx) {
  if (!fx) return "";
  const p = 1 - Math.max(0, fx.ttl) / (fx.maxTtl || 1);
  const opacity = Math.max(0, 1 - p * 0.65).toFixed(2);
  const cells = uniqueCells(fx.cells || []);
  return cells.map((cell, index) => `
    <div class="range-vfx range-${fx.kind}" style="grid-column:${cell.x + 1};grid-row:${cell.y + 1};--range-opacity:${opacity};--range-delay:${index * 18}ms;">
      <i></i><b></b>
    </div>
  `).join("");
}

function enemyToken(enemy) {
  const classes = `enemy-token ${enemy.marked ? "marked" : ""} ${fxClass(enemy)}`;
  const flags = [
    enemy.marked ? `<span class="feed-word mark">標定</span>` : "",
    enemy.poisoned ? `<span class="feed-word poison">毒${enemy.poisoned}</span>` : "",
    enemy.armorDown ? `<span class="feed-word mark">破甲</span>` : "",
  ].filter(Boolean).join(" ");
  const hpNow = Math.max(0, Math.ceil(enemy.hp));
  const hpPct = Math.max(0, Math.min(100, (enemy.hp / enemy.maxHp) * 100)).toFixed(1);
  return `
    <div class="${classes}" style="grid-column:${enemy.x + 1} / span ${enemy.w}; grid-row:${enemy.y + 1} / span ${enemy.h};">
      <div class="enemy-token-inner">
        <div class="enemy-title"><b>${enemy.name}</b><span>Lv${enemy.level || state.battle.level}</span></div>
        <div class="enemy-hp-text">${hpNow}<span>/ ${enemy.maxHp}</span></div>
        <div class="enemy-hp-bar"><i style="width:${hpPct}%"></i></div>
        <div class="enemy-flags">${flags || "&nbsp;"}</div>
      </div>
    </div>
  `;
}

function tickBattle() {
  const battle = state.battle;
  if (!battle || battle.over) return;
  const speedScale = battleSpeedScale();
  battle.flowClock = (battle.flowClock || 0) + speedScale;
  tickFx();
  for (const enemy of battle.enemies.filter((e) => e.hp > 0)) {
    if (enemy.poisoned > 0) {
      enemy.hp -= enemy.poisoned * 0.55 * BATTLE_TICK_SCALE * speedScale;
    }
    if (enemy.armorDown > 0 && Math.random() < 0.02) enemy.armorDown -= 1;
  }
  for (const ally of battle.allies.filter((a) => a.hp > 0)) {
    ally.action += (2.1 + ally.stats.reaction * 0.18) * BATTLE_TICK_SCALE * speedScale;
    ally.qi = Math.min(ally.maxQi, ally.qi + (0.18 + ally.stats.supply * 0.012) * BATTLE_TICK_SCALE * speedScale);
    if (ally.action >= 100) {
      ally.action = 0;
      allyAct(ally);
    }
  }
  for (const enemy of battle.enemies.filter((e) => e.hp > 0)) {
    enemy.action += (1.8 + enemy.stats.reaction * 0.16) * BATTLE_TICK_SCALE * speedScale;
    if (enemy.action >= 100) {
      enemy.action = 0;
      enemyAct(enemy);
    }
  }
  cleanupDead();
  if (battle.enemies.every((e) => e.hp <= 0)) return endBattle(true);
  if (battle.allies.every((a) => a.hp <= 0)) return endBattle(false);
  render();
}

function allyAct(ally) {
  const activeSkills = ally.activeSkillIds.map(findSkill).filter(Boolean);
  const skillToUse = activeSkills.find((s) => ally.qi >= s.qi);
  if (!skillToUse) return basicAttack(ally);
  ally.qi -= skillToUse.qi;
  useSkill(ally, skillToUse.id);
}

function findSkill(skillId) {
  for (const cls of Object.values(CLASS_DATA)) {
    const found = cls.skills.find((s) => s.id === skillId);
    if (found) return found;
  }
  return null;
}

function livingEnemies() {
  return state.battle.enemies.filter((e) => e.hp > 0);
}

function livingAllies() {
  return state.battle.allies.filter((a) => a.hp > 0);
}

function chooseEnemy(preferMarked = true) {
  const enemies = livingEnemies();
  if (!enemies.length) return null;
  if (preferMarked) {
    const marked = enemies.find((e) => e.marked);
    if (marked) return marked;
  }
  return enemies.slice().sort((a, b) => a.hp - b.hp)[0];
}

function chooseAllyLowHp() {
  return livingAllies().slice().sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
}

function basicAttack(ally) {
  const enemy = chooseEnemy();
  if (!enemy) return;
  triggerCastFx(ally, basicAttackMotion(ally));
  triggerBattleVfx("strike", "普攻");
  triggerSpeech(ally, "普攻");
  const damage = computeDamage(ally, enemy, 0.78);
  triggerRangeVfx(basicAttackMotion(ally) === "ranged" ? "shot" : "slash", enemyCells(enemy), "普攻", true);
  dealDamage(enemy, damage, ally, "普攻");
  ally.qi = Math.min(ally.maxQi, ally.qi + 6);
}

function useSkill(ally, id) {
  const skillData = findSkill(id);
  triggerCastFx(ally, skillAttackMotion(id, ally));
  triggerBattleVfx(skillVfxKind(id), skillData ? skillData.name : "技能");
  triggerSpeech(ally, skillData ? skillData.name : "技能");
  switch (id) {
    case "tianshu_mark": return tianshuMark(ally);
    case "tianshu_suppress": return damageOne(ally, "玄機壓制", 0.82, { armorDown: 2, preferMarked: true });
    case "tianshu_barrier": return shieldAll(ally, "定勢防壁", 18 + ally.stats.supply * 1.4);
    case "tang_poison": return tangPoison(ally);
    case "tang_heal": return healOne(ally, "解藥散", 24 + ally.stats.supply * 2.2, true);
    case "tang_convert": return tangConvert(ally);
    case "chanlin_guard": return chanlinGuard(ally);
    case "chanlin_heal": return healOne(ally, "生律掌", 26 + ally.stats.supply * 2.4, false, true);
    case "chanlin_cleanse": return cleanseAll(ally);
    case "lei_shot": return damageOne(ally, "定樁射", 1.0, { preferMarked: true });
    case "lei_row": return rowAttack(ally);
    case "lei_grenade": return areaAttack(ally, "破甲榴彈", 0.92, true);
    case "xinhuo_punch": return xinhuoPunch(ally);
    case "xinhuo_cover": return xinhuoCover(ally);
    case "xinhuo_shield": return shieldAll(ally, "群丐結陣", 16 + ally.stats.armor * 1.1, true);
    case "wang_stab": return wangStab(ally);
    case "wang_vanish": return wangVanish(ally);
    case "wang_mark": return wangMark(ally);
    case "emei_repair": return healOne(ally, "微械修補", 22 + ally.stats.supply * 2.0, false);
    case "emei_reposition": return emeiReposition(ally);
    case "emei_stabilize": return emeiStabilize(ally);
    case "furnace_hit": return furnaceHit(ally);
    case "furnace_charge": return furnaceCharge(ally);
    case "furnace_war": return areaAttack(ally, "梅華綻放", ally.charged ? 1.45 : 1.05, true, true);
    default: return basicAttack(ally);
  }
}

function tianshuMark(ally) {
  const enemy = livingEnemies().slice().sort((a, b) => b.maxHp - a.maxHp)[0];
  if (!enemy) return;
  enemy.marked = true;
  triggerRangeVfx("mark", enemyCells(enemy), "標記", true);
  triggerHitFx(enemy);
  state.battle.stats.marks += 1;
  addFeed(`${ally.name} 施展觀局印，將 ${enemy.name} 標定為集火目標。`, "gold");
  passiveTianshu(ally, enemy);
}

function tangPoison(ally) {
  const enemy = livingEnemies().find((e) => !e.poisoned) || chooseEnemy();
  if (!enemy) return;
  const damage = computeDamage(ally, enemy, 0.55);
  enemy.poisoned = Math.min(5, enemy.poisoned + 2);
  state.battle.stats.poison += 1;
  triggerRangeVfx("poison", enemyCells(enemy), "毒", true);
  dealDamage(enemy, damage, ally, "淬毒針");
  addFeed(`${enemy.name} 毒性入脈，接下來會持續受創。`, "bad");
}

function tangConvert(ally) {
  let poisonStacks = 0;
  const affectedCells = [];
  for (const enemy of livingEnemies()) {
    if (enemy.poisoned > 0) {
      poisonStacks += enemy.poisoned;
      affectedCells.push(...enemyCells(enemy));
      dealDamage(enemy, enemy.poisoned * (5 + ally.stats.supply * 0.4), ally, "逆方成藥");
      enemy.poisoned = Math.max(0, enemy.poisoned - 2);
    }
  }
  if (affectedCells.length) triggerRangeVfx("poison", affectedCells, "逆方成藥", true);
  const heal = 8 + poisonStacks * 4;
  for (const friend of livingAllies()) {
    friend.hp = Math.min(friend.maxHp, friend.hp + heal);
  }
  addFeed(`${ally.name} 施展逆方成藥，將敵方毒性轉為藥力，全隊獲得回復。`, "good");
}

function chanlinGuard(ally) {
  ally.front = true;
  ally.guard = 3;
  ally.shield += 12 + ally.stats.armor * 1.5;
  triggerHealFx(ally);
  addFeed(`${ally.name} 架起不動身，轉入防護姿態並提高承傷能力。`, "good");
}

function cleanseAll(ally) {
  for (const friend of livingAllies()) {
    friend.shield += 12 + ally.stats.supply;
    triggerHealFx(friend);
  }
  addFeed(`${ally.name} 展開明王淨界，全隊獲得護盾。`, "good");
}

function rowAttack(ally) {
  const rows = [0, 1, 2, 3].map((y) => ({
    y,
    enemies: livingEnemies().filter((e) => y >= e.y && y < e.y + e.h),
  })).sort((a, b) => b.enemies.length - a.enemies.length);
  const row = rows[0];
  if (!row || !row.enemies.length) return basicAttack(ally);
  triggerRangeVfx("row", rowCells(row.y), "橫列掃射", true);
  for (const enemy of row.enemies) {
    dealDamage(enemy, computeDamage(ally, enemy, 0.72), ally, "橫列掃射");
  }
  addFeed(`${ally.name} 以橫列掃射壓過第 ${row.y + 1} 橫列敵人。`, "gold");
}

function xinhuoPunch(ally) {
  ally.front = true;
  ally.guard = 2;
  damageOne(ally, "打狗開路", 0.72, { preferMarked: false });
}

function xinhuoCover(ally) {
  const target = livingAllies().filter((a) => a.sourceId !== ally.sourceId).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
  if (!target) return xinhuoPunch(ally);
  ally.front = true;
  target.cover = ally.sourceId;
  ally.shield += 8 + ally.stats.armor;
  addFeed(`${ally.name} 破蓑擋刀，替 ${target.name} 承接下一波攻擊。`, "good");
}

function wangStab(ally) {
  const enemy = livingEnemies().slice().sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp))[0];
  if (!enemy) return;
  const low = enemy.hp / enemy.maxHp < 0.45;
  dealDamage(enemy, computeDamage(ally, enemy, low ? 1.35 : 0.95), ally, "渡影刺");
}

function wangVanish(ally) {
  ally.evade = 3;
  ally.front = false;
  triggerHealFx(ally);
  addFeed(`${ally.name} 步入陰影，降低被鎖定的機率。`, "good");
}

function wangMark(ally) {
  const enemy = livingEnemies().slice().sort((a, b) => b.stats.output - a.stats.output)[0];
  if (!enemy) return;
  enemy.marked = true;
  dealDamage(enemy, computeDamage(ally, enemy, 0.45), ally, "忘川點名");
  addFeed(`${ally.name} 以忘川點名鎖住 ${enemy.name}，全隊更容易集中攻勢。`, "gold");
}

function emeiReposition(ally) {
  const target = chooseAllyLowHp();
  if (!target) return;
  target.front = target.hp / target.maxHp > 0.55;
  target.evade = 2;
  triggerHealFx(target);
  addFeed(`${ally.name} 牽絲校位，替 ${target.name} 調整站位並提高迴避。`, "good");
}

function emeiStabilize(ally) {
  for (const friend of livingAllies()) {
    friend.hp = Math.min(friend.maxHp, friend.hp + 10 + ally.stats.supply);
    if (friend.stats.armor < 8) friend.shield += 8 + ally.stats.supply;
    triggerHealFx(friend);
  }
  addFeed(`${ally.name} 接入義體穩態，修復全隊並補上護盾。`, "good");
}

function furnaceHit(ally) {
  const enemy = livingEnemies().slice().sort((a, b) => (b.w * b.h) - (a.w * a.h))[0] || chooseEnemy();
  if (!enemy) return;
  const large = enemy.w * enemy.h > 1;
  dealDamage(enemy, computeDamage(ally, enemy, large ? 1.3 : 1.0), ally, "梅光震擊");
}

function furnaceCharge(ally) {
  ally.charged = true;
  ally.guard = Math.min(ally.guard, -2);
  triggerHealFx(ally);
  addFeed(`${ally.name} 啟動梅芯充能，下一次能量爆發會獲得增幅。`, "gold");
}

function damageOne(ally, label, scale, options = {}) {
  const enemy = chooseEnemy(options.preferMarked !== false);
  if (!enemy) return;
  dealDamage(enemy, computeDamage(ally, enemy, scale), ally, label);
  if (options.armorDown) enemy.armorDown = Math.max(enemy.armorDown, options.armorDown);
}

function areaAttack(ally, label, scale, armorDown = false, consumeCharge = false) {
  const main = chooseEnemy();
  if (!main) return;
  const affected = livingEnemies().filter((e) => Math.abs(e.x - main.x) <= 1 && Math.abs(e.y - main.y) <= 1).slice(0, 4);
  triggerRangeVfx("area", areaCellsAround(main), label, true);
  for (const enemy of affected) {
    dealDamage(enemy, computeDamage(ally, enemy, scale), ally, label);
    if (armorDown) enemy.armorDown = Math.max(enemy.armorDown, 2);
  }
  if (consumeCharge) ally.charged = false;
  addFeed(`${ally.name} 施展${label}，範圍覆蓋 ${affected.length} 名敵人。`, "gold");
}

function healOne(ally, label, amount, cleanse = false, frontArmor = false) {
  const target = chooseAllyLowHp();
  if (!target) return;
  let heal = amount;
  if (target.front && frontArmor) {
    target.shield += 8 + ally.stats.supply;
  }
  target.hp = Math.min(target.maxHp, target.hp + heal);
  triggerHealFx(target);
  if (cleanse) {
    target.shield += 6 + ally.stats.supply * 0.4;
    if (hasPassive(ally, "tang_reflux")) target.shield += 6;
  }
  addFeed(`${ally.name} 施展${label}，使 ${target.name} 回復 ${Math.floor(heal)} 點生命。`, "good");
}

function shieldAll(ally, label, amount, morale = false) {
  for (const friend of livingAllies()) {
    friend.shield += amount;
    triggerHealFx(friend);
  }
  state.battle.stats.shields += 1;
  if (morale) state.battle.morale += 5;
  addFeed(`${ally.name} 施展${label}，為全隊建立護盾。`, "good");
}

function computeDamage(ally, enemy, scale) {
  let output = ally.stats.output;
  if (!ally.front) output *= 1.16;
  if (ally.charged) output *= 1.45;
  if (hasPassive(ally, "lei_recoil") && !ally.front) output *= 1.12;
  if (hasPassive(ally, "furnace_heat")) output *= 1 + Math.min(ally.heat, 4) * 0.05;
  let defense = enemy.stats.armor * (enemy.armorDown ? 0.58 : 0.86);
  let damage = (output * 3.2 + ally.stats.precision * 1.1 - defense) * scale;
  if (enemy.marked) damage *= 1.16;
  damage *= 0.92 + Math.random() * 0.18;
  return Math.max(3, damage);
}

function dealDamage(enemy, amount, actor, label) {
  enemy.hp -= amount;
  triggerHitFx(enemy);
  if (!state.battle.rangeVfx?.lock) triggerRangeVfx(skillAttackMotion(actor.activeSkillIds?.[0] || "", actor) === "melee" ? "slash" : "shot", enemyCells(enemy), label, true);
  addFeed(`${actor.name} 以${label}命中 ${enemy.name}，造成 ${Math.floor(amount)} 點傷害。`, amount > 28 ? "gold" : "");
  if (enemy.marked && hasPassive(actor, "tianshu_calibrate")) actor.qi = Math.min(actor.maxQi, actor.qi + 7);
  if (enemy.poisoned && hasPassive(actor, "tang_reflux")) actor.qi = Math.min(actor.maxQi, actor.qi + 4);
  if (hasPassive(actor, "furnace_heat")) {
    actor.heat += amount > 22 ? 1 : 0;
    if (actor.heat >= 4) {
      actor.heat = 0;
      actor.guard = Math.min(actor.guard, -2);
      addFeed(`${actor.name} 爐壓過熱，裝甲短暫下降。`, "bad");
    }
  }
}

function hasPassive(ally, passiveId) {
  return ally.passiveId === passiveId;
}

function passiveTianshu(ally) {
  if (hasPassive(ally, "tianshu_calibrate")) ally.qi = Math.min(ally.maxQi, ally.qi + 6);
}

function enemyAct(enemy) {
  const target = chooseEnemyTarget();
  if (!target) return;
  triggerCastFx(enemy, enemyAttackMotion(enemy));
  triggerBattleVfx("enemy", enemy.name);
  if (target.evade > 0 && Math.random() < 0.45) {
    target.evade -= 1;
    addFeed(`${target.name} 避開了 ${enemy.name} 的攻擊。`, "good");
    triggerEmeiCompensate();
    return;
  }
  let damage = enemy.stats.output * 4.2 + Math.random() * 7;
  if (target.guard > 0) damage *= 0.68;
  if (target.guard < 0) damage *= 1.22;
  const sourceMember = getMember(target.sourceId);
  if (sourceMember && !target.front) damage *= 1.08;
  if (target.cover) {
    const cover = state.battle.allies.find((a) => a.sourceId === target.cover && a.hp > 0);
    if (cover) {
      const covered = damage * 0.55;
      applyDamage(cover, covered, enemy.name);
      damage *= 0.45;
      if (hasPassive(cover, "xinhuo_comrade")) {
        cover.qi = Math.min(cover.maxQi, cover.qi + 8);
        state.battle.morale += 2;
      }
    }
    target.cover = null;
  }
  applyDamage(target, damage, enemy.name);
}

function chooseEnemyTarget() {
  const allies = livingAllies();
  const weighted = [];
  for (const ally of allies) {
    const weight = ally.front ? 5 : 2;
    for (let i = 0; i < weight; i++) weighted.push(ally);
  }
  return randomOf(weighted);
}

function applyDamage(ally, amount, sourceName) {
  let remaining = amount;
  if (ally.shield > 0) {
    const absorbed = Math.min(ally.shield, remaining);
    ally.shield -= absorbed;
    remaining -= absorbed;
    triggerEmeiCompensate();
  }
  ally.hp -= remaining;
  if (remaining > 0) triggerHitFx(ally);
  if (hasPassive(ally, "chanlin_bone")) ally.shield += Math.max(0, remaining) * 0.12;
  if (remaining > 0) {
    state.battle.morale += livingAllies().some((a) => hasPassive(a, "xinhuo_comrade")) ? 1 : 0;
    addFeed(`${sourceName} 攻擊 ${ally.name}，造成 ${Math.floor(remaining)} 點傷害。`, "bad");
  }
}

function triggerEmeiCompensate() {
  for (const ally of livingAllies()) {
    if (hasPassive(ally, "emei_compensate")) {
      ally.qi = Math.min(ally.maxQi, ally.qi + 3);
    }
  }
}

function cleanupDead() {
  for (const enemy of state.battle.enemies) {
    if (enemy.hp <= 0 && !enemy.deadLogged) {
      enemy.deadLogged = true;
      state.battle.stats.kills += 1;
      addFeed(`${enemy.name} 被擊倒，敵方陣線出現缺口。`, "gold");
      triggerKillPassives(enemy);
    }
  }
}

function triggerKillPassives(enemy) {
  for (const ally of livingAllies()) {
    if (hasPassive(ally, "wang_receipt")) {
      ally.qi = Math.min(ally.maxQi, ally.qi + 8);
      const target = chooseEnemy();
      if (target) {
        const damage = computeDamage(ally, target, enemy.marked ? 0.42 : 0.3);
        dealDamage(target, damage, ally, "無聲收件");
      }
    }
  }
}

function addFeed(text, kind = "") {
  if (!state.battle) return;
  state.battle.feed.unshift({ text, kind });
  state.battle.feed = state.battle.feed.slice(0, 90);
}

function fxClass(unit) {
  return [
    unit.castFx > 0 ? "fx-cast" : "",
    unit.castFx > 0 && unit.castMotion ? `fx-${unit.castMotion}` : "",
    unit.hitFx > 0 ? "fx-hit" : "",
    unit.healFx > 0 ? "fx-heal" : "",
  ].filter(Boolean).join(" ");
}

function triggerCastFx(unit, motion = "ranged") {
  if (!unit) return;
  unit.castFx = 5;
  unit.castMotion = motion;
}

function triggerBattleVfx(kind, label) {
  if (!state.battle) return;
  const maxTtl = state.battleSpeed === 2 ? 5 : 8;
  state.battle.castVfx = {
    kind,
    label,
    ttl: maxTtl,
    maxTtl,
  };
}

function triggerRangeVfx(kind, cells, label = "", lock = false) {
  if (!state.battle) return;
  const unique = uniqueCells(cells);
  if (!unique.length) return;
  const maxTtl = state.battleSpeed === 2 ? 5 : 9;
  state.battle.rangeVfx = { kind, label, cells: unique, ttl: maxTtl, maxTtl, lock };
}

function enemyCells(enemy) {
  const cells = [];
  for (let y = enemy.y; y < enemy.y + enemy.h; y++) {
    for (let x = enemy.x; x < enemy.x + enemy.w; x++) {
      cells.push({ x, y });
    }
  }
  return cells;
}

function rowCells(y) {
  return [0, 1, 2, 3].map((x) => ({ x, y }));
}

function areaCellsAround(enemy) {
  const cells = [];
  const minX = Math.max(0, enemy.x - 1);
  const maxX = Math.min(3, enemy.x + enemy.w);
  const minY = Math.max(0, enemy.y - 1);
  const maxY = Math.min(3, enemy.y + enemy.h);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) cells.push({ x, y });
  }
  return cells;
}

function uniqueCells(cells) {
  const seen = new Set();
  const result = [];
  for (const cell of cells || []) {
    const x = Number(cell.x);
    const y = Number(cell.y);
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || x > 3 || y < 0 || y > 3) continue;
    const key = `${x}-${y}`;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push({ x, y });
  }
  return result;
}

function skillVfxKind(skillId) {
  if (skillId.includes("heal") || skillId.includes("cleanse") || skillId.includes("shield") || skillId.includes("barrier") || skillId.includes("reposition") || skillId.includes("vanish")) return "support";
  if (skillId.includes("row")) return "row";
  if (skillId.includes("grenade") || skillId.includes("war") || skillId.includes("convert")) return "area";
  if (skillId.includes("mark") || skillId.includes("poison")) return "mark";
  return "strike";
}

function basicAttackMotion(ally) {
  return ["chanlin", "xinhuo", "wangchuan"].includes(ally.classId) ? "melee" : "ranged";
}

function skillAttackMotion(skillId, ally) {
  if (["xinhuo_punch", "wang_stab"].includes(skillId)) return "melee";
  if (["chanlin_guard", "furnace_charge", "wang_vanish"].includes(skillId)) return "support";
  if (["chanlin_heal", "chanlin_cleanse", "tang_heal", "tang_convert", "emei_repair", "emei_reposition", "emei_stabilize", "xinhuo_cover", "xinhuo_shield", "tianshu_barrier"].includes(skillId)) return "support";
  return basicAttackMotion(ally) === "melee" && skillId.includes("punch") ? "melee" : "ranged";
}

function enemyAttackMotion(enemy) {
  return ["wolf", "slime"].includes(enemy.type) ? "melee" : "ranged";
}

function triggerHitFx(unit) {
  if (unit) unit.hitFx = 6;
}

function triggerHealFx(unit) {
  if (unit) unit.healFx = 6;
}

function triggerSpeech(unit, text) {
  if (!unit) return;
  unit.speechText = text;
  unit.speechFx = 18;
}

function tickFx() {
  const speedScale = battleSpeedScale();
  for (const unit of [...state.battle.allies, ...state.battle.enemies]) {
    unit.castFx = Math.max(0, (unit.castFx || 0) - speedScale);
    unit.hitFx = Math.max(0, (unit.hitFx || 0) - speedScale);
    unit.healFx = Math.max(0, (unit.healFx || 0) - speedScale);
    unit.speechFx = Math.max(0, (unit.speechFx || 0) - speedScale);
    if (unit.castFx === 0) unit.castMotion = "";
    if (unit.speechFx === 0) unit.speechText = "";
  }
  if (state.battle.castVfx) {
    state.battle.castVfx.ttl = Math.max(0, state.battle.castVfx.ttl - speedScale);
    if (state.battle.castVfx.ttl <= 0) state.battle.castVfx = null;
  }
  if (state.battle.rangeVfx) {
    state.battle.rangeVfx.ttl = Math.max(0, state.battle.rangeVfx.ttl - speedScale);
    if (state.battle.rangeVfx.ttl <= 0) state.battle.rangeVfx = null;
  }
}

function battleSpeedScale() {
  return state.battleSpeed === 2 ? 2 : 1;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeRegExp(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function protectFeedNames(html) {
  const names = Array.from(new Set((state.battle?.enemies || [])
    .map((enemy) => enemy.name)
    .filter(Boolean)))
    .sort((a, b) => b.length - a.length);
  const tokens = [];
  let protectedHtml = html;
  names.forEach((name, index) => {
    const escapedName = escapeHtml(name);
    const token = `__FEED_ENEMY_NAME_${index}__`;
    protectedHtml = protectedHtml.replace(new RegExp(escapeRegExp(escapedName), "g"), token);
    tokens.push({ token, html: `<span class="feed-name enemy">${escapedName}</span>` });
  });
  return { html: protectedHtml, tokens };
}

function formatFeedText(text) {
  let html = escapeHtml(text);
  const protectedNames = protectFeedNames(html);
  html = protectedNames.html;
  html = html.replace(/(造成\s*)(\d+)(\s*點傷害)/g, '$1<span class="feed-num damage">$2</span>$3');
  html = html.replace(/(回復\s*)(\d+)/g, '$1<span class="feed-num heal">$2</span>');
  html = html.replace(/(Lv)(\d+)/g, '$1<span class="feed-num level">$2</span>');
  html = html.replace(/(貨幣|資材)\s*(\d+)/g, '$1 <span class="feed-num resource">$2</span>');
  html = html.replace(/(標定|點名|破甲)/g, '<span class="feed-word mark">$1</span>');
  html = html.replace(/(護盾|防壁|裝甲)/g, '<span class="feed-word shield">$1</span>');
  html = html.replace(/(中毒|上毒|毒性|毒\d+)/g, '<span class="feed-word poison">$1</span>');
  for (const item of protectedNames.tokens) {
    html = html.split(item.token).join(item.html);
  }
  return html;
}

function endBattle(victory) {
  const battle = state.battle;
  battle.over = true;
  clearInterval(state.battleTimer);
  state.battleTimer = null;
  refreshTownTalkers();
  if (victory) {
    const reward = calculateBattleDrops(battle);
    const completedCommissions = resolveBattleCommissions();
    state.money += reward.money;
    state.material += reward.material;
    if (battle.level === state.maxClearedLevel + 1) state.maxClearedLevel = Math.min(20, battle.level);
    state.refreshCounter += 1;
    if (state.refreshCounter >= 3) {
      state.refreshCounter = 0;
      generateCandidates();
    }
    saveGame();
    if (state.autoRepeat) {
      scheduleAutoRepeat(battle.level);
      return;
    }
    showResult(true, reward, completedCommissions);
  } else {
    const reward = { money: 30, material: 8 };
    state.money += reward.money;
    state.material += reward.material;
    state.autoRepeat = false;
    saveGame();
    showResult(false, reward, []);
  }
}

function scheduleAutoRepeat(level) {
  render();
  state.autoRepeatTimer = setTimeout(() => {
    state.battle = null;
    startBattle(level, true);
  }, state.battleSpeed === 2 ? 420 : 760);
}

function battleClearRating(battle) {
  if (!battle) return null;
  const elapsedSeconds = Math.max(1, Math.round(((battle.flowClock || 0) * BATTLE_TICK_MS) / 1000));
  const maxHp = battle.allies.reduce((sum, ally) => sum + ally.maxHp, 0);
  const currentHp = battle.allies.reduce((sum, ally) => sum + Math.max(0, ally.hp), 0);
  const aliveCount = battle.allies.filter((ally) => ally.hp > 0).length;
  const deadCount = battle.allies.length - aliveCount;
  const hpRatio = maxHp > 0 ? currentHp / maxHp : 0;
  let index = 0;
  if (hpRatio >= 0.88 && elapsedSeconds <= 35) index = 4;
  else if (hpRatio >= 0.7 && elapsedSeconds <= 75) index = 3;
  else if (hpRatio >= 0.45) index = 2;
  else if (hpRatio >= 0.22) index = 1;

  if (elapsedSeconds > 100) index = Math.max(0, index - 1);
  if (deadCount >= 1) index = Math.min(index, 2);
  if (deadCount >= 2) index = Math.min(index, 1);
  if ((deadCount >= 2 && hpRatio < 0.25) || aliveCount <= 1 || hpRatio < 0.16) index = 0;

  const ratings = [
    { label: "死裡逃生", tone: "clutch" },
    { label: "力戰得勝", tone: "hard" },
    { label: "勢均力敵", tone: "even" },
    { label: "輕鬆獲勝", tone: "easy" },
    { label: "壓倒性獲勝", tone: "overwhelming" },
  ];
  return { ...ratings[index], elapsedSeconds, hpRatio, aliveCount, deadCount };
}

function cancelAutoRepeat() {
  if (!state.autoRepeat) return;
  state.autoRepeat = false;
  if (state.autoRepeatTimer) clearTimeout(state.autoRepeatTimer);
  state.autoRepeatTimer = null;
  document.querySelectorAll(".auto-repeat-float").forEach((el) => el.remove());
  saveGame();
}

function resolveBattleCommissions() {
  const completed = [];
  const patrol = state.commissions.sand_patrol;
  const data = COMMISSION_DATA.sand_patrol;
  if (patrol.accepted && !patrol.completed) {
    patrol.progress = Math.min(data.target, patrol.progress + 1);
    if (patrol.progress >= data.target) {
      patrol.completed = true;
      patrol.claimed = true;
      state.money += data.reward.money;
      state.material += data.reward.material;
      completed.push(data);
    }
  }
  return completed;
}

function calculateBattleDrops(battle) {
  const base = battle.enemies.reduce((sum, enemy) => {
    sum.money += enemy.drops?.money || 0;
    sum.material += enemy.drops?.material || 0;
    return sum;
  }, { money: 0, material: 0 });
  if (battle.level % 5 === 0) {
    base.money += 80 + battle.level * 8;
    base.material += 20 + battle.level * 3;
  }
  return base;
}

function showResult(victory, reward, completedCommissions = []) {
  const battleLevel = state.battle.level;
  const nextLevel = Math.min(20, battleLevel + 1);
  const canGoNext = victory && battleLevel < 20 && nextLevel <= state.maxClearedLevel + 1;
  const stats = state.battle.stats;
  const clearRating = victory ? battleClearRating(state.battle) : null;
  const clearRatingHtml = clearRating
    ? `<span class="clear-rating clear-rating-${clearRating.tone}" title="耗時 ${clearRating.elapsedSeconds} 秒，隊伍剩餘生命 ${Math.round(clearRating.hpRatio * 100)}%，陣亡 ${clearRating.deadCount} 人。">${clearRating.label}</span>`
    : "";
  const showUpgradeHint = !victory || clearRating?.tone === "clutch";
  const upgradeHintHtml = showUpgradeHint
    ? `<div class="result-upgrade-hint">
        <b>戰力警示</b>
        <p>${victory ? "這場已經接近潰敗邊緣。" : "目前隊伍戰力不足以穩定通過這個戰場。"}可以前往工房強化成員，再回來挑戰。</p>
      </div>`
    : "";
  render();
  const modal = document.createElement("div");
  modal.className = "result-modal";
  const commissionHtml = completedCommissions.length
    ? `<div class="result-commissions">
        <b>完成委託</b>
        ${completedCommissions.map((item) => `
          <div class="commission-reward-row">
            <span>${item.name}</span>
            <b>貨幣 ${item.reward.money}</b>
            ${item.reward.material ? `<b>資材 ${item.reward.material}</b>` : ""}
          </div>
        `).join("")}
      </div>`
    : "";
  modal.innerHTML = `
    <div class="result-card">
      <div class="result-heading">
        <span>${victory ? "VICTORY" : "RETREAT"}</span>
        <h2>${victory ? "戰鬥勝利" : "撤退歸來"}${clearRatingHtml}</h2>
      </div>
      <div class="result-section-title">獲得戰利品</div>
      <div class="result-rewards">
        <div class="result-item"><span>貨幣</span><b>${reward.money}</b></div>
        <div class="result-item"><span>資材</span><b>${reward.material}</b></div>
      </div>
      ${commissionHtml}
      <div class="result-section-title subdued">戰報摘要</div>
      <div class="result-summary">
        <div class="result-item"><span>關卡</span><b>Lv${battleLevel}</b></div>
        <div class="result-item"><span>進度</span><b>Lv${Math.min(state.maxClearedLevel + 1, 20)}</b></div>
        <div class="result-item"><span>標定</span><b>${stats.marks}</b></div>
        <div class="result-item"><span>上毒</span><b>${stats.poison}</b></div>
        <div class="result-item"><span>護盾</span><b>${stats.shields}</b></div>
        <div class="result-item"><span>擊倒</span><b>${stats.kills}</b></div>
      </div>
      ${upgradeHintHtml}
      <div class="result-actions">
        <button id="resultBack">回到關卡選擇</button>
        <button id="resultRetry">再戰</button>
        ${canGoNext ? `<button id="resultNext">下一關</button>` : ""}
        ${showUpgradeHint ? `<button id="resultWorkshop">前往工房</button>` : ""}
        <button id="resultAuto">自動再戰</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  document.getElementById("resultBack").onclick = () => {
    modal.remove();
    state.battle = null;
    state.view = "map";
    state.autoRepeat = false;
    saveGame();
    render();
  };
  document.getElementById("resultRetry").onclick = () => {
    modal.remove();
    state.battle = null;
    state.autoRepeat = false;
    startBattle(battleLevel, false);
  };
  const resultNext = document.getElementById("resultNext");
  if (resultNext) {
    resultNext.onclick = () => {
      modal.remove();
      state.battle = null;
      state.autoRepeat = false;
      startBattle(nextLevel, false);
    };
  }
  const resultWorkshop = document.getElementById("resultWorkshop");
  if (resultWorkshop) {
    resultWorkshop.onclick = () => {
      modal.remove();
      state.battle = null;
      state.view = "workshop";
      state.autoRepeat = false;
      saveGame();
      render();
    };
  }
  document.getElementById("resultAuto").onclick = () => {
    modal.remove();
    state.battle = null;
    startBattle(battleLevel, true);
  };
}

function showSkillUnlockModal(member, unlockedSkills) {
  if (!unlockedSkills.length) return;
  const showSkillTutorial = !state.tutorials.firstSkillUnlock;
  const modal = document.createElement("div");
  modal.className = "result-modal skill-unlock-modal";
  modal.innerHTML = `
    <div class="result-card skill-unlock-card">
      <div class="eyebrow">技能解鎖</div>
      <h2>${member.name} 學會新技能</h2>
      <div class="unlock-list">
        ${unlockedSkills.map((skillData) => {
          const detail = skillDetail(skillData);
          return `
            <div class="unlock-skill">
              <span class="unlock-type">${skillData.type === "active" ? "主動" : "被動"}</span>
              <div>
                <b>${skillData.name}</b>
                <p>${detail.function}</p>
              </div>
            </div>
          `;
        }).join("")}
      </div>
      <div class="result-actions">
        ${showSkillTutorial ? `<button id="skillUnlockCamp">前往戰術營帳</button>` : ""}
        <button id="skillUnlockClose">確認</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  const skillUnlockCamp = document.getElementById("skillUnlockCamp");
  if (showSkillTutorial && skillUnlockCamp) {
    requestAnimationFrame(() => {
      showTutorial({
        target: skillUnlockCamp,
        title: "隊伍成員學會了新技能",
        body: "前往戰術營帳整備吧。戰術營帳中可以調整主動技能優先序，讓新技能進入實戰循環。",
        onConfirm: () => {
          state.tutorials.firstSkillUnlock = true;
          saveGame();
        },
      });
    });
  }
  if (skillUnlockCamp) {
    skillUnlockCamp.onclick = () => {
      modal.remove();
      state.view = "camp";
      state.selectedMemberId = member.id;
      saveGame();
      render();
    };
  }
  document.getElementById("skillUnlockClose").onclick = () => modal.remove();
}

function newlyUnlockedSkills(member, oldLevel, newLevel) {
  return CLASS_DATA[member.classId].skills.filter((skillData) => (
    skillData.level > oldLevel && skillData.level <= newLevel
  ));
}

function bindEvents() {
  document.querySelectorAll("[data-start-game]").forEach((el) => {
    el.addEventListener("click", () => {
      state.showTitle = false;
      render();
    });
  });
  document.querySelectorAll("[data-view]").forEach((el) => {
    el.addEventListener("click", () => {
      state.view = el.dataset.view;
      render();
    });
  });
  document.querySelectorAll("[data-workshop-talk]").forEach((el) => {
    el.addEventListener("click", () => {
      state.workshopTalkEntry = randomYaoDialogue();
      render();
    });
  });
  document.querySelectorAll("[data-town-talk]").forEach((el) => {
    el.addEventListener("click", () => {
      const talker = state.townTalkers.find((item) => item.id === el.dataset.townTalk);
      if (!talker) return;
      if (state.activeTownTalkerId === talker.id) {
        talker.lineIndex = ((talker.lineIndex || 0) + 1) % Math.max(1, talker.lines?.length || 1);
      } else {
        state.activeTownTalkerId = talker.id;
        talker.lineIndex = 0;
      }
      render();
    });
  });
  document.querySelectorAll("[data-recruit-talk]").forEach((el) => {
    el.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const index = Number(el.dataset.recruitTalk);
      const candidate = state.candidates[index];
      if (!candidate) return;
      state.activeRecruitTalkIndex = index;
      state.activeRecruitTalkText = recruitTalkLine(candidate);
      render();
    });
  });
  document.querySelectorAll("[data-member-id]").forEach((el) => {
    el.addEventListener("click", () => {
      state.selectedMemberId = el.dataset.memberId;
      render();
    });
    el.addEventListener("dblclick", (ev) => {
      ev.preventDefault();
      state.selectedMemberId = el.dataset.memberId;
      addMemberToFirstOpenPartySlot(el.dataset.memberId);
      render();
    });
    el.addEventListener("dragstart", (ev) => {
      ev.dataTransfer.setData("text/plain", el.dataset.memberId);
      ev.dataTransfer.setData("source-slot", "");
    });
  });
  document.querySelectorAll("[data-slot]").forEach((el) => {
    el.addEventListener("dragover", (ev) => ev.preventDefault());
    el.addEventListener("drop", (ev) => {
      ev.preventDefault();
      const memberId = ev.dataTransfer.getData("text/plain");
      const sourceSlotRaw = ev.dataTransfer.getData("source-slot");
      const slot = Number(el.dataset.slot);
      movePartyMember(memberId, slot, sourceSlotRaw);
      render();
    });
  });
  document.querySelectorAll("[data-party-drag]").forEach((el) => {
    el.addEventListener("dragstart", (ev) => {
      const slot = Number(el.dataset.partyDrag);
      ev.dataTransfer.setData("text/plain", state.party[slot] || "");
      ev.dataTransfer.setData("source-slot", String(slot));
    });
  });
  document.querySelectorAll("[data-roster-drop]").forEach((el) => {
    el.addEventListener("dragover", (ev) => ev.preventDefault());
    el.addEventListener("drop", (ev) => {
      ev.preventDefault();
      const sourceSlotRaw = ev.dataTransfer.getData("source-slot");
      if (sourceSlotRaw === "") return;
      const sourceSlot = Number(sourceSlotRaw);
      if (Number.isFinite(sourceSlot)) state.party[sourceSlot] = null;
      render();
    });
  });
  document.querySelectorAll("[data-remove-slot]").forEach((el) => {
    el.addEventListener("click", (ev) => {
      ev.stopPropagation();
      state.party[Number(el.dataset.removeSlot)] = null;
      render();
    });
  });
  document.querySelectorAll("[data-party-member-id]").forEach((el) => {
    el.addEventListener("click", () => {
      state.selectedMemberId = el.dataset.partyMemberId;
      render();
    });
  });
  document.querySelectorAll("[data-toggle-stance]").forEach((el) => {
    el.addEventListener("click", () => {
      const member = getMember(el.dataset.toggleStance);
      member.front = !member.front;
      render();
    });
  });
  document.querySelectorAll("[data-skill-tab]").forEach((el) => {
    el.addEventListener("click", () => {
      state.skillTab = el.dataset.skillTab;
      const pager = el.closest("[data-skill-pager]");
      if (!pager) return;
      pager.querySelectorAll("[data-skill-tab]").forEach((button) => {
        button.classList.toggle("active", button.dataset.skillTab === state.skillTab);
      });
      pager.querySelectorAll("[data-skill-page]").forEach((page) => {
        page.classList.toggle("active", page.dataset.skillPage === state.skillTab);
      });
    });
  });
  document.querySelectorAll("[data-member-skill]").forEach((el) => {
    el.addEventListener("click", () => equipSkill(el.dataset.memberSkill, el.dataset.skillId));
    el.addEventListener("contextmenu", (ev) => {
      ev.preventDefault();
      unequipSkill(el.dataset.memberSkill, el.dataset.skillId);
    });
  });
  document.querySelectorAll("[data-recruit]").forEach((el) => {
    el.addEventListener("click", () => recruitCandidate(Number(el.dataset.recruit)));
  });
  document.querySelectorAll("[data-lock-candidate]").forEach((el) => {
    el.addEventListener("click", () => toggleCandidateLock(Number(el.dataset.lockCandidate)));
  });
  document.querySelectorAll("[data-commission]").forEach((el) => {
    el.addEventListener("click", () => acceptCommission(el.dataset.commission));
  });
  document.querySelectorAll("[data-upgrade]").forEach((el) => {
    el.addEventListener("click", () => upgradeMember(el.dataset.upgrade));
  });
  document.querySelectorAll("[data-reset-save]").forEach((el) => {
    el.addEventListener("click", resetSavedGame);
  });
  document.querySelectorAll("[data-speed-toggle]").forEach((el) => {
    el.addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      state.battleSpeed = state.battleSpeed === 2 ? 1 : 2;
      saveGame();
      render();
    });
  });
  document.querySelectorAll("[data-stage]").forEach((el) => {
    if (el.dataset.stage) el.addEventListener("click", () => startBattle(Number(el.dataset.stage)));
  });
  document.querySelectorAll("[data-ally-stance]").forEach((el) => {
    el.addEventListener("click", () => {
      const ally = state.battle?.allies.find((a) => a.sourceId === el.dataset.allyStance);
      const member = getMember(el.dataset.allyStance);
      if (ally) ally.front = !ally.front;
      if (member) member.front = !member.front;
      addFeed(`${ally.name} 切換到${ally.front ? "前排" : "後排"}`, "gold");
      saveGame();
      render();
    });
  });
  if (state.autoRepeat && state.view === "battle") {
    const battleScreen = document.querySelector(".battle");
    if (battleScreen) {
      battleScreen.addEventListener("pointerdown", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        cancelAutoRepeat();
        render();
      }, { once: true, capture: true });
    }
  }
  document.querySelectorAll("[data-retreat]").forEach((el) => {
    el.addEventListener("click", () => {
      if (state.battleTimer) clearInterval(state.battleTimer);
      if (state.autoRepeatTimer) clearTimeout(state.autoRepeatTimer);
      state.battleTimer = null;
      state.autoRepeatTimer = null;
      state.battle = null;
      state.autoRepeat = false;
      state.view = "map";
      saveGame();
      render();
    });
  });
}

function movePartyMember(memberId, targetSlot, sourceSlotRaw = "") {
  if (!memberId || !getMember(memberId)) return;
  const sourceSlot = sourceSlotRaw === "" ? state.party.indexOf(memberId) : Number(sourceSlotRaw);
  const targetMemberId = state.party[targetSlot] || null;
  if (sourceSlot >= 0 && sourceSlot < state.party.length) {
    state.party[targetSlot] = memberId;
    state.party[sourceSlot] = targetSlot === sourceSlot ? memberId : targetMemberId;
    return;
  }
  const existing = state.party.indexOf(memberId);
  if (existing >= 0) state.party[existing] = null;
  state.party[targetSlot] = memberId;
}

function addMemberToFirstOpenPartySlot(memberId) {
  if (!memberId || !getMember(memberId) || state.party.includes(memberId)) return;
  const openSlot = state.party.findIndex((id) => !id);
  if (openSlot < 0) return;
  state.party[openSlot] = memberId;
}

function equipSkill(memberId, skillId) {
  const member = getMember(memberId);
  const skillData = findSkill(skillId);
  if (!member || !skillData || member.level < skillData.level) return;
  if (skillData.type === "passive") {
    member.equippedPassive = skillId;
    render();
    return;
  }
  if (member.equippedActive.includes(skillId)) return;
  if (member.equippedActive.length >= 3) {
    member.equippedActive[2] = skillId;
  } else {
    member.equippedActive.push(skillId);
  }
  render();
}

function unequipSkill(memberId, skillId) {
  const member = getMember(memberId);
  const skillData = findSkill(skillId);
  if (!member || !skillData) return;
  if (skillData.type === "passive") member.equippedPassive = null;
  else member.equippedActive = member.equippedActive.filter((id) => id !== skillId);
  render();
}

function recruitCandidate(index) {
  const candidate = state.candidates[index];
  if (!candidate || state.money < candidate.recruitCost) return;
  state.money -= candidate.recruitCost;
  candidate.locked = false;
  state.recruits.push(candidate);
  state.selectedMemberId = candidate.id;
  state.candidates[index] = null;
  render();
}

function toggleCandidateLock(index) {
  const candidate = state.candidates[index];
  if (!candidate) return;
  if (candidate.locked) {
    candidate.locked = false;
    render();
    return;
  }
  if (state.money < RECRUIT_LOCK_COST) return;
  if (!confirm(`是否花 ${RECRUIT_LOCK_COST} 貨幣留住這個人才？`)) return;
  state.money -= RECRUIT_LOCK_COST;
  candidate.locked = true;
  render();
}

function acceptCommission(id) {
  const commission = state.commissions[id];
  if (!commission || commission.accepted || commission.completed) return;
  commission.accepted = true;
  commission.progress = 0;
  render();
}

function upgradeMember(memberId) {
  const member = getMember(memberId);
  const cost = upgradeCost(member);
  if (!member || member.level >= 20 || state.money < cost.money || state.material < cost.material) return;
  const oldLevel = member.level;
  state.money -= cost.money;
  state.material -= cost.material;
  member.level += 1;
  growStats(member);
  autoEquipIfEmpty(member);
  state.lastUpgradeId = member.id;
  const unlockedSkills = newlyUnlockedSkills(member, oldLevel, member.level);
  render();
  showSkillUnlockModal(member, unlockedSkills);
}

function growStats(member) {
  const cls = CLASS_DATA[member.classId];
  const growth = getRarity(member.rarity).growth;
  const add = allocateStats(growth + STAT_KEYS.length, cls);
  for (const key of STAT_KEYS) {
    member.stats[key] += Math.max(0, add[key] - 1);
  }
}

function autoEquipIfEmpty(member) {
  if (member.equippedActive.length === 0) autoEquip(member);
  const passive = knownSkills(member, "passive")[0];
  if (passive && !member.equippedPassive) member.equippedPassive = passive.id;
}

init();
