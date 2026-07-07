import React, { useState } from 'react';
import { 
  Flame, 
  Sparkles, 
  ShieldAlert, 
  Zap, 
  HelpCircle, 
  CheckCircle, 
  XCircle, 
  RefreshCw, 
  ArrowRight, 
  BookOpen, 
  Link, 
  Activity, 
  HelpCircle as QuestionIcon,
  Calculator,
  ChevronRight
} from 'lucide-react';

interface CramModeProps {
  onNavigate: (mode: 'chat' | 'labs' | 'quiz' | 'guides' | 'docs', docId?: string) => void;
  onLaunchSurvivalQuiz: (questionsCount: number, difficulty: string, types: string[]) => void;
}

// 20 High-yield micro-flashcards
interface CramFlashcard {
  id: number;
  question: string;
  answer: string;
  chapter: string;
}

const CRAM_FLASHCARDS: CramFlashcard[] = [
  {
    id: 1,
    question: "Nguyên lý Kerckhoffs phát biểu điều gì?",
    answer: "Độ an toàn của hệ mật chỉ phụ thuộc vào sự bí mật của khóa (Key), thuật toán (Algorithm) nên được công khai.",
    chapter: "Chương 1"
  },
  {
    id: 2,
    question: "Phép biến đổi nào trong AES cung cấp thuộc tính Diffusion (khuếch tán)?",
    answer: "MixColumns và ShiftRows dịch chuyển trạng thái tạo sự lan tỏa thay đổi bit.",
    chapter: "Chương 2.1"
  },
  {
    id: 3,
    question: "Tại sao vòng cuối cùng của thuật toán AES không có phép MixColumns?",
    answer: "Để làm cho quá trình mã hóa và giải mã đối xứng về mặt phần cứng và không làm yếu đi thuật toán vì MixColumns ở vòng cuối không tăng thêm độ khuếch tán.",
    chapter: "Chương 2.1"
  },
  {
    id: 4,
    question: "Điểm yếu cốt lõi của chế độ vận hành ECB (Electronic Codebook) là gì?",
    answer: "Các khối bản rõ giống nhau sẽ cho ra các khối bản mã giống nhau dưới cùng một khóa, làm lộ mẫu hình (pattern leakage).",
    chapter: "Chương 2.1"
  },
  {
    id: 5,
    question: "Phân biệt Stream Cipher và Block Cipher?",
    answer: "Stream Cipher mã hóa từng bit/byte liên tục bằng phép XOR với luồng khóa. Block Cipher mã hóa dữ liệu theo khối kích thước cố định (64-bit hoặc 128-bit).",
    chapter: "Chương 2.1"
  },
  {
    id: 6,
    question: "Hàm cửa sập một chiều (Trapdoor One-way Function) là gì?",
    answer: "Là hàm toán học dễ tính theo chiều xuôi, cực kỳ khó tính ngược trừ khi biết một thông tin phụ bí mật gọi là 'cửa sập' (ví dụ: private key trong RSA).",
    chapter: "Chương 2.2"
  },
  {
    id: 7,
    question: "Điều kiện chọn số e trong mã hóa khóa công khai RSA là gì?",
    answer: "Số e phải thỏa mãn 1 < e < phi(n) và ước chung lớn nhất gcd(e, phi(n)) = 1 (tức e và phi(n) nguyên tố cùng nhau).",
    chapter: "Chương 2.2"
  },
  {
    id: 8,
    question: "Mối liên quan giữa SQL Injection và Kiểm soát truy cập (Access Control) là gì?",
    answer: "SQL Injection cho phép bypass cơ chế xác thực đăng nhập (Authentication) và leo thang đặc quyền để vượt qua kiểm soát truy cập (Access Control) vào cơ sở dữ liệu.",
    chapter: "Liên chương"
  },
  {
    id: 9,
    question: "Sự khác biệt chính giữa Stateful Firewall và Stateless Firewall?",
    answer: "Stateless chỉ lọc gói độc lập dựa trên Header (IP, Port). Stateful theo dõi trạng thái kết nối (TCP handshake, ESTABLISHED) để lọc thông minh hơn.",
    chapter: "Chương 4"
  },
  {
    id: 10,
    question: "Thanh ghi EIP (Instruction Pointer) đóng vai trò gì trong lỗi tràn bộ đệm?",
    answer: "Chứa địa chỉ của lệnh tiếp theo sẽ thực thi. Kẻ tấn công ghi đè EIP để ép CPU nhảy đến thực thi mã độc (Shellcode).",
    chapter: "Chương 5"
  },
  {
    id: 11,
    question: "Stack Canary bảo vệ hệ thống khỏi tràn bộ đệm bằng cách nào?",
    answer: "Gài một giá trị ngẫu nhiên trước Return Address. Trước khi hàm trả về, CPU kiểm tra Canary; nếu bị đè đổi giá trị, chương trình lập tức crash để ngăn chặn hijack.",
    chapter: "Chương 5"
  },
  {
    id: 12,
    question: "Chế độ Default DROP trong cấu hình IPTables nghĩa là gì?",
    answer: "Tất cả gói tin mặc định bị chặn bỏ, chỉ những gói tin khớp với các luật ACCEPT tường minh mới được đi qua (nguyên lý Đặc quyền tối thiểu).",
    chapter: "Chương 4"
  }
];

