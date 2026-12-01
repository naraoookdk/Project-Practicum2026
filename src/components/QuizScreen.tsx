import React from 'react';
import {
  ArrowRight,
  Award,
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
  firstInstallCoupon: Coupon | undefined;
  onOpenCoupon: (coupon: Coupon) => void;
  points: number;
  goldThreshold: number;
  rank: Rank;
  streak: number;
  correctTotal: number;
  challengeGoal: number;
  ranking: RankingUser[];
}

const GRADE_OPTIONS: GradeFilter[] = [
  'すべて',
  '小学4年（月と星）',
  '小学6年（月と太陽）',
  '中学3年（地球と宇宙）',
];

const GENRE_OPTIONS: GenreFilter[] = [
  'すべて',
  '宇宙',
  '星座',
  '科学',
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
  firstInstallCoupon,
  onOpenCoupon,
  points,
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

  const pointsToGold = Math.max(0, goldThreshold - points);
  const goldProgressPct = Math.min(
    100,
    Math.round((points / goldThreshold) * 100)
  );
  const challengePct = Math.min(
    100,
    Math.round((correctTotal / challengeGoal) * 100)
  );
  const streakMod = streak % 5 === 0 && streak > 0 ? 5 : streak % 5;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* 左2/3：メインエリア（クイズ機能） */}
      <section className="space-y-6 lg:col-span-8">
        {/* 館内QRクイズ擬似体験バナー（デモ用） */}
        <div className="rounded-xl border border-[#2A3441] bg-[#161F30] p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#2A3441] bg-[#0D131F] text-[#38BDF8]">
                <QrCode className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-[#2A3441] bg-[#0D131F] px-2 py-0.5 text-[11px] font-bold text-[#F1F5F9]">
                    DEMO
                  </span>
                  <span className="text-xs font-bold text-[#94A3B8]">
                    館内展示連動コンテンツ
                  </span>
                  {qrUnlocked ? (
                    <span className="inline-flex items-center gap-1 rounded border border-[#10B981]/40 bg-[#10B981]/10 px-2 py-0.5 text-xs font-bold text-[#10B981]">
                      <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                      館内限定クイズ解放中
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded border border-[#2A3441] bg-[#0D131F] px-2 py-0.5 text-xs font-bold text-[#94A3B8]">
                      <Lock className="h-3 w-3 text-[#F59E0B]" strokeWidth={1.75} />
                      特別クイズ2問がロック中
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#F1F5F9]">
                  遊学館の展示パネルにあるQRコードを読み取ることで、特別クイズ（+20pt・限定バッジ）に挑戦できます。
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenQrScanner}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#38BDF8] bg-[#0D131F] px-4 py-2.5 text-sm font-bold text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/10"
            >
              <Camera className="h-4 w-4" strokeWidth={1.75} />
              <span>館内展示QRスキャン</span>
              <span className="rounded bg-[#2A3441] px-1.5 py-0.5 text-[10px] font-bold text-[#F1F5F9]">
                DEMO
              </span>
            </button>
          </div>
        </div>

        {/* 上部フィルター機能 */}
        <div className="rounded-xl border border-[#2A3441] bg-[#161F30] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#F1F5F9]">
              <Compass className="h-5 w-5 text-[#38BDF8]" strokeWidth={1.75} />
              <span>クイズをさがす・しぼりこむ</span>
            </h2>
            <button
              type="button"
              onClick={onToggleBookmarkOnly}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-bold transition-colors ${
                bookmarkOnly
                  ? 'border-[#D97706] bg-[#D97706]/15 text-[#F59E0B]'
                  : 'border-[#2A3441] bg-[#0D131F] text-[#94A3B8] hover:border-[#38BDF8] hover:text-[#F1F5F9]'
              }`}
            >
              <Star
                className={`h-4 w-4 ${
                  bookmarkOnly
                    ? 'fill-[#F59E0B] text-[#F59E0B]'
                    : 'text-[#94A3B8]'
                }`}
                strokeWidth={1.75}
              />
              <span>ブックマークのみ表示（{bookmarkedIds.length}）</span>
            </button>
          </div>

          {/* 学年フィルター */}
          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-24 shrink-0 text-xs font-bold text-[#94A3B8]">
                学年・単元：
              </span>
              <div className="flex flex-wrap gap-2">
                {GRADE_OPTIONS.map((grade) => {
                  const active = gradeFilter === grade;
                  return (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => onChangeGradeFilter(grade)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                        active
                          ? 'border-[#38BDF8] bg-[#38BDF8] text-[#0D131F]'
                          : 'border-[#2A3441] bg-[#0D131F] text-[#94A3B8] hover:border-[#38BDF8]/60 hover:text-[#F1F5F9]'
                      }`}
                    >
                      {grade}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ジャンルフィルター */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-24 shrink-0 text-xs font-bold text-[#94A3B8]">
                ジャンル：
              </span>
              <div className="flex flex-wrap gap-2">
                {GENRE_OPTIONS.map((genre) => {
                  const active = genreFilter === genre;
                  return (
                    <button
                      key={genre}
                      type="button"
                      onClick={() => onChangeGenreFilter(genre)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                        active
                          ? 'border-[#38BDF8] bg-[#38BDF8] text-[#0D131F]'
                          : 'border-[#2A3441] bg-[#0D131F] text-[#94A3B8] hover:border-[#38BDF8]/60 hover:text-[#F1F5F9]'
                      }`}
                    >
                      {genre}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* クイズ切り替えチップ一覧 */}
          {visibleQuestions.length > 0 && (
            <div className="mt-5 border-t border-[#2A3441] pt-4">
              <div className="mb-2.5 text-xs font-bold text-[#94A3B8]">
                問題リスト（{visibleQuestions.length}問）
              </div>
              <div className="flex flex-wrap gap-2">
                {visibleQuestions.map((q, index) => {
                  const isCurrent = currentQuiz?.id === q.id;
                  const result = answeredResults[q.id];
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => onSelectQuizId(q.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                        isCurrent
                          ? 'border-[#38BDF8] bg-[#0D131F] text-[#38BDF8]'
                          : 'border-[#2A3441] bg-[#0D131F] text-[#94A3B8] hover:border-[#38BDF8]/60 hover:text-[#F1F5F9]'
                      }`}
                    >
                      <span>Q{index + 1}</span>
                      {q.isQrSpecial && (
                        <span className="rounded bg-[#D97706]/20 px-1.5 py-0.5 text-[10px] font-bold text-[#F59E0B]">
                          QR限定
                        </span>
                      )}
                      {q.genre === 'イベント限定' && (
                        <span className="rounded bg-[#38BDF8]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#38BDF8]">
                          イベント
                        </span>
                      )}
                      {result?.isCorrect && (
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-[#10B981]"
                          strokeWidth={1.75}
                        />
                      )}
                      {result && !result.isCorrect && (
                        <XCircle
                          className="h-3.5 w-3.5 text-[#EF4444]"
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
          <div className="rounded-xl border border-[#2A3441] bg-[#161F30] p-6">
            {/* メタ情報ヘッダー */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {currentQuiz.isQrSpecial && (
                  <span className="inline-flex items-center gap-1 rounded border border-[#D97706] bg-[#D97706]/15 px-2.5 py-1 text-xs font-bold text-[#F59E0B]">
                    <QrCode className="h-3.5 w-3.5" strokeWidth={1.75} />
                    館内QR限定
                  </span>
                )}
                <span className="rounded border border-[#2A3441] bg-[#0D131F] px-2.5 py-1 text-xs font-bold text-[#F1F5F9]">
                  {currentQuiz.grade}
                </span>
                <span className="rounded border border-[#2A3441] bg-[#0D131F] px-2.5 py-1 text-xs font-bold text-[#38BDF8]">
                  {currentQuiz.genre}
                </span>
                <span className="inline-flex items-center gap-1 rounded border border-[#2A3441] bg-[#0D131F] px-2.5 py-1 text-xs font-bold text-[#94A3B8]">
                  <span>難易度</span>
                  <span className="inline-flex items-center gap-0.5">
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-3.5 w-3.5 ${
                          idx < currentQuiz.difficulty
                            ? 'fill-[#F59E0B] text-[#F59E0B]'
                            : 'text-[#2A3441]'
                        }`}
                        strokeWidth={1.75}
                      />
                    ))}
                  </span>
                </span>
                <span className="rounded border border-[#10B981]/40 bg-[#10B981]/10 px-2.5 py-1 text-xs font-bold text-[#10B981]">
                  正解で +{currentQuiz.points} pt
                </span>
              </div>

              {/* ブックマークボタン */}
              <button
                type="button"
                onClick={() => onToggleBookmark(currentQuiz.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-bold transition-colors ${
                  isBookmarked
                    ? 'border-[#D97706] bg-[#D97706]/15 text-[#F59E0B]'
                    : 'border-[#2A3441] bg-[#0D131F] text-[#94A3B8] hover:border-[#38BDF8] hover:text-[#F1F5F9]'
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${
                    isBookmarked
                      ? 'fill-[#F59E0B] text-[#F59E0B]'
                      : 'text-[#94A3B8]'
                  }`}
                  strokeWidth={1.75}
                />
                <span>{isBookmarked ? '保存済み' : 'ブックマーク'}</span>
              </button>
            </div>

            {/* 問題文 */}
            <h3 className="mt-6 text-xl leading-[1.6] font-bold text-[#F1F5F9] sm:text-2xl">
              {currentQuiz.question}
            </h3>

            {/* 4択の選択肢ボタン */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {currentQuiz.options.map((option, idx) => {
                const labels = ['A', 'B', 'C', 'D'];
                const isAnswered = Boolean(currentResult);
                const isSelected = currentResult?.selectedIndex === idx;
                const isCorrectOption = currentQuiz.correctIndex === idx;

                let buttonStyle =
                  'border-[#2A3441] bg-[#0D131F] text-[#F1F5F9] hover:border-[#38BDF8] hover:bg-[#161F30]';

                if (isAnswered) {
                  if (isCorrectOption) {
                    buttonStyle =
                      'border-[#10B981] bg-[#10B981]/15 text-[#F1F5F9]';
                  } else if (isSelected && !isCorrectOption) {
                    buttonStyle =
                      'border-[#EF4444] bg-[#EF4444]/15 text-[#F1F5F9]';
                  } else {
                    buttonStyle =
                      'border-[#2A3441] bg-[#0D131F]/60 text-[#94A3B8] opacity-60';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => onAnswerQuiz(currentQuiz, idx)}
                    className={`flex items-center gap-3.5 rounded-xl border px-5 py-4 text-left text-base font-bold transition-colors ${buttonStyle}`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                        isAnswered && isCorrectOption
                          ? 'bg-[#10B981] text-[#0D131F]'
                          : isAnswered && isSelected && !isCorrectOption
                            ? 'bg-[#EF4444] text-[#F1F5F9]'
                            : 'border border-[#2A3441] bg-[#161F30] text-[#38BDF8]'
                      }`}
                    >
                      {labels[idx]}
                    </span>
                    <span className="flex-1 leading-snug">{option}</span>
                    {isAnswered && isCorrectOption && (
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-[#10B981]"
                        strokeWidth={2}
                      />
                    )}
                    {isAnswered && isSelected && !isCorrectOption && (
                      <XCircle
                        className="h-5 w-5 shrink-0 text-[#EF4444]"
                        strokeWidth={2}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* 解答後の解説＆O2O展示誘導エリア */}
            {currentResult && (
              <div className="mt-6 space-y-4 border-t border-[#2A3441] pt-6">
                {/* 判定＆解説ボックス */}
                <div
                  className={`rounded-xl border p-6 ${
                    currentResult.isCorrect
                      ? 'border-[#10B981]/60 bg-[#10B981]/10'
                      : 'border-[#EF4444]/60 bg-[#EF4444]/10'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {currentResult.isCorrect ? (
                        <CheckCircle2
                          className="h-6 w-6 text-[#10B981]"
                          strokeWidth={2}
                        />
                      ) : (
                        <XCircle
                          className="h-6 w-6 text-[#EF4444]"
                          strokeWidth={2}
                        />
                      )}
                      <span
                        className={`text-lg font-bold ${
                          currentResult.isCorrect
                            ? 'text-[#10B981]'
                            : 'text-[#EF4444]'
                        }`}
                      >
                        {currentResult.isCorrect
                          ? `正解（+${currentQuiz.points} pt 獲得）`
                          : '不正解・解説を確認しましょう'}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 rounded border border-[#2A3441] bg-[#0D131F] px-3 py-1 text-xs font-bold text-[#F59E0B]">
                      <Flame className="h-4 w-4" strokeWidth={1.75} />
                      <span>連続正解：{streak} 問中</span>
                    </div>
                  </div>

                  <p className="mt-3 text-base leading-[1.7] text-[#F1F5F9]">
                    {currentQuiz.explanation}
                  </p>

                  {currentQuiz.glossaryNote && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#2A3441] bg-[#0D131F] px-4 py-3 text-sm text-[#94A3B8]">
                      <Lightbulb
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                        strokeWidth={1.75}
                      />
                      <div>
                        <span className="font-bold text-[#F1F5F9]">
                          用語メモ：
                        </span>
                        {currentQuiz.glossaryNote}
                      </div>
                    </div>
                  )}
                </div>

                {/* 館内展示エリア誘導ボックス */}
                <div className="rounded-xl border border-[#38BDF8]/50 bg-[#0D131F] p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#2A3441] bg-[#161F30] text-[#38BDF8]">
                      <Telescope className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-sm font-bold text-[#38BDF8]">
                          関連する館内展示案内
                        </span>
                        <span className="rounded border border-[#2A3441] bg-[#161F30] px-2.5 py-0.5 text-xs font-bold text-[#F1F5F9]">
                          場所：{currentQuiz.exhibitArea}
                        </span>
                      </div>
                      <p className="mt-1.5 text-base font-medium text-[#F1F5F9]">
                        {currentQuiz.exhibitTip}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 次の問題ボタン */}
                {nextQuiz && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => onSelectQuizId(nextQuiz.id)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-6 py-3 text-base font-bold text-[#0D131F] transition-colors hover:bg-[#0EA5E9]"
                    >
                      <span>次のクイズへすすむ</span>
                      <ArrowRight className="h-5 w-5" strokeWidth={2} />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-xl border border-[#2A3441] bg-[#161F30] p-10 text-center">
            <p className="text-base font-bold text-[#94A3B8]">
              条件に一致するクイズがありません。フィルター条件を変更してください。
            </p>
          </div>
        )}
      </section>

      {/* 右1/3：サイドバー（モチベーション・集客導線） */}
      <aside className="space-y-6 lg:col-span-4">
        {/* 初回特典バナー */}
        {firstInstallCoupon && (
          <div className="rounded-xl border border-[#D97706]/60 bg-[#161F30] p-6">
            <div className="text-xs font-bold text-[#F59E0B]">
              初回利用特典クーポン保有中
            </div>
            <h3 className="mt-1.5 text-lg font-bold text-[#F1F5F9]">
              {firstInstallCoupon.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
              保護者の方も一緒にお得に入館できます。受付でバーコードを提示してください。
            </p>
            <button
              type="button"
              onClick={() => onOpenCoupon(firstInstallCoupon)}
              className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-bold transition-colors ${
                firstInstallCoupon.isUsed
                  ? 'border-[#2A3441] bg-[#0D131F] text-[#94A3B8] hover:border-[#38BDF8]'
                  : 'border-[#D97706] bg-[#D97706]/15 text-[#F59E0B] hover:bg-[#D97706]/25'
              }`}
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

        {/* 目標達成プログレス */}
        <div className="rounded-xl border border-[#2A3441] bg-[#161F30] p-6">
          <h3 className="flex items-center gap-2 text-base font-bold text-[#F1F5F9]">
            <Award className="h-5 w-5 text-[#F59E0B]" strokeWidth={1.75} />
            <span>目標達成プログレス</span>
          </h3>

          {/* ランク昇格プログレス */}
          <div className="mt-4 rounded-xl border border-[#2A3441] bg-[#0D131F] p-4">
            <div className="flex items-center justify-between text-sm font-bold">
              <span className="text-[#F1F5F9]">
                {rank === 'ゴールド' ? (
                  <span className="text-[#F59E0B]">ゴールドランク達成</span>
                ) : (
                  <>
                    ゴールドまであと{' '}
                    <span className="text-base font-bold text-[#F59E0B]">
                      {pointsToGold} pt
                    </span>
                  </>
                )}
              </span>
              <span className="text-xs font-bold text-[#94A3B8] tabular-nums">
                {points} / {goldThreshold} pt
              </span>
            </div>
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#161F30]">
              <div
                className="h-full rounded-full bg-[#F59E0B] transition-all duration-500"
                style={{ width: `${goldProgressPct}%` }}
              />
            </div>
          </div>

          {/* 100問正解チャレンジ */}
          <div className="mt-3 rounded-xl border border-[#2A3441] bg-[#0D131F] p-4">
            <div className="flex items-center justify-between text-sm font-bold">
              <span className="text-[#F1F5F9]">100問正解チャレンジ</span>
              <span className="text-sm font-bold text-[#38BDF8] tabular-nums">
                {correctTotal} / {challengeGoal} 問
              </span>
            </div>
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#161F30]">
              <div
                className="h-full rounded-full bg-[#38BDF8] transition-all duration-500"
                style={{ width: `${challengePct}%` }}
              />
            </div>
          </div>

          {/* 連続正解ボーナス状況 */}
          <div className="mt-3 flex items-center justify-between rounded-xl border border-[#2A3441] bg-[#0D131F] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Flame className="h-4 w-4 text-[#F59E0B]" strokeWidth={1.75} />
              <div className="text-xs font-bold text-[#F1F5F9]">
                <div>現在 {streak} 問連続正解中</div>
                <div className="text-[11px] font-normal text-[#94A3B8]">
                  5問連続ごとにボーナス +10 pt
                </div>
              </div>
            </div>
            <span className="rounded border border-[#2A3441] bg-[#161F30] px-2.5 py-1 text-xs font-bold text-[#F59E0B] tabular-nums">
              {streakMod} / 5
            </span>
          </div>
        </div>

        {/* 正解数ランキング */}
        <div className="rounded-xl border border-[#2A3441] bg-[#161F30] p-6">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-base font-bold text-[#F1F5F9]">
              <Trophy className="h-5 w-5 text-[#F59E0B]" strokeWidth={1.75} />
              <span>館内 正解数ランキング</span>
            </h3>
            <span className="text-xs font-medium text-[#94A3B8]">今月のTOP5</span>
          </div>

          <ul className="mt-4 space-y-2.5">
            {ranking.map((user, idx) => {
              const place = idx + 1;
              const badgeColor =
                place === 1
                  ? 'border-[#D97706] bg-[#D97706]/15 text-[#F59E0B]'
                  : place === 2
                    ? 'border-[#94A3B8]/50 bg-[#94A3B8]/15 text-[#F1F5F9]'
                    : place === 3
                      ? 'border-[#D97706]/40 bg-[#D97706]/10 text-[#F59E0B]'
                      : 'border-[#2A3441] bg-[#161F30] text-[#94A3B8]';

              return (
                <li
                  key={user.id}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${
                    user.isMe
                      ? 'border-[#38BDF8] bg-[#0D131F]'
                      : 'border-[#2A3441] bg-[#0D131F]/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded border text-xs font-bold ${badgeColor}`}
                    >
                      {place}
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-bold text-[#F1F5F9]">
                        <span>{user.name}</span>
                        {user.isMe && (
                          <span className="rounded bg-[#38BDF8] px-1.5 py-0.5 text-[10px] font-bold text-[#0D131F]">
                            あなた
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#94A3B8]">
                        {user.grade}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-[#38BDF8] tabular-nums">
                    {user.correctCount} 問
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    </div>
  );
};
