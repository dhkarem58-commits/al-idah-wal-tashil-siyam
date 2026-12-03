import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle2, XCircle, RotateCcw, HelpCircle } from 'lucide-react';
import { QuizQuestion } from '../types/content';

interface UnitQuizProps {
  unitId: string;
  questions: QuizQuestion[];
  completedScore?: number;
  onComplete: (unitId: string, score: number, total: number) => void;
}

export function UnitQuiz({ unitId, questions, completedScore, onComplete }: UnitQuizProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (questions.length === 0) return null;

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;

  const score = questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelect = (questionId: string, optionIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onComplete(unitId, score, questions.length);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section className="rounded-2xl border border-[#1497A6]/15 dark:border-[#38C6D6]/20 bg-white dark:bg-[#112028] overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-[#1497A6]/10 dark:border-[#38C6D6]/15 flex flex-wrap items-center justify-between gap-3 bg-[#F3F7F9]/60 dark:bg-[#182C36]/50">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#1497A6]/10 dark:bg-[#38C6D6]/15 text-[#1497A6] dark:text-[#38C6D6] flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-[#24323D] dark:text-[#EDF4F6]">اختبار مراجعة سريع للباب</h4>
            <p className="text-xs text-[#5E6B76] dark:text-[#9CB4BE]">
              ثبّت فهمك للأحكام والأدلة ({questions.length} {questions.length === 1 ? 'سؤال' : 'أسئلة'})
            </p>
          </div>
        </div>

        {completedScore !== undefined && !submitted && (
          <span className="text-xs font-semibold text-[#1497A6] dark:text-[#4AD7E8]">
            آخر نتيجة مسجلة: {completedScore} / {questions.length}
          </span>
        )}
      </div>

      <div className="p-5 space-y-6">
        {questions.map((q, qIdx) => {
          const chosen = answers[q.id];
          const isCorrect = chosen === q.correctIndex;

          return (
            <div key={q.id} className="space-y-3">
              <p className="text-sm sm:text-base font-bold text-[#24323D] dark:text-[#EDF4F6] flex items-start gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#1497A6]/10 dark:bg-[#38C6D6]/15 text-[#1497A6] dark:text-[#38C6D6] text-xs shrink-0 mt-0.5">
                  {qIdx + 1}
                </span>
                <span>{q.question}</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, oIdx) => {
                  const isSelected = chosen === oIdx;
                  const isAnswer = oIdx === q.correctIndex;

                  let style =
                    'bg-[#F3F7F9] text-[#24323D] border-[#1497A6]/15 hover:border-[#1497A6]/45 dark:bg-[#182C36]/60 dark:text-[#EDF4F6] dark:border-[#38C6D6]/15';

                  if (submitted) {
                    if (isAnswer) {
                      style =
                        'bg-[#E5F6F8] text-[#1497A6] border-[#1497A6] dark:bg-[#1497A6]/40 dark:text-[#4AD7E8] dark:border-[#00A5B8] font-semibold';
                    } else if (isSelected && !isAnswer) {
                      style =
                        'bg-rose-50 text-rose-900 border-rose-400 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-600';
                    } else {
                      style =
                        'bg-[#F3F7F9]/40 text-[#5E6B76] border-[#1497A6]/10 opacity-70 dark:bg-[#182C36]/30 dark:text-[#899E95]';
                    }
                  } else if (isSelected) {
                    style =
                      'bg-[#1497A6] text-white border-[#1497A6] dark:bg-[#38C6D6] dark:text-[#0B161B] dark:border-[#38C6D6] font-semibold';
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSelect(q.id, oIdx)}
                      className={`text-right px-4 py-3 rounded-xl border text-sm transition-all flex items-center justify-between gap-2 ${
                        submitted ? 'cursor-default' : 'cursor-pointer'
                      } ${style}`}
                    >
                      <span>{opt}</span>
                      {submitted && isAnswer && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                      {submitted && isSelected && !isAnswer && <XCircle className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3.5 rounded-xl text-xs sm:text-sm leading-relaxed border ${
                    isCorrect
                      ? 'bg-[#E5F6F8]/70 text-[#1497A6] border-[#1497A6]/20 dark:bg-[#1497A6]/25 dark:text-[#A8ECCF] dark:border-[#00A5B8]/30'
                      : 'bg-amber-50/80 text-[#7A5512] border-[#8F9919]/30 dark:bg-[#8F9919]/15 dark:text-[#F3D283] dark:border-[#38C6D6]/30'
                  }`}
                >
                  <span className="font-bold">{isCorrect ? 'إجابة صحيحة — ' : 'توضيح الإجابة — '}</span>
                  {q.explanation}
                </motion.div>
              )}
            </div>
          );
        })}

        <div className="pt-4 border-t border-[#1497A6]/10 dark:border-[#38C6D6]/15 flex flex-wrap items-center justify-between gap-3">
          {!submitted ? (
            <>
              <span className="text-xs text-[#5E6B76] dark:text-[#9CB4BE] flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" />
                أجبت عن {answeredCount} من {questions.length}
              </span>
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmit}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#1497A6] text-white hover:bg-[#0A3A2B] disabled:opacity-45 disabled:cursor-not-allowed dark:bg-[#38C6D6] dark:text-[#0B161B] dark:hover:bg-[#CCA348] transition-colors cursor-pointer"
              >
                تحقق من الإجابات
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 text-sm font-bold text-[#1497A6] dark:text-[#38C6D6]">
                <Award className="w-5 h-5" />
                <span>
                  النتيجة: {score} من {questions.length} ({Math.round((score / questions.length) * 100)}%)
                </span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#1497A6]/20 text-[#1497A6] hover:bg-[#1497A6]/5 dark:border-[#38C6D6]/25 dark:text-[#38C6D6] dark:hover:bg-[#38C6D6]/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                إعادة المحاولة
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
