import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  MessageSquare, 
  Terminal, 
  HelpCircle, 
  FileText, 
  ChevronRight, 
  GraduationCap, 
  BookOpen, 
  User 
} from 'lucide-react';
import Sidebar from './components/Sidebar';
import ChatAssistant from './components/ChatAssistant';
import InteractiveLabs from './components/InteractiveLabs';
import QuizModule from './components/QuizModule';
import StudyGuides from './components/StudyGuides';
import Dashboard from './components/Dashboard';
import DocumentManager from './components/DocumentManager';
import { courseDocuments } from './data/chapters';
import { Document, ChatMessage, StudyNote } from './types';

export default function App() {
  // Documents state loaded from chapters dataset
  const [documents, setDocuments] = useState<Document[]>(courseDocuments);
  
  // Grounded context documents (fed into Chat)
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>(['crypto-intro', 'symmetric-encryption', 'asymmetric-encryption']);
  
  // Workspace and Sidebar UI tabs
  const [workspaceMode, setWorkspaceMode] = useState<'dashboard' | 'docs' | 'chat' | 'labs' | 'quiz' | 'guides'>('dashboard');
  const [sidebarTab, setSidebarTab] = useState<'docs' | 'notes'>('docs');
  
  // Selected doc ID specifically for Quizzes & Guides
  const [focusedDocId, setFocusedDocId] = useState<string>('symmetric-encryption');

  // Bookmarked, Completed, and Quiz statistics states with localStorage persistence
  const [completedDocIds, setCompletedDocIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('completedDocIds');
    return saved ? JSON.parse(saved) : ['crypto-intro', 'crypto-curriculum', 'lab1-ciphers-exercise'];
  });

  const [bookmarkedDocIds, setBookmarkedDocIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('bookmarkedDocIds');
    return saved ? JSON.parse(saved) : ['symmetric-encryption', 'lab2-symmetric-exercise'];
  });

  const [quizStats, setQuizStats] = useState<{ answered: number; correct: number }>(() => {
    const saved = localStorage.getItem('quizStats');
    return saved ? JSON.parse(saved) : { answered: 12, correct: 10 };
  });

  useEffect(() => {
    localStorage.setItem('completedDocIds', JSON.stringify(completedDocIds));
  }, [completedDocIds]);

  useEffect(() => {
    localStorage.setItem('bookmarkedDocIds', JSON.stringify(bookmarkedDocIds));
  }, [bookmarkedDocIds]);

  useEffect(() => {
    localStorage.setItem('quizStats', JSON.stringify(quizStats));
  }, [quizStats]);

  // Chat conversation logs state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Chào mừng bạn đến với Không gian Ôn thi môn An toàn thông tin (FIT-HCMUTE)! 👋\n\nTôi là Gia sư AI được huấn luyện dựa trên chính xác 35+ slide bài giảng và hướng dẫn LAB của bạn.\n\nHãy tích chọn các tài liệu nguồn ở thanh bên trái hoặc thư viện để tôi lấy ngữ cảnh trả lời. Nếu bạn gặp khó khăn ở phần nào, chỉ cần hỏi hoặc bấm nút "Tôi chưa hiểu" - tôi sẽ giảng bài chi tiết cho bạn!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [loadingChat, setLoadingChat] = useState(false);

  // Study notes state
  const [notes, setNotes] = useState<StudyNote[]>([
    {
      id: 'n1',
      title: 'Hệ mật RSA & Euclid mở rộng',
      content: 'Mã hóa: C = M^e mod n. Giải mã: M = C^d mod n. Khóa công khai {e, n}, Khóa bí mật {d, n}. Cần nắm vững cách dùng Euclid mở rộng tính d = e^-1 mod Phi(n).',
      createdAt: '2026-07-07'
    }
  ]);

  // Fetch documents from server on load (falls back to local chapters data)
  useEffect(() => {
    fetch('/api/documents')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setDocuments(data);
        }
      })
      .catch(err => console.log('Sử dụng bộ dữ liệu tài liệu 35 files nạp sẵn.', err));
  }, []);

  const handleToggleDoc = (id: string) => {
    setSelectedDocIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSelectAllDocs = (select: boolean) => {
    if (select) {
      setSelectedDocIds(documents.map(d => d.id));
    } else {
      setSelectedDocIds([]);
    }
  };

  const handleToggleComplete = (id: string) => {
    setCompletedDocIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedDocIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleAnswerQuestion = (isCorrect: boolean) => {
    setQuizStats(prev => ({
      answered: prev.answered + 1,
      correct: prev.correct + (isCorrect ? 1 : 0)
    }));
  };

  const handleAddNote = (title: string, content: string, docId?: string) => {
    const newNote: StudyNote = {
      id: Date.now().toString(),
      title,
      content,
      docId,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const handleSelectNote = (note: StudyNote) => {
    handleSendMessage(`Gia sư ơi, giải thích thêm cho em về phần ghi chú này: "${note.title}: ${note.content}"`);
  };

  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setWorkspaceMode('chat');
    setLoadingChat(true);

    try {
      const chatHistory = [...messages, userMsg];
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: chatHistory,
          selectedDocIds: selectedDocIds
        })
      });

      const data = await response.json();
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.text || 'Tôi gặp chút khó khăn khi kết nối máy chủ.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: 'Lỗi kết nối mạng hoặc khóa API của bạn chưa được nạp đầy đủ. Bạn hãy kiểm tra lại mục Secrets trong cài đặt ứng dụng!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoadingChat(false);
    }
  };

  const handleDashboardNavigate = (mode: 'chat' | 'labs' | 'quiz' | 'guides' | 'docs', docId?: string) => {
    if (docId) {
      setFocusedDocId(docId);
      if (!selectedDocIds.includes(docId)) {
        setSelectedDocIds(prev => [...prev, docId]);
      }
    }
    setWorkspaceMode(mode as any);
  };

  return (
    <div className="flex h-screen bg-white font-sans text-gray-800 antialiased overflow-hidden">
      {/* Left Sidebar for source checklist & study notes */}
      <Sidebar
        documents={documents}
        selectedDocIds={selectedDocIds}
        onToggleDoc={handleToggleDoc}
        onSelectAllDocs={handleSelectAllDocs}
        notes={notes}
        onAddNote={handleAddNote}
        onDeleteNote={handleDeleteNote}
        activeTab={sidebarTab}
        setActiveTab={setSidebarTab}
        onSelectNote={handleSelectNote}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top bar header */}
        <header className="h-14 border-b border-gray-200 px-6 flex items-center justify-between bg-white shrink-0 shadow-2xs">
          <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            <span className="font-semibold text-gray-900">Không Gian Ôn Tập An Toàn Thông Tin</span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full font-semibold border border-indigo-150">
              Chế độ {
                workspaceMode === 'dashboard' ? '📊 Bảng điều khiển' :
                workspaceMode === 'docs' ? '📂 Thư viện tài liệu' :
                workspaceMode === 'chat' ? '💬 Hỏi đáp AI' : 
                workspaceMode === 'labs' ? '💥 Phòng LAB ảo' : 
                workspaceMode === 'quiz' ? '📝 Luyện đề' : '📋 AI Soạn tóm tắt'
              }
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-gray-500 hidden sm:inline">Sinh viên: huybach219@gmail.com</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
              HB
            </div>
          </div>
        </header>

        {/* Dynamic Nav Tabs (ChatGPT & Studio style) */}
        <div className="bg-slate-50 border-b border-gray-200 px-6 py-2 flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            onClick={() => setWorkspaceMode('dashboard')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              workspaceMode === 'dashboard'
                ? 'bg-white text-indigo-700 shadow-2xs border border-gray-200'
                : 'text-gray-500 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-indigo-500" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setWorkspaceMode('docs')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              workspaceMode === 'docs'
                ? 'bg-white text-indigo-700 shadow-2xs border border-gray-200'
                : 'text-gray-500 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            <BookOpen className="w-4 h-4 text-indigo-500" />
            <span>Quản lý tài liệu (35)</span>
          </button>

          <button
            onClick={() => setWorkspaceMode('chat')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              workspaceMode === 'chat'
                ? 'bg-white text-indigo-700 shadow-2xs border border-gray-200'
                : 'text-gray-500 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span>Gia sư AI Chat</span>
          </button>

          <button
            onClick={() => setWorkspaceMode('guides')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              workspaceMode === 'guides'
                ? 'bg-white text-indigo-700 shadow-2xs border border-gray-200'
                : 'text-gray-500 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            <FileText className="w-4 h-4 text-indigo-500" />
            <span>AI Soạn tóm tắt</span>
          </button>

          <button
            onClick={() => setWorkspaceMode('quiz')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              workspaceMode === 'quiz'
                ? 'bg-white text-indigo-700 shadow-2xs border border-gray-200'
                : 'text-gray-500 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-indigo-500" />
            <span>Luyện Trắc Nghiệm</span>
          </button>

          <button
            onClick={() => setWorkspaceMode('labs')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              workspaceMode === 'labs'
                ? 'bg-white text-indigo-700 shadow-2xs border border-gray-200'
                : 'text-gray-500 hover:text-gray-900 hover:bg-white/50'
            }`}
          >
            <Terminal className="w-4 h-4 text-indigo-500" />
            <span>Phòng LAB ảo</span>
          </button>
        </div>

        {/* Central Workspace views */}
        <div className="flex-1 overflow-hidden p-6 bg-slate-50/20">
          {workspaceMode === 'dashboard' && (
            <Dashboard
              documents={documents}
              completedDocIds={completedDocIds}
              bookmarkedDocIds={bookmarkedDocIds}
              onToggleComplete={handleToggleComplete}
              onNavigate={handleDashboardNavigate}
              quizStats={quizStats}
            />
          )}

          {workspaceMode === 'docs' && (
            <DocumentManager
              documents={documents}
              selectedDocIds={selectedDocIds}
              bookmarkedDocIds={bookmarkedDocIds}
              completedDocIds={completedDocIds}
              onToggleDoc={handleToggleDoc}
              onToggleBookmark={handleToggleBookmark}
              onToggleComplete={handleToggleComplete}
              onSelectAllDocs={handleSelectAllDocs}
              onNavigate={handleDashboardNavigate}
            />
          )}

          {workspaceMode === 'chat' && (
            <ChatAssistant
              messages={messages}
              onSendMessage={handleSendMessage}
              selectedDocIds={selectedDocIds}
              documents={documents}
              loading={loadingChat}
            />
          )}

          {workspaceMode === 'labs' && (
            <InteractiveLabs />
          )}

          {workspaceMode === 'quiz' && (
            <QuizModule
              documents={documents}
              selectedDocId={focusedDocId}
              onSelectDocId={setFocusedDocId}
              onAnswerQuestion={handleAnswerQuestion}
            />
          )}

          {workspaceMode === 'guides' && (
            <StudyGuides
              documents={documents}
              selectedDocId={focusedDocId}
              onSelectDocId={setFocusedDocId}
            />
          )}
        </div>
      </div>
    </div>
  );
}
