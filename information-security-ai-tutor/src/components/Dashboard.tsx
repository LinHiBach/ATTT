import React from 'react';
import { 
  GraduationCap, 
  CheckCircle, 
  Clock, 
  HelpCircle, 
  Sparkles, 
  ArrowRight, 
  Bookmark, 
  Award, 
  Flame, 
  Terminal, 
  BookOpen, 
  Calendar 
} from 'lucide-react';
import { Document } from '../types';

interface DashboardProps {
  documents: Document[];
  completedDocIds: string[];
  bookmarkedDocIds: string[];
  onToggleComplete: (id: string) => void;
  onNavigate: (mode: 'chat' | 'labs' | 'quiz' | 'guides' | 'docs', docId?: string) => void;
  quizStats: { answered: number; correct: number };
}

export default function Dashboard({
  documents,
  completedDocIds,
  bookmarkedDocIds,
  onToggleComplete,
  onNavigate,
  quizStats
}: DashboardProps) {
  
  // Calculate stats
  const totalChapters = documents.filter(d => d.type === 'chapter').length;
  const totalLabs = documents.filter(d => d.type === 'lab').length;
  
  const completedChaptersCount = documents.filter(d => d.type === 'chapter' && completedDocIds.includes(d.id)).length;
  const completedLabsCount = documents.filter(d => d.type === 'lab' && completedDocIds.includes(d.id)).length;
  
  const overallProgressPercent = Math.round(
    ((completedDocIds.length) / documents.length) * 100
  ) || 0;

  const chapterProgressPercent = Math.round((completedChaptersCount / totalChapters) * 100) || 0;
  const labProgressPercent = Math.round((completedLabsCount / totalLabs) * 100) || 0;

  // Split documents into Chapters (Chương) vs LABs
  const chapters = documents.filter(d => d.type === 'chapter');
  
  const completedChapters = chapters.filter(c => completedDocIds.includes(c.id));
  const uncompletedChapters = chapters.filter(c => !completedDocIds.includes(c.id));

  // Determine next chapter to study (Continue Learning)
  const nextStudyDoc = uncompletedChapters[0] || chapters[0] || documents[0];

  // Daily suggestions based on what's uncompleted
  const getDailySuggestion = () => {
    if (uncompletedChapters.length > 0) {
      const mainChapter = uncompletedChapters[0];
      return {
        title: `Ôn tập ${mainChapter.title}`,
        desc: `Bạn chưa hoàn thành nội dung lý thuyết này. Hãy đọc tóm tắt và thực hành trắc nghiệm hôm nay!`,
        actionDocId: mainChapter.id,
        actionMode: 'guides' as const,
        label: 'Tóm tắt ngay'
      };
    } else {
      const uncompletedLabs = documents.filter(d => d.type === 'lab' && !completedDocIds.includes(d.id));
      if (uncompletedLabs.length > 0) {
        return {
          title: `Thực hành ${uncompletedLabs[0].title}`,
          desc: `Môi trường giả lập phòng LAB ảo đã sẵn sàng để bạn kiểm nghiệm thực tế cấu hình bảo mật.`,
          actionDocId: uncompletedLabs[0].id,
          actionMode: 'labs' as const,
          label: 'Mở phòng LAB'
        };
      }
    }
    return {
      title: 'Tuyệt vời! Bạn đã học hết tài liệu',
      desc: 'Hãy tiếp tục luyện tập đề trắc nghiệm AI ngẫu nhiên để nâng cao phản xạ thi cử nhé.',
      actionDocId: '',
      actionMode: 'quiz' as const,
      label: 'Luyện đề thi AI'
    };
  };

  const todaySuggestion = getDailySuggestion();

  return (
    <div id="dashboard-viewport" className="h-full overflow-y-auto space-y-6 pr-1 animate-fade-in pb-10">
      {/* Welcome & Streak Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-10 translate-y-10">
          <GraduationCap className="w-64 h-64" />
        </div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-indigo-500/30 text-indigo-200 text-[10px] uppercase font-mono tracking-widest font-bold px-2.5 py-1 rounded-full border border-indigo-400/20">
                Gia sư AI học tập • HCMUTE
              </span>
              <span className="bg-amber-500/30 text-amber-300 text-[10px] uppercase font-mono tracking-widest font-bold px-2.5 py-1 rounded-full border border-amber-400/20 flex items-center gap-1">
                <Flame className="w-3 h-3 text-amber-400" />
                3 Ngày Học Liên Tiếp
              </span>
            </div>
            <h1 className="font-display font-bold text-2xl tracking-tight text-white">
              Chào mừng bạn trở lại, Huy Bách! 👋
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl font-light">
              Hệ thống đã chuẩn hóa toàn bộ <strong className="text-white font-semibold">35 tài liệu PDF</strong> của môn học An toàn thông tin. Bạn đã sẵn sàng bứt phá điểm số trong kỳ thi sắp tới chưa?
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 flex items-center gap-4 shrink-0 min-w-[200px]">
            <div className="w-12 h-12 rounded-full border-4 border-indigo-400 border-r-transparent flex items-center justify-center font-mono text-sm font-bold text-white shadow-inner shrink-0 bg-slate-950/20">
              {overallProgressPercent}%
            </div>
            <div>
              <p className="text-xs text-indigo-200 uppercase tracking-wider font-semibold">Tiến độ chung</p>
              <h3 className="text-lg font-bold text-white mt-0.5">
                {completedDocIds.length} <span className="text-xs font-normal text-slate-300">/ {documents.length} tệp</span>
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: 3 columns of stats & recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Progress Card Column */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Thống Kê Tiến Trình</h3>
          
          <div className="space-y-4">
            {/* Slide & Theory */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-700 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                  Bài giảng & Giáo trình
                </span>
                <span className="text-indigo-600 font-mono">{completedChaptersCount}/{totalChapters} tệp ({chapterProgressPercent}%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${chapterProgressPercent}%` }}
                />
              </div>
            </div>

            {/* Labs completed */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-700 flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-emerald-600" />
                  Tài liệu thực hành LAB
                </span>
                <span className="text-emerald-600 font-mono">{completedLabsCount}/{totalLabs} tệp ({labProgressPercent}%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${labProgressPercent}%` }}
                />
              </div>
            </div>

            {/* Quiz Stats */}
            <div className="pt-2 border-t border-gray-100 grid grid-cols-2 gap-4">
              <div className="space-y-1 bg-slate-50 p-2.5 rounded-xl border border-gray-100">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">Câu trắc nghiệm</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-gray-900">{quizStats.answered}</span>
                  <span className="text-xs text-gray-450">câu đã giải</span>
                </div>
              </div>
              <div className="space-y-1 bg-slate-50 p-2.5 rounded-xl border border-gray-100">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">Tỷ lệ chính xác</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-green-600">
                    {quizStats.answered > 0 ? Math.round((quizStats.correct / quizStats.answered) * 100) : 0}%
                  </span>
                  <span className="text-xs text-gray-450">đúng</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Study Column */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Tiếp Tục Học Tập</h3>
            
            <div className="flex items-start gap-3 pt-1">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="font-semibold text-sm text-gray-900 truncate" title={nextStudyDoc?.title}>
                  {nextStudyDoc?.title}
                </h4>
                <p className="text-xs text-gray-500 line-clamp-2 mt-1 leading-relaxed">
                  {nextStudyDoc?.description}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
                    📂 {nextStudyDoc?.category}
                  </span>
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-medium font-mono">
                    📄 {nextStudyDoc?.pagesCount} trang PDF
                  </span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('guides', nextStudyDoc?.id)}
            className="w-full mt-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
          >
            <span>Học tiếp chương này</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Today suggestion Column */}
        <div className="bg-indigo-50/50 border border-indigo-150 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-indigo-500 uppercase tracking-widest font-mono flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Gợi Ý Học Hôm Nay
              </h3>
              <Sparkles className="w-4 h-4 text-indigo-500 animate-pulse" />
            </div>

            <div className="pt-1">
              <h4 className="font-bold text-sm text-indigo-950">
                {todaySuggestion.title}
              </h4>
              <p className="text-xs text-indigo-800/80 leading-relaxed mt-1.5">
                {todaySuggestion.desc}
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate(todaySuggestion.actionMode, todaySuggestion.actionDocId)}
            className="w-full mt-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs cursor-pointer"
          >
            <span>{todaySuggestion.label}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Chapters list breakdown: learned vs unlearned */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Uncompleted Chapters list */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs flex flex-col h-[350px]">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100 shrink-0">
            <h3 className="font-display font-bold text-sm text-gray-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500" />
              <span>Chương & Tài Liệu Chưa Học ({uncompletedChapters.length})</span>
            </h3>
            <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-100 font-semibold px-2 py-0.5 rounded-full">
              Cần ôn thi
            </span>
          </div>

          <div className="flex-1 overflow-y-auto pt-3 space-y-2.5 scrollbar-thin">
            {uncompletedChapters.length === 0 ? (
              <div className="h-full flex flex-col justify-center items-center text-center text-gray-400 p-4">
                <CheckCircle className="w-8 h-8 text-green-500 mb-1" />
                <p className="text-xs font-medium">Bạn đã hoàn thành toàn bộ chương học!</p>
              </div>
            ) : (
              uncompletedChapters.map(doc => (
                <div 
                  key={doc.id}
                  className="p-3 bg-slate-50 hover:bg-slate-100/70 rounded-xl border border-gray-100 transition-all flex items-start justify-between gap-3 group"
                >
                  <div className="min-w-0 flex-1 cursor-pointer" onClick={() => onNavigate('guides', doc.id)}>
                    <h4 className="text-xs font-bold text-gray-800 truncate group-hover:text-indigo-600 transition-colors">
                      {doc.title}
                    </h4>
                    <p className="text-[10px] text-gray-500 truncate mt-0.5">{doc.description}</p>
                    <div className="flex items-center gap-2 mt-1.5 text-[9px] font-mono font-medium">
                      <span className="text-indigo-600">🏷️ {doc.category}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-500">{doc.pagesCount} trang</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => onToggleComplete(doc.id)}
                    className="p-1 text-gray-300 hover:text-green-500 hover:bg-green-50 rounded-lg transition-all shrink-0"
                    title="Đánh dấu đã học xong"
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Completed Chapters list */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs flex flex-col h-[350px]">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100 shrink-0">
            <h3 className="font-display font-bold text-sm text-gray-900 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Chương & Tài Liệu Đã Học ({completedChapters.length})</span>
            </h3>
            <span className="text-[10px] bg-green-50 text-green-700 border border-green-100 font-semibold px-2 py-0.5 rounded-full">
              Đã vững vàng
            </span>
          </div>

          <div className="flex-1 overflow-y-auto pt-3 space-y-2.5 scrollbar-thin">
            {completedChapters.length === 0 ? (
              <div className="h-full flex flex-col justify-center items-center text-center text-gray-400 p-4">
                <BookOpen className="w-8 h-8 text-gray-300 mb-1" />
                <p className="text-xs">Chưa có chương nào được đánh dấu hoàn thành.</p>
                <p className="text-[10px] max-w-[200px] mt-1 leading-normal">Bấm biểu tượng tích xanh ở danh sách chưa học để tích lũy tiến độ.</p>
              </div>
            ) : (
              completedChapters.map(doc => (
                <div 
                  key={doc.id}
                  className="p-3 bg-green-50/20 hover:bg-green-50/40 rounded-xl border border-green-100/50 transition-all flex items-start justify-between gap-3 group"
                >
                  <div className="min-w-0 flex-1 cursor-pointer" onClick={() => onNavigate('guides', doc.id)}>
                    <h4 className="text-xs font-bold text-green-950 truncate line-through">
                      {doc.title}
                    </h4>
                    <p className="text-[10px] text-green-800/60 truncate mt-0.5">{doc.description}</p>
                    <div className="flex items-center gap-2 mt-1.5 text-[9px] font-mono font-medium">
                      <span className="text-green-700">🏷️ {doc.category}</span>
                      <span className="text-gray-300">•</span>
                      <span className="text-green-600">{doc.pagesCount} trang</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => onToggleComplete(doc.id)}
                    className="p-1 text-green-600 bg-green-100/50 hover:bg-red-50 hover:text-red-500 rounded-lg transition-all shrink-0"
                    title="Bỏ đánh dấu hoàn thành"
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
