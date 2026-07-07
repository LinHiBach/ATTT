import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Document } from '../types';
import { Send, Sparkles, RefreshCw, MessageSquare, AlertCircle, HelpCircle, CheckCircle } from 'lucide-react';

interface ChatAssistantProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  selectedDocIds: string[];
  documents: Document[];
  loading: boolean;
}

export default function ChatAssistant({
  messages,
  onSendMessage,
  selectedDocIds,
  documents,
  loading,
}: ChatAssistantProps) {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const selectedDocs = documents.filter(d => selectedDocIds.includes(d.id));

  // Quick prompt suggestions based on Slide decks & LABs
  const promptSuggestions = [
    { text: 'Giải thích thuật toán RSA bằng sơ đồ 🔑', docId: 'asymmetric-encryption' },
    { text: 'Hướng dẫn từng bước thực hành Lab Tràn Bộ Đệm 💥', docId: 'os-security' },
    { text: 'Viết lệnh IPTable để chặn ping và mở port web 🛡️', docId: 'firewalls-iptables' },
    { text: 'Làm thế nào để khai thác và chống SQL Injection? 💾', docId: 'db-security-sqli' }
  ];

  return (
    <div id="chat-assistant-container" className="flex flex-col h-full bg-white border border-gray-250 rounded-xl overflow-hidden shadow-xs">
      {/* Sourced Documents Info matching NotebookLM */}
      <div className="bg-slate-50 border-b border-gray-150 p-3.5 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-gray-500 uppercase tracking-widest text-[10px] font-mono">Tài liệu tham chiếu hoạt động:</span>
        {selectedDocs.length === 0 ? (
          <span className="text-gray-400 italic">Chưa chọn tài liệu nào. AI sẽ trả lời dựa trên kiến thức phổ thông.</span>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {selectedDocs.map(doc => (
              <span key={doc.id} className="bg-indigo-50 text-indigo-700 font-medium px-2 py-0.5 rounded-md border border-indigo-100/60 max-w-[150px] truncate text-[11px]" title={doc.title}>
                📄 {doc.title.split(':')[0]}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Messages list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col justify-center items-center text-center max-w-md mx-auto space-y-4">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center border border-indigo-100">
              <Sparkles className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="font-display font-bold text-gray-900 text-base">Hỏi đáp cùng Gia Sư AI Security</h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Đặt câu hỏi về lý thuyết mật mã, các bước thực hành LAB mở khóa cổng, khai thác lỗi phần mềm, hoặc giải thích slide bài giảng.
              </p>
            </div>

            {/* Render suggestion chips */}
            <div className="grid grid-cols-1 gap-2 w-full pt-2">
              {promptSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => onSendMessage(suggestion.text)}
                  className="p-3 text-left border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/5 text-xs text-gray-700 rounded-xl transition-all font-medium flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{suggestion.text}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-4xl ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm">
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`rounded-2xl p-4 text-sm leading-relaxed shadow-2xs ${
                    msg.sender === 'user'
                      ? 'bg-gray-900 text-white rounded-br-none'
                      : 'bg-slate-50 text-gray-800 border border-gray-150 rounded-bl-none'
                  }`}
                >
                  {/* Text render supporting Markdown lists & commands */}
                  <div className="space-y-2 whitespace-pre-wrap">
                    {msg.text}
                  </div>
                  
                  {msg.sender === 'ai' && messages[messages.length - 1].id === msg.id && !loading && (
                    <div className="mt-3.5 pt-2.5 border-t border-gray-150 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onSendMessage("Em chưa hiểu phần này lắm. Hãy giải thích đơn giản hơn, cho em ví dụ, so sánh thực tế, vẽ sơ đồ minh họa và cho em một bài tập nhỏ trắc nghiệm nhé!")}
                        className="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100/70 text-amber-800 border border-amber-200/60 text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
                      >
                        🙋 Em chưa hiểu phần này (Giảng lại)
                      </button>
                      <button
                        type="button"
                        onClick={() => onSendMessage("Em đã hiểu phần này rồi! Cảm ơn gia sư rất nhiều.")}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100/70 text-emerald-800 border border-emerald-200/60 text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
                      >
                        💡 Em đã hiểu bài!
                      </button>
                    </div>
                  )}

                  <span className={`text-[9px] block mt-2 text-right ${msg.sender === 'user' ? 'text-gray-400' : 'text-gray-400'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="flex gap-3 justify-start items-center">
                <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center text-white shrink-0">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                </div>
                <div className="bg-slate-50 border border-gray-150 rounded-2xl rounded-bl-none p-4 text-xs text-gray-500 font-mono">
                  Gia sư AI đang phân tích tài liệu và biên soạn bài học...
                </div>
              </div>
            )}
            <div ref={scrollToBottom} />
          </div>
        )}
      </div>

      {/* Input panel form */}
      <div className="border-t border-gray-200 p-4 bg-white">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            placeholder={loading ? 'Vui lòng chờ AI phản hồi...' : 'Hỏi gia sư AI: Ví dụ, "Làm thế nào để tính d trong RSA?"'}
            disabled={loading}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-sans"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || loading}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:hover:bg-indigo-600 px-4 py-2.5 rounded-xl text-white font-semibold transition-all cursor-pointer shadow-sm flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[10px] text-gray-400 text-center mt-2.5 font-mono">
          Giao tiếp an toàn thông qua Giao diện Lập trình Server-Side Gemini 3.5 API
        </p>
      </div>
    </div>
  );
}
