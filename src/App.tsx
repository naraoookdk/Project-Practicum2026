import { useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { CelebrationModal } from './components/CelebrationModal';
import { CouponModal } from './components/CouponModal';
import { Header } from './components/Header';
import { MemberBarcodeModal } from './components/MemberBarcodeModal';
import { MemberCardScreen } from './components/MemberCardScreen';
import { NotificationsScreen } from './components/NotificationsScreen';
import { QrScannerModal } from './components/QrScannerModal';
import { QuizScreen } from './components/QuizScreen';
import { StarfieldBackground } from './components/StarfieldBackground';
import {
  INITIAL_BADGES,
  INITIAL_COUPONS,
  INITIAL_FAVORITE_BADGE_IDS,
  INITIAL_NOTIFICATIONS,
  INITIAL_RIVAL_USERS,
  INITIAL_USER_PROFILE,
  INITIAL_VISIT_HISTORY,
  QUIZ_DATA,
} from './data/mockData';
import type {
  Badge,
  CelebrationPayload,
  Coupon,
  GenreFilter,
  GradeFilter,
  NotificationItem,
  QuizQuestion,
  Rank,
  RankingUser,
  TabId,
  VisitRecord,
} from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('quiz');

  // 累計獲得ポイント（ランク判定用・クーポン交換で減らない）と利用可能ポイント（クーポン交換用）を分離
  const [totalEarnedPoints, setTotalEarnedPoints] = useState<number>(
    INITIAL_USER_PROFILE.initialTotalEarnedPoints
  );
  const [availablePoints, setAvailablePoints] = useState<number>(
    INITIAL_USER_PROFILE.initialAvailablePoints
  );
  const [hasReachedGold, setHasReachedGold] = useState<boolean>(false);
  const [streak, setStreak] = useState<number>(
    INITIAL_USER_PROFILE.initialStreak
  );
  const [correctTotal, setCorrectTotal] = useState<number>(
    INITIAL_USER_PROFILE.initialCorrectTotal
  );
  const [stamps, setStamps] = useState<number>(
    INITIAL_USER_PROFILE.initialStamps
  );

  // バッジ・お気に入り・履歴・クーポン・通知
  const [badges, setBadges] = useState<Badge[]>(INITIAL_BADGES);
  const [favoriteBadgeIds, setFavoriteBadgeIds] = useState<string[]>(
    INITIAL_FAVORITE_BADGE_IDS
  );
  const [visitHistory, setVisitHistory] = useState<VisitRecord[]>(
    INITIAL_VISIT_HISTORY
  );
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [selectedNotificationId, setSelectedNotificationId] = useState<string>(
    INITIAL_NOTIFICATIONS[0].id
  );

  // クイズ関連状態
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('すべて');
  const [genreFilter, setGenreFilter] = useState<GenreFilter>('すべて');
  const [bookmarkOnly, setBookmarkOnly] = useState<boolean>(false);
  const [selectedQuizId, setSelectedQuizId] = useState<string>(QUIZ_DATA[0].id);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['q-geo-1']);
  const [answeredResults, setAnsweredResults] = useState<
    Record<string, { selectedIndex: number; isCorrect: boolean }>
  >({});
  const [qrUnlocked, setQrUnlocked] = useState<boolean>(false);
  const [hasCheckedInToday, setHasCheckedInToday] = useState<boolean>(false);

  // モーダル状態
  const [isBarcodeModalOpen, setIsBarcodeModalOpen] = useState<boolean>(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState<boolean>(false);
  const [activeCouponModalId, setActiveCouponModalId] = useState<string | null>(
    null
  );
  const [celebration, setCelebration] = useState<CelebrationPayload | null>(
    null
  );

  // 現在のランク（累計獲得ポイントが100pt到達でゴールド、一度昇格したら降格しない）
  const rank: Rank =
    hasReachedGold || totalEarnedPoints >= INITIAL_USER_PROFILE.goldThreshold
      ? 'ゴールド'
      : 'シルバー';

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.isRead).length,
    [notifications]
  );

  const ranking: RankingUser[] = useMemo(() => {
    return INITIAL_RIVAL_USERS.map((u) =>
      u.isMe ? { ...u, correctCount: correctTotal } : u
    ).sort((a, b) => b.correctCount - a.correctCount);
  }, [correctTotal]);

  const firstInstallCoupon = coupons.find((c) => c.isFirstInstall);
  const activeCouponModal =
    coupons.find((c) => c.id === activeCouponModalId) ?? null;

  // バッジ解放ヘルパー
  const unlockBadgeById = (
    badgeList: Badge[],
    badgeId: string
  ): { updated: Badge[]; unlockedBadge: Badge | null } => {
    const target = badgeList.find((b) => b.id === badgeId);
    if (!target || target.unlocked) {
      return { updated: badgeList, unlockedBadge: null };
    }
    const newlyUnlocked: Badge = {
      ...target,
      unlocked: true,
      unlockedAt: '2026年12月02日',
    };
    return {
      updated: badgeList.map((b) => (b.id === badgeId ? newlyUnlocked : b)),
      unlockedBadge: newlyUnlocked,
    };
  };

  // クイズ解答処理
  const handleAnswerQuiz = (quiz: QuizQuestion, selectedIndex: number) => {
    if (answeredResults[quiz.id]) return;

    const isCorrect = selectedIndex === quiz.correctIndex;
    setAnsweredResults((prev) => ({
      ...prev,
      [quiz.id]: { selectedIndex, isCorrect },
    }));

    if (!isCorrect) {
      setStreak(0);
      return;
    }

    const nextStreak = streak + 1;
    const isStreakBonus = nextStreak > 0 && nextStreak % 5 === 0;
    const earnedPoints = quiz.points + (isStreakBonus ? 10 : 0);
    const nextTotalEarned = totalEarnedPoints + earnedPoints;
    const nextAvailable = availablePoints + earnedPoints;
    const willRankUp =
      !hasReachedGold &&
      totalEarnedPoints < INITIAL_USER_PROFILE.goldThreshold &&
      nextTotalEarned >= INITIAL_USER_PROFILE.goldThreshold;

    setStreak(nextStreak);
    setCorrectTotal((prev) => prev + 1);
    setTotalEarnedPoints(nextTotalEarned);
    setAvailablePoints(nextAvailable);
    if (willRankUp) {
      setHasReachedGold(true);
    }

    let workingBadges = badges;
    const newlyUnlockedBadges: Badge[] = [];

    if (isStreakBonus) {
      const res = unlockBadgeById(workingBadges, 'streak-5');
      workingBadges = res.updated;
      if (res.unlockedBadge) newlyUnlockedBadges.push(res.unlockedBadge);
    }

    if (quiz.badgeRewardId) {
      const res = unlockBadgeById(workingBadges, quiz.badgeRewardId);
      workingBadges = res.updated;
      if (res.unlockedBadge) newlyUnlockedBadges.push(res.unlockedBadge);
    }

    if (newlyUnlockedBadges.length > 0) {
      setBadges(workingBadges);
    }

    if (willRankUp || isStreakBonus || newlyUnlockedBadges.length > 0) {
      setCelebration({
        title: willRankUp
          ? 'ゴールドランクへ昇格しました'
          : isStreakBonus
            ? `${nextStreak}問連続正解ボーナス達成`
            : '新しいバッジを獲得しました',
        subtitle: willRankUp
          ? '累計獲得ポイントが100ptに到達しました。'
          : isStreakBonus
            ? '連続学習のボーナスポイントを獲得しました。'
            : 'デジタルバッジコレクションに追加されました。',
        pointsAdded: earnedPoints,
        newTotalEarnedPoints: nextTotalEarned,
        rankUpTo: willRankUp ? 'ゴールド' : undefined,
        unlockedBadges:
          newlyUnlockedBadges.length > 0 ? newlyUnlockedBadges : undefined,
        extraNote: isStreakBonus
          ? `${nextStreak}問連続正解達成ボーナス（+10 pt）が含まれています。`
          : undefined,
      });
    }
  };

  // QRスキャン完了時：特別クイズを解放して即出題
  const handleQrScanComplete = () => {
    setIsQrModalOpen(false);
    setQrUnlocked(true);
    setGradeFilter('すべて');
    setGenreFilter('すべて');
    setBookmarkOnly(false);
    setSelectedQuizId('q-qr-vera');
    setActiveTab('quiz');

    const res = unlockBadgeById(badges, 'qr-explorer');
    if (res.unlockedBadge) {
      setBadges(res.updated);
      setCelebration({
        title: '館内限定クイズを解放しました',
        subtitle:
          '展示パネルのQRコード認識により、特別クイズ（+20pt）に挑戦できます。',
        unlockedBadges: [res.unlockedBadge],
      });
    }
  };

  // ブックマーク切り替え
  const handleToggleBookmark = (quizId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(quizId)
        ? prev.filter((id) => id !== quizId)
        : [...prev, quizId]
    );
  };

  // お気に入りバッジ切り替え（最大3つ）
  const handleToggleFavoriteBadge = (badgeId: string) => {
    setFavoriteBadgeIds((prev) => {
      if (prev.includes(badgeId)) {
        return prev.filter((id) => id !== badgeId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), badgeId];
      }
      return [...prev, badgeId];
    });
  };

  // クーポン交換（利用可能ポイントのみ消費し、累計獲得ポイントは減らさない）
  const handleExchangeCoupon = (couponId: string) => {
    const target = coupons.find((c) => c.id === couponId);
    if (!target || target.isOwned || availablePoints < target.costPoints) return;

    setAvailablePoints((prev) => prev - target.costPoints);
    setCoupons((prev) =>
      prev.map((c) => (c.id === couponId ? { ...c, isOwned: true } : c))
    );
    setActiveCouponModalId(couponId);
  };

  // クーポン使用処理
  const handleUseCoupon = (couponId: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === couponId ? { ...c, isUsed: true } : c))
    );
  };

  // 雨の日来館チェックインデモ（累計獲得ポイント・利用可能ポイントの両方を加算）
  const handleRainyDayCheckIn = () => {
    if (hasCheckedInToday) {
      const rainyBadge = badges.find((b) => b.id === 'rainy-visitor');
      setCelebration({
        title: '本日のチェックイン完了済み',
        subtitle: '雨の日ボーナスポイントと限定バッジを獲得済みです。',
        newTotalEarnedPoints: totalEarnedPoints,
        rankUpTo: rank === 'ゴールド' ? 'ゴールド' : undefined,
        unlockedBadges: rainyBadge ? [rainyBadge] : undefined,
        stampProgress: {
          current: stamps,
          max: INITIAL_USER_PROFILE.maxStamps,
        },
      });
      return;
    }

    const bonusPt = 20;
    const nextTotalEarned = totalEarnedPoints + bonusPt;
    const nextAvailable = availablePoints + bonusPt;
    const willRankUp =
      !hasReachedGold &&
      totalEarnedPoints < INITIAL_USER_PROFILE.goldThreshold &&
      nextTotalEarned >= INITIAL_USER_PROFILE.goldThreshold;
    const nextStamps = Math.min(INITIAL_USER_PROFILE.maxStamps, stamps + 1);

    setHasCheckedInToday(true);
    setTotalEarnedPoints(nextTotalEarned);
    setAvailablePoints(nextAvailable);
    setStamps(nextStamps);
    if (willRankUp) {
      setHasReachedGold(true);
    }

    const res = unlockBadgeById(badges, 'rainy-visitor');
    setBadges(res.updated);

    const newRecord: VisitRecord = {
      id: `v-rain-${Date.now()}`,
      date: '2026年12月02日',
      label: '雨の日ボーナス来館（ポイント2倍）',
      pointsEarned: bonusPt,
      isRainyDay: true,
    };
    setVisitHistory((prev) => [newRecord, ...prev]);

    setCelebration({
      title: willRankUp
        ? '来館チェックイン＆ゴールドランク昇格'
        : '雨の日来館チェックイン完了',
      subtitle: '雨の日来館特典（ポイント2倍・限定バッジ）を獲得しました。',
      pointsAdded: bonusPt,
      newTotalEarnedPoints: nextTotalEarned,
      rankUpTo: willRankUp ? 'ゴールド' : undefined,
      unlockedBadges: res.unlockedBadge ? [res.unlockedBadge] : undefined,
      stampProgress: {
        current: nextStamps,
        max: INITIAL_USER_PROFILE.maxStamps,
      },
      extraNote:
        '来館履歴に「2026年12月02日・雨の日ボーナス来館」を追加しました。',
    });
  };

  // 通知選択（既読化）
  const handleSelectNotification = (id: string) => {
    setSelectedNotificationId(id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  // すべて既読
  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  // 通知から関連画面へ遷移
  const handleNavigateFromNotification = (item: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, isRead: true } : n))
    );
    if (item.targetGradeFilter) {
      setGradeFilter(item.targetGradeFilter);
    }
    if (item.targetGenreFilter) {
      setGenreFilter(item.targetGenreFilter);
    }
    if (item.targetQuizId) {
      setSelectedQuizId(item.targetQuizId);
    }
    setActiveTab(item.targetTab);
  };

  // デモ状態リセット
  const handleResetDemo = () => {
    setActiveTab('quiz');
    setTotalEarnedPoints(INITIAL_USER_PROFILE.initialTotalEarnedPoints);
    setAvailablePoints(INITIAL_USER_PROFILE.initialAvailablePoints);
    setHasReachedGold(false);
    setStreak(INITIAL_USER_PROFILE.initialStreak);
    setCorrectTotal(INITIAL_USER_PROFILE.initialCorrectTotal);
    setStamps(INITIAL_USER_PROFILE.initialStamps);
    setBadges(INITIAL_BADGES);
    setFavoriteBadgeIds(INITIAL_FAVORITE_BADGE_IDS);
    setVisitHistory(INITIAL_VISIT_HISTORY);
    setCoupons(INITIAL_COUPONS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setSelectedNotificationId(INITIAL_NOTIFICATIONS[0].id);
    setGradeFilter('すべて');
    setGenreFilter('すべて');
    setBookmarkOnly(false);
    setSelectedQuizId(QUIZ_DATA[0].id);
    setBookmarkedIds(['q-geo-1']);
    setAnsweredResults({});
    setQrUnlocked(false);
    setHasCheckedInToday(false);
    setIsBarcodeModalOpen(false);
    setIsQrModalOpen(false);
    setActiveCouponModalId(null);
    setCelebration(null);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#E2E8F0] sm:p-4">
      <StarfieldBackground />

      {/* スマホアプリ専用固定枠（幅390px × 高さ844px） */}
      <div className="relative z-10 flex h-[100dvh] w-full max-w-[390px] flex-col overflow-hidden bg-[#F8FAFC] sm:h-[844px] sm:rounded-[28px] sm:border sm:border-[#CBD5E1]">
        {/* 上部コンパクトタイトルバー */}
        <Header
          userName={INITIAL_USER_PROFILE.name}
          gradeLabel={INITIAL_USER_PROFILE.grade}
          rank={rank}
          availablePoints={availablePoints}
          onResetDemo={handleResetDemo}
          onOpenBarcodeModal={() => setIsBarcodeModalOpen(true)}
        />

        {/* メインコンテンツエリア（1カラム縦スクロール） */}
        <main className="flex-1 overflow-y-auto p-4">
          {activeTab === 'quiz' && (
            <QuizScreen
              questions={QUIZ_DATA}
              gradeFilter={gradeFilter}
              genreFilter={genreFilter}
              bookmarkOnly={bookmarkOnly}
              onChangeGradeFilter={setGradeFilter}
              onChangeGenreFilter={setGenreFilter}
              onToggleBookmarkOnly={() => setBookmarkOnly((prev) => !prev)}
              selectedQuizId={selectedQuizId}
              onSelectQuizId={setSelectedQuizId}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={handleToggleBookmark}
              answeredResults={answeredResults}
              onAnswerQuiz={handleAnswerQuiz}
              qrUnlocked={qrUnlocked}
              onOpenQrScanner={() => setIsQrModalOpen(true)}
              onOpenBarcodeModal={() => setIsBarcodeModalOpen(true)}
              firstInstallCoupon={firstInstallCoupon}
              onOpenCoupon={(coupon) => setActiveCouponModalId(coupon.id)}
              totalEarnedPoints={totalEarnedPoints}
              availablePoints={availablePoints}
              goldThreshold={INITIAL_USER_PROFILE.goldThreshold}
              rank={rank}
              streak={streak}
              correctTotal={correctTotal}
              challengeGoal={INITIAL_USER_PROFILE.challengeGoal}
              ranking={ranking}
            />
          )}

          {activeTab === 'card' && (
            <MemberCardScreen
              memberId={INITIAL_USER_PROFILE.memberId}
              userName={INITIAL_USER_PROFILE.name}
              gradeLabel={INITIAL_USER_PROFILE.grade}
              rank={rank}
              totalEarnedPoints={totalEarnedPoints}
              availablePoints={availablePoints}
              stamps={stamps}
              maxStamps={INITIAL_USER_PROFILE.maxStamps}
              badges={badges}
              favoriteBadgeIds={favoriteBadgeIds}
              onToggleFavoriteBadge={handleToggleFavoriteBadge}
              coupons={coupons}
              onExchangeCoupon={handleExchangeCoupon}
              onOpenCoupon={(coupon) => setActiveCouponModalId(coupon.id)}
              visitHistory={visitHistory}
              hasCheckedInToday={hasCheckedInToday}
              onRainyDayCheckIn={handleRainyDayCheckIn}
            />
          )}

          {activeTab === 'notifications' && (
            <NotificationsScreen
              notifications={notifications}
              selectedId={selectedNotificationId}
              onSelectNotification={handleSelectNotification}
              onMarkAllRead={handleMarkAllRead}
              onNavigateFromNotification={handleNavigateFromNotification}
            />
          )}
        </main>

        {/* 下部固定タブバー */}
        <BottomNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          unreadCount={unreadCount}
        />
      </div>

      {/* クイック会員証バーコードモーダル */}
      <MemberBarcodeModal
        isOpen={isBarcodeModalOpen}
        onClose={() => setIsBarcodeModalOpen(false)}
        memberId={INITIAL_USER_PROFILE.memberId}
        userName={INITIAL_USER_PROFILE.name}
        gradeLabel={INITIAL_USER_PROFILE.grade}
        rank={rank}
        totalEarnedPoints={totalEarnedPoints}
        availablePoints={availablePoints}
        hasCheckedInToday={hasCheckedInToday}
        onRainyDayCheckIn={handleRainyDayCheckIn}
      />

      {/* QRスキャナーモーダル */}
      <QrScannerModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
        onScanComplete={handleQrScanComplete}
      />

      {/* クーポン提示モーダル */}
      <CouponModal
        coupon={activeCouponModal}
        onClose={() => setActiveCouponModalId(null)}
        onUseCoupon={handleUseCoupon}
      />

      {/* 達成・昇格通知モーダル */}
      <CelebrationModal
        payload={celebration}
        onClose={() => setCelebration(null)}
      />
    </div>
  );
}

export default App;
