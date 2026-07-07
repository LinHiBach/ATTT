import React, { useState } from 'react';
import { QuizQuestion, Document } from '../types';
import { HelpCircle, Award, CheckCircle2, XCircle, ArrowRight, ArrowLeft, RefreshCw, Sparkles, BookOpen, ChevronRight, AlertCircle, BookmarkCheck } from 'lucide-react';

interface QuizModuleProps {
  documents: Document[];
  selectedDocId: string;
  onSelectDocId: (id: string) => void;
  onAnswerQuestion?: (isCorrect: boolean) => void;
}

export default function QuizModule({ documents, selectedDocId, onSelectDocId, onAnswerQuestion }: QuizModuleProps) {
  // Config states
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [difficulty, setDifficulty] = useState<string>('mixed');
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['multiple_choice', 'true_false']);
  
  // Game state
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [examStarted, setExamStarted] = useState<boolean>(false);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [loadingNewQuiz, setLoadingNewQuiz] = useState<boolean>(false);
  
  // Answers states
  const [userAnswers, setUserAnswers] = useState<Record<number, string | number>>({});
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  // Setup options
  const handleToggleType = (type: string) => {
    if (selectedTypes.includes(type)) {
      if (selectedTypes.length > 1) {
        setSelectedTypes(selectedTypes.filter(t => t !== type));
      }
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const handleGenerateAIQuiz = async () => {
    setLoadingNewQuiz(true);
    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          docId: selectedDocId,
          count: questionCount,
          difficulty: difficulty,
          types: selectedTypes
        })
      });
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        setQuestions(data);
        setCurrentIdx(0);
        setUserAnswers({});
        setQuizFinished(false);
        setExamStarted(true);
      } else {
        alert('Không nhận được định dạng câu hỏi hợp lệ từ Gia sư AI. Thử lại sau!');
      }
    } catch (err) {
      console.error(err);
      alert('Có lỗi xảy ra khi gọi máy chủ Gia sư AI để soạn đề thi.');
    } finally {
      setLoadingNewQuiz(false);
    }
  };

  const handleSelectOption = (idx: number) => {
    setUserAnswers({
      ...userAnswers,
      [currentIdx]: idx
    });
  };

  const handleFillInBlank = (text: string) => {
    setUserAnswers({
      ...userAnswers,
      [currentIdx]: text
    });
  };

  const handleEssayAnswer = (text: string) => {
    setUserAnswers({
      ...userAnswers,
      [currentIdx]: text
    });
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleSubmitExam = () => {
    setQuizFinished(true);
    
    // Evaluate and send stats back if needed
    let correctCount = 0;
    questions.forEach((q, idx) => {
      const ans = userAnswers[idx];
      if (q.type === 'multiple_choice' || q.type === 'true_false' || !q.type) {
        if (Number(ans) === Number(q.correctAnswer)) {
          correctCount++;
        }
      } else if (q.type === 'fill_in_the_blank') {
        const studentAns = String(ans || '').trim().toLowerCase();
        const correctAns = String(q.correctAnswer || '').trim().toLowerCase();
        if (studentAns === correctAns || correctAns.includes(studentAns) && studentAns.length > 2) {
          correctCount++;
        }
      } else if (q.type === 'essay') {
        // Essay is self-graded or automatically considered correct upon providing content
        if (String(ans || '').trim().length > 10) {
          correctCount++;
        }
      }
    });

    if (onAnswerQuestion) {
      // Send result summary
      onAnswerQuestion(correctCount >= questions.length / 2);
    }
  };

  const handleReset = () => {
    setExamStarted(false);
    setQuestions([]);
    setCurrentIdx(0);
    setUserAnswers({});
    setQuizFinished(false);
  };

  // Grading stats
  const getExamResult = () => {
    let score = 0;
    const errorsByChapter: Record<string, number> = {};

    questions.forEach((q, idx) => {
      const ans = userAnswers[idx];
      let isCorrect = false;

      if (q.type === 'multiple_choice' || q.type === 'true_false' || !q.type) {
        isCorrect = Number(ans) === Number(q.correctAnswer);
      } else if (q.type === 'fill_in_the_blank') {
        const studentAns = String(ans || '').trim().toLowerCase();
        const correctAns = String(q.correctAnswer || '').trim().toLowerCase();
        isCorrect = studentAns === correctAns || (correctAns.includes(studentAns) && studentAns.length > 2);
      } else if (q.type === 'essay') {
        isCorrect = String(ans || '').trim().length > 10;
      }

      if (isCorrect) {
        score++;
      } else {
        const chapName = q.chapter || 'Lý thuyết chung';
        errorsByChapter[chapName] = (errorsByChapter[chapName] || 0) + 1;
      }
    });

    return {
      score,
      total: questions.length,
      errorsByChapter
    };
  };

  const { score, total, errorsByChapter } = quizFinished ? getExamResult() : { score: 0, total: 0, errorsByChapter: {} as Record<string, number> };

  return (
    <div id="quiz-module-container" className="h-full overflow-y-auto max-w-4xl mx-auto space-y-6 pr-2 pb-10">
      
      {/* 1. SETUP PAGE */}
      {!examStarted && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs space-y-6 animate-fade-in">
          <div className="border-b border-gray-100 pb-4">
            <h2 className="font-display font-bold text-xl text-gray-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600 animate-pulse" />
              <span>Hệ Thống Soạn Đề Thi Thử AI</span>
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Cấu hình đề thi thử sát cấu trúc Đại học Sư phạm Kỹ thuật TP.HCM (HCMUTE) được soạn và chấm điểm tự động bởi Gia sư AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Scope / Chapter Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 block">Scope môn học (Phạm vi đề thi):</label>
              <select
                value={selectedDocId}
                onChange={(e) => onSelectDocId(e.target.value)}
                className="w-full text-xs border border-gray-200 rounded-xl p-3 bg-gray-50 font-medium focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              >
                <option value="">Toàn bộ tài liệu giáo trình & LAB (Mục tiêu 10 điểm)</option>
                {documents.map(d => (
                  <option key={d.id} value={d.id}>{d.title}</option>
                ))}
              </select>
            </div>

            {/* Difficulty */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 block">Độ khó đề thi:</label>
              <div className="grid grid-cols-4 gap-2">
                {['easy', 'medium', 'hard', 'mixed'].map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setDifficulty(diff)}
                    className={`py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                      difficulty === diff
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {diff === 'easy' ? 'Dễ' : diff === 'medium' ? 'T.Bình' : diff === 'hard' ? 'Khó' : 'Hỗn hợp'}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Count */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 block">Số lượng câu hỏi (AI soạn tiêu chuẩn):</label>
              <div className="grid grid-cols-4 gap-2">
                {[5, 10, 15, 20].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionCount(num)}
                    className={`py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                      questionCount === num
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {num} câu
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-gray-400">
                * Khuyên dùng 5 - 10 câu để tốc độ soạn đề bằng AI được tối ưu nhất.
              </p>
            </div>

            {/* Question Types */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 block">Định dạng câu hỏi (Chọn nhiều):</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'multiple_choice', label: 'Trắc nghiệm 4 lựa chọn' },
                  { id: 'true_false', label: 'Đúng/Sai' },
                  { id: 'fill_in_the_blank', label: 'Điền khuyết' },
                  { id: 'essay', label: 'Tự luận lý thuyết' }
                ].map((item) => {
                  const active = selectedTypes.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleToggleType(item.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-all cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900 shadow-3xs'
                          : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button
              onClick={handleGenerateAIQuiz}
              disabled={loadingNewQuiz}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold rounded-xl text-sm flex items-center gap-2 transition-all shadow-md cursor-pointer"
            >
              {loadingNewQuiz ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>AI Đang biên soạn đề thi... (Xin đợi)</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-indigo-200 animate-pulse" />
                  <span>Bắt đầu Soạn Đề & Thi Thử</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* 2. EXAM ACTIVE TAKING PAGE */}
      {examStarted && !quizFinished && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
          
          {/* Main Question view */}
          <div className="lg:col-span-8 bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs space-y-6">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-indigo-600 tracking-wider uppercase font-mono">
                  Câu hỏi {currentIdx + 1} / {questions.length}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-gray-800">
                    Chủ đề: {questions[currentIdx]?.topic}
                  </span>
                  <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-semibold">
                    {questions[currentIdx]?.chapter || 'Lý thuyết'}
                  </span>
                </div>
              </div>

              {/* Tag for Type */}
              <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-100 px-2.5 py-0.5 rounded-full font-bold uppercase">
                {questions[currentIdx]?.type === 'multiple_choice' && 'Trắc nghiệm'}
                {questions[currentIdx]?.type === 'true_false' && 'Đúng / Sai'}
                {questions[currentIdx]?.type === 'fill_in_the_blank' && 'Điền khuyết'}
                {questions[currentIdx]?.type === 'essay' && 'Tự luận'}
              </span>
            </div>

            {/* Question Text */}
            <div className="p-4 bg-slate-50/50 rounded-2xl border border-gray-100/50">
              <p className="text-gray-900 font-semibold text-sm leading-relaxed">
                {questions[currentIdx]?.question}
              </p>
            </div>

            {/* Input options based on type */}
            <div className="space-y-3">
              
              {/* Type: Multiple choice */}
              {(questions[currentIdx]?.type === 'multiple_choice' || !questions[currentIdx]?.type) && (
                <div className="grid grid-cols-1 gap-3">
                  {questions[currentIdx]?.options.map((option, idx) => {
                    const active = userAnswers[currentIdx] === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full p-4 border rounded-xl text-left text-xs transition-all flex items-center gap-3 cursor-pointer ${
                          active
                            ? 'border-indigo-600 bg-indigo-50/20 text-indigo-950 font-medium'
                            : 'border-gray-250 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] font-bold ${
                          active ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Type: True / False */}
              {questions[currentIdx]?.type === 'true_false' && (
                <div className="grid grid-cols-2 gap-4">
                  {['Đúng', 'Sai'].map((val, idx) => {
                    const active = userAnswers[currentIdx] === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(idx)}
                        className={`p-5 border rounded-2xl text-center text-sm font-semibold transition-all cursor-pointer ${
                          active
                            ? 'border-indigo-600 bg-indigo-50/20 text-indigo-950 shadow-3xs'
                            : 'border-gray-250 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
                        }`}
                      >
                        <span className="block text-lg mb-1">{idx === 0 ? '👍' : '👎'}</span>
                        <span>{val}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Type: Fill in the blank */}
              {questions[currentIdx]?.type === 'fill_in_the_blank' && (
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 block">Nhập từ khóa hoặc câu trả lời ngắn:</label>
                  <input
                    type="text"
                    value={String(userAnswers[currentIdx] || '')}
                    onChange={(e) => handleFillInBlank(e.target.value)}
                    placeholder="Nhập đáp án của bạn tại đây..."
                    className="w-full border border-gray-300 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500/20 focus:outline-none focus:border-indigo-500"
                  />
                  <p className="text-[10px] text-gray-450 italic">
                    * Lưu ý: Đáp án được so khớp từ khóa sát nghĩa nhất.
                  </p>
                </div>
              )}

              {/* Type: Essay */}
              {questions[currentIdx]?.type === 'essay' && (
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 block">Viết câu trả lời tự luận chi tiết:</label>
                  <textarea
                    rows={4}
                    value={String(userAnswers[currentIdx] || '')}
                    onChange={(e) => handleEssayAnswer(e.target.value)}
                    placeholder="Viết phân tích lý thuyết, cơ chế bảo mật hoặc giải pháp của bạn..."
                    className="w-full border border-gray-300 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-500/20 focus:outline-none focus:border-indigo-500 font-sans"
                  />
                  <p className="text-[10px] text-gray-400">
                    * Đề xuất: Hãy trả lời dài hơn 10 ký tự, sau khi nộp bài Gia sư AI sẽ hiện barem điểm chi tiết và lời khuyên để bạn tự đối chiếu.
                  </p>
                </div>
              )}

            </div>

            {/* Bottom Actions for Taking Exam */}
            <div className="flex justify-between items-center border-t border-gray-100 pt-4 mt-6">
              <button
                onClick={handlePrev}
                disabled={currentIdx === 0}
                className="px-4 py-2 text-xs font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-35 disabled:cursor-not-allowed transition-all flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Câu trước</span>
              </button>

              {currentIdx + 1 < questions.length ? (
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 bg-gray-950 hover:bg-gray-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <span>Câu kế tiếp</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmitExam}
                  className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-bold shadow-sm transition-colors cursor-pointer"
                >
                  Nộp Bài Chấm Điểm 🏁
                </button>
              )}
            </div>

          </div>

          {/* Quick Exam Status Sidebar Grid */}
          <div className="lg:col-span-4 bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs space-y-4">
            <h4 className="text-xs font-bold text-gray-950 font-display flex items-center gap-1.5">
              <BookmarkCheck className="w-4 h-4 text-indigo-600" />
              <span>Tiến Trình Làm Bài</span>
            </h4>

            {/* Questions list buttons */}
            <div className="grid grid-cols-5 gap-2">
              {questions.map((_, idx) => {
                const isSelected = currentIdx === idx;
                const hasAnswer = userAnswers[idx] !== undefined && String(userAnswers[idx]).trim() !== '';

                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-9 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-600 scale-105'
                        : hasAnswer
                        ? 'bg-indigo-50/60 text-indigo-800 border-indigo-150'
                        : 'bg-white text-gray-400 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-gray-100 pt-3 space-y-2">
              <div className="flex justify-between text-[10px] text-gray-500 font-medium">
                <span>Số câu đã làm:</span>
                <span className="font-mono text-indigo-600 font-bold">
                  {Object.keys(userAnswers).filter(k => String(userAnswers[Number(k)]).trim() !== '').length} / {questions.length} câu
                </span>
              </div>
              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full transition-all"
                  style={{ width: `${(Object.keys(userAnswers).length / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <button
              onClick={handleSubmitExam}
              className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold shadow-2xs transition-colors cursor-pointer"
            >
              Nộp Bài & Xem Điểm
            </button>
            <button
              onClick={handleReset}
              className="w-full py-2 text-[10px] text-gray-500 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer font-medium"
            >
              Hủy bỏ, làm đề khác
            </button>
          </div>

        </div>
      )}

      {/* 3. REPORT / GRADING EVALUATION PAGE */}
      {quizFinished && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Main Grade Banner card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs text-center space-y-4 max-w-2xl mx-auto">
            <Award className="w-16 h-12 text-yellow-500 mx-auto animate-bounce" />
            <h3 className="font-display font-bold text-xl text-gray-900">Kết quả bài thi thử của bạn</h3>
            
            <div className="inline-flex flex-col items-center p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50">
              <span className="text-3xl font-black text-indigo-700">
                {score} / {total}
              </span>
              <span className="text-[11px] font-bold text-indigo-900 uppercase tracking-wider mt-1">
                Số câu trả lời chính xác ({Math.round((score / total) * 100)}%)
              </span>
            </div>

            <p className="text-xs text-gray-500 max-w-md mx-auto">
              {score === total 
                ? 'Tuyệt đỉnh! Bạn đã xuất sắc đạt điểm tối đa. Bạn đã hoàn toàn làm chủ mảng lý thuyết này!'
                : score >= total * 0.8
                ? 'Rất xuất sắc! Kiến thức của bạn cực kỳ vững vàng, hãy duy trì phong độ để rinh điểm A+ nhé!'
                : score >= total * 0.5
                ? 'Kết quả Khá. Bạn đã nắm được những phần cơ bản, nhưng vẫn còn một số mảng hổng cần ôn lại.'
                : 'Cần cố gắng nhiều hơn! Hãy review chi tiết gợi ý hổng kiến thức bên dưới và ôn tập kỹ lại nhé.'}
            </p>

            <div className="flex justify-center gap-3 pt-4">
              <button
                onClick={handleReset}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-sm transition-colors cursor-pointer"
              >
                Tạo đề ôn luyện mới ✨
              </button>
              <button
                onClick={() => setQuizFinished(false)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Xem lại bài làm chi tiết
              </button>
            </div>
          </div>

          {/* GAP ANALYSIS & RECOMMENDATIONS SECTION */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <AlertCircle className="w-5 h-5 text-indigo-600" />
              <h4 className="font-display font-bold text-gray-900 text-sm">Phân tích mảng hổng kiến thức sau đề thi</h4>
            </div>

            {Object.keys(errorsByChapter).length === 0 ? (
              <div className="p-4 bg-green-50 rounded-xl border border-green-150 text-green-800 text-xs font-medium">
                🎉 Hoàn hảo! Bạn không bị sai ở mảng chương học nào. Toàn bộ mảng kiến thức đạt chuẩn đánh giá tuyệt đối.
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-gray-500 leading-relaxed">
                  Dựa vào các câu trả lời sai, Gia sư AI phát hiện bạn đang có lỗ hổng kiến thức ở các chương học sau. Hãy click vào tài liệu được gợi ý ôn tập dưới đây để củng cố lại:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(errorsByChapter).map(([chapter, count]) => {
                    // Find a matching document in database for recommendation
                    const matchedDoc = documents.find(doc => doc.title.toLowerCase().includes(chapter.toLowerCase()));
                    
                    return (
                      <div key={chapter} className="p-4 bg-slate-50/50 border border-gray-150 rounded-2xl flex flex-col justify-between gap-3">
                        <div className="space-y-1">
                          <span className="text-[10px] bg-red-50 text-red-700 border border-red-100 px-2 py-0.5 rounded-full font-bold uppercase">
                            Yếu: Sai {count} câu
                          </span>
                          <h5 className="text-xs font-bold text-gray-900">{chapter}</h5>
                        </div>

                        {matchedDoc ? (
                          <button
                            onClick={() => onSelectDocId(matchedDoc.id)}
                            className="text-[11px] text-indigo-600 font-bold flex items-center gap-1 hover:text-indigo-800 transition-colors self-start mt-1 cursor-pointer"
                          >
                            <span>Ôn tập ngay tài liệu: "{matchedDoc.title.split(':')[1] || matchedDoc.title}"</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <span className="text-[10px] text-gray-400 italic">
                            Hãy xem lại slide bài giảng tương ứng của {chapter} trong mục Quản lý tài liệu.
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* DETAILED QUESTIONS CORRECTION (ĐÁP ÁN CHI TIẾT) */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs space-y-6">
            <div className="border-b border-gray-100 pb-3">
              <h4 className="font-display font-bold text-gray-900 text-sm">Đáp án chi tiết & Lời giải từ Gia sư AI</h4>
            </div>

            <div className="space-y-6 division-y divide-gray-100">
              {questions.map((q, idx) => {
                const ans = userAnswers[idx];
                let isCorrect = false;

                if (q.type === 'multiple_choice' || q.type === 'true_false' || !q.type) {
                  isCorrect = Number(ans) === Number(q.correctAnswer);
                } else if (q.type === 'fill_in_the_blank') {
                  const studentAns = String(ans || '').trim().toLowerCase();
                  const correctAns = String(q.correctAnswer || '').trim().toLowerCase();
                  isCorrect = studentAns === correctAns || (correctAns.includes(studentAns) && studentAns.length > 2);
                } else if (q.type === 'essay') {
                  isCorrect = String(ans || '').trim().length > 10;
                }

                return (
                  <div key={q.id || idx} className="space-y-3 pt-4 first:pt-0">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-xs font-mono font-bold text-gray-500">CÂU HỎI {idx + 1}</span>
                      <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 uppercase ${
                        isCorrect 
                          ? 'bg-green-50 text-green-700 border border-green-100'
                          : 'bg-red-50 text-red-700 border border-red-100'
                      }`}>
                        {isCorrect ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        <span>{isCorrect ? 'Chính xác' : 'Sai / Chưa đạt'}</span>
                      </span>
                    </div>

                    <p className="text-xs text-gray-800 font-semibold leading-relaxed">
                      {q.question}
                    </p>

                    {/* Show what the user selected versus correct option */}
                    <div className="bg-slate-50 p-3 rounded-xl border border-gray-100 space-y-1.5 text-xs text-gray-700">
                      <div>
                        <strong>Câu trả lời của bạn:</strong>{' '}
                        <span className={isCorrect ? 'text-green-700 font-medium' : 'text-red-700 font-medium'}>
                          {ans === undefined || String(ans).trim() === '' 
                            ? '(Chưa có câu trả lời)' 
                            : (q.type === 'multiple_choice' || q.type === 'true_false' || !q.type)
                            ? q.options[Number(ans)] || ans
                            : ans}
                        </span>
                      </div>
                      <div>
                        <strong>Đáp án chuẩn xác:</strong>{' '}
                        <span className="text-green-700 font-semibold">
                          {(q.type === 'multiple_choice' || q.type === 'true_false' || !q.type)
                            ? q.options[Number(q.correctAnswer)] || q.correctAnswer
                            : q.correctAnswer}
                        </span>
                      </div>
                    </div>

                    {/* Socratic detailed explanation */}
                    <div className="p-4 bg-indigo-50/40 rounded-xl border border-indigo-100/50 space-y-1">
                      <span className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider block flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Lời giải thích chi tiết:</span>
                      </span>
                      <p className="text-xs text-indigo-950 leading-relaxed font-normal whitespace-pre-wrap">
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={handleReset}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-indigo-200" />
                <span>Soạn một đề thi khác</span>
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
