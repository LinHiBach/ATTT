import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Shield, RefreshCw, Key, HelpCircle, Layers, Send, Check, X, AlertTriangle, Play, Sparkles, BookOpen, FileText } from 'lucide-react';
import { courseDocuments } from '../data/chapters';

export default function InteractiveLabs() {
  const [labTab, setLabTab] = useState<'ciphers' | 'stack-overflow' | 'iptables' | 'lab-assistant'>('lab-assistant');

  // Socratic LAB Assistant States
  const labDocs = courseDocuments.filter(d => d.type === 'lab');
  const [selectedLabId, setSelectedLabId] = useState<string>(labDocs[0]?.id || 'lab1-ciphers-exercise');
  const [labMessages, setLabMessages] = useState<{ id: string; sender: 'student' | 'ai'; text: string; timestamp: string }[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Xin chào! Tôi là Trợ lý Socratic LAB môn An toàn thông tin. 🧠\n\nTôi ở đây để dẫn dắt bạn thực hành bài LAB, giải thích cú pháp dòng lệnh, kết quả mong đợi và xâu chuỗi với lý thuyết bảo mật.\n\n⚠️ **Lưu ý**: Tôi sẽ chỉ đưa ra các gợi ý và câu hỏi định hướng (Socratic), không chép sẵn mã nguồn hay cung cấp đáp án ngay lập tức để giúp bạn tự nâng cao tư duy thực chiến!\n\nHãy chọn bài LAB và bắt đầu hỏi tôi nhé.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputLabText, setInputLabText] = useState<string>('');
  const [loadingLabChat, setLoadingLabChat] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const activeLabDoc = courseDocuments.find(d => d.id === selectedLabId);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [labMessages]);

  const handleSendLabMessage = async (customText?: string) => {
    const textToSend = customText || inputLabText;
    if (!textToSend.trim()) return;

    if (!customText) setInputLabText('');

    const newStudentMsg = {
      id: Date.now().toString(),
      sender: 'student' as const,
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setLabMessages(prev => [...prev, newStudentMsg]);
    setLoadingLabChat(true);

    try {
      const formattedHistory = [...labMessages, newStudentMsg].map(msg => ({
        sender: msg.sender === 'student' ? 'user' : 'ai',
        text: msg.text
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: formattedHistory,
          selectedDocIds: [selectedLabId],
          isLabAssistant: true
        })
      });

      const data = await response.json();
      const newAiMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'ai' as const,
        text: data.text || 'Tôi gặp chút khó khăn khi kết nối đến máy chủ Gia sư.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setLabMessages(prev => [...prev, newAiMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'ai' as const,
        text: 'Có lỗi xảy ra khi kết nối máy chủ AI. Vui lòng thử lại!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setLabMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoadingLabChat(false);
    }
  };

  // ==========================================
  // 1. CAESAR & PLAYFAIR STATES & LOGIC
  // ==========================================
  const [caesarShift, setCaesarShift] = useState<number>(3);
  const [caesarPlain, setCaesarPlain] = useState<string>('HCMUTE');
  const [caesarOutput, setCaesarOutput] = useState<string>('');

  const [playfairKey, setPlayfairKey] = useState<string>('SECURITY');
  const [playfairInput, setPlayfairInput] = useState<string>('HELLO');
  const [playfairMatrix, setPlayfairMatrix] = useState<string[][]>([]);
  const [playfairOutput, setPlayfairOutput] = useState<string>('');

  // Caesar Encryption Effect
  useEffect(() => {
    let out = '';
    const text = caesarPlain.toUpperCase();
    for (let i = 0; i < text.length; i++) {
      const code = text.charCodeAt(i);
      if (code >= 65 && code <= 90) {
        const shifted = ((code - 65 + caesarShift) % 26) + 65;
        out += String.fromCharCode(shifted);
      } else {
        out += text[i];
      }
    }
    setCaesarOutput(out);
  }, [caesarPlain, caesarShift]);

  // Playfair Matrix & Encrypt Effect
  useEffect(() => {
    const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'; // J combined with I
    const keyClean = playfairKey.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
    const seen = new Set<string>();
    const matrixFlat: string[] = [];

    for (const char of keyClean) {
      if (!seen.has(char)) {
        seen.add(char);
        matrixFlat.push(char);
      }
    }
    for (const char of alphabet) {
      if (!seen.has(char)) {
        seen.add(char);
        matrixFlat.push(char);
      }
    }

    const grid: string[][] = [];
    for (let r = 0; r < 5; r++) {
      grid.push(matrixFlat.slice(r * 5, (r + 1) * 5));
    }
    setPlayfairMatrix(grid);

    // Playfair encryption logic
    let inputClean = playfairInput.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
    if (!inputClean) {
      setPlayfairOutput('');
      return;
    }
    if (inputClean.length % 2 !== 0) inputClean += 'X';

    const findPos = (c: string) => {
      for (let r = 0; r < 5; r++) {
        for (let col = 0; col < 5; col++) {
          if (grid[r][col] === c) return { r, col };
        }
      }
      return { r: 0, col: 0 };
    };

    let encrypted = '';
    for (let i = 0; i < inputClean.length; i += 2) {
      const p1 = findPos(inputClean[i]);
      const p2 = findPos(inputClean[i + 1]);

      if (p1.r === p2.r) {
        // Same row: shift right
        encrypted += grid[p1.r][(p1.col + 1) % 5];
        encrypted += grid[p2.r][(p2.col + 1) % 5];
      } else if (p1.col === p2.col) {
        // Same col: shift down
        encrypted += grid[(p1.r + 1) % 5][p1.col];
        encrypted += grid[(p2.r + 1) % 5][p2.col];
      } else {
        // Box swap
        encrypted += grid[p1.r][p2.col];
        encrypted += grid[p2.r][p1.col];
      }
    }
    setPlayfairOutput(encrypted);
  }, [playfairKey, playfairInput]);


  // ==========================================
  // 2. STACK FRAME SIMULATOR STATES & LOGIC
  // ==========================================
  const [stackInputText, setStackInputText] = useState<string>('A'.repeat(24) + 'EIP_');
  const bufferSize = 24;
  const ebpSize = 4;
  const eipSize = 4;
  const totalStackCells = bufferSize + ebpSize + eipSize;

  const renderStackBytes = () => {
    const bytes: { index: number; type: 'buffer' | 'ebp' | 'eip'; label: string; value: string; isOverwritten: boolean }[] = [];
    
    for (let i = 0; i < totalStackCells; i++) {
      let type: 'buffer' | 'ebp' | 'eip' = 'buffer';
      let label = `buffer[${i}]`;
      if (i >= bufferSize && i < bufferSize + ebpSize) {
        type = 'ebp';
        label = `Saved EBP [byte ${i - bufferSize}]`;
      } else if (i >= bufferSize + ebpSize) {
        type = 'eip';
        label = `Saved EIP (Return Address) [byte ${i - bufferSize - ebpSize}]`;
      }

      const inputChar = stackInputText[i] || '';
      const isOverwritten = i >= bufferSize && inputChar !== '';

      bytes.push({
        index: i,
        type,
        label,
        value: inputChar ? `${inputChar} (0x${inputChar.charCodeAt(0).toString(16).toUpperCase()})` : '0x00 (NULL)',
        isOverwritten
      });
    }

    return bytes.reverse();
  };

  const exploitedSuccessful = stackInputText.length >= 28;

  // ==========================================
  // 3. IPTABLES FIREWALL STATES & LOGIC
  // ==========================================
  const [firewallRules, setFirewallRules] = useState<{ id: string; chain: string; proto: string; dport: string; target: 'ACCEPT' | 'DROP' | 'REJECT' }[]>([
    { id: '1', chain: 'INPUT', proto: 'icmp', dport: 'any', target: 'DROP' },
    { id: '2', chain: 'INPUT', proto: 'tcp', dport: '80', target: 'ACCEPT' }
  ]);
  const [packetProto, setPacketProto] = useState<string>('icmp');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    '# iptables -A INPUT -p icmp -j DROP',
    '# iptables -A INPUT -p tcp --dport 80 -j ACCEPT',
    'System: Firewall running. Standing by for packet simulation...'
  ]);

  const handleAddRule = (proto: string, target: 'ACCEPT' | 'DROP' | 'REJECT') => {
    const newId = (firewallRules.length + 1).toString();
    const newRule = { id: newId, chain: 'INPUT', proto, dport: proto === 'tcp' ? '80' : 'any', target };
    setFirewallRules([...firewallRules, newRule]);
    setTerminalLogs(prev => [
      ...prev,
      `# iptables -A INPUT -p ${proto} ${proto === 'tcp' ? '--dport 80' : ''} -j ${target}`,
      `System: Đã nạp luật firewall mới thành công!`
    ]);
  };

  const handleResetFirewall = () => {
    setFirewallRules([]);
    setTerminalLogs([
      '# iptables -F',
      'System: Đã xóa toàn bộ luật cũ (Firewall Flush). Hệ thống mở hoàn toàn!'
    ]);
  };

  const simulatePacket = (proto: string) => {
    setTerminalLogs(prev => [...prev, `[Packet Simulator] Sending packet: Protocol=${proto.toUpperCase()} to Port=${proto === 'tcp' ? '80' : 'any'}...`]);
    
    const matchingRule = firewallRules.find(r => r.proto === proto);
    
    setTimeout(() => {
      if (matchingRule) {
        if (matchingRule.target === 'DROP') {
          setTerminalLogs(prev => [
            ...prev,
            `🛡️ IPTable MATCH (Rule ID: ${matchingRule.id}): TARGET=DROP. Gói tin bị vứt bỏ im lặng.`,
            `RESULT: CONNECTION TIMEOUT (Ping/Request failed)`
          ]);
        } else if (matchingRule.target === 'REJECT') {
          setTerminalLogs(prev => [
            ...prev,
            `🛡️ IPTable MATCH (Rule ID: ${matchingRule.id}): TARGET=REJECT. Trả về lỗi ICMP Port Unreachable.`,
            `RESULT: CONNECTION REFUSED`
          ]);
        } else {
          setTerminalLogs(prev => [
            ...prev,
            `🛡️ IPTable MATCH (Rule ID: ${matchingRule.id}): TARGET=ACCEPT. Gói tin đi qua an toàn!`,
            `RESULT: SUCCESS (200 OK / Response received)`
          ]);
        }
      } else {
        setTerminalLogs(prev => [
          ...prev,
          `⚠️ Không khớp luật nào (Default Policy: ACCEPT). Gói tin được thông qua!`,
          `RESULT: SUCCESS`
        ]);
      }
    }, 400);
  };

  return (
    <div id="interactive-labs" className="flex flex-col h-full bg-white overflow-hidden rounded-xl border border-gray-200">
      {/* Labs Header Nav */}
      <div className="flex bg-gray-950 px-6 py-2 border-b border-gray-800 justify-between items-center text-xs">
        <div className="flex gap-2 items-center text-indigo-400 font-mono">
          <Terminal className="w-4 h-4 animate-pulse" />
          <span>PHÒNG THÍ NGHIỆM SIMULATOR LỖ HỔNG & MẬT MÃ</span>
        </div>
        <div className="flex gap-2 bg-gray-900 p-0.5 rounded-lg border border-gray-800 flex-wrap">
          <button
            onClick={() => setLabTab('lab-assistant')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer ${
              labTab === 'lab-assistant'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>Trợ Lý Socratic LAB</span>
          </button>
          <button
            onClick={() => setLabTab('ciphers')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              labTab === 'ciphers'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            Mã hóa Caesar & Playfair
          </button>
          <button
            onClick={() => setLabTab('stack-overflow')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
              labTab === 'stack-overflow'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            Simulate Tràn Bộ Đệm
          </button>
          <button
            onClick={() => setLabTab('iptables')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              labTab === 'iptables'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            Tường Lửa IPTables
          </button>
        </div>
      </div>

      {/* Main Sandbox viewports */}
      <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
        {labTab === 'ciphers' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Caesar Panel */}
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                <h3 className="font-display font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full"></span>
                  Caesar Cipher Simulator
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Thuật toán dịch chuyển k vị trí trong bảng chữ cái để tạo bản mã.
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 block mb-1">Dịch chuyển (k): {caesarShift}</label>
                    <input 
                      type="range" 
                      min="0" 
                      max="25" 
                      value={caesarShift} 
                      onChange={(e) => setCaesarShift(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Bản rõ (Plaintext)</label>
                    <input 
                      type="text" 
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-mono text-sm uppercase"
                      placeholder="HCMUTE"
                      value={caesarPlain}
                      onChange={(e) => setCaesarPlain(e.target.value)}
                    />
                  </div>
                  <div className="p-4 bg-gray-900 text-green-400 rounded-xl font-mono text-xs border border-gray-100 space-y-1">
                    <p className="text-gray-500 mb-1">Mô phỏng phép toán: C = (p + {caesarShift}) mod 26</p>
                    <div>Bản rõ: {caesarPlain.toUpperCase() || 'NULL'}</div>
                    <div className="text-sm font-bold text-yellow-300">Bản mã: {caesarOutput}</div>
                  </div>
                </div>
              </div>

              {/* Playfair Panel */}
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                <h3 className="font-display font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full"></span>
                  Playfair Matrix Generator
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Sắp xếp từ khóa vào ma trận 5x5, ghép cặp ký tự và mã hóa dựa trên hình học.
                </p>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Từ khóa (Key):</label>
                      <input 
                        type="text" 
                        value={playfairKey}
                        onChange={(e) => setPlayfairKey(e.target.value.toUpperCase().slice(0, 15))}
                        className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Bản rõ:</label>
                      <input 
                        type="text" 
                        value={playfairInput}
                        onChange={(e) => setPlayfairInput(e.target.value.toUpperCase())}
                        className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-mono"
                      />
                    </div>
                  </div>

                  {/* Matrix visualization */}
                  <div className="flex justify-center p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <table className="border-collapse border-2 border-gray-700 bg-white">
                      <tbody>
                        {playfairMatrix.map((row, r) => (
                          <tr key={r}>
                            {row.map((cell, c) => (
                              <td key={c} className="w-8 h-8 border border-gray-200 text-center font-mono font-bold text-xs text-gray-800">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="p-3 bg-gray-900 text-green-400 rounded font-mono text-xs space-y-1">
                    <div className="text-[10px] text-gray-500 font-bold mb-1">PLAYFAIR CIPHERTEXT OUTPUT</div>
                    <div>Cặp ký tự: {playfairInput.replace(/J/g, 'I')}</div>
                    <div className="text-sm font-bold text-yellow-300 break-all">Bản mã: {playfairOutput || 'NULL'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* OS Stack simulation */}
        {labTab === 'stack-overflow' && (
          <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="font-display text-xl font-semibold text-gray-900 flex items-center gap-2">
                    💥 Stack Frame & Buffer Overflow Simulator
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    Trực quan hóa cách một Buffer Overflow ghi đè các thanh ghi EBP, EIP để hijack chương trình (Slide 10-17).
                  </p>
                </div>
                <div className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 font-mono">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Vulnerability Active</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                {/* Interactive controller panel */}
                <div className="lg:col-span-1 space-y-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-gray-200 space-y-3">
                    <h3 className="font-semibold text-xs text-gray-400 uppercase tracking-widest font-mono">Cấu hình payload</h3>
                    
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Kích thước buffer gốc: <strong className="font-mono text-indigo-600">24 Bytes</strong>
                      </label>
                      <p className="text-[10px] text-gray-400">Khai báo: <code className="bg-gray-100 px-1 py-0.5 rounded">char buffer[24]</code></p>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Chuỗi ký tự nhập vào:</label>
                      <textarea
                        rows={3}
                        className="w-full px-3 py-2 font-mono text-xs bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        value={stackInputText}
                        onChange={(e) => setStackInputText(e.target.value)}
                        placeholder="Nhập payload..."
                      />
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setStackInputText('A'.repeat(24))}
                        className="flex-1 py-1 bg-gray-200 hover:bg-gray-300 rounded text-[11px] font-semibold text-gray-700 transition-colors"
                      >
                        Vừa khít (24B)
                      </button>
                      <button
                        onClick={() => setStackInputText('A'.repeat(24) + 'EBP_' + 'wanted_address_0x08048414')}
                        className="flex-1 py-1 bg-red-100 hover:bg-red-200 text-red-800 rounded text-[11px] font-semibold transition-colors"
                      >
                        Tràn EIP (Hijack)
                      </button>
                    </div>
                  </div>

                  {/* Visual Status Indicator */}
                  <div className={`p-4 rounded-xl border text-sm space-y-2 ${
                    exploitedSuccessful 
                      ? 'bg-red-50 border-red-200 text-red-900' 
                      : 'bg-green-50 border-green-200 text-green-900'
                  }`}>
                    {exploitedSuccessful ? (
                      <div className="space-y-2">
                        <h4 className="font-bold flex items-center gap-1 text-red-700">
                          <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                          HACKED: Stack Smashed!
                        </h4>
                        <p className="text-xs text-red-700 leading-relaxed">
                          Bạn đã vượt qua mốc bảo vệ 24-byte của buffer! Dữ liệu của bạn đã ghi đè hoàn toàn <strong>Saved EBP</strong> và con trỏ lệnh <strong>Saved EIP (Return Address)</strong>. Khi hàm trả về, CPU sẽ nhảy đến địa chỉ mã độc thực thi!
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <h4 className="font-bold flex items-center gap-1 text-green-700">
                          <Check className="w-4 h-4 text-green-600 shrink-0" />
                          Safe execution state
                        </h4>
                        <p className="text-xs text-green-700 leading-relaxed">
                          Dữ liệu nhập ({stackInputText.length} bytes) nằm trọn trong ranh giới an toàn của mảng 24-byte. Không có tràn bộ đệm xảy ra.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Vertical visual stack frame */}
                <div className="lg:col-span-2 flex flex-col gap-3">
                  <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    <span>Sơ đồ Stack trong RAM của hàm bof()</span>
                  </h3>
                  <div className="bg-gray-950 rounded-xl p-4 font-mono text-[11px] text-gray-300 border border-gray-800 space-y-1.5 overflow-y-auto max-h-[350px]">
                    <div className="text-gray-500 border-b border-gray-800 pb-1 text-center flex justify-between">
                      <span>Phân vùng Stack (Địa chỉ giảm dần ⬇️)</span>
                      <span>Giá trị nạp</span>
                    </div>

                    {/* Render Overwritten cells visual */}
                    <div className={`border p-2.5 rounded-lg flex justify-between transition-all ${
                      stackInputText.length >= 32 ? 'border-red-500 bg-red-950/20' : 'border-gray-800 bg-gray-900/50'
                    }`}>
                      <span className="text-red-400 font-semibold">Saved EIP (Return Address)</span>
                      <span className="text-red-400 font-bold">{stackInputText.length >= 32 ? '0x08048414 [wanted()]' : '0x0804844E [main()]'}</span>
                    </div>

                    <div className={`border p-2.5 rounded-lg flex justify-between transition-all ${
                      stackInputText.length >= 28 ? 'border-orange-500 bg-orange-950/20' : 'border-gray-800 bg-gray-900/50'
                    }`}>
                      <span className="text-orange-400 font-semibold">Saved EBP (Frame Pointer)</span>
                      <span className="text-orange-400 font-bold">{stackInputText.length >= 28 ? '0x41414141 [Overwritten]' : '0xBFFFF440'}</span>
                    </div>

                    <div className="border border-indigo-500/30 bg-indigo-950/10 p-2.5 rounded-lg">
                      <div className="flex justify-between mb-1.5">
                        <span className="text-indigo-400 font-semibold">char buffer[24]</span>
                        <span className="text-indigo-450 font-semibold">{Math.min(stackInputText.length, 24)}/24 Bytes</span>
                      </div>
                      <div className="grid grid-cols-8 gap-1">
                        {Array.from({ length: 24 }).map((_, bIdx) => {
                          const hasChar = stackInputText[bIdx];
                          return (
                            <div key={bIdx} className={`h-8 flex items-center justify-center border rounded font-mono text-xs ${
                              hasChar ? 'bg-indigo-950/60 border-indigo-500 text-indigo-300' : 'bg-gray-900 border-gray-800 text-gray-600'
                            }`}>
                              {hasChar || '00'}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* IPTables page */}
        {labTab === 'iptables' && (
          <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h2 className="font-display text-xl font-semibold text-gray-900 flex items-center gap-2">
                🛡️ IPTable Firewall & Packet Filtering Simulator
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Lập trình các luật lọc gói tin trên xích INPUT và mô phỏng truyền gói tin thực tế (Slide 11-13).
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                {/* Controller of rules */}
                <div className="space-y-5">
                  <div className="bg-slate-50 p-5 rounded-xl border border-gray-200 space-y-4">
                    <h3 className="font-semibold text-sm text-gray-800">Thêm luật lọc gói mới:</h3>
                    
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className="block text-xs font-medium text-gray-700 mb-1">Giao thức / Cổng:</label>
                        <select
                          className="w-full text-xs border border-gray-300 rounded px-2.5 py-1.5 bg-white focus:ring-1 focus:ring-indigo-500"
                          value={packetProto}
                          onChange={(e) => setPacketProto(e.target.value)}
                        >
                          <option value="icmp">ICMP (Ping Requests)</option>
                          <option value="tcp">TCP Web (Port 80 / HTTP)</option>
                          <option value="telnet">TCP Telnet (Port 23 / Cleartext)</option>
                        </select>
                      </div>

                      <div className="flex-1">
                        <label className="block text-xs font-medium text-gray-700 mb-1">Hành động (Target):</label>
                        <select
                          className="w-full text-xs border border-gray-300 rounded px-2.5 py-1.5 bg-white focus:ring-1 focus:ring-indigo-500"
                          id="rule-target-selector-inner"
                        >
                          <option value="DROP">DROP (Bỏ im lặng)</option>
                          <option value="REJECT">REJECT (Báo từ chối)</option>
                          <option value="ACCEPT">ACCEPT (Cho phép)</option>
                        </select>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        const targetSelect = document.getElementById('rule-target-selector-inner') as HTMLSelectElement;
                        const target = (targetSelect?.value || 'DROP') as 'ACCEPT' | 'DROP' | 'REJECT';
                        handleAddRule(packetProto, target);
                      }}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs font-semibold transition-colors shadow-sm"
                    >
                      Nạp luật vào bảng FILTER / INPUT Chain
                    </button>
                  </div>

                  {/* Active rule lists */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-gray-500 uppercase tracking-widest">Danh sách xích luật hoạt động</span>
                      <button onClick={handleResetFirewall} className="text-red-650 hover:underline text-xs font-medium">Reset bảng lọc</button>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                      {firewallRules.length === 0 ? (
                        <div className="p-6 text-center text-xs text-gray-400">
                          Bảng lọc rỗng. Chính sách mặc định: ACCEPT mọi kết nối.
                        </div>
                      ) : (
                        firewallRules.map((rule, idx) => (
                          <div key={rule.id} className="p-3 flex justify-between items-center bg-indigo-50/10">
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-mono font-bold text-gray-400">#{idx + 1}</span>
                              <div className="text-xs">
                                <span className="font-semibold text-indigo-700 mr-2">{rule.chain}</span>
                                <span className="font-mono text-gray-600">proto: {rule.proto.toUpperCase()} {rule.dport !== 'any' ? `dport: ${rule.dport}` : ''}</span>
                              </div>
                            </div>
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                              rule.target === 'ACCEPT' ? 'bg-green-100 text-green-800' : rule.target === 'DROP' ? 'bg-gray-100 text-gray-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {rule.target}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                {/* Simulated live network and package terminal logs */}
                <div className="bg-gray-900 rounded-xl p-5 text-white flex flex-col h-[400px]">
                  <h3 className="font-mono text-xs font-bold text-gray-400 mb-3 pb-2 border-b border-gray-800 flex justify-between items-center">
                    <span>MÔ PHỎNG GÓI TIN & CONSOLE LOG</span>
                    <span className="text-[10px] text-green-400 animate-pulse">● FIREWALL LIVE</span>
                  </h3>

                  {/* Packet buttons */}
                  <div className="flex gap-2 mb-4">
                    <button
                      onClick={() => simulatePacket('icmp')}
                      className="flex-1 py-1.5 bg-gray-800 hover:bg-gray-700 text-[11px] font-semibold rounded transition-colors text-indigo-300"
                    >
                      Bắn gói PING
                    </button>
                    <button
                      onClick={() => simulatePacket('tcp')}
                      className="flex-1 py-1.5 bg-gray-800 hover:bg-gray-700 text-[11px] font-semibold rounded transition-colors text-green-300"
                    >
                      Bắn gói HTTP (Port 80)
                    </button>
                    <button
                      onClick={() => simulatePacket('telnet')}
                      className="flex-1 py-1.5 bg-gray-800 hover:bg-gray-700 text-[11px] font-semibold rounded transition-colors text-red-300"
                    >
                      Bắn gói Telnet (Port 23)
                    </button>
                  </div>

                  {/* Terminal console */}
                  <div className="flex-1 bg-black/50 border border-gray-800 rounded-lg p-3 font-mono text-[11px] overflow-y-auto space-y-1.5">
                    {terminalLogs.map((log, index) => {
                      let color = 'text-gray-300';
                      if (log.startsWith('#')) color = 'text-blue-400';
                      else if (log.includes('MATCH')) color = 'text-yellow-450';
                      else if (log.includes('SUCCESS')) color = 'text-green-400';
                      else if (log.includes('failed') || log.includes('REFUSED')) color = 'text-red-400';
                      
                      return (
                        <div key={index} className={color}>
                          {log}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {labTab === 'lab-assistant' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full min-h-[500px] animate-fade-in">
            {/* Left side: Lab Guide Metadata Panel */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  <span className="font-display font-bold text-gray-900 text-sm">Tài liệu thực hành LAB</span>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-500">Chọn bài thực hành (LAB):</label>
                  <select
                    value={selectedLabId}
                    onChange={(e) => {
                      setSelectedLabId(e.target.value);
                      setLabMessages([
                        {
                          id: 'welcome',
                          sender: 'ai',
                          text: `Tôi đã tải ngữ cảnh bài LAB: **${courseDocuments.find(d => d.id === e.target.value)?.title}**.\n\nHãy bấm các phím tắt gợi ý bên cạnh hoặc gửi lời nhắn để tôi đồng hành cùng bạn thực hành nhé!`,
                          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        }
                      ]);
                    }}
                    className="w-full text-xs border border-gray-200 rounded-xl p-2.5 bg-gray-50 font-medium focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                  >
                    {labDocs.map(doc => (
                      <option key={doc.id} value={doc.id}>{doc.title}</option>
                    ))}
                  </select>
                </div>

                {activeLabDoc && (
                  <div className="space-y-4 pt-2">
                    <div className="p-3.5 bg-indigo-50/50 rounded-xl border border-indigo-100/50 space-y-1">
                      <span className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider block">🎯 Mục tiêu bài LAB</span>
                      <p className="text-xs text-indigo-950 font-medium leading-relaxed">{activeLabDoc.description}</p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">📋 Các bước tiến hành</span>
                      <div className="space-y-1.5">
                        {activeLabDoc.labs?.[0]?.steps.map((step, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                            <span className="w-5 h-5 shrink-0 bg-gray-100 border border-gray-200 text-gray-600 font-bold rounded-full flex items-center justify-center text-[10px] font-mono mt-0.5">
                              {idx + 1}
                            </span>
                            <span className="leading-relaxed">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {activeLabDoc.labs?.[0]?.commands && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">💻 Các lệnh cốt lõi (Syntax)</span>
                        <div className="space-y-1">
                          {activeLabDoc.labs[0].commands.map((cmd, idx) => (
                            <code key={idx} className="block bg-slate-900 text-green-400 font-mono text-[10px] p-2 rounded-lg border border-slate-800 overflow-x-auto whitespace-pre-wrap">
                              {cmd}
                            </code>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="p-3 bg-amber-50/30 rounded-xl border border-amber-200/50 space-y-1">
                      <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block flex items-center gap-1">
                        <Shield className="w-3 h-3" />
                        <span>Mẹo liên kết lý thuyết thi</span>
                      </span>
                      <p className="text-[11px] text-amber-900 leading-relaxed">
                        Hãy thảo luận với Gia sư AI về cơ chế hoạt động, sự khác biệt giữa các chế độ/thuật toán trong bài LAB để lấy điểm tối đa phần câu hỏi tự luận.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right side: Socratic AI Chatbot Area */}
            <div className="lg:col-span-7 flex flex-col bg-white border border-gray-200 rounded-2xl shadow-2xs overflow-hidden h-[560px]">
              {/* Active Chat Header */}
              <div className="bg-slate-900 text-white px-5 py-3 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-xs text-white">
                      🧠
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-slate-900"></span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-display text-white">Gia sư Socratic LAB</h4>
                    <span className="text-[9px] text-green-400 font-medium tracking-wide">CHẾ ĐỘ GỢI Ý & ĐỊNH HƯỚNG ÔN THI</span>
                  </div>
                </div>
                <span className="text-[9px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-semibold">
                  Ngữ cảnh bài LAB hoạt động
                </span>
              </div>

              {/* Chat messages stream */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/35">
                {labMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                  >
                    <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs shadow-3xs leading-relaxed space-y-1 ${
                      msg.sender === 'student'
                        ? 'bg-gray-900 text-white rounded-br-none'
                        : 'bg-white text-gray-800 border border-gray-150 rounded-bl-none'
                    }`}>
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                      <span className={`block text-[9px] text-right ${
                        msg.sender === 'student' ? 'text-gray-400' : 'text-gray-450'
                      }`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
                
                {loadingLabChat && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-150 rounded-2xl rounded-bl-none px-4 py-3 shadow-3xs flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                      <span className="text-[10px] text-gray-400 font-medium">Gia sư đang phân tích mã lệnh...</span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Socratic Shortcuts Panel */}
              <div className="px-4 py-2 bg-slate-50 border-t border-gray-150 flex flex-wrap gap-1.5 shrink-0">
                <button
                  onClick={() => handleSendLabMessage('Giải thích mục tiêu bài LAB này và liên hệ với lý thuyết lớp học')}
                  className="text-[10px] bg-white hover:bg-indigo-50 text-gray-700 border border-gray-200 rounded-full px-2.5 py-1 font-semibold transition-colors flex items-center gap-1 shadow-4xs cursor-pointer"
                >
                  🎯 Giải thích mục tiêu LAB
                </button>
                <button
                  onClick={() => handleSendLabMessage('Giải thích chi tiết từng bước thực hiện của bài LAB này')}
                  className="text-[10px] bg-white hover:bg-indigo-50 text-gray-700 border border-gray-200 rounded-full px-2.5 py-1 font-semibold transition-colors flex items-center gap-1 shadow-4xs cursor-pointer"
                >
                  📋 Giải thích các bước
                </button>
                <button
                  onClick={() => handleSendLabMessage('Giải thích cú pháp các câu lệnh trong bài LAB này')}
                  className="text-[10px] bg-white hover:bg-indigo-50 text-gray-700 border border-gray-200 rounded-full px-2.5 py-1 font-semibold transition-colors flex items-center gap-1 shadow-4xs cursor-pointer"
                >
                  💻 Giải nghĩa các lệnh
                </button>
                <button
                  onClick={() => handleSendLabMessage('Kết quả mong đợi/đầu ra của bài LAB này là gì? Làm sao biết tôi làm đúng?')}
                  className="text-[10px] bg-white hover:bg-indigo-50 text-gray-700 border border-gray-200 rounded-full px-2.5 py-1 font-semibold transition-colors flex items-center gap-1 shadow-4xs cursor-pointer"
                >
                  🔬 Giải thích kết quả đầu ra
                </button>
              </div>

              {/* Message Input container */}
              <div className="p-3 bg-white border-t border-gray-200 flex gap-2 items-center">
                <input
                  type="text"
                  value={inputLabText}
                  onChange={(e) => setInputLabText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendLabMessage()}
                  placeholder="Gõ thắc mắc về lệnh, bước thực hành (ví dụ: 'Lỗi -K của OpenSSL xử lý thế nào?')..."
                  className="flex-1 text-xs border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <button
                  onClick={() => handleSendLabMessage()}
                  disabled={loadingLabChat || !inputLabText.trim()}
                  className="p-2.5 bg-gray-950 hover:bg-gray-800 disabled:opacity-30 text-white rounded-xl transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
