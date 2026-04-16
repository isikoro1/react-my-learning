import { startTransition, useState, type CSSProperties } from "react";
import { reactQuizQuestions } from "./data/reactQuiz";

type Answers = Record<number, string>;
type Revealed = Record<number, boolean>;

function getChoiceLabel(questionId: number, choiceId: string | undefined) {
  const question = reactQuizQuestions.find((item) => item.id === questionId);
  return question?.choices.find((choice) => choice.id === choiceId)?.label ?? "未回答";
}

function getScoreTone(score: number, total: number) {
  const ratio = score / total;

  if (ratio >= 0.8) {
    return {
      badge: "Excellent",
      message: "基礎だけでなく、Reactらしい考え方もかなり定着しています。",
    };
  }

  if (ratio >= 0.5) {
    return {
      badge: "Solid",
      message: "土台はできています。説明を読み返すと理解が一段深まります。",
    };
  }

  return {
    badge: "Warm Up",
    message: "点数より反復が大事な段階です。まずは state と props を確実に押さえましょう。",
  };
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [revealed, setRevealed] = useState<Revealed>({});
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);

  const totalQuestions = reactQuizQuestions.length;
  const currentQuestion = reactQuizQuestions[currentIndex];
  const selectedChoiceId = answers[currentQuestion.id];
  const isCurrentRevealed = revealed[currentQuestion.id] ?? false;
  const selectedChoice = currentQuestion.choices.find(
    (choice) => choice.id === selectedChoiceId,
  );
  const reviewedCount = Object.values(revealed).filter(Boolean).length;
  const score = reactQuizQuestions.filter((question) => {
    const answerId = answers[question.id];
    return question.choices.some(
      (choice) => choice.id === answerId && choice.isCorrect,
    );
  }).length;
  const progress = (reviewedCount / totalQuestions) * 100;
  const scoreTone = getScoreTone(score, totalQuestions);

  function handleSelectChoice(choiceId: string) {
    if (isCurrentRevealed) {
      return;
    }

    setAnswers((current) => ({
      ...current,
      [currentQuestion.id]: choiceId,
    }));
  }

  function handleRevealAnswer() {
    if (!selectedChoiceId) {
      return;
    }

    setRevealed((current) => ({
      ...current,
      [currentQuestion.id]: true,
    }));
  }

  function moveToQuestion(index: number) {
    startTransition(() => {
      setCurrentIndex(index);
      setIsSummaryOpen(false);
    });
  }

  function handleNextQuestion() {
    if (currentIndex === totalQuestions - 1) {
      setIsSummaryOpen(true);
      return;
    }

    moveToQuestion(currentIndex + 1);
  }

  function handleRestart() {
    setAnswers({});
    setRevealed({});
    setCurrentIndex(0);
    setIsSummaryOpen(false);
  }

  return (
    <main className="quiz-app">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">React Learning Quiz</p>
          <h1>手を動かす前に、React の考え方を短い問題で固める。</h1>
          <p className="hero-copy">
            state、props、イベント処理、`useEffect`
            までを一問ずつ確認できる学習用クイズです。
            答え合わせのたびに理由も読めるので、暗記で終わりません。
          </p>
        </div>

        <div className="hero-stack">
          <article className="hero-card standout">
            <span>Progress</span>
            <strong>{reviewedCount}</strong>
            <small>{totalQuestions}問中レビュー済み</small>
          </article>

          <article className="hero-card">
            <span>Score</span>
            <strong>
              {score} / {totalQuestions}
            </strong>
            <small>{scoreTone.badge}</small>
          </article>
        </div>
      </section>

      {isSummaryOpen ? (
        <section className="summary-layout">
          <article className="summary-card">
            <div className="summary-heading">
              <p className="eyebrow">Result</p>
              <h2>{scoreTone.badge}</h2>
              <p>{scoreTone.message}</p>
            </div>

            <div className="summary-score-ring">
              <strong>{Math.round((score / totalQuestions) * 100)}%</strong>
              <span>correct</span>
            </div>

            <div className="summary-actions">
              <button className="primary-button" onClick={handleRestart}>
                もう一度チャレンジ
              </button>
              <button
                className="secondary-button"
                onClick={() => moveToQuestion(0)}
              >
                問題一覧に戻る
              </button>
            </div>
          </article>

          <article className="panel">
            <div className="panel-heading">
              <h2>復習メモ</h2>
              <p>自分の回答と正解を並べて見直せます。</p>
            </div>

            <div className="review-list">
              {reactQuizQuestions.map((question, index) => {
                const userAnswer = answers[question.id];
                const correctChoice = question.choices.find(
                  (choice) => choice.isCorrect,
                );
                const isCorrect = correctChoice?.id === userAnswer;

                return (
                  <button
                    key={question.id}
                    className={`review-card ${isCorrect ? "is-correct" : "is-incorrect"}`}
                    onClick={() => moveToQuestion(index)}
                  >
                    <div className="review-card-top">
                      <span>
                        Q{index + 1} · {question.concept}
                      </span>
                      <strong>{isCorrect ? "Correct" : "Review"}</strong>
                    </div>
                    <p>{question.prompt}</p>
                    <small>
                      あなた: {getChoiceLabel(question.id, userAnswer)} / 正解:{" "}
                      {correctChoice?.label}
                    </small>
                  </button>
                );
              })}
            </div>
          </article>
        </section>
      ) : (
        <section className="quiz-layout">
          <article className="panel question-panel">
            <div className="panel-heading">
              <div className="question-meta">
                <span className="pill">Q{currentIndex + 1}</span>
                <span className="pill pill-muted">{currentQuestion.concept}</span>
                <span className="pill pill-muted">
                  {currentQuestion.level}
                </span>
              </div>
              <h2>{currentQuestion.prompt}</h2>
              <p>{currentQuestion.takeaway}</p>
            </div>

            {currentQuestion.snippet ? (
              <pre className="code-block">
                <code>{currentQuestion.snippet}</code>
              </pre>
            ) : null}

            <div className="choices">
              {currentQuestion.choices.map((choice) => {
                const isSelected = selectedChoiceId === choice.id;
                const isCorrect = isCurrentRevealed && choice.isCorrect;
                const isIncorrect =
                  isCurrentRevealed && isSelected && !choice.isCorrect;

                return (
                  <button
                    key={choice.id}
                    className={`choice-card ${isSelected ? "is-selected" : ""} ${isCorrect ? "is-correct" : ""} ${isIncorrect ? "is-incorrect" : ""}`}
                    onClick={() => handleSelectChoice(choice.id)}
                  >
                    <strong>{choice.label}</strong>
                    <span>{choice.detail}</span>
                  </button>
                );
              })}
            </div>

            {isCurrentRevealed && selectedChoice ? (
              <div
                className={`feedback-card ${selectedChoice.isCorrect ? "tone-correct" : "tone-incorrect"}`}
              >
                <strong>
                  {selectedChoice.isCorrect ? "正解です。" : "ここは復習ポイントです。"}
                </strong>
                <p>{currentQuestion.explanation}</p>
              </div>
            ) : null}

            <div className="question-actions">
              <button
                className="secondary-button"
                disabled={currentIndex === 0}
                onClick={() => moveToQuestion(currentIndex - 1)}
              >
                前の問題
              </button>

              {isCurrentRevealed ? (
                <button className="primary-button" onClick={handleNextQuestion}>
                  {currentIndex === totalQuestions - 1
                    ? "結果を見る"
                    : "次の問題へ"}
                </button>
              ) : (
                <button
                  className="primary-button"
                  disabled={!selectedChoiceId}
                  onClick={handleRevealAnswer}
                >
                  回答を確認
                </button>
              )}
            </div>
          </article>

          <aside className="side-column">
            <article className="panel progress-panel">
              <div className="panel-heading">
                <h2>進み具合</h2>
                <p>解説まで読んだ問題だけ進捗に含めます。</p>
              </div>

              <div
                aria-hidden="true"
                className="progress-bar"
                style={{ "--progress": `${progress}%` } as CSSProperties}
              />

              <div className="progress-stats">
                <div>
                  <span>Reviewed</span>
                  <strong>{reviewedCount}</strong>
                </div>
                <div>
                  <span>Current Topic</span>
                  <strong>{currentQuestion.concept}</strong>
                </div>
              </div>
            </article>

            <article className="panel">
              <div className="panel-heading">
                <h2>問題ナビゲーション</h2>
                <p>好きな順番で戻って見直せます。</p>
              </div>

              <div className="question-grid">
                {reactQuizQuestions.map((question, index) => {
                  const answered = revealed[question.id];

                  return (
                    <button
                      key={question.id}
                      className={`question-chip ${index === currentIndex ? "is-current" : ""} ${answered ? "is-answered" : ""}`}
                      onClick={() => moveToQuestion(index)}
                    >
                      <span>Q{index + 1}</span>
                      <strong>{question.concept}</strong>
                    </button>
                  );
                })}
              </div>
            </article>

            <article className="panel insight-panel">
              <div className="panel-heading">
                <h2>この問題の見どころ</h2>
                <p>答えだけでなく、何を判断材料にするかを意識します。</p>
              </div>

              <ul className="insight-list">
                <li>UI は state から組み立てる、が React の基本です。</li>
                <li>副作用と描画ロジックを分けて考えると設計が安定します。</li>
                <li>正解の理由を自分の言葉で説明できるかを目標にします。</li>
              </ul>
            </article>
          </aside>
        </section>
      )}
    </main>
  );
}