export default function CramMode({ onNavigate, onLaunchSurvivalQuiz }: CramModeProps) {
  const [activeSubTab, setActiveSubTab] = useState<'cheat' | 'flash' | 'euclid' | 'bridge'>('cheat');
  
  // Flashcard states
  const [flashIdx, setFlashIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [cardStats, setCardStats] = useState({ learned: 0, review: 0 });
  const [learnedIds, setLearnedIds] = useState<number[]>([]);

  // Extended Euclidean Solver states
  const [eVal, setEVal] = useState<number>(65537);
  const [phiVal, setPhiVal] = useState<number>(120); // phi(n) = (p-1)(q-1) -> example
  const [solveResult, setSolveResult] = useState<any>(null);

  // Cross-chapter relationships database
  const relationships = [
    {
      source: "Xác thực & Authentication",
      target: "Kiểm soát truy cập (Access Control)",
      type: "Bypass",
      desc: "Xác thực (Authentication) trả lời câu hỏi 'Bạn là ai?'. Kiểm soát truy cập (Access Control) trả lời câu hỏi 'Bạn được làm gì?'. Nếu kẻ tấn công bypass được Authentication (ví dụ: qua SQL Injection hoặc Session Hijacking), hệ thống Access Control sẽ bị vô hiệu hóa vì tin tặc đã giả dạng thành công người dùng hợp lệ."
    },
    {
      source: "Kiểm soát truy cập (Access Control)",
      target: "An toàn Hệ điều hành (OS Security)",
      type: "Leo thang đặc quyền",
      desc: "Hệ điều hành thực thi các quy tắc Access Control (DAC, MAC) để bảo vệ tệp tin và tiến trình. Lỗi thiết lập cấu hình Access Control yếu trên file hệ thống (như ghi đè /etc/passwd hoặc file cấu hình cron) cho phép tiến trình thường leo thang đặc quyền (Privilege Escalation) chiếm quyền Root."
    },
    {
      source: "Hệ thống Tường lửa (Firewall)",
      target: "Hệ thống phát hiện xâm nhập (IDS/IPS)",
      type: "Phòng thủ chiều sâu",
      desc: "Tường lửa (Firewall) đóng vai trò người gác cổng lọc các cổng và IP khả nghi theo luật cố định. IDS/IPS Snort phân tích sâu hơn vào Payload gói tin để tìm chữ ký mã độc. Hai hệ thống này bổ trợ nhau: IDS phát hiện hành vi quét cổng tinh vi hoặc khai thác SQLi và tự động ra lệnh cho Firewall tạo rule chặn IP đó ngay lập tức."
    },
    {
      source: "Phần mềm độc hại (Malware)",
      target: "Lỗi tràn bộ đệm & An toàn phần mềm",
      type: "Khai thác lỗ hổng",
      desc: "Hầu hết các mã độc Worm hoặc Ransomware (ví dụ: WannaCry) lan truyền tự động bằng cách gửi các gói tin mạng chứa payload khai thác lỗi tràn bộ đệm (Buffer Overflow) trong các dịch vụ hệ thống của OS (như lỗi SMB trong Windows) để chèn và thực thi tiến trình độc hại từ xa."
    },
    {
      source: "Mã hóa khóa công khai (Asymmetric)",
      target: "Quản lý khóa & Chứng chỉ (PKI / CA)",
      type: "Bảo vệ kênh truyền",
      desc: "Mã hóa bất đối xứng cần đảm bảo tính xác thực của khóa công khai. Nếu không có Hạ tầng khóa công khai (PKI) và các tổ chức CA ký duyệt chứng chỉ số X.509, kẻ tấn công có thể thực hiện tấn công nghe lén Man-in-the-Middle (MitM) bằng cách tráo khóa công khai giả mạo của mình vào."
    }
  ];

  const [selectedRel, setSelectedRel] = useState<number | null>(0);

  // Extended Euclidean algorithm step calculator
  const calculateEuclideanStep = (e: number, phi: number) => {
    if (isNaN(e) || isNaN(phi) || e <= 0 || phi <= 0) {
      alert("Vui lòng nhập số nguyên dương hợp lệ!");
      return;
    }
    
    // Check gcd
    const getGcd = (a: number, b: number): number => {
      return b === 0 ? a : getGcd(b, a % b);
    };

    const g = getGcd(e, phi);
    if (g !== 1) {
      setSolveResult({
        success: false,
        msg: `Ước chung lớn nhất gcd(${e}, ${phi}) = ${g} (không bằng 1). Không tồn tại nghịch đảo modulo d! Khóa e của RSA bắt buộc phải nguyên tố cùng nhau với phi(n).`
      });
      return;
    }

    // Extended Euclidean variables
    // Solves d * e = 1 mod phi -> d * e - k * phi = 1
    // We want to find d
    let m0 = phi;
    let y = 0, x = 1;

    if (phi === 1) {
      setSolveResult({ success: true, d: 0, steps: [] });
      return;
    }

    let a = e;
    let b = phi;
    let steps: any[] = [];
    
    // We construct table: Step, Quotient, Remainder, t0, t
    let t0 = 0;
    let t = 1;
    let tempB = b;
    let tempA = a;

    steps.push({
      step: 0,
      q: '-',
      r: tempB,
      next_r: tempA,
      t0: t0,
      t: t,
      expr: `Khởi tạo: phi = ${tempB}, e = ${tempA}, t0 = 0, t = 1`
    });

    let count = 1;
    while (tempA > 0) {
      let q = Math.floor(tempB / tempA);
      let r = tempB % tempA;
      let next_t = t0 - q * t;

      steps.push({
        step: count,
        q: q,
        r: tempB,
        next_r: tempA,
        rem: r,
        t0: t,
        t: next_t,
        expr: `${tempB} chia ${tempA} được q = ${q}, dư r = ${r}. t_mới = ${t0} - (${q} * ${t}) = ${next_t}`
      });

      tempB = tempA;
      tempA = r;
      t0 = t;
      t = next_t;
      count++;
    }

    let d = t0;
    if (d < 0) {
      d = d + phi;
    }

    setSolveResult({
      success: true,
      d: d,
      steps: steps,
      formula: `d = e^-1 mod phi(n) = ${e}^-1 mod ${phi} = ${d}`,
      explanation: `Sau khi chia hết, số nghịch đảo modulo nhận được là d = ${t0}. Vì kết quả này ${t0 < 0 ? 'âm' : 'dương'}, ta lấy ${t0} ${t0 < 0 ? `+ ${phi} = ${d}` : ''} để có khóa bí mật d dương tối giản.`
    });
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setFlashIdx((flashIdx + 1) % CRAM_FLASHCARDS.length);
    }, 150);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setFlashIdx((flashIdx - 1 + CRAM_FLASHCARDS.length) % CRAM_FLASHCARDS.length);
    }, 150);
  };

  const markLearned = (id: number) => {
    if (!learnedIds.includes(id)) {
      setLearnedIds([...learnedIds, id]);
      setCardStats(prev => ({ ...prev, learned: prev.learned + 1 }));
    }
    handleNextCard();
  };

  const markNeedReview = () => {
    setCardStats(prev => ({ ...prev, review: prev.review + 1 }));
    handleNextCard();
  };

  return (
    <div id="cram-mode-workspace" className="h-full flex flex-col overflow-hidden animate-fade-in">
      
      {/* Cram Mode Header */}
      <div className="shrink-0 bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 rounded-2xl p-5 text-white shadow-md relative overflow-hidden mb-4">
        <div className="absolute right-0 top-0 translate-y-2 -translate-x-4 opacity-15 pointer-events-none">
          <Flame className="w-40 h-40 text-white animate-pulse" />
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-white/20 text-white text-[10px] uppercase font-mono tracking-widest font-bold px-2.5 py-0.5 rounded-full border border-white/20 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300 animate-bounce" />
                Cứu vớt học kỳ
              </span>
              <span className="bg-black/20 text-amber-200 text-[10px] uppercase font-mono tracking-widest font-bold px-2 py-0.5 rounded-full">
                Sát giờ thi
              </span>
            </div>
            <h1 className="font-display font-black text-xl mt-1 tracking-tight">
              🔥 CHẾ ĐỘ ÔN THI 1 ĐÊM (CRAM SYSTEM) 🚨
            </h1>
            <p className="text-xs text-red-50 mt-1 max-w-xl font-light leading-relaxed">
              Bạn chỉ còn vài tiếng trước giờ thi? Đừng hoảng sợ! Hãy ôn tập siêu tốc theo các tài liệu đúc kết tinh hoa tuyệt mật và công cụ hỗ trợ phòng thi của Gia sư AI dưới đây.
            </p>
          </div>

          <button
            onClick={() => onLaunchSurvivalQuiz(10, 'mixed', ['multiple_choice', 'true_false', 'fill_in_the_blank'])}
            className="px-4 py-2.5 bg-gray-950 hover:bg-gray-900 text-amber-400 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shrink-0 border border-amber-400/30 cursor-pointer"
          >
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>ĐỀ THI SINH TỒN 10 CÂU</span>
          </button>
        </div>
      </div>

      {/* Cram Tabs Selector */}
      <div className="shrink-0 flex bg-white border border-gray-200 p-1.5 rounded-xl text-xs font-semibold gap-1.5 mb-4">
        <button
          onClick={() => setActiveSubTab('cheat')}
          className={`flex-1 py-2.5 rounded-lg cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
            activeSubTab === 'cheat' ? 'bg-red-50 text-red-700 shadow-3xs border border-red-100' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Cheat Sheet Siêu Tốc</span>
        </button>
        
        <button
          onClick={() => setActiveSubTab('flash')}
          className={`flex-1 py-2.5 rounded-lg cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
            activeSubTab === 'flash' ? 'bg-red-50 text-red-700 shadow-3xs border border-red-100' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Flashcard Chớp Nhoáng</span>
        </button>

        <button
          onClick={() => {
            setActiveSubTab('euclid');
            calculateEuclideanStep(eVal, phiVal);
          }}
          className={`flex-1 py-2.5 rounded-lg cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
            activeSubTab === 'euclid' ? 'bg-red-50 text-red-700 shadow-3xs border border-red-100' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>Giải Euclid Mở Rộng</span>
        </button>

        <button
          onClick={() => setActiveSubTab('bridge')}
          className={`flex-1 py-2.5 rounded-lg cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
            activeSubTab === 'bridge' ? 'bg-red-50 text-red-700 shadow-3xs border border-red-100' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Link className="w-3.5 h-3.5" />
          <span>Bản Đồ Liên Kết Liên Chương</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="flex-1 overflow-y-auto pr-1">
        
        {/* SUB TAB 1: Last-minute Cheat Sheet */}
        {activeSubTab === 'cheat' && (
          <div className="space-y-4 pb-10 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Crypto block */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 text-red-600 font-bold text-sm">
                  <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                  <span>Mật mã học cổ điển & RSA (Chương 1 & 2.2)</span>
                </div>
                <div className="space-y-2 text-xs text-gray-600 leading-relaxed">
                  <p><strong>• Công thức Caesar:</strong> <code className="bg-gray-150 px-1 py-0.5 rounded text-red-600 font-mono">{"C = (p + k) mod 26"}</code>. Tấn công vét cạn chỉ có 25 khóa khả thi.</p>
                  <p><strong>• Playfair Matrix:</strong> Ghép cặp (digrams). Chèn chữ chêm <strong>X</strong> nếu trùng {"(balloon -> ba, lx, lo, on)"}. Cùng hàng dịch phải, cùng cột dịch dưới, khác thì lấy chéo.</p>
                  <p><strong>• RSA Keygen:</strong> {"Chọn số nguyên tố p, q -> n = p * q"}. Hàm Euler <code className="bg-gray-150 px-1 py-0.5 rounded text-red-600 font-mono">{"Phi(n) = (p-1)(q-1)"}</code>. Chọn e sao cho nguyên tố cùng nhau với Phi(n). {"Tìm private key d = e^-1 mod Phi(n) bằng Euclid mở rộng."}</p>
                  <p><strong>• Mã hóa/Giải mã RSA:</strong> Mã hóa <code className="bg-gray-150 px-1.5 py-0.5 rounded text-red-600 font-mono">{"C = M^e mod n"}</code>, giải mã <code className="bg-gray-150 px-1.5 py-0.5 rounded text-red-600 font-mono">{"M = C^d mod n"}</code>.</p>
                </div>
              </div>

              {/* Symmetric block */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 text-red-600 font-bold text-sm">
                  <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                  <span>Mã hóa đối xứng DES & AES (Chương 2.1)</span>
                </div>
                <div className="space-y-2 text-xs text-gray-600 leading-relaxed">
                  <p><strong>• DES:</strong> Khối 64-bit, khóa 56-bit hiệu dụng (8 bit parity bị bỏ). Sử dụng 16 vòng cấu trúc Feistel lặp. 3DES dùng 3 khóa (168-bit) an toàn hơn.</p>
                  <p><strong>• AES:</strong> Cấu trúc phi Feistel. Khối dữ liệu luôn là 128-bit. Vòng lặp: 10 vòng (khóa 128-bit), 12 vòng (khóa 192-bit), 14 vòng (khóa 256-bit).</p>
                  <p><strong>• 4 Phép toán AES:</strong> SubBytes (thay thế phi tuyến qua S-Box), ShiftRows (dịch hàng), MixColumns (nhân ma trận cung cấp Diffusion - vòng cuối bỏ), AddRoundKey (XOR khóa vòng).</p>
                  <p><strong>• 5 Chế độ vận hành:</strong> ECB (rò rỉ mẫu, không xích), CBC (xích qua XOR, cần IV, lỗi lan truyền), CFB & OFB (làm stream cipher), CTR (bộ đếm, song song hóa cực tốt, không lan lỗi).</p>
                </div>
              </div>

              {/* SQL Injection block */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 text-red-600 font-bold text-sm">
                  <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                  <span>Web DVWA & SQL Injection (Chương 3)</span>
                </div>
                <div className="space-y-2 text-xs text-gray-600 leading-relaxed">
                  <p><strong>• SQL Injection (SQLi):</strong> Lỗi nối chuỗi dữ liệu thô đầu vào của người dùng vào câu truy vấn database.</p>
                  <p><strong>• Test vector phổ biến:</strong> <code className="bg-gray-150 px-1 py-0.5 rounded text-red-600 font-mono">' OR '1'='1' -- -</code> hoặc <code className="bg-gray-150 px-1 py-0.5 rounded text-red-600 font-mono">1' UNION SELECT null, version() -- -</code> để đoán số cột và trích xuất thông tin hệ quản trị DBMS.</p>
                  <p><strong>• Blind SQL Injection:</strong> Khai thác dựa trên đúng/sai hoặc trễ thời gian (time-based) khi kết quả không in trực tiếp ra màn hình.</p>
                  <p><strong>• Cách phòng thủ tuyệt đối:</strong> Sử dụng <strong>Prepared Statements (Parameterized Queries)</strong> để tách rời mã lệnh SQL và dữ liệu nhập vào. DBMS sẽ không bao giờ diễn dịch dữ liệu nhập như một lệnh thực thi.</p>
                </div>
              </div>

              {/* Linux Security block */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 text-red-600 font-bold text-sm">
                  <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                  <span>IPTables & Buffer Overflow (Chương 4 & 5)</span>
                </div>
                <div className="space-y-2 text-xs text-gray-600 leading-relaxed">
                  <p><strong>• IPTables:</strong> Duyệt từ trên xuống dưới. Luật cụ thể lên trước, luật mặc định ở cuối. Nếu khớp một luật, dừng duyệt xích ngay lập tức.</p>
                  <p><strong>• Lệnh kinh điển:</strong> <code className="bg-gray-150 px-1 py-0.5 rounded text-red-600 font-mono">iptables -P INPUT DROP</code> (Đặt default DROP) và <code className="bg-gray-150 px-1 py-0.5 rounded text-red-600 font-mono">iptables -A INPUT -p tcp --dport 22 -j ACCEPT</code> (Cho SSH).</p>
                  <p><strong>• Buffer Overflow:</strong> Tràn dữ liệu từ mảng cục bộ trên Stack đè lên Saved EBP và Saved EIP (Return Address). Khi hàm trả về, CPU thực thi địa chỉ độc do hacker gài.</p>
                  <p><strong>• Chống tràn:</strong> Stack Canary (giá trị gài trước EIP), ASLR (ngẫu nhiên hóa địa chỉ RAM), DEP/NX (vô hiệu hóa vùng nhớ thực thi ngăn shellcode chạy trên Stack).</p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SUB TAB 2: Rapid Flashcards */}
        {activeSubTab === 'flash' && (
          <div className="max-w-xl mx-auto py-4 space-y-6">
            
            {/* Cards Progress stats */}
            <div className="flex justify-between items-center text-xs text-gray-500 bg-white border border-gray-200 px-4 py-2 rounded-xl">
              <span>Đang học: <strong className="font-mono text-gray-900">{flashIdx + 1}/{CRAM_FLASHCARDS.length}</strong></span>
              <div className="flex gap-3">
                <span className="text-green-600">Đã thuộc: <strong>{learnedIds.length}</strong></span>
                <span className="text-amber-600">Cần ôn: <strong>{cardStats.review}</strong></span>
              </div>
            </div>

            {/* FLIP CARD AREA */}
            <div 
              onClick={() => setIsFlipped(!isFlipped)}
              className="h-64 w-full cursor-pointer group relative [perspective:1000px]"
            >
              <div className={`relative h-full w-full rounded-2xl border transition-all duration-500 [transform-style:preserve-3d] shadow-md ${
                isFlipped 
                  ? '[transform:rotateY(180deg)] border-red-200 bg-red-50/10' 
                  : 'border-gray-200 bg-white hover:border-red-300'
              }`}>
                {/* Front of Card */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 [backface-visibility:hidden]">
                  <div className="flex justify-between items-center shrink-0">
                    <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest font-mono bg-red-50 px-2 py-0.5 rounded">
                      Hỏi nhanh • {CRAM_FLASHCARDS[flashIdx].chapter}
                    </span>
                    <Flame className="w-4 h-4 text-red-500" />
                  </div>

                  <div className="text-center my-auto px-4">
                    <p className="text-base font-bold text-gray-950 leading-relaxed font-sans">
                      {CRAM_FLASHCARDS[flashIdx].question}
                    </p>
                    <span className="inline-block mt-4 text-[10px] text-gray-400 font-semibold uppercase tracking-wider group-hover:text-red-500 transition-colors">
                      Bấm để lật đáp án 🔄
                    </span>
                  </div>

                  <div className="text-center text-[10px] text-gray-400 font-mono shrink-0">
                    Gia sư AI Ôn Thi Chớp Nhoáng
                  </div>
                </div>

                {/* Back of Card */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <div className="flex justify-between items-center shrink-0">
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest font-mono bg-emerald-50 px-2 py-0.5 rounded">
                      Đáp Án Vàng Của Gia Sư AI
                    </span>
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  </div>

                  <div className="text-center my-auto px-4">
                    <p className="text-sm font-semibold text-gray-800 leading-relaxed">
                      {CRAM_FLASHCARDS[flashIdx].answer}
                    </p>
                  </div>

                  <div className="text-center text-[10px] text-gray-400 font-mono shrink-0">
                    Bấm lại để xem lại câu hỏi
                  </div>
                </div>
              </div>
            </div>

            {/* Flipping actions */}
            <div className="flex gap-3 justify-center">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  markNeedReview();
                }}
                className="px-4 py-2 border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
              >
                <XCircle className="w-4 h-4 text-amber-500" />
                <span>Chưa vững (Xem lại)</span>
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  markLearned(CRAM_FLASHCARDS[flashIdx].id);
                }}
                className="px-4 py-2 border border-green-200 bg-green-50 text-green-700 hover:bg-green-100 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
              >
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Đã thuộc bài!</span>
              </button>
            </div>

            <div className="flex gap-4 justify-between items-center pt-2">
              <button onClick={handlePrevCard} className="text-xs text-gray-500 hover:text-gray-900 font-semibold cursor-pointer">
                ◀️ Câu trước
              </button>
              <button onClick={handleNextCard} className="text-xs text-gray-500 hover:text-gray-900 font-semibold cursor-pointer">
                Câu tiếp theo ▶️
              </button>
            </div>

          </div>
        )}

        {/* SUB TAB 3: Extended Euclidean Solver */}
        {activeSubTab === 'euclid' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs space-y-4">
              <h3 className="font-bold text-sm text-gray-950 flex items-center gap-1.5">
                <Calculator className="w-4 h-4 text-red-600" />
                <span>Bộ Giải Euclid Mở Rộng Tính Khóa {"d = e^-1 mod Phi(n)"}</span>
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Trên phòng thi, việc lập bảng chia và tính ngược nghịch đảo nhân modulo rất dễ bị nhầm dấu hoặc nhầm số. Hãy nhập giá trị khóa công khai e và số Euler {"Phi(n)"} để Gia sư AI lập bảng tính toán chi tiết từng bước cho bạn luyện tập!
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Khóa công khai (e):</label>
                  <input
                    type="number"
                    value={eVal}
                    onChange={(e) => setEVal(parseInt(e.target.value))}
                    className="w-full text-xs border border-gray-200 rounded-lg p-2.5 font-mono"
                    placeholder="Ví dụ: 7, 17, 65537"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Phi hàm Euler Phi(n) hoặc modulo (m):</label>
                  <input
                    type="number"
                    value={phiVal}
                    onChange={(e) => setPhiVal(parseInt(e.target.value))}
                    className="w-full text-xs border border-gray-200 rounded-lg p-2.5 font-mono"
                    placeholder="Ví dụ: 40, 120"
                  />
                </div>
              </div>

              <button
                onClick={() => calculateExtendedStep()}
                className="w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                Bắt đầu giải từng bước
              </button>
            </div>

            {/* Solver Result Block */}
            {solveResult && (
              <div className="bg-slate-950 text-gray-100 rounded-2xl p-5 font-mono text-xs border border-gray-800 space-y-4 animate-fade-in shadow-xl">
                <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                  <span className="font-bold text-yellow-400">📊 KẾT QUẢ TÍNH TOÁN CHI TIẾT</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${solveResult.success ? 'bg-green-950 text-green-400 border border-green-900' : 'bg-red-950 text-red-400 border border-red-900'}`}>
                    {solveResult.success ? 'THÀNH CÔNG' : 'KHÔNG TỒN TẠI'}
                  </span>
                </div>

                {!solveResult.success ? (
                  <p className="text-red-400">{solveResult.msg}</p>
                ) : (
                  <div className="space-y-4">
                    <p className="text-emerald-400 font-bold text-sm bg-emerald-950/25 p-2 rounded border border-emerald-900/30">
                      🎯 Công thức: {solveResult.formula}
                    </p>

                    {/* Step grid */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-[11px] text-left border-collapse border border-gray-800">
                        <thead>
                          <tr className="bg-gray-900 text-gray-400 border-b border-gray-800">
                            <th className="p-2 border-r border-gray-800">Bước (i)</th>
                            <th className="p-2 border-r border-gray-800">Phép chia</th>
                            <th className="p-2 border-r border-gray-800">Thương (q)</th>
                            <th className="p-2 border-r border-gray-850">Số dư (r)</th>
                            <th className="p-2 border-r border-gray-800">Hệ số t_i (d)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-850">
                          {solveResult.steps.map((st: any, idx: number) => (
                            <tr key={idx} className="hover:bg-gray-900/30">
                              <td className="p-2 border-r border-gray-800 text-gray-450">{st.step}</td>
                              <td className="p-2 border-r border-gray-800">{st.step === 0 ? `Khởi tạo` : `${st.r} ÷ ${st.next_r}`}</td>
                              <td className="p-2 border-r border-gray-800 font-bold text-blue-400">{st.q}</td>
                              <td className="p-2 border-r border-gray-800 text-amber-400">{st.step === 0 ? '-' : st.rem}</td>
                              <td className="p-2 border-r border-gray-800 font-bold text-green-400">{st.t}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Detailed explanation text */}
                    <div className="bg-gray-900/60 p-4 rounded-xl space-y-1.5 text-gray-300 leading-relaxed text-[11px]">
                      <h5 className="text-yellow-500 font-bold uppercase tracking-wider text-[10px]">💡 Diễn giải từng bước của bảng:</h5>
                      <p>{solveResult.explanation}</p>
                      <p className="text-gray-400 italic">Mẹo phòng thi: Để tính cột t ở bước i, hãy dùng công cụ: t_i = t_(i-2) - q_(i) * t_(i-1). Luôn nhẩm lại phép nhân d * e mod Phi(n) xem có bằng 1 hay không để chắc chắn 100% không làm sai.</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* SUB TAB 4: Inter-chapter Bridge Map */}
        {activeSubTab === 'bridge' && (
          <div className="max-w-3xl mx-auto space-y-5 pb-10">
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs space-y-2">
              <h3 className="font-bold text-sm text-gray-900">
                🗺️ Sơ Đồ Hệ Thống Hóa & Cầu Nối Liên Chương
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Môn học An toàn thông tin không phải là những bài giảng rời rạc. Các chương có mối quan hệ tương hỗ mật thiết để tạo nên một hệ thống bảo vệ toàn vẹn. Hãy bấm vào các liên kết để xem cách các mảng kiến thức bổ trợ và giao thoa với nhau!
              </p>
            </div>

            {/* Visual Interactive Relationships */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Sidebar list */}
              <div className="md:col-span-1 space-y-2">
                {relationships.map((rel, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedRel(index)}
                    className={`w-full p-3 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between gap-1 cursor-pointer ${
                      selectedRel === index 
                        ? 'border-red-500 bg-red-50/10 text-red-950 font-bold' 
                        : 'border-gray-200 bg-white hover:border-gray-300 text-gray-600'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <p className="truncate text-[10px] uppercase text-gray-400 font-mono">Quan hệ #{index + 1}</p>
                      <p className="truncate text-gray-800">{rel.type}</p>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-gray-400 ${selectedRel === index ? 'text-red-500 transform translate-x-1' : ''}`} />
                  </button>
                ))}
              </div>

              {/* Detail explainer box */}
              {selectedRel !== null && (
                <div className="md:col-span-2 bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs flex flex-col justify-between gap-4 animate-fade-in">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-full font-mono">
                        {relationships[selectedRel].source}
                      </span>
                      <span className="text-xs text-gray-400 font-bold font-mono">────────➔</span>
                      <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full font-mono">
                        {relationships[selectedRel].target}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-gray-900 uppercase font-mono">
                      Tính chất liên kết: <span className="text-red-600">{relationships[selectedRel].type}</span>
                    </h4>

                    <p className="text-xs text-gray-600 leading-relaxed font-light">
                      {relationships[selectedRel].desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-150 flex justify-end">
                    <button
                      onClick={() => onNavigate('chat')}
                      className="px-3.5 py-1.5 bg-gray-950 hover:bg-gray-850 text-white rounded-lg text-[10px] font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                      <span>Hỏi Gia sư AI sâu hơn về phần này</span>
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );

  function calculateExtendedStep() {
    calculateEuclideanStep(eVal, phiVal);
  }
}
