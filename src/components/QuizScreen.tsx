import React from 'react';
import {
  ArrowRight,
  Award,
  Barcode,
  Bookmark,
  Camera,
  CheckCircle2,
  Compass,
  Flame,
  Lightbulb,
  Lock,
  QrCode,
  Star,
  Telescope,
  Ticket,
  Trophy,
  XCircle,
} from 'lucide-react';
import type {
  Coupon,
  GenreFilter,
  GradeFilter,
  QuizQuestion,
  Rank,
  RankingUser,
} from '../types';

interface QuizScreenProps {
  questions: QuizQuestion[];
  gradeFilter: GradeFilter;
  genreFilter: GenreFilter;
  bookmarkOnly: boolean;
  onChangeGradeFilter: (grade: GradeFilter) => void;
  onChangeGenreFilter: (genre: GenreFilter) => void;
  onToggleBookmarkOnly: () => void;
  selectedQuizId: string;
  onSelectQuizId: (id: string) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  answeredResults: Record<
    string,
    { selectedIndex: number; isCorrect: boolean }
  >;
  onAnswerQuiz: (quiz: QuizQuestion, selectedIndex: number) => void;
  qrUnlocked: boolean;
  onOpenQrScanner: () => void;
  onOpenBarcodeModal: () => void;
  firstInstallCoupon: Coupon | undefined;
  onOpenCoupon: (coupon: Coupon) => void;
  totalEarnedPoints: number;
  availablePoints: number;
  goldThreshold: number;
  rank: Rank;
  streak: number;
  correctTotal: number;
  challengeGoal: number;
  ranking: RankingUser[];
}

const GRADE_OPTIONS: GradeFilter[] = [
  'すべて',
  '中学1年（大地の変化）',
  '中学2年（天気の変化）',
  '中学3年（地球と宇宙）',
];

const GENRE_OPTIONS: GenreFilter[] = [
  'すべて',
  '宇宙・天文',
  '大地・地質',
  '気象・科学',
  'イベント限定',
];

