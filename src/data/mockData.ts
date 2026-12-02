import type {
  Badge,
  Coupon,
  NotificationItem,
  QuizQuestion,
  RankingUser,
  VisitRecord,
} from '../types';

export const INITIAL_USER_PROFILE = {
  name: '星野 翔太',
  grade: '中学2年生',
  memberId: 'OSHU-2026-0814',
  initialTotalEarnedPoints: 90,
  initialAvailablePoints: 90,
  goldThreshold: 100,
  initialStreak: 4,
  initialCorrectTotal: 28,
  challengeGoal: 100,
  initialStamps: 3,
  maxStamps: 5,
};

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'first-step',
    name: '観測の第一歩',
    description: '奥州宇宙遊学館ポータルで学習を開始した証です。',
    unlockCondition: '初回ログイン時に獲得',
    iconKey: 'rocket',
    accentColor: 'navy',
    unlocked: true,
    unlockedAt: '2026年11月10日',
  },
  {
    id: 'streak-5',
    name: '連続学習マスター',
    description: '5問連続でクイズに正解し、理科の基礎力を証明しました。',
    unlockCondition: 'クイズに5問連続で正解する',
    iconKey: 'sparkles',
    accentColor: 'gold',
    unlocked: false,
  },
  {
    id: 'rainy-visitor',
    name: '雨の日来館マスター',
    description: '雨の日に奥州宇宙遊学館へ来館し、受付チェックインを完了しました。',
    unlockCondition: '雨の日に受付で会員証バーコードを提示する',
    iconKey: 'rain',
    accentColor: 'slate',
    unlocked: false,
  },
  {
    id: 'qr-explorer',
    name: '展示探検家',
    description: '館内の展示パネルQRコードを読み取り、特別クイズに挑戦しました。',
    unlockCondition: '館内展示QRスキャンから特別クイズを解放する',
    iconKey: 'qr',
    accentColor: 'emerald',
    unlocked: false,
  },
  {
    id: 'solar-master',
    name: '太陽系・地球博士',
    description: '地球や惑星の運動に関する応用問題を見事クリアしました。',
    unlockCondition: '難易度3のクイズに正解する',
    iconKey: 'globe',
    accentColor: 'navy',
    unlocked: false,
  },
];

export const INITIAL_FAVORITE_BADGE_IDS: string[] = ['first-step'];

export const INITIAL_VISIT_HISTORY: VisitRecord[] = [
  {
    id: 'v-1',
    date: '2026年11月10日',
    label: '通常来館（緯度観測所・Z項展示見学）',
    pointsEarned: 10,
  },
  {
    id: 'v-2',
    date: '2026年10月19日',
    label: '天体観望会イベント参加',
    pointsEarned: 15,
  },
  {
    id: 'v-3',
    date: '2026年09月22日',
    label: '企画展見学・ワークシート提出',
    pointsEarned: 10,
  },
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'coupon-first',
    title: '入館料 20%OFF 優待券（初回登録特典）',
    subtitle: '初回限定クーポン',
    description:
      '受付でバーコードを提示すると、ご本人および同伴の保護者の方の入館料が20%割引になります。',
    costPoints: 0,
    code: 'OSHU-WELCOME-2026',
    isFirstInstall: true,
    isOwned: true,
    isUsed: false,
  },
  {
    id: 'coupon-planetarium',
    title: '4D2Uシアター 特別解説シート引換券',
    subtitle: 'ポイント交換特典',
    description:
      '立体映像シアター4D2Uの鑑賞時に、解説員おすすめの天文資料シートを受け取れます。',
    costPoints: 50,
    code: 'OSHU-4D2U-50PT',
    isOwned: false,
    isUsed: false,
  },
  {
    id: 'coupon-goods',
    title: 'ミュージアムショップ 100円割引券',
    subtitle: 'ポイント交換特典',
    description:
      '館内ショップにて宇宙グッズや科学書籍を購入する際に100円引きとして利用できます。',
    costPoints: 80,
    code: 'OSHU-SHOP-80PT',
    isOwned: false,
    isUsed: false,
  },
];

