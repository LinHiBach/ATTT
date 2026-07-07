import React, { useState } from 'react';
import { BookOpen, FileText, CheckSquare, Square, Folder, Plus, Trash2, Edit } from 'lucide-react';
import { Document, StudyNote } from '../types';

interface SidebarProps {
  documents: Document[];
  selectedDocIds: string[];
  onToggleDoc: (id: string) => void;
  onSelectAllDocs: (select: boolean) => void;
  notes: StudyNote[];
  onAddNote: (title: string, content: string, docId?: string) => void;
  onDeleteNote: (id: string) => void;
  activeTab: 'docs' | 'notes';
  setActiveTab: (tab: 'docs' | 'notes') => void;
  onSelectNote: (note: StudyNote) => void;
}

export default function Sidebar({
  documents,
  selectedDocIds,
  onToggleDoc,
  onSelectAllDocs,
  notes,
  onAddNote,
  onDeleteNote,
  activeTab,
  setActiveTab,
  onSelectNote,
}: SidebarProps) {
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [showAddNote, setShowAddNote] = useState(false);
  const [searchDoc, setSearchDoc] = useState('');

  // Group documents by category for structured layout
  const categories = Array.from(new Set(documents.map(d => d.category)));

  const filteredDocs = documents.filter(d => 
    d.title.toLowerCase().includes(searchDoc.toLowerCase()) ||
    d.description.toLowerCase().includes(searchDoc.toLowerCase())
  );

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim()) return;
    onAddNote(newNoteTitle, newNoteContent, undefined);
    setNewNoteTitle('');
    setNewNoteContent('');
    setShowAddNote(false);
  };

  return (
    <div id="sidebar-container" className="w-80 border-r border-gray-200 bg-gray-50 flex flex-col h-full overflow-hidden">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <h1 className="font-display font-bold text-xl text-gray-900 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-indigo-600" />
          <span>Gia Sư AI Security</span>
        </h1>
        <p className="text-xs text-gray-500 font-mono mt-1">HCMUTE • KHÔNG GIAN HỌC TẬP</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 bg-white">
        <button
          onClick={() => setActiveTab('docs')}
          className={`flex-1 py-3 text-sm font-medium border-b-2 transition-all ${
            activeTab === 'docs'
              ? 'border-indigo-600 text-indigo-600 bg-indigo-50/20'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          }`}
        >
          Tài liệu nguồn ({selectedDocIds.length}/{documents.length})
        </button>
        <button
          onClick={() => setActiveTab('notes')}
          className={`flex-1 py-3 text-sm font-medium border-b-2 transition-all ${
            activeTab === 'notes'
              ? 'border-indigo-600 text-indigo-600 bg-indigo-50/20'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          }`}
        >
          Sổ tay ghi chú ({notes.length})
        </button>
      </div>

      {/* Search and Main Content */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {activeTab === 'docs' ? (
          <>
            {/* Search documents */}
            <input
              type="text"
              placeholder="Tìm kiếm slide, đề cương..."
              value={searchDoc}
              onChange={(e) => setSearchDoc(e.target.value)}
              className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            {/* Select/Deselect All buttons */}
            <div className="flex gap-2 justify-between items-center text-xs">
              <button
                onClick={() => onSelectAllDocs(true)}
                className="text-indigo-600 hover:underline font-semibold"
              >
                Chọn tất cả tài liệu
              </button>
              <button
                onClick={() => onSelectAllDocs(false)}
                className="text-gray-500 hover:underline"
              >
                Bỏ chọn hết
              </button>
            </div>

            {/* Document Accordion/Groups */}
            <div className="flex flex-col gap-4">
              {categories.map(category => {
                const catDocs = filteredDocs.filter(d => d.category === category);
                if (catDocs.length === 0) return null;

                return (
                  <div key={category} className="flex flex-col gap-1.5">
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                      <Folder className="w-3.5 h-3.5" />
                      {category}
                    </h3>
                    <div className="flex flex-col gap-1 bg-white border border-gray-100 rounded-lg p-1">
                      {catDocs.map(doc => {
                        const isSelected = selectedDocIds.includes(doc.id);
                        return (
                          <div
                            key={doc.id}
                            onClick={() => onToggleDoc(doc.id)}
                            className={`flex items-start gap-2.5 p-2.5 rounded-md cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-indigo-50/50 hover:bg-indigo-50 text-indigo-900'
                                : 'hover:bg-gray-50 text-gray-700'
                            }`}
                          >
                            <button className="mt-0.5 shrink-0 text-indigo-600">
                              {isSelected ? (
                                <CheckSquare className="w-4 h-4" />
                              ) : (
                                <Square className="w-4 h-4 text-gray-400" />
                              )}
                            </button>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-medium truncate">{doc.title}</h4>
                              <p className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">{doc.description}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Custom file drag-and-drop placeholder matching usability pattern */}
            <div className="border border-dashed border-gray-300 rounded-xl p-4 bg-white text-center mt-4">
              <Plus className="w-6 h-6 text-gray-400 mx-auto" />
              <p className="text-xs font-medium text-gray-700 mt-2">Tải thêm tài liệu học tập</p>
              <p className="text-[10px] text-gray-400 mt-1">Kéo thả PDF, Giáo trình, Slide vào đây</p>
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx"
                className="hidden"
                id="doc-file-upload"
                onChange={() => alert('Phiên bản demo này đã nạp đầy đủ hơn 35 tài liệu giáo trình chuẩn của HCMUTE. Bạn có thể sử dụng trực tiếp để ôn tập!')}
              />
              <label
                htmlFor="doc-file-upload"
                className="mt-2 inline-block px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-[11px] font-semibold cursor-pointer transition-all"
              >
                Chọn tệp tin
              </label>
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setShowAddNote(!showAddNote)}
              className="w-full py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-all flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Tạo ghi chú mới</span>
            </button>

            {showAddNote && (
              <form onSubmit={handleCreateNote} className="bg-white border border-indigo-100 rounded-lg p-3 flex flex-col gap-2 shadow-inner animate-fade-in">
                <input
                  type="text"
                  placeholder="Tiêu đề..."
                  value={newNoteTitle}
                  onChange={(e) => setNewNoteTitle(e.target.value)}
                  className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:ring-1 focus:ring-indigo-500"
                />
                <textarea
                  placeholder="Nội dung bài học cần lưu..."
                  rows={4}
                  value={newNoteContent}
                  onChange={(e) => setNewNoteContent(e.target.value)}
                  className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 focus:ring-1 focus:ring-indigo-500 resize-none"
                />
                <div className="flex gap-2 justify-end text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setShowAddNote(false)}
                    className="px-2.5 py-1 text-gray-500 hover:bg-gray-50 rounded"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                  >
                    Lưu
                  </button>
                </div>
              </form>
            )}

            {/* Note list */}
            {notes.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <FileText className="w-10 h-10 mx-auto opacity-50" />
                <p className="text-xs mt-2">Chưa có ghi chú nào được lưu</p>
                <p className="text-[10px] opacity-80 mt-1">Hãy lưu lại các công thức, lệnh thực hành quan trọng trong quá trình học!</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {notes.map(note => (
                  <div
                    key={note.id}
                    onClick={() => onSelectNote(note)}
                    className="p-3 bg-white border border-gray-100 rounded-lg shadow-sm hover:border-indigo-300 hover:shadow-md cursor-pointer transition-all flex justify-between items-start group"
                  >
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-semibold text-gray-900 truncate">{note.title}</h4>
                      <p className="text-[11px] text-gray-500 line-clamp-2 mt-1">{note.content}</p>
                      <span className="text-[9px] text-gray-400 mt-2 block font-mono">{note.createdAt}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteNote(note.id);
                      }}
                      className="text-gray-400 hover:text-red-500 p-1 rounded opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