export const QuizScreen: React.FC<QuizScreenProps> = ({
  questions,
  gradeFilter,
  genreFilter,
  bookmarkOnly,
  onChangeGradeFilter,
  onChangeGenreFilter,
  onToggleBookmarkOnly,
  selectedQuizId,
  onSelectQuizId,
  bookmarkedIds,
  onToggleBookmark,
  answeredResults,
  onAnswerQuiz,
  qrUnlocked,
  onOpenQrScanner,
  onOpenBarcodeModal,
  firstInstallCoupon,
  onOpenCoupon,
  totalEarnedPoints,
  goldThreshold,
  rank,
  streak,
  correctTotal,
  challengeGoal,
  ranking,
}) => {
  const visibleQuestions = questions.filter((q) => {
    if (q.isQrSpecial && !qrUnlocked) return false;
    if (gradeFilter !== 'すべて' && q.grade !== gradeFilter) return false;
    if (genreFilter !== 'すべて' && q.genre !== genreFilter) return false;
    if (bookmarkOnly && !bookmarkedIds.includes(q.id)) return false;
    return true;
  });

  const currentQuiz =
    visibleQuestions.find((q) => q.id === selectedQuizId) ??
    visibleQuestions[0] ??
    null;

  const currentResult = currentQuiz
    ? answeredResults[currentQuiz.id]
    : undefined;
  const isBookmarked = currentQuiz
    ? bookmarkedIds.includes(currentQuiz.id)
    : false;

  const currentIdx = currentQuiz
    ? visibleQuestions.findIndex((q) => q.id === currentQuiz.id)
    : -1;
  const nextQuiz =
    currentIdx >= 0 && visibleQuestions.length > 1
      ? visibleQuestions[(currentIdx + 1) % visibleQuestions.length]
      : null;

  const pointsToGold = Math.max(0, goldThreshold - totalEarnedPoints);
  const goldProgressPct = Math.min(
    100,
    Math.round((totalEarnedPoints / goldThreshold) * 100)
  );
  const challengePct = Math.min(
    100,
    Math.round((correctTotal / challengeGoal) * 100)
  );
  const streakMod = streak % 5 === 0 && streak > 0 ? 5 : streak % 5;

  return (
    <div className="space-y-4">
      {/* クイック操作：会員証バーコード即時表示 */}
      <button
        type="button"
        onClick={onOpenBarcodeModal}
        className="flex w-full items-center justify-between rounded-xl border border-[#1E3A8A] bg-[#EFF6FF] px-4 py-3 text-left transition-colors hover:bg-[#DBEAFE]"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1E3A8A] text-[#FFFFFF]">
            <Barcode className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <div>
            <div className="text-sm font-bold text-[#1E3A8A]">
              会員証バーコードを表示
            </div>
            <div className="text-xs text-[#334155]">
              受付での提示・雨の日チェックインはこちら
            </div>
          </div>
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 text-[#1E3A8A]" strokeWidth={2} />
      </button>

      {/* 館内QRクイズ擬似体験バナー（デモ用） */}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <QrCode className="h-4 w-4 text-[#1E3A8A]" strokeWidth={1.75} />
            <span className="text-xs font-bold text-[#0F172A]">
              館内展示連動クイズ
            </span>
          </div>
          {qrUnlocked ? (
            <span className="inline-flex items-center gap-1 rounded border border-[#A7F3D0] bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-bold text-[#047857]">
              <CheckCircle2 className="h-3 w-3" strokeWidth={1.75} />
              解放中
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-bold text-[#334155]">
              <Lock className="h-3 w-3 text-[#B45309]" strokeWidth={1.75} />
              2問ロック中
            </span>
          )}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[#334155]">
          展示パネルのQRコードを読み取ると、特別クイズ（+20pt）に挑戦できます。
        </p>
        <button
          type="button"
          onClick={onOpenQrScanner}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[#1E3A8A] bg-[#FFFFFF] py-2 text-xs font-bold text-[#1E3A8A] transition-colors hover:bg-[#EFF6FF]"
        >
          <Camera className="h-4 w-4" strokeWidth={1.75} />
          <span>館内展示QRスキャン</span>
          <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[10px] font-bold text-[#334155]">
            DEMO
          </span>
        </button>
      </div>

      {/* フィルター機能 */}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
            <Compass className="h-4 w-4 text-[#1E3A8A]" strokeWidth={1.75} />
            <span>クイズをさがす</span>
          </h2>
          <button
            type="button"
            onClick={onToggleBookmarkOnly}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
              bookmarkOnly
                ? 'border-[#D97706] bg-[#FFFBEB] text-[#B45309]'
                : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:bg-[#E2E8F0]/50'
            }`}
          >
            <Star
              className={`h-3.5 w-3.5 ${
                bookmarkOnly
                  ? 'fill-[#D97706] text-[#D97706]'
                  : 'text-[#64748B]'
              }`}
              strokeWidth={1.75}
            />
            <span>保存のみ（{bookmarkedIds.length}）</span>
          </button>
        </div>

        {/* 学年・単元フィルター */}
        <div className="mt-3 space-y-2.5">
          <div>
            <div className="mb-1.5 text-[11px] font-bold text-[#64748B]">
              学年・理科単元
            </div>
            <div className="flex flex-wrap gap-1.5">
              {GRADE_OPTIONS.map((grade) => {
                const active = gradeFilter === grade;
                return (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => onChangeGradeFilter(grade)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                      active
                        ? 'border-[#1E3A8A] bg-[#1E3A8A] text-[#FFFFFF]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#1E3A8A]/50'
                    }`}
                  >
                    {grade}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ジャンルフィルター */}
          <div>
            <div className="mb-1.5 text-[11px] font-bold text-[#64748B]">
              ジャンル
            </div>
            <div className="flex flex-wrap gap-1.5">
              {GENRE_OPTIONS.map((genre) => {
                const active = genreFilter === genre;
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => onChangeGenreFilter(genre)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                      active
                        ? 'border-[#1E3A8A] bg-[#1E3A8A] text-[#FFFFFF]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#1E3A8A]/50'
                    }`}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 問題リスト */}
        {visibleQuestions.length > 0 && (
          <div className="mt-3.5 border-t border-[#F1F5F9] pt-3">
            <div className="mb-2 text-[11px] font-bold text-[#64748B]">
              問題リスト（{visibleQuestions.length}問）
            </div>
            <div className="flex flex-wrap gap-1.5">
              {visibleQuestions.map((q, index) => {
                const isCurrent = currentQuiz?.id === q.id;
                const result = answeredResults[q.id];
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => onSelectQuizId(q.id)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                      isCurrent
                        ? 'border-[#1E3A8A] bg-[#EFF6FF] text-[#1E3A8A]'
                        : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#334155] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <span>Q{index + 1}</span>
                    {q.isQrSpecial && (
                      <span className="rounded bg-[#FFFBEB] px-1 text-[10px] font-bold text-[#B45309]">
                        QR
                      </span>
                    )}
                    {result?.isCorrect && (
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#047857]"
                        strokeWidth={1.75}
                      />
                    )}
                    {result && !result.isCorrect && (
                      <XCircle
                        className="h-3.5 w-3.5 text-[#DC2626]"
                        strokeWidth={1.75}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* クイズ出題カード */}
      {currentQuiz ? (
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-bold text-[#334155]">
                {currentQuiz.grade}
              </span>
              <span className="rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-bold text-[#1E3A8A]">
                {currentQuiz.genre}
              </span>
              <span className="rounded border border-[#A7F3D0] bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-bold text-[#047857]">
                +{currentQuiz.points} pt
              </span>
            </div>

            <button
              type="button"
              onClick={() => onToggleBookmark(currentQuiz.id)}
              aria-label={isBookmarked ? 'ブックマーク解除' : 'ブックマークする'}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                isBookmarked
                  ? 'border-[#D97706] bg-[#FFFBEB] text-[#B45309]'
                  : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#334155] hover:bg-[#F8FAFC]'
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${
                  isBookmarked
                    ? 'fill-[#D97706] text-[#D97706]'
                    : 'text-[#64748B]'
                }`}
                strokeWidth={1.75}
              />
              <span>{isBookmarked ? '保存済' : '保存'}</span>
            </button>
          </div>

          <h3 className="mt-4 text-base font-bold leading-[1.6] text-[#0F172A]">
            {currentQuiz.question}
          </h3>

          {/* 4択の選択肢ボタン（スマホ向け1カラム） */}
          <div className="mt-4 space-y-2.5">
            {currentQuiz.options.map((option, idx) => {
              const labels = ['A', 'B', 'C', 'D'];
              const isAnswered = Boolean(currentResult);
              const isSelected = currentResult?.selectedIndex === idx;
              const isCorrectOption = currentQuiz.correctIndex === idx;

              let buttonStyle =
                'border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] hover:border-[#1E3A8A] hover:bg-[#F8FAFC]';

              if (isAnswered) {
                if (isCorrectOption) {
                  buttonStyle =
                    'border-[#047857] bg-[#ECFDF5] text-[#0F172A]';
                } else if (isSelected && !isCorrectOption) {
                  buttonStyle =
                    'border-[#DC2626] bg-[#FEF2F2] text-[#0F172A]';
                } else {
                  buttonStyle =
                    'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] opacity-70';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => onAnswerQuiz(currentQuiz, idx)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-bold transition-colors ${buttonStyle}`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      isAnswered && isCorrectOption
                        ? 'bg-[#047857] text-[#FFFFFF]'
                        : isAnswered && isSelected && !isCorrectOption
                          ? 'bg-[#DC2626] text-[#FFFFFF]'
                          : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#1E3A8A]'
                    }`}
                  >
                    {labels[idx]}
                  </span>
                  <span className="flex-1 leading-snug">{option}</span>
                  {isAnswered && isCorrectOption && (
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-[#047857]"
                      strokeWidth={2}
                    />
                  )}
                  {isAnswered && isSelected && !isCorrectOption && (
                    <XCircle
                      className="h-5 w-5 shrink-0 text-[#DC2626]"
                      strokeWidth={2}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* 解答後の解説＆O2O展示誘導エリア */}
          {currentResult && (
            <div className="mt-5 space-y-3 border-t border-[#E2E8F0] pt-4">
              <div
                className={`rounded-xl border p-4 ${
                  currentResult.isCorrect
                    ? 'border-[#A7F3D0] bg-[#ECFDF5]'
                    : 'border-[#FECACA] bg-[#FEF2F2]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-sm font-bold ${
                      currentResult.isCorrect
                        ? 'text-[#047857]'
                        : 'text-[#DC2626]'
                    }`}
                  >
                    {currentResult.isCorrect
                      ? `正解（+${currentQuiz.points} pt 獲得）`
                      : '不正解・解説を確認しましょう'}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded border border-[#E2E8F0] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-bold text-[#B45309]">
                    <Flame className="h-3.5 w-3.5" strokeWidth={1.75} />
                    連続 {streak}問
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-[1.7] text-[#0F172A]">
                  {currentQuiz.explanation}
                </p>

                {currentQuiz.glossaryNote && (
                  <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-3 text-xs leading-relaxed text-[#334155]">
                    <Lightbulb
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <strong className="text-[#0F172A]">用語メモ：</strong>
                      {currentQuiz.glossaryNote}
                    </div>
                  </div>
                )}
              </div>

              {/* 館内展示エリア案内 */}
              <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1E3A8A]">
                  <Telescope className="h-4 w-4" strokeWidth={1.75} />
                  <span>関連する館内展示：{currentQuiz.exhibitArea}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#0F172A]">
                  {currentQuiz.exhibitTip}
                </p>
              </div>

              {nextQuiz && (
                <button
                  type="button"
                  onClick={() => onSelectQuizId(nextQuiz.id)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] py-3 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#1E40AF]"
                >
                  <span>次のクイズへすすむ</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center text-sm font-bold text-[#334155]">
          条件に一致するクイズがありません。フィルターを変更してください。
        </div>
      )}

      {/* 初回特典バナー */}
      {firstInstallCoupon && (
        <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
          <div className="text-xs font-bold text-[#B45309]">
            初回登録特典クーポン保有中
          </div>
          <h3 className="mt-1 text-sm font-bold text-[#0F172A]">
            {firstInstallCoupon.title}
          </h3>
          <button
            type="button"
            onClick={() => onOpenCoupon(firstInstallCoupon)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[#D97706] bg-[#FFFFFF] py-2 text-xs font-bold text-[#B45309] transition-colors hover:bg-[#FEF3C7]"
          >
            <Ticket className="h-4 w-4" strokeWidth={1.75} />
            <span>
              {firstInstallCoupon.isUsed
                ? 'クーポン提示（使用済み）'
                : '入館割引クーポンを提示する'}
            </span>
          </button>
        </div>
      )}

      {/* 目標達成プログレス（累計獲得ポイント基準） */}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
        <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
          <Award className="h-4 w-4 text-[#B45309]" strokeWidth={1.75} />
          <span>目標達成プログレス</span>
        </h3>

        <div className="mt-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#0F172A]">
              {rank === 'ゴールド' ? (
                <span className="text-[#B45309]">ゴールドランク達成</span>
              ) : (
                <>
                  ゴールドまであと{' '}
                  <span className="text-[#B45309]">{pointsToGold} pt</span>
                </>
              )}
            </span>
            <span className="text-[#334155] tabular-nums">
              累計 {totalEarnedPoints} / {goldThreshold} pt
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
            <div
              className="h-full rounded-full bg-[#D97706] transition-all duration-500"
              style={{ width: `${goldProgressPct}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-[#64748B]">
            ※クーポンでポイントを消費しても累計獲得ポイントは減りません。
          </p>
        </div>

        <div className="mt-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#0F172A]">100問正解チャレンジ</span>
            <span className="text-[#1E3A8A] tabular-nums">
              {correctTotal} / {challengeGoal} 問
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
            <div
              className="h-full rounded-full bg-[#1E3A8A] transition-all duration-500"
              style={{ width: `${challengePct}%` }}
            />
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-xs">
          <span className="font-bold text-[#0F172A]">
            連続正解ボーナス（5問ごとに+10pt）
          </span>
          <span className="font-bold text-[#B45309] tabular-nums">
            {streakMod} / 5
          </span>
        </div>
      </div>

      {/* 館内 正解数ランキング */}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
            <Trophy className="h-4 w-4 text-[#B45309]" strokeWidth={1.75} />
            <span>館内 正解数ランキング</span>
          </h3>
          <span className="text-xs font-medium text-[#64748B]">今月のTOP5</span>
        </div>

        <ul className="mt-3 space-y-2">
          {ranking.map((user, idx) => {
            const place = idx + 1;
            return (
              <li
                key={user.id}
                className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                  user.isMe
                    ? 'border-[#1E3A8A] bg-[#EFF6FF]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded border border-[#E2E8F0] bg-[#FFFFFF] text-xs font-bold text-[#0F172A]">
                    {place}
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                      <span>{user.name}</span>
                      {user.isMe && (
                        <span className="rounded bg-[#1E3A8A] px-1.5 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                          あなた
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#64748B]">{user.grade}</div>
                  </div>
                </div>
                <div className="text-xs font-bold text-[#1E3A8A] tabular-nums">
                  {user.correctCount} 問
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