// 奥州宇宙遊学館の公式情報に基づくお知らせ・イベント通知（絵文字なし）
export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: '【開催中】企画展「地球大変動の歴史」',
    summary:
      '期間：2026年11月14日（土）～12月28日（月）。日本列島の成り立ちを学ぶ企画展と連動クイズを公開中です。',
    body: '現在、奥州宇宙遊学館では企画展「地球大変動の歴史」（2026年11月14日（土）～12月28日（月））を開催しています。プレートの運動や火山活動によって日本列島がどのように形成されたのかを、岩石標本や地層パネルで解説しています。本ポータルでは展示と連動した「大地の変化・地質クイズ」を公開中です。',
    date: '2026年11月14日',
    category: 'イベント',
    isRead: false,
    actionLabel: '大地の変化・地質クイズに挑戦する',
    targetTab: 'quiz',
    targetGradeFilter: '中学1年（大地の変化）',
    targetQuizId: 'q-geo-1',
  },
  {
    id: 'notif-2',
    title: '【12月開催】天文台未公開スペースを含む「ノスタルジックガイドツアー」2026',
    summary:
      '普段は入ることができない天文台の未公開スペースを巡る特別ガイドツアーを開催します。',
    body: '歴史ある緯度観測所の面影を残す旧本館や、普段は一般公開されていない天文台の未公開スペースを案内員とともに巡る「ノスタルジックガイドツアー」を12月に開催します。木村榮博士によるZ項の発見など、日本の天文学の歩みを現地で体感できる貴重な機会です。',
    date: '2026年11月28日',
    category: 'イベント',
    isRead: false,
    actionLabel: '緯度観測所関連クイズを見る',
    targetTab: 'quiz',
    targetQuizId: 'q-zterm',
  },
  {
    id: 'notif-3',
    title: '【12月18日開催】クリスマスワークショップ「ひつじのブローチづくり」',
    summary:
      '2026年12月18日（金）10:00～12:00、奥州宇宙遊学館セミナー室にて開催（定員20名・要申込）。',
    body: '冬休みを前に、科学とクラフトを組み合わせたクリスマスワークショップ「ひつじのブローチづくり」を開催します。日時：2026年12月18日（金）10:00～12:00／場所：奥州宇宙遊学館セミナー室／定員：20名（事前申込制）。参加をご希望の方は館内受付またはお電話にてお申し込みください。',
    date: '2026年11月25日',
    category: 'イベント',
    isRead: true,
    actionLabel: 'イベント限定クイズを見る',
    targetTab: 'quiz',
    targetGenreFilter: 'イベント限定',
  },
  {
    id: 'notif-4',
    title: '【科学のお話】「水星・木星・金星と三日月」の観測記録を公開',
    summary:
      '奥州市水沢で撮影された3惑星と三日月の希少な天体写真を解説付きで紹介しています。',
    body: '奥州市水沢の夜空で観測された「水星・木星・金星と三日月」が並ぶ希少な天体写真を、撮影時の時刻・方角・高度の解説付きで公開しました。内惑星である水星・金星が真夜中に見られない理由など、中学3年理科「太陽系と惑星の見え方」の学習に直結するクイズにも挑戦できます。',
    date: '2026年11月22日',
    category: '科学のお話',
    isRead: false,
    actionLabel: '太陽系と惑星の見え方クイズに挑戦する',
    targetTab: 'quiz',
    targetGradeFilter: '中学3年（地球と宇宙）',
    targetQuizId: 'q-planet-conjunction',
  },
  {
    id: 'notif-5',
    title: '【雨の日特典】本日は雨の日来館ポイント2倍デー',
    summary:
      '雨の日に来館して受付で会員証バーコードを提示すると、通常より多くの累計ポイントと限定バッジを獲得できます。',
    body: '雨の日に奥州宇宙遊学館へ来館し、受付でデジタル会員証のバーコードを提示すると、雨の日ボーナスとして来館ポイントが2倍（+20pt）付与されます。累計獲得ポイントが100ptに到達するとゴールドランクへ昇格し、さらに限定デジタルバッジ「雨の日来館マスター」も獲得できます。',
    date: '2026年12月02日',
    category: 'お得情報',
    isRead: false,
    actionLabel: '会員証タブでチェックインを試す',
    targetTab: 'card',
  },
];

