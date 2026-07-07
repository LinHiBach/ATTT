import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Bookmark, 
  CheckCircle, 
  Sparkles, 
  BookOpen, 
  Terminal, 
  HelpCircle, 
  ExternalLink,
  Tag,
  Eye,
  BookmarkCheck
} from 'lucide-react';
import { Document } from '../types';

interface DocumentManagerProps {
  documents: Document[];
  selectedDocIds: string[];
  bookmarkedDocIds: string[];
  completedDocIds: string[];
  onToggleDoc: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onSelectAllDocs: (select: boolean) => void;
  onNavigate: (mode: 'chat' | 'labs' | 'quiz' | 'guides', docId?: string) => void;
}

export default function DocumentManager({
  documents,
  selectedDocIds,
  bookmarkedDocIds,
  completedDocIds,
  onToggleDoc,
  onToggleBookmark,
  onToggleComplete,
  onSelectAllDocs,
  onNavigate
}: DocumentManagerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'chapter' | 'lab' | 'bookmarked' | 'completed'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Categories extracted dynamically
  const categories = ['all', ...Array.from(new Set(documents.map(d => d.category)))];

  // Filtering logic
  const filteredDocs = documents.filter(doc => {
    // Filter by type / bookmark / completion
    if (activeFilter === 'chapter' && doc.type !== 'chapter') return false;
    if (activeFilter === 'lab' && doc.type !== 'lab') return false;
    if (activeFilter === 'bookmarked' && !bookmarkedDocIds.includes(doc.id)) return false;
    if (activeFilter === 'completed' && !completedDocIds.includes(doc.id)) return false;

    // Filter by category
    if (selectedCategory !== 'all' && doc.category !== selectedCategory) return false;

    // Filter by search query (title, description, key topics)
    const query = searchQuery.toLowerCase();
    const matchSearch = 
      doc.title.toLowerCase().includes(query) || 
      doc.description.toLowerCase().includes(query) ||
      doc.keyTopics.some(t => t.toLowerCase().includes(query)) ||
      doc.summary.toLowerCase().includes(query);

    return matchSearch;
  });

  const getCategoryColor = (category: Document['category']) => {
    switch (category) {
      case 'Cryptography': return { bg: 'bg-indigo-50 border-indigo-100', text: 'text-indigo-700', fill: 'bg-indigo-600' };
      case 'Network Security': return { bg: 'bg-emerald-50 border-emerald-100', text: 'text-emerald-700', fill: 'bg-emerald-600' };
      case 'OS Security': return { bg: 'bg-rose-50 border-rose-100', text: 'text-rose-700', fill: 'bg-rose-600' };
      case 'Database Security': return { bg: 'bg-amber-50 border-amber-100', text: 'text-amber-700', fill: 'bg-amber-600' };
      case 'Malware': return { bg: 'bg-violet-50 border-violet-100', text: 'text-violet-700', fill: 'bg-violet-600' };
      case 'Access Control': return { bg: 'bg-teal-50 border-teal-100', text: 'text-teal-700', fill: 'bg-teal-600' };
      default: return { bg: 'bg-slate-50 border-slate-100', text: 'text-slate-700', fill: 'bg-slate-600' };
    }
  };

  return (
    <div id="doc-manager-viewport" className="h-full flex flex-col overflow-hidden animate-fade-in">
      
      {/* Header Controls */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-2xs shrink-0 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Info & Description */}
        <div className="space-y-1">
          <h2 className="font-display font-bold text-lg text-gray-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <span>Thư Viện Tài Liệu Chuẩn Hóa ({documents.length} tệp)</span>
          </h2>
          <p className="text-xs text-gray-500">
            Duyệt slide bài giảng, giáo trình chi tiết và hướng dẫn bài tập LAB thực hành từ học phần An toàn thông tin.
          </p>
        </div>

        {/* Global selection helper */}
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <button 
            onClick={() => onSelectAllDocs(true)}
            className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg transition-colors border border-indigo-100"
          >
            Nạp tất cả nguồn học
          </button>
          <button 
            onClick={() => onSelectAllDocs(false)}
            className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors border border-gray-200"
          >
            Bỏ chọn tất cả nguồn
          </button>
        </div>
      </div>

      {/* Interactive Filter Tabs & Search Bar */}
      <div className="shrink-0 flex flex-col md:flex-row items-center justify-between gap-3 mb-4">
        
        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-1 bg-gray-100 p-1 rounded-xl w-full md:w-auto">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              activeFilter === 'all' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-550 hover:text-gray-900'
            }`}
          >
            Tất cả ({documents.length})
          </button>
          
          <button
            onClick={() => setActiveFilter('chapter')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center gap-1 ${
              activeFilter === 'chapter' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-550 hover:text-gray-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
            <span>Chương học ({documents.filter(d => d.type === 'chapter').length})</span>
          </button>

          <button
            onClick={() => setActiveFilter('lab')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center gap-1 ${
              activeFilter === 'lab' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-550 hover:text-gray-900'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-emerald-500" />
            <span>Thực hành LAB ({documents.filter(d => d.type === 'lab').length})</span>
          </button>

          <button
            onClick={() => setActiveFilter('bookmarked')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center gap-1 ${
              activeFilter === 'bookmarked' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-550 hover:text-gray-900'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 text-amber-500" />
            <span>Đã Lưu ({bookmarkedDocIds.length})</span>
          </button>

          <button
            onClick={() => setActiveFilter('completed')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center gap-1 ${
              activeFilter === 'completed' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-550 hover:text-gray-900'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5 text-green-500" />
            <span>Đã học ({completedDocIds.length})</span>
          </button>
        </div>

        {/* Search & Category filter */}
        <div className="flex gap-2 w-full md:w-auto shrink-0">
          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="text-xs border border-gray-200 rounded-xl px-3 py-2 bg-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="all">Mọi danh mục</option>
            {categories.filter(c => c !== 'all').map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Search Box */}
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm slide, lệnh, đề cương..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs border border-gray-200 rounded-xl pl-9 pr-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>
      </div>

      {/* Grid List of Documents */}
      <div className="flex-1 overflow-y-auto pr-1">
        {filteredDocs.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center max-w-md mx-auto mt-8 space-y-3 shadow-2xs">
            <FileText className="w-12 h-12 text-gray-300 mx-auto" />
            <h3 className="font-bold text-gray-900 text-sm">Không tìm thấy tài liệu nào</h3>
            <p className="text-xs text-gray-500">
              Hãy thử thay đổi từ khóa tìm kiếm hoặc chuyển sang bộ lọc khác để kiểm thử tài liệu.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-10">
            {filteredDocs.map(doc => {
              const isSelected = selectedDocIds.includes(doc.id);
              const isBookmarked = bookmarkedDocIds.includes(doc.id);
              const isCompleted = completedDocIds.includes(doc.id);
              const { bg, text, fill } = getCategoryColor(doc.category);

              return (
                <div 
                  key={doc.id}
                  className={`bg-white border rounded-2xl p-4 shadow-2xs transition-all flex flex-col justify-between hover:shadow-sm ${
                    isSelected ? 'border-indigo-400 ring-2 ring-indigo-500/5' : 'border-gray-200'
                  }`}
                >
                  <div>
                    {/* Header: Badge & Quick icons */}
                    <div className="flex justify-between items-start gap-2">
                      <span className={`text-[9px] px-2.5 py-0.5 rounded-full font-bold border ${bg} ${text}`}>
                        {doc.category}
                      </span>
                      
                      <div className="flex items-center gap-1">
                        {/* Completed Toggle */}
                        <button
                          onClick={() => onToggleComplete(doc.id)}
                          className={`p-1.5 rounded-lg transition-colors ${
                            isCompleted ? 'text-green-600 bg-green-50' : 'text-gray-300 hover:text-green-500'
                          }`}
                          title={isCompleted ? "Đánh dấu chưa hoàn thành" : "Đánh dấu đã hoàn thành"}
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>

                        {/* Bookmark Toggle */}
                        <button
                          onClick={() => onToggleBookmark(doc.id)}
                          className={`p-1.5 rounded-lg transition-colors ${
                            isBookmarked ? 'text-amber-500 bg-amber-50' : 'text-gray-300 hover:text-amber-500'
                          }`}
                          title={isBookmarked ? "Bỏ lưu trữ" : "Đánh dấu lưu trữ"}
                        >
                          <Bookmark className="w-4 h-4" fill={isBookmarked ? "currentColor" : "none"} />
                        </button>
                      </div>
                    </div>

                    {/* Content Body */}
                    <div className="mt-3 space-y-1.5">
                      <h4 className="font-bold text-sm text-gray-900 line-clamp-1 leading-snug">
                        {doc.title}
                      </h4>
                      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed h-8">
                        {doc.description}
                      </p>
                      
                      {/* Document Details Info */}
                      <div className="flex items-center gap-3 pt-1 text-[10px] text-gray-400 font-mono">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" />
                          PDF ({doc.pagesCount} trang)
                        </span>
                        <span>•</span>
                        <span>
                          {doc.type === 'chapter' ? '📚 Thuyết giảng' : '🛠️ Hướng dẫn Lab'}
                        </span>
                      </div>

                      {/* Key topics tags */}
                      <div className="flex flex-wrap gap-1 pt-1.5 h-12 overflow-hidden">
                        {doc.keyTopics.slice(0, 3).map((topic, i) => (
                          <span key={i} className="bg-slate-50 text-gray-600 border border-gray-150 text-[9px] px-2 py-0.5 rounded font-medium flex items-center gap-0.5">
                            <Tag className="w-2.5 h-2.5 text-gray-400" />
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col gap-2">
                    {/* Source grounding checkbox toggle */}
                    <label className="flex items-center gap-2 p-1.5 hover:bg-slate-50 rounded-lg cursor-pointer text-xs font-semibold select-none">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleDoc(doc.id)}
                        className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                      />
                      <span className={isSelected ? 'text-indigo-800' : 'text-gray-500'}>
                        {isSelected ? '✓ Đang dùng làm ngữ cảnh AI' : 'Chọn dùng làm ngữ cảnh AI'}
                      </span>
                    </label>

                    {/* Quick navigation Shortcuts */}
                    <div className="grid grid-cols-3 gap-1.5 text-[10px] font-bold">
                      <button
                        onClick={() => onNavigate('chat', doc.id)}
                        className="py-1.5 bg-indigo-50 hover:bg-indigo-100/70 text-indigo-700 rounded-lg transition-colors flex items-center justify-center gap-0.5 cursor-pointer"
                        title="Hỏi Gia sư AI về tài liệu này"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Chat AI</span>
                      </button>
                      <button
                        onClick={() => onNavigate('guides', doc.id)}
                        className="py-1.5 bg-slate-50 hover:bg-slate-100 text-gray-700 rounded-lg transition-colors flex items-center justify-center gap-0.5 cursor-pointer"
                        title="Xem tóm tắt lý thuyết, công thức"
                      >
                        <FileText className="w-3 h-3" />
                        <span>Tóm tắt</span>
                      </button>
                      <button
                        onClick={() => onNavigate('quiz', doc.id)}
                        className="py-1.5 bg-slate-50 hover:bg-slate-100 text-gray-700 rounded-lg transition-colors flex items-center justify-center gap-0.5 cursor-pointer"
                        title="Tạo đề thi trắc nghiệm từ tài liệu này"
                      >
                        <HelpCircle className="w-3 h-3" />
                        <span>Luyện đề</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