// 中学生メインの理科単元＆奥州宇宙遊学館展示連動クイズ
export const QUIZ_DATA: QuizQuestion[] = [
  {
    id: 'q-geo-1',
    question:
      '企画展「地球大変動の歴史」に関連する問題です。日本列島周辺のように、海洋プレートが大陸プレートの下に沈み込む境界で多く発生するものはどれですか。',
    options: [
      '海嶺の拡大による穏やかな溶岩流出',
      '海溝型の巨大地震と弧状列島の火山活動',
      '大陸同士の衝突による氷河の形成',
      '地球の自転速度の急激な低下',
    ],
    correctIndex: 1,
    explanation:
      '日本列島は4つのプレートがせめぎ合う場所にあり、太平洋プレートやフィリピン海プレートが沈み込む海溝付近では、ひずみが蓄積して海溝型地震が発生しやすく、マグマが生成されて火山帯が形成されます。',
    glossaryNote:
      '海溝：海洋プレートが別のプレートの下に沈み込むことでできる深い海底の溝。日本海溝が代表例です。',
    grade: '中学1年（大地の変化）',
    genre: '大地・地質',
    difficulty: 2,
    exhibitArea: '1階 企画展示室「地球大変動の歴史」',
    exhibitTip:
      '企画展では、日本列島が形成された地質年代ごとの変化と、東北地方で採取された岩石標本を観察できます。',
    points: 10,
  },
  {
    id: 'q-geo-2',
    question:
      '地震が発生したとき、初期微動（P波）が到達してから主要動（S波）が到達するまでの時間（初期微動継続時間）は、何と比例関係にありますか。',
    options: [
      '震源の深さのみの2乗',
      '震源からの距離',
      '地震のマグニチュード',
      '観測地点の標高',
    ],
    correctIndex: 1,
    explanation:
      '速く伝わるP波と遅く伝わるS波の速度差はほぼ一定であるため、両者の到着時間差である初期微動継続時間は、震源からの距離に比例します。これを利用して震源地を特定できます。',
    glossaryNote:
      'P波（Primary wave）：縦波で伝わりが速く、小さな揺れ（初期微動）を起こす波。S波は横波で大きな揺れ（主要動）を起こします。',
    grade: '中学1年（大地の変化）',
    genre: '大地・地質',
    difficulty: 1,
    exhibitArea: '1階 地球科学・地震展示コーナー',
    exhibitTip:
      '水沢は古くから地球物理観測の拠点でもあり、地震や地殻変動の観測データが蓄積されています。',
    points: 10,
  },
  {
    id: 'q-weather-1',
    question:
      '冬の日本付近で「西高東低」の気圧配置になるとき、日本海側で雪や雨が多くなり、太平洋側で乾燥した晴天が続く主な理由は何ですか。',
    options: [
      '南からの暖かく湿った季節風が吹くため',
      '冷たい北西の季節風が日本海で水蒸気を補給し、脊梁山脈にぶつかって上昇気流が生じるため',
      '太平洋上で台風が連続して発生するため',
      '偏西風が冬だけ東から西へ逆流するため',
    ],
    correctIndex: 1,
    explanation:
      'シベリア気団からの冷たい北西の季節風が、比較的暖かい日本海の上を通過する際に大量の水蒸気を含みます。これが奥羽山脈などの山地にぶつかって上昇し、雲ができて日本海側に雪を降らせた後、乾いた風が太平洋側へ吹き降ります。',
    glossaryNote:
      '飽和状態：空気が含むことのできる水蒸気量の上限（飽和水蒸気量）に達し、水滴や氷の粒（雲）ができ始める状態。',
    grade: '中学2年（天気の変化）',
    genre: '気象・科学',
    difficulty: 2,
    exhibitArea: '1階 気象・地球環境パネル',
    exhibitTip:
      '奥州市水沢の気象観測データと照らし合わせながら、岩手県の冬の気候の特徴を確認できます。',
    points: 10,
  },
  {
    id: 'q-planet-conjunction',
    question:
      '科学のお話「水星・木星・金星と三日月」に関連する問題です。水星や金星などの「内惑星」が、真夜中（0時ごろ）の空に観測できない理由として正しいものはどれですか。',
    options: [
      '内惑星は地球より外側を公転しており、夜間に地球の影に入るため',
      '内惑星は地球より内側を公転しているため、太陽から大きく離れた方向に見えないため',
      '内惑星は自ら光を発しておらず、真夜中だけ反射率がゼロになるため',
      '地球の地軸が23.4度傾いているため',
    ],
    correctIndex: 1,
    explanation:
      '水星と金星は地球の公転軌道の内側を回っているため、地球から見ると常に太陽の近くにしか見えません。そのため、太陽が沈んだ直後の西の空（宵の明星）か、日の出前の東の空（明けの明星）にしか観測できません。',
    glossaryNote:
      '内惑星：地球より太陽に近い軌道を公転する惑星（水星・金星）。外惑星（火星・木星など）は真夜中にも観測できます。',
    grade: '中学3年（地球と宇宙）',
    genre: '宇宙・天文',
    difficulty: 2,
    exhibitArea: '2階 太陽系・惑星観測コーナー',
    exhibitTip:
      '「水星・木星・金星と三日月」の観測記録パネルで、夕方の西の空に並んだ惑星の位置関係を確認できます。',
    points: 10,
  },
  {
    id: 'q-zterm',
    question:
      '奥州宇宙遊学館（旧・水沢緯度観測所）の初代所長である木村榮博士が、地球の緯度変化の観測データから発見した未知の項を何と呼びますか。',
    options: ['A項', 'X項', 'Z項', 'Ω（オメガ）項'],
    correctIndex: 2,
    explanation:
      '1902年、木村榮博士は世界各地の緯度観測データに共通して現れる誤差の原因を突き止め、従来の計算式に新しい定数「Z項」を加えることで極運動の謎を解明しました。これは日本の近代科学における世界的業績です。',
    glossaryNote:
      '緯度変化（極運動）：地球の自転軸が地球内部に対してわずかに揺れ動く現象。精度の高い天体観測によって測定されました。',
    grade: '中学3年（地球と宇宙）',
    genre: '宇宙・天文',
    difficulty: 1,
    exhibitArea: '1階 木村榮記念展示室・旧本館',
    exhibitTip:
      '当時の眼視天頂儀や観測記録の実物展示を見学できます（12月のノスタルジックガイドツアーでも解説されます）。',
    points: 10,
  },
  {
    id: 'q-event-moon',
    question:
      '地球から見て、太陽と月が同じ方向にあるときを「新月」、反対方向にあるときを「満月」といいます。夕方（18時ごろ）に南の空高くに見える月は次のうちどれですか。',
    options: ['新月', '上弦の月', '満月', '下弦の月'],
    correctIndex: 1,
    explanation:
      '上弦の月は、太陽から東へ約90度離れた位置にあります。そのため、正午ごろに東から昇り、夕方18時ごろに南中（南の空高く）し、真夜中に西へ沈みます。',
    glossaryNote:
      '南中：天体が真南の子午線を通過し、1日の中で最も高い位置にくること。',
    grade: '中学3年（地球と宇宙）',
    genre: 'イベント限定',
    difficulty: 3,
    exhibitArea: '2階 月と惑星の運動モデル',
    exhibitTip:
      '立体モデルを使って、太陽・地球・月の位置関係と満ち欠けの見え方を自分の目で確かめられます。',
    points: 15,
    badgeRewardId: 'solar-master',
  },
  {
    id: 'q-qr-vera',
    question:
      '【館内QR限定】国立天文台水沢VLBI観測所の「VERA」電波望遠鏡が、複数の電波望遠鏡を組み合わせて行う観測手法の最大の利点は何ですか。',
    options: [
      '望遠鏡を宇宙空間へ打ち上げる必要がなくなること',
      '遠く離れた望遠鏡同士の距離と同じ大きさの巨大望遠鏡に相当する高い視力（分解能）を得られること',
      '太陽の内部温度を直接温度計で測れること',
      '雨や曇りの日でも可視光写真を鮮明に撮影できること',
    ],
    correctIndex: 1,
    explanation:
      '岩手県水沢・鹿児島県入来・東京都小笠原・沖縄県石垣島の4局の電波望遠鏡を連動させる（VLBI技術）ことで、日本列島サイズの巨大望遠鏡と同じ高い分解能を実現し、天の川銀河の立体地図づくりに貢献しています。',
    glossaryNote:
      'VLBI（超長基線電波干渉計）：離れた複数の電波望遠鏡で同じ天体を同時に観測し、データを合成する技術。',
    grade: '中学3年（地球と宇宙）',
    genre: '宇宙・天文',
    difficulty: 3,
    exhibitArea: '2階 VERA電波望遠鏡展示コーナー',
    exhibitTip:
      '展示パネルの20m電波望遠鏡模型と天の川銀河の立体マップを見比べてみてください。',
    isQrSpecial: true,
    points: 20,
    badgeRewardId: 'solar-master',
  },
  {
    id: 'q-qr-gravity',
    question:
      '【館内QR限定】地球上で質量 60kg の物体を月面（重力が地球の約 1/6）へ持っていった場合、月面での「質量」と「重さ（重力）」はどうなりますか。',
    options: [
      '質量も重さも約 1/6 になる',
      '質量は 60kg のままで、重さ（重力）が約 1/6 になる',
      '質量が約 1/6 になり、重さは変わらない',
      '質量も重さも地球上とまったく変わらない',
    ],
    correctIndex: 1,
    explanation:
      '「質量（kg）」は物体そのものの量なので場所が変わっても変化しません。一方、「重さ（N：ニュートン）」は物体にはたらく重力の大きさなので、重力が地球の約1/6である月面では約1/6になります。',
    glossaryNote:
      '中学1年・3年で学ぶ重要な区別：質量（上皿てんびんで測定）と重さ（ばねばかりで測定）の違いを押さえましょう。',
    grade: '中学1年（大地の変化）',
    genre: '気象・科学',
    difficulty: 2,
    exhibitArea: '2階 惑星重さ体験コーナー',
    exhibitTip:
      '展示コーナーにある「各惑星での重さ体験」で、同じ質量のものが惑星によってどれだけ軽く（または重く）感じるか体験できます。',
    isQrSpecial: true,
    points: 20,
  },
];

export const INITIAL_RIVAL_USERS: RankingUser[] = [
  { id: 'u-1', name: '銀河 結衣', grade: '中学3年生', correctCount: 42 },
  { id: 'u-2', name: '水沢 蓮', grade: '中学2年生', correctCount: 35 },
  { id: 'u-me', name: '星野 翔太', grade: '中学2年生', correctCount: 28, isMe: true },
  { id: 'u-4', name: '北上 陽菜', grade: '中学1年生', correctCount: 24 },
  { id: 'u-5', name: '奥州 大輝', grade: '中学3年生', correctCount: 19 },
];
