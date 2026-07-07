import React, { useState } from 'react';
import { Document } from '../types';
import { 
  Sparkles, 
  RefreshCw, 
  FileText, 
  CheckCircle, 
  XCircle,
  Lightbulb, 
  HelpCircle, 
  ArrowRight, 
  BookOpen, 
  Activity, 
  Terminal, 
  Award,
  BookmarkCheck,
  Flame,
  AlertTriangle,
  Layers,
  HelpCircle as QuestionIcon,
  HelpCircle as EssayIcon,
  Map,
  ChevronRight
} from 'lucide-react';

interface StudyGuidesProps {
  documents: Document[];
  selectedDocId: string;
  onSelectDocId: (id: string) => void;
  // Callback when a related lab link is clicked, redirects workspace
  onNavigate?: (mode: 'chat' | 'labs' | 'quiz' | 'guides' | 'docs', docId?: string) => void;
}

// 8 core review sections per chapter database
interface ChapterStudyKit {
  id: string;
  chapterKey: string;
  title: string;
  summary: string;
  flashcards: { question: string; answer: string }[];
  mindmap: { id: string; label: string; parent?: string; type?: 'core' | 'sub' | 'detail' }[];
  essayQuestions: { question: string; answer: string; guide: string }[];
  quizQuestions: { question: string; options: string[]; correctAnswer: number; explanation: string }[];
  commonMistakes: { mistake: string; correction: string }[];
  memoryTips: string[];
  relatedLab: { title: string; desc: string; targetTab: 'ciphers' | 'stack-overflow' | 'iptables'; codeSample: string };
}

const CHAPTERS_STUDY_KITS: ChapterStudyKit[] = [
  {
    id: 'ch1',
    chapterKey: 'crypto-intro',
    title: 'Chương 1: Tổng quan & Mật mã học cổ điển',
    summary: 'Giới thiệu về mục tiêu bảo mật tối cao của thông tin (CIA Triad), mô hình tấn công an toàn thông tin thụ động/chủ động và nguyên lý bảo mật Kerckhoffs. Đi sâu vào các kỹ thuật mật mã thay thế cổ điển (Caesar, Playfair, Vigenère) và kỹ thuật chuyển vị (Rail Fence) dựa trên thao tác thủ công với ký tự.',
    flashcards: [
      { question: "Mục tiêu CIA Triad gồm những gì?", answer: "Confidentiality (Tính bảo mật), Integrity (Tính toàn vẹn), và Availability (Tính khả dụng)." },
      { question: "Phát biểu nguyên lý bảo mật Kerckhoffs?", answer: "Độ an toàn của một hệ mật chỉ phụ thuộc vào sự bí mật của khóa (Key), chứ không nằm ở thuật toán (Algorithm). Thuật toán nên được công khai." },
      { question: "Sự khác nhau giữa mật mã Thay thế và Chuyển vị?", answer: "Thay thế (Substitution) là thay đổi ký tự này bằng ký tự khác. Chuyển vị (Transposition) là xáo trộn và sắp xếp lại vị trí các ký tự trong bản rõ." }
    ],
    mindmap: [
      { id: 'root', label: 'Chương 1: Mật mã học cổ điển', type: 'core' },
      { id: 'cia', label: 'Mục tiêu CIA Triad', parent: 'root', type: 'sub' },
      { id: 'c_conf', label: 'Bảo mật (Confidentiality)', parent: 'cia', type: 'detail' },
      { id: 'c_int', label: 'Toàn vẹn (Integrity)', parent: 'cia', type: 'detail' },
      { id: 'c_av', label: 'Khả dụng (Availability)', parent: 'cia', type: 'detail' },
      { id: 'subst', label: 'Mật mã Thay thế', parent: 'root', type: 'sub' },
      { id: 'caesar', label: 'Caesar (Dịch chuyển k)', parent: 'subst', type: 'detail' },
      { id: 'playfair', label: 'Playfair (Ma trận 5x5)', parent: 'subst', type: 'detail' },
      { id: 'vigenere', label: 'Vigenère (Mã đa bảng)', parent: 'subst', type: 'detail' },
      { id: 'transp', label: 'Mật mã Chuyển vị', parent: 'root', type: 'sub' },
      { id: 'railfence', label: 'Rail Fence (Đường chéo)', parent: 'transp', type: 'detail' }
    ],
    essayQuestions: [
      {
        question: "Phân biệt tấn công mạng thụ động (Passive Attack) và tấn công mạng chủ động (Active Attack). Cho ví dụ minh họa từng loại.",
        answer: "Tấn công thụ động chỉ nghe lén, giám sát lưu lượng truyền tin để thu thập thông tin mà không thay đổi dữ liệu (Ví dụ: Sniffing gói tin mật khẩu). Tấn công chủ động là can thiệp trực tiếp, sửa đổi dữ liệu hoặc giả mạo thực thể gửi nhận (Ví dụ: SQL Injection sửa truy vấn, Replay Attack gửi lại token đăng nhập).",
        guide: "Nêu rõ sự khác biệt về hành vi sửa đổi dữ liệu và đưa được ít nhất 1 ví dụ cụ thể."
      },
      {
        question: "Giải thích cơ chế mã hóa và giải mã của mật mã Playfair. Tại sao lại chèn chữ chêm X khi gặp hai ký tự trùng lặp?",
        answer: "Playfair nhóm bản rõ thành từng cặp 2 ký tự (digrams) và mã hóa dựa trên ma trận khóa 5x5. Nếu hai ký tự trong cặp trùng nhau (như LL trong BALLOON), thuật toán không thể mã hóa hình học trong ma trận nên bắt buộc phải chèn chữ chêm X vào giữa để tách cặp (BAL-LOON trở thành BA, LX, LO, ON).",
        guide: "Trình bày được ma trận 5x5, luật mã hóa cùng hàng (dịch phải), cùng cột (dịch dưới), khác hàng/cột (góc chéo hình chữ nhật)."
      }
    ],
    quizQuestions: [
      {
        question: "Trong mật mã Caesar với khóa k = 5, từ 'HELLO' sẽ được mã hóa thành bản mã nào dưới đây?",
        options: ["MJQQT", "KHOOR", "LIPPS", "NKQQT"],
        correctAnswer: 0,
        explanation: "Với k=5: H+5=M, E+5=J, L+5=Q, L+5=Q, O+5=T. Bản mã chính xác là MJQQT."
      },
      {
        question: "Ưu điểm lớn nhất của mật mã đa bảng Vigenère so với mật mã đơn bảng Caesar là gì?",
        options: [
          "Tốc độ mã hóa nhanh hơn gấp nhiều lần",
          "Chống lại kỹ thuật phân tích tần suất xuất hiện ký tự tốt hơn",
          "Có kích thước khóa nhỏ hơn",
          "Có thể giải mã mà không cần biết khóa"
        ],
        correctAnswer: 1,
        explanation: "Vigenere sử dụng khóa lặp lại làm thay đổi bước dịch chuyển cho cùng một chữ cái ở các vị trí khác nhau, phá vỡ biểu đồ tần suất ký tự đơn giản của ngôn ngữ."
      }
    ],
    commonMistakes: [
      { mistake: "Quên gom ký tự J thành ký tự I khi tạo ma trận Playfair 5x5.", correction: "Bảng chữ cái tiếng Anh có 26 chữ, ma trận chỉ có 25 ô. Luôn phải quy ước gộp I và J chung một ô (thường dùng I)." },
      { mistake: "Tính sai phép toán modulo số âm trong giải mã Caesar.", correction: "Nếu kết quả trừ khóa ra số âm, ta phải cộng thêm 26 rồi mới mod 26 (Ví dụ: (-3) mod 26 = 23)." }
    ],
    memoryTips: [
      "Thay thế = Đổi nguyên liệu (chữ này sang chữ khác); Chuyển vị = Đổi chỗ đứng (xáo trộn vị trí sắp xếp).",
      "Caesar chỉ có 25 khóa khả thi -> Tấn công Brute Force cực dễ trong 3 nốt nhạc."
    ],
    relatedLab: {
      title: "Mật mã cổ điển Caesar & Playfair",
      desc: "Chương trình giả lập tương tác cho phép bạn thay đổi khóa dịch chuyển và xem ma trận Playfair biến hóa tự động trong thời gian thực.",
      targetTab: "ciphers",
      codeSample: "C = (p + k) mod 26"
    }
  },
  {
    id: 'ch2-1',
    chapterKey: 'symmetric-encryption',
    title: 'Chương 2.1: Mật mã khối & Mã hóa đối xứng hiện đại',
    summary: 'Nghiên cứu nguyên lý hoạt động của mật mã đối xứng, sự khác biệt giữa mật mã dòng (Stream Cipher) và mật mã khối (Block Cipher). Đi sâu vào cấu trúc mạng Feistel trong DES (64-bit block) và cấu trúc phi Feistel SPN trong AES (128-bit block), cùng các chế độ vận hành (ECB, CBC, CFB, OFB, CTR) của Block Cipher.',
    flashcards: [
      { question: "Mật mã đối xứng sử dụng bao nhiêu khóa?", answer: "Sử dụng duy nhất một khóa bí mật (Symmetric Key) được chia sẻ an toàn giữa cả bên mã hóa và giải mã." },
      { question: "Số vòng lặp tương ứng của AES-128, 192, 256?", answer: "AES-128 có 10 vòng; AES-192 có 12 vòng; AES-256 có 14 vòng." },
      { question: "Ưu điểm lớn nhất của chế độ CTR (Counter) là gì?", answer: "Cho phép mã hóa/giải mã song song từng khối độc lập, không bị lan truyền lỗi bit, biến block cipher thành stream cipher an toàn." }
    ],
    mindmap: [
      { id: 'root', label: 'Chương 2.1: Mã hóa đối xứng', type: 'core' },
      { id: 'types', label: 'Phân loại', parent: 'root', type: 'sub' },
      { id: 'stream', label: 'Mật mã dòng (Stream Cipher - RC4, ChaCha)', parent: 'types', type: 'detail' },
      { id: 'block', label: 'Mật mã khối (Block Cipher - DES, AES)', parent: 'types', type: 'detail' },
      { id: 'algos', label: 'Thuật toán tiêu biểu', parent: 'root', type: 'sub' },
      { id: 'des', label: 'DES (64b block, 56b key, 16 vòng Feistel)', parent: 'algos', type: 'detail' },
      { id: 'aes', label: 'AES (128b block, 10/12/14 vòng phi Feistel)', parent: 'algos', type: 'detail' },
      { id: 'modes', label: '5 Chế độ vận hành', parent: 'root', type: 'sub' },
      { id: 'ecb', label: 'ECB (Mã hóa độc lập - Lộ mẫu hình)', parent: 'modes', type: 'detail' },
      { id: 'cbc', label: 'CBC (Móc xích, cần IV, lỗi lan truyền)', parent: 'modes', type: 'detail' },
      { id: 'ctr', label: 'CTR (Bộ đếm, song song hóa cực tốt)', parent: 'modes', type: 'detail' }
    ],
    essayQuestions: [
      {
        question: "Tại sao chế độ vận hành ECB (Electronic Codebook) lại cực kỳ kém an toàn khi mã hóa tập tin hình ảnh bitmap?",
        answer: "Bởi vì ECB mã hóa từng khối dữ liệu một cách độc lập với cùng một khóa. Các khối bản rõ có nội dung giống nhau (ví dụ: các vùng màu nền phẳng trắng giống nhau trong ảnh bitmap) sẽ sinh ra bản mã giống hệt nhau, làm rò rỉ mẫu hình học của bức ảnh gốc ngay cả khi đã mã hóa.",
        guide: "Phân tích được tính độc lập của các khối trong ECB và đưa ra từ khóa 'lộ mẫu hình' (pattern leakage)."
      },
      {
        question: "Trình bày 4 phép biến đổi toán học được áp dụng trong mỗi vòng lặp của thuật toán mã hóa AES.",
        answer: "1. SubBytes: Thay thế phi tuyến từng byte qua bảng S-Box để tạo tính hỗn loạn (Confusion). 2. ShiftRows: Dịch chuyển vòng các byte trên mỗi hàng của ma trận trạng thái để tạo tính khuếch tán (Diffusion). 3. MixColumns: Nhân ma trận với đa thức đặc trưng để trộn lẫn dữ liệu cột tạo khuếch tán. 4. AddRoundKey: XOR ma trận trạng thái với khóa vòng được tạo từ khóa chính.",
        guide: "Kể đủ tên 4 phép biến đổi và nêu được vai trò của từng phép đối với thuộc tính Confusion/Diffusion."
      }
    ],
    quizQuestions: [
      {
        question: "Vòng lặp cuối cùng của thuật toán mã hóa AES bị thiếu phép biến đổi nào so với các vòng lặp thông thường?",
        options: ["SubBytes", "ShiftRows", "MixColumns", "AddRoundKey"],
        correctAnswer: 2,
        explanation: "Vòng cuối cùng của AES chỉ thực hiện SubBytes, ShiftRows, và AddRoundKey, hoàn toàn bỏ qua phép toán MixColumns để giúp cấu trúc giải mã đối xứng tốt hơn."
      },
      {
        question: "Khi sử dụng chế độ vận hành CBC (Cipher Block Chaining), nếu một bit dữ liệu ở khối bản mã C2 bị lỗi trong quá trình truyền mạng, những khối bản rõ nào sau khi giải mã sẽ bị ảnh hưởng?",
        options: [
          "Chỉ có khối bản rõ P2 bị lỗi",
          "Khối bản rõ P2 bị lỗi hoàn toàn và khối bản rõ P3 bị lỗi đúng vị trí tương ứng",
          "Toàn bộ các khối từ P2 trở đi đều bị lỗi",
          "Không có khối nào bị ảnh hưởng nhờ cơ chế tự sửa lỗi"
        ],
        correctAnswer: 1,
        explanation: "Trong CBC: P_i = D_K(C_i) XOR C_i-1. Nếu C2 lỗi, khối P2 giải mã qua D_K(C2) sẽ bị nát bấy hoàn toàn. Khối P3 = D_K(C3) XOR C2 sẽ bị lỗi đúng tại các vị trí bit bị sai của C2 (lỗi lan truyền hữu hạn)."
      }
    ],
    commonMistakes: [
      { mistake: "Nhầm lẫn kích thước khóa của DES là 64-bit.", correction: "DES sử dụng khóa 64-bit đầu vào nhưng thực chất chỉ có 56-bit hiệu dụng mã hóa, 8 bit còn lại dùng để kiểm tra tính chẵn lẻ (parity bits)." },
      { mistake: "Cho rằng tất cả 5 chế độ vận hành của Block Cipher đều yêu cầu dữ liệu phải được đệm (Padding).", correction: "Chỉ các chế độ khối ECB và CBC cần đệm cho đủ block size. Chế độ CTR, CFB, OFB biến block cipher thành stream cipher hoạt động theo bit/byte nên không cần padding." }
    ],
    memoryTips: [
      "AES-128, 192, 256 tương ứng với 10, 12, 14 vòng lặp (Khóa càng dài vòng càng nhiều).",
      "ECB = Không xích (Lộ ảnh con chim cánh cụt); CTR = Song song (Vô địch tốc độ)."
    ],
    relatedLab: {
      title: "Mã hóa đối xứng hiện đại",
      desc: "Khám phá các phép dịch chuyển khối và phân tích tác động lan truyền lỗi bit trong các chế độ vận hành CBC và CTR.",
      targetTab: "ciphers",
      codeSample: "C_i = E_K(P_i XOR C_i-1)"
    }
  },
  {
    id: 'ch2-2',
    chapterKey: 'asymmetric-encryption',
    title: 'Chương 2.2: Mã hóa bất đối xứng & Quản lý khóa',
    summary: 'Nền tảng toán học modulo (số nguyên tố, phi hàm Euler, định lý Fermat/Euler, thuật toán Euclid mở rộng tìm nghịch đảo). Cơ chế vận hành của hệ mật mã khóa công khai RSA và giao thức thỏa thuận khóa Diffie-Hellman, cùng vai trò của Hạ tầng khóa công khai (PKI) và cơ quan chứng thực CA cấp chứng chỉ số X.509.',
    flashcards: [
      { question: "Mục tiêu chính của mật mã bất đối xứng?", answer: "Giải quyết vấn đề phân phối khóa bí mật an toàn trên kênh truyền công khai và cung cấp thuộc tính chống thoái thác (Non-repudiation) qua chữ ký số." },
      { question: "Công thức mã hóa và giải mã của RSA?", answer: "Mã hóa: C = M^e mod n. Giải mã: M = C^d mod n. (với d là khóa bí mật, e là khóa công khai)." },
      { question: "Mối quan hệ giữa d, e và Phi(n) trong RSA?", answer: "Khóa d là nghịch đảo nhân modulo của e theo Phi(n): d * e = 1 mod Phi(n). Tính d bằng thuật toán Euclid mở rộng." }
    ],
    mindmap: [
      { id: 'root', label: 'Chương 2.2: Mã hóa bất đối xứng', type: 'core' },
      { id: 'maths', label: 'Cơ sở toán học', parent: 'root', type: 'sub' },
      { id: 'euler', label: 'Hàm Euler Phi(n) = (p-1)(q-1)', parent: 'maths', type: 'detail' },
      { id: 'euclid_ext', label: 'Euclid mở rộng (Tính d = e^-1 mod Phi)', parent: 'maths', type: 'detail' },
      { id: 'algos', label: 'Thuật toán', parent: 'root', type: 'sub' },
      { id: 'rsa', label: 'RSA (Bảo mật bằng phân tích thừa số p, q)', parent: 'algos', type: 'detail' },
      { id: 'dh', label: 'Diffie-Hellman (Trao đổi khóa bí mật chung)', parent: 'algos', type: 'detail' },
      { id: 'pki', label: 'Quản lý khóa công khai', parent: 'root', type: 'sub' },
      { id: 'ca', label: 'CA (Certificate Authority) & X.509', parent: 'pki', type: 'detail' },
      { id: 'mitm', label: 'Tấn công Man-in-the-Middle (MitM)', parent: 'pki', type: 'detail' }
    ],
    essayQuestions: [
      {
        question: "Trình bày chi tiết quá trình khởi tạo cặp khóa (Key Generation) của thuật toán mã hóa công khai RSA.",
        answer: "1. Chọn ngẫu nhiên 2 số nguyên tố lớn bí mật p và q. 2. Tính n = p * q. 3. Tính phi(n) = (p - 1) * (q - 1). 4. Chọn một số nguyên e sao cho 1 < e < phi(n) và gcd(e, phi(n)) = 1. 5. Sử dụng thuật toán Euclid mở rộng để tính số d sao cho d * e ≡ 1 (mod phi(n)). Public key là cặp {e, n} và Private key là cặp {d, n}.",
        guide: "Kể đủ 5 bước tính toán toán học, nêu rõ khóa nào công khai, khóa nào giữ bí mật."
      },
      {
        question: "Hạ tầng khóa công khai (PKI) và cơ quan chứng thực CA sinh ra để ngăn chặn hình thức tấn công nguy hiểm nào? Giải thích cơ chế hoạt động.",
        answer: "PKI và CA sinh ra để ngăn chặn tấn công Man-in-the-Middle (MitM) - kẻ đứng giữa tráo khóa công khai giả mạo. CA xác thực danh tính của một thực thể rồi dùng Private Key của CA ký xác nhận số lên khóa công khai của thực thể đó tạo thành chứng chỉ số X.509. Trình duyệt tin cậy CA sẽ dùng Public Key của CA kiểm tra chữ ký số để xác minh khóa công khai đó có chính chủ hay không.",
        guide: "Liên kết được lỗi thiếu CA với tấn công MitM giả mạo khóa công khai."
      }
    ],
    quizQuestions: [
      {
        question: "Trong khởi tạo khóa RSA, chọn hai số nguyên tố p = 5 và q = 11, khóa công khai chọn e = 3. Hãy tính khóa bí mật d tương ứng.",
        options: ["d = 27", "d = 7", "d = 17", "d = 3"],
        correctAnswer: 0,
        explanation: "Ta có n = p*q = 55. Phi(n) = (p-1)*(q-1) = 4 * 10 = 40. Ta cần tính d = 3^-1 mod 40. Thử kiểm tra: d * e = 27 * 3 = 81. 81 chia 40 dư 1 (Đúng). Vậy d = 27."
      },
      {
        question: "Giao thức trao đổi khóa Diffie-Hellman dựa trên độ khó của bài toán toán học nào để bảo vệ khóa phiên chung?",
        options: [
          "Bài toán phân tích thừa số nguyên tố số cực lớn",
          "Bài toán Logarit rời rạc trong trường hữu hạn",
          "Bài toán đường cong Elliptic ECDSA",
          "Bài toán lập trình tuyến tính nguyên"
        ],
        correctAnswer: 1,
        explanation: "Diffie-Hellman dựa trên độ khó của bài toán Logarit rời rạc g^X mod p. Biết g, p và g^X mod p cực kỳ khó tính ngược tìm X."
      }
    ],
    commonMistakes: [
      { mistake: "Sử dụng nhầm modulo n thay vì Phi(n) khi tính khóa d nghịch đảo modulo.", correction: "Công thức đúng bắt buộc phải tính d nghịch đảo modulo của e theo Phi(n), tức d * e ≡ 1 (mod Phi(n)). Chỉ dùng n cho mã hóa và giải mã lũy thừa." },
      { mistake: "Cho rằng mã hóa bất đối xứng nhanh hơn mã hóa đối xứng nên dùng để mã hóa toàn bộ file dữ liệu lớn.", correction: "Mật mã bất đối xứng chậm hơn đối xứng hàng trăm lần do phép toán lũy thừa số cực lớn. Trong thực tế, người ta chỉ dùng nó để mã hóa khóa phiên (session key) hoặc ký chữ ký số." }
    ],
    memoryTips: [
      "RSA = Phân tích thừa số nguyên tố p * q; Diffie-Hellman = Trao đổi lũy thừa chung g^X mod p.",
      "Chữ ký số: Người gửi ký bằng Private Key của mình -> Người nhận giải mã kiểm tra bằng Public Key người gửi."
    ],
    relatedLab: {
      title: "Extended Euclidean Calculator",
      desc: "Trang tính toán Euclid mở rộng tự động lập bảng số để tìm khóa bí mật d từ khóa e cực nhanh.",
      targetTab: "euclid" as any,
      codeSample: "d = e^-1 mod Phi(n)"
    }
  },
  {
    id: 'ch3',
    chapterKey: 'crypto-curriculum', // fallbacks
    title: 'Chương 3: Bảo mật cơ sở dữ liệu & SQL Injection',
    summary: 'Rủi ro rò rỉ dữ liệu trong hệ quản trị CSDL. Tìm hiểu các cơ chế kiểm soát truy cập DAC (Tự quyết), MAC (Bắt buộc), RBAC (Theo vai trò). Chi tiết kỹ thuật khai thác lỗ hổng SQL Injection để bypass đăng nhập, trích xuất cấu trúc bảng qua UNION-based hoặcBlind SQLi, và cách phòng thủ triệt để bằng Prepared Statements.',
    flashcards: [
      { question: "Mô hình RBAC kiểm soát truy cập dựa vào đâu?", answer: "Role-Based Access Control phân quyền dựa vào vai trò/chức vụ (Role) của người dùng trong hệ thống thay vì gán quyền trực tiếp cho từng cá nhân." },
      { question: "UNION-based SQL Injection hoạt động thế nào?", answer: "Hacker chèn từ khóa UNION ghép kết quả của câu truy vấn gốc với một câu truy vấn SELECT tùy chọn để rút trích toàn bộ dữ liệu ra màn hình." },
      { question: "Prepared Statements phòng thủ SQLi bằng cách nào?", answer: "Nó biên dịch trước cấu trúc lệnh SQL thô. Dữ liệu nhập của người dùng được gán vào sau dưới dạng tham số (Parameter), DBMS sẽ không bao giờ thực thi dữ liệu đó như mã lệnh." }
    ],
    mindmap: [
      { id: 'root', label: 'Chương 3: Bảo mật CSDL', type: 'core' },
      { id: 'access', label: 'Kiểm soát truy cập', parent: 'root', type: 'sub' },
      { id: 'dac', label: 'DAC (Chủ sở hữu tự quyết quyền)', parent: 'access', type: 'detail' },
      { id: 'mac', label: 'MAC (Nhãn bảo mật bắt buộc của OS)', parent: 'access', type: 'detail' },
      { id: 'rbac', label: 'RBAC (Phân quyền theo vai trò)', parent: 'access', type: 'detail' },
      { id: 'sqli', label: 'SQL Injection', parent: 'root', type: 'sub' },
      { id: 'union', label: 'UNION-based SQLi (Đoán số cột)', parent: 'sqli', type: 'detail' },
      { id: 'blind', label: 'Blind SQLi (Boolean, Time-based sleep)', parent: 'sqli', type: 'detail' },
      { id: 'mitig', label: 'Phòng thủ triệt để', parent: 'root', type: 'sub' },
      { id: 'prepared', label: 'Prepared Statements (Tham số hóa)', parent: 'mitig', type: 'detail' }
    ],
    essayQuestions: [
      {
        question: "Mô tả các bước tin tặc thực hiện để khai thác thành công lỗ hổng UNION-based SQL Injection trên một ô tìm kiếm sản phẩm.",
        answer: "1. Nhập ký tự đặc biệt như dấu nháy đơn (') để kiểm tra xem hệ thống có trả về lỗi SQL hay không. 2. Dùng mệnh đề ORDER BY để dò tìm số lượng cột được chọn trong câu truy vấn gốc (Ví dụ: ORDER BY 5 --). 3. Khi xác định được số cột, sử dụng UNION SELECT để chèn các giá trị null khớp số cột. 4. Thay thế các vị trí hiển thị số bằng các hàm hệ thống để lấy dữ liệu mong muốn (Ví dụ: UNION SELECT database(), version() -- -).",
        guide: "Nêu đủ 4 bước tuần tự: Dò lỗi -> Xác định số cột -> UNION SELECT null -> Đọc dữ liệu hệ thống."
      },
      {
        question: "Phân biệt sự khác nhau giữa hai mô hình phân quyền DAC (Discretionary Access Control) và MAC (Mandatory Access Control).",
        answer: "DAC cho phép chủ sở hữu của tài nguyên (người tạo ra tệp tin) toàn quyền quyết định ai được phép đọc/ghi tài nguyên đó (rất linh hoạt nhưng kém an toàn). MAC gán nhãn bảo mật bắt buộc lên cả người dùng (Clearance) và tài nguyên (Classification) bởi hệ thống, không ai có quyền tự ý thay đổi (cực kỳ an toàn, dùng trong quân đội).",
        guide: "Chỉ ra được ai là người quyết định phân quyền trong mỗi mô hình."
      }
    ],
    quizQuestions: [
      {
        question: "Chuỗi ký tự nhập vào nào dưới đây có thể giúp bypass màn hình đăng nhập (Login) bị dính lỗi SQL Injection?",
        options: [
          "admin' AND password='123'",
          "admin' OR '1'='1' -- -",
          "admin' UNION SELECT 1, 2, 3 -- -",
          "admin'; DROP TABLE Users; --"
        ],
        correctAnswer: 1,
        explanation: "admin' OR '1'='1' -- - tạo ra mệnh đề luôn đúng OR 1=1 và dùng hai dấu gạch ngang chặn bỏ điều kiện kiểm tra mật khẩu phía sau, ép câu lệnh trả về kết quả đăng nhập thành công."
      },
      {
        question: "Tại sao việc sử dụng danh sách đen (Blacklisting) các từ khóa nguy hiểm như 'SELECT', 'UNION', 'DROP' lại không phải là phương án phòng thủ SQL Injection an toàn?",
        options: [
          "Vì làm chậm tốc độ truy vấn của cơ sở dữ liệu",
          "Vì tin tặc dễ dàng bypass bằng cách viết xen kẽ hoa thường (sElEcT), mã hóa Hex, hoặc lồng từ khóa (UNIUNIONON)",
          "Vì danh sách đen làm vô hiệu hóa Prepared Statements",
          "Vì DBMS không hỗ trợ việc lọc từ khóa"
        ],
        correctAnswer: 1,
        explanation: "Blacklisting cực kỳ lỏng lẻo. Hacker có thể lách luật bằng cách đổi chữ hoa thường, dùng Hexadecimal, hoặc lồng chữ để sau khi bộ lọc xóa đi một lớp thì từ khóa thực thi vẫn được tái tạo."
      }
    ],
    commonMistakes: [
      { mistake: "Cho rằng chỉ cần lọc dấu nháy đơn là an toàn khỏi SQL Injection.", correction: "Nếu truy vấn SQL nhận tham số dạng số nguyên, ví dụ: SELECT * FROM items WHERE id = $id, hacker không cần nháy đơn vẫn có thể khai thác trực tiếp bằng cách nhập id = 1 UNION SELECT..." },
      { mistake: "Sử dụng Prepared Statement nhưng vẫn thực hiện nối chuỗi bên trong hàm SQL.", correction: "Prepared Statement chỉ an toàn khi bạn truyền tham số qua dấu chấm hỏi (?), nếu bạn nối chuỗi trước rồi mới đưa vào Prepared Statement thì lỗ hổng vẫn tồn tại nguyên vẹn." }
    ],
    memoryTips: [
      "UNION-based SQLi: Phải khớp tuyệt đối số lượng cột và kiểu dữ liệu của câu truy vấn gốc.",
      "Prepared Statement = Cách ly tuyệt đối giữa Súng (Mã lệnh SQL) và Đạn (Dữ liệu người dùng)."
    ],
    relatedLab: {
      title: "Khai thác SQL Injection trên DVWA (LAB 4)",
      desc: "Thực hành khai thác thực tế các mức bảo mật Low, Medium và bẻ khóa cơ sở dữ liệu MySQL trên DVWA.",
      targetTab: "chat" as any,
      codeSample: "UNION SELECT null, table_name FROM information_schema.tables"
    }
  },
  {
    id: 'ch4',
    chapterKey: 'lab5-firewalls-exercise', // fallbacks
    title: 'Chương 4: Bảo mật mạng & Hệ thống Tường lửa',
    summary: 'Kiến trúc bảo mật hệ thống mạng, so sánh Stateful Firewall và Stateless Firewall. Phân tích nguyên lý phát hiện xâm nhập của Snort IDS/IPS (Signature vs Anomaly). Đi sâu vào lập trình bảng lọc gói IPTables của Linux với 3 xích mặc định (INPUT, OUTPUT, FORWARD) cùng các hành động (ACCEPT, DROP, REJECT).',
    flashcards: [
      { question: "Mô hình Stateful Firewall theo dõi cái gì?", answer: "Theo dõi trạng thái ngữ cảnh các gói tin TCP (Handshake, ESTABLISHED), ngăn chặn các gói tin giả mạo đơn lẻ tự xưng là gói phản hồi." },
      { question: "Chains INPUT, OUTPUT, FORWARD trong IPTables xử lý gói tin nào?", answer: "INPUT xử lý gói tin gửi đến chính máy chủ. OUTPUT xử lý gói tin do chính máy chủ gửi ra ngoài. FORWARD xử lý gói đi xuyên qua máy chủ sang mạng khác." },
      { question: "Thứ tự duyệt luật của IPTables có ý nghĩa gì?", answer: "Duyệt tuần tự từ trên xuống dưới. Luật nào khớp trước sẽ áp dụng ngay và dừng duyệt. Phải đưa luật chi tiết lên trước luật tổng quát." }
    ],
    mindmap: [
      { id: 'root', label: 'Chương 4: Bảo mật Mạng & Firewall', type: 'core' },
      { id: 'fw', label: 'Các loại Tường lửa', parent: 'root', type: 'sub' },
      { id: 'stateless', label: 'Stateless (Lọc gói đơn lẻ theo Header)', parent: 'fw', type: 'detail' },
      { id: 'stateful', label: 'Stateful (Theo dõi phiên kết nối TCP)', parent: 'fw', type: 'detail' },
      { id: 'iptables', label: 'IPTables Linux', parent: 'root', type: 'sub' },
      { id: 'chains', label: 'INPUT, OUTPUT, FORWARD chains', parent: 'iptables', type: 'detail' },
      { id: 'targets', label: 'ACCEPT, DROP, REJECT targets', parent: 'iptables', type: 'detail' },
      { id: 'ids_ips', label: 'Phát hiện xâm nhập (Snort)', parent: 'root', type: 'sub' },
      { id: 'sig', label: 'Signature-based (So khớp chữ ký độc)', parent: 'ids_ips', type: 'detail' },
      { id: 'anom', label: 'Anomaly-based (Phát hiện hành vi bất thường)', parent: 'ids_ips', type: 'detail' }
    ],
    essayQuestions: [
      {
        question: "Tại sao trong cấu hình IPTables, thứ tự của các luật lọc gói tin lại cực kỳ quan trọng? Cho ví dụ minh họa nếu đặt sai thứ tự.",
        answer: "IPTables duyệt luật tuần tự từ trên xuống dưới. Khi một gói tin khớp với bất kỳ luật nào, hành động tương ứng sẽ được thực hiện và quá trình duyệt xích dừng lại ngay lập tức. Nếu đặt sai thứ tự, luật tổng quát sẽ che khuất luật cụ thể. Ví dụ: Nếu ta đặt luật chặn tất cả giao thức INPUT lên dòng 1: 'iptables -A INPUT -j DROP', rồi đặt luật cho phép SSH ở dòng 2: 'iptables -A INPUT -p tcp --dport 22 -j ACCEPT', thì gói SSH vẫn bị DROP ở dòng 1 và dòng 2 không bao giờ được duyệt tới.",
        guide: "Giải thích nguyên lý duyệt tuần tự từ trên xuống và đưa ví dụ thực tế đặt sai vị trí luật DROP/ACCEPT."
      },
      {
        question: "So sánh cơ chế phát hiện xâm nhập dựa trên chữ ký (Signature-based) và dựa trên hành vi bất thường (Anomaly-based) của IDS Snort.",
        answer: "Signature-based so khớp nội dung gói tin với một cơ sở dữ liệu các mẫu độc hại đã biết trước (rất chính xác, ít báo động giả nhưng bất lực trước mã độc Zero-day mới). Anomaly-based thiết lập một mô hình hành vi mạng bình thường làm mốc (baseline), sau đó cảnh báo nếu lưu lượng đột ngột tăng vọt hoặc sai quy chuẩn (phát hiện được Zero-day nhưng tỷ lệ báo động nhầm cực kỳ cao).",
        guide: "Nêu rõ điểm mạnh và điểm yếu (tỷ lệ báo động nhầm, phát hiện Zero-day) của cả hai mô hình."
      }
    ],
    quizQuestions: [
      {
        question: "Câu lệnh IPTables nào dưới đây thiết lập chính sách mặc định (Default Policy) chặn bỏ tất cả gói tin đi vào hệ thống?",
        options: [
          "iptables -A INPUT -j DROP",
          "iptables -P INPUT DROP",
          "iptables -F INPUT DROP",
          "iptables -D INPUT -j DROP"
        ],
        correctAnswer: 1,
        explanation: "Cờ -P (Policy) dùng để đặt chính sách mặc định cho một xích (Chain) khi không khớp bất kỳ luật lọc cụ thể nào. 'iptables -P INPUT DROP' là lệnh đặt mặc định DROP cho xích INPUT."
      },
      {
        question: "Sự khác biệt lớn nhất giữa hai hành động DROP và REJECT trong IPTables là gì?",
        options: [
          "DROP xóa rule khỏi bộ nhớ, REJECT giữ lại rule",
          "DROP loại bỏ gói tin một cách im lặng khiến bên gửi bị timeout; REJECT loại bỏ gói tin và gửi trả lại thông báo lỗi (ví dụ ICMP Unreachable) cho bên gửi",
          "DROP chỉ áp dụng cho giao thức UDP, REJECT áp dụng cho TCP",
          "Không có sự khác biệt nào về mặt kỹ thuật mạng"
        ],
        correctAnswer: 1,
        explanation: "DROP vứt gói tin im lặng khiến hacker bị timeout khi quét cổng, không biết cổng đóng hay mở. REJECT lịch sự từ chối và trả về lỗi, giúp bên gửi biết ngay kết nối bị chặn."
      }
    ],
    commonMistakes: [
      { mistake: "Sử dụng lệnh xóa sạch bảng lọc 'iptables -F' khi chính sách mặc định đang là DROP.", correction: "Nếu bạn đã gõ 'iptables -P INPUT DROP' trước đó rồi gõ 'iptables -F' (Flush rules), toàn bộ các luật cho phép SSH/Web sẽ bị xóa sạch, và vì chính sách mặc định là DROP nên bạn sẽ bị ngắt kết nối SSH vĩnh viễn khỏi VPS." },
      { mistake: "Cho rằng Stateful Firewall chặn được tất cả các cuộc tấn công tầng ứng dụng SQL Injection.", correction: "Stateful Firewall chỉ hoạt động ở tầng mạng/vận chuyển (TCP/IP). Nó hoàn toàn không hiểu được nội dung ngôn ngữ SQL ở tầng ứng dụng, do đó SQL Injection đi qua cổng 80/443 vẫn lọt lưới tường lửa dễ dàng." }
    ],
    memoryTips: [
      "-P = Policy (Mặc định); -A = Append (Thêm luật vào cuối bảng); -I = Insert (Chèn luật lên dòng đầu).",
      "Quét cổng dò mạng sợ nhất gặp DROP vì phải đợi chờ mòn mỏi (Timeout)."
    ],
    relatedLab: {
      title: "Cấu hình Tường lửa IPTables (LAB 5)",
      desc: "Lập trình và mô phỏng tác động các quy tắc ACCEPT/DROP cổng dịch vụ mạng trên Firewall ảo.",
      targetTab: "iptables",
      codeSample: "iptables -A INPUT -p icmp -j DROP"
    }
  },
  {
    id: 'ch5',
    chapterKey: 'lab6-buffer-exercise', // fallbacks
    title: 'Chương 5: An toàn Hệ điều hành & Lỗi tràn bộ đệm',
    summary: 'Tìm hiểu tổ chức các phân vùng bộ nhớ của tiến trình (Text, Data, Heap, Stack). Nguyên lý lỗi tràn bộ đệm (Buffer Overflow) trên phân vùng Stack phình xuống địa chỉ thấp, cơ chế ghi đè Saved EBP và Saved EIP (Return Address) để chiếm quyền điều khiển CPU thực thi mã Shellcode, cùng các lớp bảo vệ hệ điều hành (Canary, ASLR, DEP/NX).',
    flashcards: [
      { question: "Phân vùng Stack của bộ nhớ tiến trình phình theo chiều nào?", answer: "Stack phình từ địa chỉ cao xuống địa chỉ thấp trong RAM khi các hàm được gọi lồng nhau." },
      { question: "Mã Shellcode là gì?", answer: "Là chuỗi mã máy nhị phân biểu diễn các lệnh Assembly (thường dùng khởi chạy shell /bin/sh) được hacker chèn vào vùng nhớ bị tràn để CPU thực thi." },
      { question: "Cơ chế bảo vệ DEP / NX (No-Execute) hoạt động ra sao?", answer: "Đánh dấu vùng nhớ Stack và Heap là KHÔNG ĐƯỢC THỰC THI mã lệnh, CPU sẽ lập tức crash tiến trình nếu phát hiện con trỏ EIP nhảy vào chạy mã độc trên Stack." }
    ],
    mindmap: [
      { id: 'root', label: 'Chương 5: Tràn bộ đệm Stack', type: 'core' },
      { id: 'mem', label: 'Bố cục bộ nhớ RAM', parent: 'root', type: 'sub' },
      { id: 'text_segment', label: 'Text Segment (Chứa mã máy)', parent: 'mem', type: 'detail' },
      { id: 'stack_segment', label: 'Stack Segment (Lưu biến cục bộ, EBP, EIP)', parent: 'mem', type: 'detail' },
      { id: 'bof', label: 'Cơ chế lỗi tràn', parent: 'root', type: 'sub' },
      { id: 'unsafe_fn', label: 'Hàm C nguy hiểm (gets, strcpy, scanf)', parent: 'bof', type: 'detail' },
      { id: 'eip_hijack', label: 'Đè Saved EIP (Return Address)', parent: 'bof', type: 'detail' },
      { id: 'defense', label: 'Phòng thủ hệ thống', parent: 'root', type: 'sub' },
      { id: 'canary', label: 'Stack Canary (Số ngẫu nhiên giám sát)', parent: 'defense', type: 'detail' },
      { id: 'aslr', label: 'ASLR (Ngẫu nhiên hóa địa chỉ RAM)', parent: 'defense', type: 'detail' },
      { id: 'dep', label: 'DEP/NX (Stack không thực thi)', parent: 'defense', type: 'detail' }
    ],
    essayQuestions: [
      {
        question: "Vẽ sơ đồ đơn giản và giải thích cơ chế Stack Smashed (đè Return Address) dẫn tới chiếm quyền điều khiển tiến trình trong lỗi Buffer Overflow.",
        answer: "Khi một hàm được gọi, Stack Frame được tạo gồm: [Biến cục bộ (buffer) | Saved EBP | Saved EIP (Return Address)]. Khi hacker nhập dữ liệu vượt quá kích thước của buffer (ví dụ: buffer khai báo 24 bytes nhưng nhập vào 40 bytes), dữ liệu thừa sẽ tràn lên phía địa chỉ cao hơn, đè nát Saved EBP và đè tiếp lên Saved EIP. Kẻ tấn công tráo địa chỉ gốc của Saved EIP bằng địa chỉ của Shellcode độc hại. Khi hàm thực thi xong lệnh 'ret', CPU lấy địa chỉ từ Saved EIP nạp vào thanh ghi con trỏ lệnh và nhảy đến chạy mã độc của hacker.",
        guide: "Mô tả được thứ tự từ địa chỉ thấp đến cao: buffer -> EBP -> EIP và cơ chế nạp EIP khi lệnh 'ret' diễn ra."
      },
      {
        question: "Trình bày cách thức Stack Canary bảo vệ chương trình chống lại các cuộc tấn công Buffer Overflow.",
        answer: "Stack Canary là một giá trị số ngẫu nhiên được trình biên dịch tự động chèn vào giữa mảng biến cục bộ (buffer) và thanh ghi Saved EBP/Saved EIP trước khi hàm chạy. Khi hàm kết thúc và chuẩn bị trả về, trình biên dịch sinh mã kiểm tra xem giá trị Canary có bị thay đổi so với ban đầu hay không. Nếu phát hiện Canary bị thay đổi (do dữ liệu tràn đè qua), hệ điều hành kết luận Stack đã bị phá hủy và lập tức chấm dứt tiến trình (Crash) trước khi lệnh ret kịp nhảy theo địa chỉ EIP giả mạo.",
        guide: "Làm rõ được vị trí gài Canary (giữa buffer và EBP) và cơ chế so sánh giá trị trước khi return."
      }
    ],
    quizQuestions: [
      {
        question: "Thanh ghi nào trong kiến trúc x86 chứa địa chỉ bộ nhớ của lệnh tiếp theo mà CPU sẽ nạp vào để thực thi?",
        options: ["ESP (Stack Pointer)", "EBP (Base Pointer)", "EIP (Instruction Pointer)", "EAX (Accumulator Register)"],
        correctAnswer: 2,
        explanation: "EIP (Instruction Pointer) là con trỏ lệnh của CPU, luôn luôn chứa địa chỉ của câu lệnh tiếp theo sẽ chạy. Hijack được EIP nghĩa là điều khiển được toàn bộ vi xử lý chạy theo ý mình."
      },
      {
        question: "Trong trình gỡ lỗi GDB, lệnh nào dùng để xem nội dung của 20 từ nhớ (words) trên đỉnh Stack hiện tại dưới dạng thập lục phân?",
        options: [
          "info registers",
          "x/20wx $esp",
          "print $ebp",
          "run vulnerable"
        ],
        correctAnswer: 1,
        explanation: "Lệnh x (examine) trong GDB dùng để đọc bộ nhớ RAM. Tham số /20wx nghĩa là đọc 20 phần tử, định dạng word (w), in dạng thập lục phân (x) tính từ địa chỉ của đỉnh stack ($esp)."
      }
    ],
    commonMistakes: [
      { mistake: "Sử dụng hàm không an toàn gets() để nhập chuỗi.", correction: "Hàm gets() không nhận tham số giới hạn độ dài nên không bao giờ an toàn. Bắt buộc thay bằng fgets(buffer, sizeof(buffer), stdin) để giới hạn độ rộng đọc chuỗi." },
      { mistake: "Cho rằng ASLR bảo mật tuyệt đối 100% trước mọi cuộc tấn công tràn bộ đệm.", correction: "ASLR có thể bị vượt qua nếu chương trình bị rò rỉ địa chỉ bộ nhớ (Information Leak) hoặc hacker sử dụng kỹ thuật ROP (Return Oriented Programming) mượn các đoạn mã có sẵn trong thư viện libc chưa ngẫu nhiên hóa hoàn toàn." }
    ],
    memoryTips: [
      "EIP = Instruction Pointer (Trái tim điều khiển lệnh). Đè được EIP là đè được cả giang sơn OS.",
      "Canary = Chú chim gác cổng, bị đè bẹp là chuông báo động réo (Crash tiến trình)."
    ],
    relatedLab: {
      title: "Mô phỏng Tràn bộ đệm Stack (LAB 6)",
      desc: "Trải nghiệm trực quan cách một chuỗi ký tự dài đè nát Saved EBP và trỏ Saved EIP về hàm hack mục tiêu.",
      targetTab: "stack-overflow",
      codeSample: "char buffer[24]; gets(buffer);"
    }
  }
];

export default function StudyGuides({ documents, selectedDocId, onSelectDocId, onNavigate }: StudyGuidesProps) {
  const [activeTab, setActiveTab] = useState<'chapter' | 'course' | 'reference'>('chapter');
  const [refSubTab, setRefSubTab] = useState<'definitions' | 'formulas' | 'topics'>('definitions');
  const [loading, setLoading] = useState(false);
  
  // Chapter-level sub-tabs (The 8 requested components)
  const [chapterSubTab, setChapterSubTab] = useState<'summary' | 'flash' | 'mindmap' | 'essay' | 'quiz' | 'mistakes' | 'tips' | 'lab'>('summary');
  
  // Active selected study kit (Default to Chapter 1)
  const [activeKitIdx, setActiveKitIdx] = useState<number>(0);
  
  // Interactive micro-quiz score & answers state
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  
  // Flashcard flipping state
  const [fcIdx, setFcIdx] = useState<number>(0);
  const [fcFlipped, setFcFlipped] = useState<boolean>(false);

  // Essay question toggle show answers state
  const [showEssayAnswers, setShowEssayAnswers] = useState<boolean[]>([]);

  // Open chapter index for general syllabus
  const [openChapterIndex, setOpenChapterIndex] = useState<number | null>(0);

  // Fallback / legacy studyCard state for dynamic AI generation
  const [dynamicStudyCard, setDynamicStudyCard] = useState<any | null>(null);

  const activeKit = CHAPTERS_STUDY_KITS[activeKitIdx] || CHAPTERS_STUDY_KITS[0];

  const handleSelectKitByDocId = (docId: string) => {
    onSelectDocId(docId);
    
    // Attempt to map to hardcoded high-fidelity study kits
    const kitIdx = CHAPTERS_STUDY_KITS.findIndex(k => k.chapterKey === docId);
    if (kitIdx !== -1) {
      setActiveKitIdx(kitIdx);
      // Reset chapter sub-states
      setQuizScore(null);
      setQuizSubmitted(false);
      setSelectedAnswers([]);
      setFcIdx(0);
      setFcFlipped(false);
      setShowEssayAnswers([]);
      setDynamicStudyCard(null);
    } else {
      // Dynamic fallback
      setDynamicStudyCard(null);
    }
  };

  const handleGenerateCard = async () => {
    if (!selectedDocId) {
      alert('Vui lòng chọn một chương học để AI tổng hợp kiến thức.');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('/api/generate-study-card', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ docId: selectedDocId })
      });
      const data = await response.json();
      if (data.title) {
        setDynamicStudyCard(data);
      } else {
        alert('Lỗi tạo thẻ ôn tập từ AI. Vui lòng thử lại!');
      }
    } catch (err) {
      console.error(err);
      alert('Không kết nối được tới máy chủ Gia sư AI.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitMicroQuiz = () => {
    if (quizSubmitted) return;
    let correctCount = 0;
    activeKit.quizQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });
    setQuizScore(correctCount);
    setQuizSubmitted(true);
  };

  // Static compiled formulas database
  const compiledFormulas = [
    { name: 'Mã hóa Caesar', formula: 'C = (p + k) mod 26', usage: 'Mã hóa ký tự cổ điển bằng dịch k bước.' },
    { name: 'Giải mã Caesar', formula: 'p = (C - k) mod 26', usage: 'Giải mã ký tự cổ điển bằng lùi k bước.' },
    { name: 'Khóa RSA (Modulo n)', formula: 'n = p * q', usage: 'Tạo cơ số mã hóa n từ hai số nguyên tố bí mật p và q.' },
    { name: 'Phi hàm Euler', formula: 'Phi(n) = (p - 1) * (q - 1)', usage: 'Tính số các số nguyên tố cùng nhau với n nhỏ hơn n (dùng chọn khóa e, d).' },
    { name: 'Khóa bí mật d trong RSA', formula: 'd = e^-1 mod Phi(n)', usage: 'Khóa giải mã bí mật, tính bằng nghịch đảo nhân modulo qua thuật toán Euclid mở rộng.' },
    { name: 'Mã hóa RSA', formula: 'C = M^e mod n', usage: 'Mã hóa bản rõ M thành bản mã C bằng khóa công khai e.' },
    { name: 'Giải mã RSA', formula: 'M = C^d mod n', usage: 'Giải mã bản mã C thành bản rõ M bằng khóa bí mật d.' },
    { name: 'Trao đổi khóa Diffie-Hellman', formula: 'Khóa chung K = (Y_A)^X_B mod p = (Y_B)^X_A mod p', usage: 'Hai bên tạo khóa phiên bí mật chung thông qua kênh không an toàn.' },
    { name: 'Mã hóa chế độ CBC', formula: 'C_i = E_K( P_i XOR C_i-1 )', usage: 'Khối dữ liệu trước XOR với khối rõ hiện tại rồi mới mã hóa, loại bỏ mẫu lặp.' }
  ];

  // Static compiled definitions database
  const compiledDefinitions = [
    { term: 'Bảo mật (Confidentiality)', definition: 'Đảm bảo thông tin chỉ được truy cập bởi những người được cấp quyền hợp pháp.' },
    { term: 'Toàn vẹn (Integrity)', definition: 'Đảm bảo thông tin không bị thay đổi, xóa bỏ hoặc sửa đổi một cách trái phép trong quá trình truyền tải và lưu trữ.' },
    { term: 'Khả dụng (Availability)', definition: 'Đảm bảo hệ thống và dữ liệu luôn luôn sẵn sàng phục vụ người dùng hợp pháp khi có nhu cầu.' },
    { term: 'Nguyên lý Kerckhoffs', definition: 'Thiết kế hệ thống mật mã sao cho độ an toàn chỉ phụ thuộc vào sự bí mật của khóa (Key) chứ không nằm ở thuật toán (Algorithm).' },
    { term: 'Mật mã dòng (Stream Cipher)', definition: 'Mã hóa dữ liệu theo luồng bit hoặc byte liên tục theo thời gian, tốc độ nhanh, thích hợp truyền thông thời gian thực.' },
    { term: 'Mật mã khối (Block Cipher)', definition: 'Mã hóa dữ liệu bằng cách chia dữ liệu thành các khối b-bit cố định (DES là 64-bit, AES là 128-bit).' },
    { term: 'SQL Injection', definition: 'Lỗ hổng web cho phép tin tặc chèn mã truy vấn SQL độc hại vào ô nhập liệu để can thiệp trực tiếp vào cơ sở dữ liệu.' },
    { term: 'Prepared Statement', definition: 'Tham số hóa câu lệnh SQL, bóc tách cấu trúc lệnh và dữ liệu nhập vào để phòng thủ triệt để SQL Injection.' },
    { term: 'Tường lửa lọc trạng thái (Stateful)', definition: 'Tường lửa theo dõi ngữ cảnh các gói tin TCP Handshake để ngăn chặn các gói giả mạo xâm nhập biên.' },
    { term: 'Stack Canary', definition: 'Giá trị số ngẫu nhiên gài trước Return Address trên Stack để giám sát và phát hiện hành vi ghi đè do tràn bộ đệm.' },
    { term: 'ASLR (Address Space Layout Randomization)', definition: 'Cơ chế ngẫu nhiên hóa sơ đồ bố trí không gian địa chỉ bộ nhớ nhằm làm tin tặc khó đoán trúng địa chỉ Shellcode.' }
  ];

  return (
    <div id="study-guides-dashboard" className="h-full flex flex-col overflow-hidden animate-fade-in bg-slate-50/20">
      
      {/* Navigation Sub-header for Tabs */}
      <div className="shrink-0 flex items-center justify-between border-b border-gray-200 pb-3 mb-4 gap-4 flex-col sm:flex-row bg-white p-4 rounded-xl shadow-2xs">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-600" />
          <h2 className="font-display font-bold text-base text-gray-950">Đề Cương Ôn Tập & Bài Giảng Trực Quan</h2>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-gray-150 p-1 rounded-xl text-xs font-semibold self-stretch sm:self-auto">
          <button
            onClick={() => setActiveTab('chapter')}
            className={`px-3.5 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1.5 flex-1 sm:flex-initial justify-center ${
              activeTab === 'chapter' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
            <span>Ôn Tập Từng Chương (6)</span>
          </button>
          <button
            onClick={() => setActiveTab('course')}
            className={`px-3.5 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1.5 flex-1 sm:flex-initial justify-center ${
              activeTab === 'course' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
            <span>Tóm tắt tổng quan môn</span>
          </button>
          <button
            onClick={() => setActiveTab('reference')}
            className={`px-3.5 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1.5 flex-1 sm:flex-initial justify-center ${
              activeTab === 'reference' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-blue-500" />
            <span>Tra cứu nhanh</span>
          </button>
        </div>
      </div>

      {/* Main View Area */}
      <div className="flex-1 overflow-y-auto pr-1">
        
        {/* TAB 1: Chapter Review Kit */}
        {activeTab === 'chapter' && (
          <div className="space-y-4 pb-10 max-w-4xl mx-auto">
            
            {/* Chapter Selection Panel */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-0.5">
                <h3 className="font-bold text-sm text-gray-900">Chọn Chương Ôn Thi Thần Tốc</h3>
                <p className="text-[11px] text-gray-500">Gia sư AI đã thiết lập sẵn 8 thành phần ôn luyện chuẩn mực cho từng chương lý thuyết cốt lõi.</p>
              </div>

              <div className="flex gap-2 w-full sm:w-auto">
                <select
                  value={selectedDocId}
                  onChange={(e) => handleSelectKitByDocId(e.target.value)}
                  className="text-xs border border-gray-200 rounded-lg p-2.5 bg-gray-50 font-medium focus:ring-1 focus:ring-indigo-500 focus:outline-none flex-1 sm:w-64"
                >
                  <option value="">-- Chọn chương lý thuyết --</option>
                  {documents.map(d => (
                    <option key={d.id} value={d.id}>{d.title}</option>
                  ))}
                </select>
                
                {/* Fallback button if selected a non-mapped slide to prompt dynamic AI response */}
                {CHAPTERS_STUDY_KITS.findIndex(k => k.chapterKey === selectedDocId) === -1 && (
                  <button
                    onClick={handleGenerateCard}
                    disabled={loading || !selectedDocId}
                    className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer shrink-0"
                  >
                    {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                    <span>AI Soạn</span>
                  </button>
                )}
              </div>
            </div>

            {/* If we have dynamic card from AI (selected a custom file not in mapped 6 chapters) */}
            {dynamicStudyCard ? (
              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs animate-fade-in divide-y divide-gray-100">
                <div className="p-5 bg-gradient-to-r from-indigo-50/40 to-indigo-100/10">
                  <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-widest font-mono">Tổng hợp động bởi Gia sư AI</span>
                  <h4 className="font-display font-bold text-base text-gray-950 mt-1">{dynamicStudyCard.title}</h4>
                </div>

                <div className="p-5 space-y-2">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1 font-mono">
                    <FileText className="w-3.5 h-3.5 text-gray-400" />
                    <span>Định nghĩa & Khái niệm cốt lõi</span>
                  </h5>
                  <p className="text-sm text-gray-700 leading-relaxed font-sans">{dynamicStudyCard.concept}</p>
                </div>

                {dynamicStudyCard.formulaOrRules && (
                  <div className="p-5 space-y-2 bg-slate-50/50">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1 font-mono">
                      <Lightbulb className="w-3.5 h-3.5 text-yellow-500" />
                      <span>Công thức & Quy chuẩn vận hành</span>
                    </h5>
                    <pre className="p-4 bg-gray-950 text-green-400 rounded-xl text-xs font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed shadow-inner">
                      {dynamicStudyCard.formulaOrRules}
                    </pre>
                  </div>
                )}

                <div className="p-5 space-y-3">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1 font-mono">
                    <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                    <span>Kiến thức trọng tâm ghi nhớ</span>
                  </h5>
                  <ul className="space-y-2">
                    {dynamicStudyCard.keyTakeaways.map((item: string, index: number) => (
                      <li key={index} className="text-xs text-gray-600 flex items-start gap-2 leading-relaxed">
                        <ArrowRight className="w-3.5 h-3.5 text-indigo-500 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {dynamicStudyCard.examTips && (
                  <div className="p-5 bg-amber-50/25 border-t border-amber-100/50">
                    <div className="flex gap-2">
                      <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-amber-800 uppercase tracking-wide font-mono">Lưu ý chống bẫy thi cử</h5>
                        <p className="text-xs text-amber-900/90 leading-relaxed">{dynamicStudyCard.examTips}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : CHAPTERS_STUDY_KITS[activeKitIdx] ? (
              
              /* RENDER HIGH-FIDELITY CHAPTER STUDY KIT */
              <div className="space-y-4">
                
                {/* 8-Component Sub-navigation Rail */}
                <div className="bg-white border border-gray-200 p-1.5 rounded-2xl shadow-2xs flex flex-wrap gap-1 text-xs font-semibold">
                  <button
                    onClick={() => setChapterSubTab('summary')}
                    className={`px-3 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1 flex-1 min-w-[90px] justify-center ${
                      chapterSubTab === 'summary' ? 'bg-indigo-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>1. Tóm tắt</span>
                  </button>

                  <button
                    onClick={() => setChapterSubTab('flash')}
                    className={`px-3 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1 flex-1 min-w-[90px] justify-center ${
                      chapterSubTab === 'flash' ? 'bg-indigo-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
                    }`}
                  >
                    <Activity className="w-3.5 h-3.5" />
                    <span>2. Flashcard</span>
                  </button>

                  <button
                    onClick={() => setChapterSubTab('mindmap')}
                    className={`px-3 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1 flex-1 min-w-[90px] justify-center ${
                      chapterSubTab === 'mindmap' ? 'bg-indigo-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
                    }`}
                  >
                    <Map className="w-3.5 h-3.5" />
                    <span>3. Mindmap</span>
                  </button>

                  <button
                    onClick={() => setChapterSubTab('essay')}
                    className={`px-3 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1 flex-1 min-w-[95px] justify-center ${
                      chapterSubTab === 'essay' ? 'bg-indigo-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>4. Tự luận</span>
                  </button>

                  <button
                    onClick={() => setChapterSubTab('quiz')}
                    className={`px-3 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1 flex-1 min-w-[95px] justify-center ${
                      chapterSubTab === 'quiz' ? 'bg-indigo-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>5. Trắc nghiệm</span>
                  </button>

                  <button
                    onClick={() => setChapterSubTab('mistakes')}
                    className={`px-3 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1 flex-1 min-w-[95px] justify-center ${
                      chapterSubTab === 'mistakes' ? 'bg-indigo-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>6. Lỗi thường gặp</span>
                  </button>

                  <button
                    onClick={() => setChapterSubTab('tips')}
                    className={`px-3 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1 flex-1 min-w-[95px] justify-center ${
                      chapterSubTab === 'tips' ? 'bg-indigo-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
                    }`}
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>7. Mẹo nhớ</span>
                  </button>

                  <button
                    onClick={() => setChapterSubTab('lab')}
                    className={`px-3 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-1 flex-1 min-w-[90px] justify-center ${
                      chapterSubTab === 'lab' ? 'bg-indigo-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-50'
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>8. LAB</span>
                  </button>
                </div>

                {/* Sub-tab view area container */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 min-h-[300px]">
                  
                  {/* SUB TAB 1: Summary */}
                  {chapterSubTab === 'summary' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                        <BookOpen className="w-5 h-5 text-indigo-600 animate-bounce" />
                        <h4 className="font-display font-bold text-base text-gray-950">{activeKit.title} • Tóm Tắt Bản Chất</h4>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed font-light">
                        {activeKit.summary}
                      </p>
                      
                      <div className="bg-indigo-50/30 border border-indigo-100 p-4 rounded-xl mt-4">
                        <h5 className="text-xs font-bold text-indigo-900 uppercase font-mono tracking-wider mb-2">📌 Kiến thức đắt giá cho phòng thi:</h5>
                        <ul className="space-y-2 text-xs text-indigo-950">
                          <li className="flex items-start gap-2">
                            <span className="text-indigo-500 mt-0.5">•</span>
                            <span>Bám sát cấu trúc của slide bài giảng gốc.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-indigo-500 mt-0.5">•</span>
                            <span>Đối chiếu và liên kết ngay sang các chương sau để nắm trọn điểm lý thuyết tổng hợp.</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* SUB TAB 2: Flashcards */}
                  {chapterSubTab === 'flash' && (
                    <div className="space-y-4 animate-fade-in max-w-lg mx-auto">
                      <div className="text-center">
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full font-mono">
                          Thẻ ôn lý thuyết nhanh: {fcIdx + 1} / {activeKit.flashcards.length}
                        </span>
                      </div>

                      {/* Animated Flippable card */}
                      <div 
                        onClick={() => setFcFlipped(!fcFlipped)}
                        className="h-56 w-full cursor-pointer relative [perspective:1000px] my-4"
                      >
                        <div className={`relative h-full w-full rounded-xl border transition-all duration-300 [transform-style:preserve-3d] shadow-sm flex items-center justify-center ${
                          fcFlipped ? '[transform:rotateY(180deg)] border-indigo-200 bg-indigo-50/10' : 'border-gray-200 bg-white hover:border-indigo-300'
                        }`}>
                          {/* Front */}
                          <div className="absolute inset-0 flex flex-col justify-between p-6 [backface-visibility:hidden]">
                            <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">CÂU HỎI THI</span>
                            <p className="text-center font-bold text-sm text-gray-900 px-4 leading-relaxed my-auto">
                              {activeKit.flashcards[fcIdx]?.question}
                            </p>
                            <span className="text-center text-[10px] text-gray-300">Nhấp để lật mặt sau 🔄</span>
                          </div>
                          {/* Back */}
                          <div className="absolute inset-0 flex flex-col justify-between p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                            <span className="text-[10px] font-mono text-indigo-600 font-bold uppercase">GIẢI THÍCH NGẮN GỌN</span>
                            <p className="text-center font-medium text-xs text-gray-800 px-4 leading-relaxed my-auto">
                              {activeKit.flashcards[fcIdx]?.answer}
                            </p>
                            <span className="text-center text-[10px] text-gray-300">Nhấp để lật lại 🔄</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center px-2">
                        <button 
                          onClick={() => { setFcFlipped(false); setFcIdx(prev => (prev - 1 + activeKit.flashcards.length) % activeKit.flashcards.length); }}
                          className="text-xs text-gray-500 hover:text-gray-900 font-semibold cursor-pointer"
                        >
                          ◀️ Thẻ trước
                        </button>
                        <button 
                          onClick={() => { setFcFlipped(false); setFcIdx(prev => (prev + 1) % activeKit.flashcards.length); }}
                          className="text-xs text-gray-500 hover:text-gray-900 font-semibold cursor-pointer"
                        >
                          Thẻ sau ▶️
                        </button>
                      </div>
                    </div>
                  )}

                  {/* SUB TAB 3: Connected Mindmap layout */}
                  {chapterSubTab === 'mindmap' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center gap-2 border-b border-gray-100 pb-3 mb-4">
                        <Map className="w-5 h-5 text-indigo-600" />
                        <h4 className="font-display font-bold text-sm text-gray-950">Bản Đồ Tư Duy Hệ Thống Hóa Chương</h4>
                      </div>

                      {/* Mindmap Nodes Grid representation */}
                      <div className="space-y-4 max-w-2xl mx-auto">
                        {/* Core node */}
                        {activeKit.mindmap.filter(n => n.type === 'core').map(node => (
                          <div key={node.id} className="text-center">
                            <div className="inline-block bg-indigo-900 text-white font-bold px-5 py-3 rounded-xl shadow-xs border border-indigo-700 text-xs font-mono">
                              🌟 {node.label}
                            </div>
                          </div>
                        ))}

                        {/* Connection arrow */}
                        <div className="text-center text-gray-400 text-xs">▼</div>

                        {/* Sub level branches */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {activeKit.mindmap.filter(n => n.type === 'sub').map(subNode => {
                            // Find child details for this sub node
                            const childDetails = activeKit.mindmap.filter(n => n.parent === subNode.id);
                            return (
                              <div key={subNode.id} className="bg-slate-50 border border-gray-200 rounded-xl p-3 space-y-2">
                                <h5 className="font-bold text-xs text-indigo-950 border-b border-gray-200 pb-1.5 font-mono">
                                  📂 {subNode.label}
                                </h5>
                                <div className="space-y-1">
                                  {childDetails.map(child => (
                                    <div key={child.id} className="text-[11px] text-gray-600 flex items-center gap-1 bg-white p-1.5 rounded border border-gray-100 font-medium leading-tight">
                                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full shrink-0" />
                                      <span>{child.label}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SUB TAB 4: Essay questions */}
                  {chapterSubTab === 'essay' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center gap-2 border-b border-gray-100 pb-3 mb-4">
                        <FileText className="w-5 h-5 text-indigo-600" />
                        <h4 className="font-display font-bold text-sm text-gray-950">Câu Hỏi Tự Luận Trọng Tâm Ôn Thi</h4>
                      </div>

                      <div className="space-y-4">
                        {activeKit.essayQuestions.map((q, idx) => {
                          const isShowing = showEssayAnswers[idx];
                          return (
                            <div key={idx} className="bg-slate-50 rounded-xl border border-gray-200 p-4 space-y-3">
                              <p className="font-semibold text-xs text-gray-900 leading-relaxed">
                                <span className="font-mono text-red-600 mr-1.5">Câu {idx + 1}.</span>
                                {q.question}
                              </p>

                              <div className="flex gap-2">
                                <button
                                  onClick={() => {
                                    const copy = [...showEssayAnswers];
                                    copy[idx] = !copy[idx];
                                    setShowEssayAnswers(copy);
                                  }}
                                  className="px-3 py-1 bg-white border border-gray-200 hover:border-indigo-300 rounded text-[11px] font-semibold text-gray-700 transition-all cursor-pointer"
                                >
                                  {isShowing ? 'Ẩn đáp án và barem' : 'Xem đáp án tự luận chuẩn'}
                                </button>
                              </div>

                              {isShowing && (
                                <div className="bg-white border border-indigo-100 p-3.5 rounded-lg space-y-2 text-xs text-gray-800 animate-slide-up">
                                  <div className="border-b border-gray-100 pb-1.5">
                                    <span className="text-[10px] font-bold text-emerald-600 font-mono uppercase">🎯 ĐÁP ÁN GIA SƯ:</span>
                                    <p className="font-light leading-relaxed text-slate-800 mt-1">{q.answer}</p>
                                  </div>
                                  <div>
                                    <span className="text-[10px] font-bold text-indigo-700 font-mono uppercase">⚠️ HƯỚNG DẪN CHẤM (BAREM ĐIỂM):</span>
                                    <p className="font-mono text-[10px] text-gray-500 mt-0.5">{q.guide}</p>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* SUB TAB 5: Micro Multiple Choice Quiz */}
                  {chapterSubTab === 'quiz' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center gap-2 border-b border-gray-100 pb-3 mb-4 justify-between">
                        <div className="flex items-center gap-2">
                          <HelpCircle className="w-5 h-5 text-indigo-600" />
                          <h4 className="font-display font-bold text-sm text-gray-950">Trắc Nghiệm Khảo Sát Nhanh</h4>
                        </div>
                        {quizSubmitted && (
                          <span className="text-xs bg-indigo-50 border border-indigo-250 text-indigo-700 font-bold px-2.5 py-0.5 rounded-full font-mono">
                            Điểm: {quizScore} / {activeKit.quizQuestions.length}
                          </span>
                        )}
                      </div>

                      <div className="space-y-6">
                        {activeKit.quizQuestions.map((q, qIdx) => (
                          <div key={qIdx} className="space-y-3 p-4 bg-slate-50 rounded-xl border border-gray-200/50">
                            <p className="text-xs font-bold text-gray-900 leading-relaxed">
                              {qIdx + 1}. {q.question}
                            </p>

                            <div className="grid grid-cols-1 gap-2">
                              {q.options.map((option, optIdx) => {
                                const isSelected = selectedAnswers[qIdx] === optIdx;
                                const isCorrectOpt = q.correctAnswer === optIdx;
                                
                                let optClass = "bg-white border-gray-200 hover:border-indigo-300 text-gray-700";
                                if (isSelected) optClass = "border-indigo-500 bg-indigo-50/20 text-indigo-900 font-medium";
                                
                                if (quizSubmitted) {
                                  if (isCorrectOpt) {
                                    optClass = "border-green-500 bg-green-50 text-green-900 font-bold";
                                  } else if (isSelected) {
                                    optClass = "border-red-500 bg-red-50 text-red-950";
                                  } else {
                                    optClass = "border-gray-100 text-gray-400 opacity-60";
                                  }
                                }

                                return (
                                  <button
                                    key={optIdx}
                                    onClick={() => {
                                      if (quizSubmitted) return;
                                      const copy = [...selectedAnswers];
                                      copy[qIdx] = optIdx;
                                      setSelectedAnswers(copy);
                                    }}
                                    disabled={quizSubmitted}
                                    className={`w-full text-left p-3 border rounded-lg text-xs transition-all cursor-pointer ${optClass}`}
                                  >
                                    <span className="font-mono text-gray-450 mr-1.5">{String.fromCharCode(65 + optIdx)}.</span>
                                    {option}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Show detailed explanation post submit */}
                            {quizSubmitted && (
                              <div className="bg-indigo-50/40 border border-indigo-100 p-2.5 rounded-lg text-[11px] leading-relaxed text-indigo-950 mt-2">
                                <strong className="font-mono text-[10px] text-indigo-800 uppercase block mb-1">💡 GIẢI THÍCH:</strong>
                                {q.explanation}
                              </div>
                            )}
                          </div>
                        ))}

                        {!quizSubmitted ? (
                          <div className="flex justify-end pt-2">
                            <button
                              onClick={handleSubmitMicroQuiz}
                              disabled={selectedAnswers.length < activeKit.quizQuestions.length}
                              className="px-5 py-2 bg-gray-900 hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed text-white text-xs font-bold rounded-lg transition-all"
                            >
                              Nộp bài khảo sát
                            </button>
                          </div>
                        ) : (
                          <div className="flex justify-center pt-2">
                            <button
                              onClick={() => {
                                setQuizSubmitted(false);
                                setQuizScore(null);
                                setSelectedAnswers([]);
                              }}
                              className="px-4 py-2 border border-gray-300 rounded-lg text-xs font-semibold hover:bg-gray-50 transition-all cursor-pointer"
                            >
                              Làm lại khảo sát này
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* SUB TAB 6: Common Mistakes */}
                  {chapterSubTab === 'mistakes' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center gap-2 border-b border-gray-100 pb-3 mb-4">
                        <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />
                        <h4 className="font-display font-bold text-sm text-gray-950">Các Lỗi Kỹ Thuật Thường Gặp Khi Thi</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {activeKit.commonMistakes.map((item, idx) => (
                          <div key={idx} className="border border-red-150 rounded-xl overflow-hidden divide-y divide-red-100">
                            <div className="p-3 bg-red-50/30 flex gap-2">
                              <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                              <div className="space-y-0.5">
                                <h5 className="font-bold text-xs text-red-900 uppercase font-mono">Sai lầm phổ biến:</h5>
                                <p className="text-xs text-red-800 font-light leading-relaxed">{item.mistake}</p>
                              </div>
                            </div>
                            <div className="p-3 bg-white flex gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                              <div className="space-y-0.5">
                                <h5 className="font-bold text-xs text-green-900 uppercase font-mono">Khắc phục chuẩn chỉnh:</h5>
                                <p className="text-xs text-gray-700 font-light leading-relaxed">{item.correction}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SUB TAB 7: Memory Tips */}
                  {chapterSubTab === 'tips' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center gap-2 border-b border-gray-100 pb-3 mb-4">
                        <Lightbulb className="w-5 h-5 text-yellow-500 animate-bounce" />
                        <h4 className="font-display font-bold text-sm text-gray-950">Mẹo Ghi Nhớ & Thần Chú Bảo Mật</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {activeKit.memoryTips.map((tip, idx) => (
                          <div key={idx} className="bg-yellow-50/20 border border-yellow-150/40 p-4 rounded-xl flex gap-3">
                            <span className="w-6 h-6 rounded-lg bg-yellow-500/10 text-yellow-700 font-black flex items-center justify-center text-xs shrink-0">
                              💡
                            </span>
                            <p className="text-xs text-gray-700 leading-relaxed font-light">
                              {tip}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SUB TAB 8: Related Lab Connection */}
                  {chapterSubTab === 'lab' && (
                    <div className="space-y-4 animate-fade-in max-w-2xl mx-auto text-center py-6">
                      <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <Terminal className="w-6 h-6" />
                      </div>
                      
                      <h4 className="font-display font-bold text-base text-gray-950">LAB thực hành liên quan: <span className="text-indigo-600">{activeKit.relatedLab.title}</span></h4>
                      <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed mt-2">
                        {activeKit.relatedLab.desc}
                      </p>

                      <div className="bg-gray-950 text-green-400 p-3 rounded-lg font-mono text-[11px] max-w-xs mx-auto my-4 border border-gray-800">
                        {activeKit.relatedLab.codeSample}
                      </div>

                      <button
                        onClick={() => {
                          if (onNavigate) {
                            onNavigate('labs');
                          } else {
                            alert('Vui lòng mở tab "Phòng LAB ảo" ở thanh điều hướng phía trên để thực hành simulator!');
                          }
                        }}
                        className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <span>Mở Phòng LAB ảo ngay</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                </div>
              </div>

            ) : (
              <div className="text-center p-12 bg-white border border-gray-200 rounded-2xl">
                <Sparkles className="w-8 h-8 text-indigo-300 mx-auto mb-2" />
                <p className="text-xs text-gray-500">Hãy chọn một chương ở ô lựa chọn phía trên để nạp giáo trình ôn tập.</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Course Summary Accordion */}
        {activeTab === 'course' && (
          <div className="space-y-4 pb-10 max-w-3xl mx-auto animate-fade-in">
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs space-y-2">
              <h3 className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-indigo-600" />
                Đề Cương Toàn Bộ Môn Học (FIT-HCMUTE)
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed font-light">
                Tóm tắt toàn văn nội dung cốt lõi của học phần An toàn thông tin, chia theo 6 chương lý thuyết chính quy để sinh viên tiện hệ thống hóa nhanh trước khi vào phòng thi.
              </p>
            </div>

            {/* Accordion list */}
            <div className="space-y-3">
              {CHAPTERS_STUDY_KITS.map((chapter, index) => {
                const isOpen = openChapterIndex === index;
                return (
                  <div key={chapter.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all shadow-2xs">
                    <button
                      onClick={() => setOpenChapterIndex(isOpen ? null : index)}
                      className="w-full text-left p-4 hover:bg-slate-50 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs text-gray-900 font-mono uppercase text-indigo-700">{chapter.chapterKey}</h4>
                        <h4 className="font-bold text-sm text-gray-900 mt-0.5">{chapter.title}</h4>
                      </div>
                      <span className="text-xs font-bold text-indigo-600 font-mono shrink-0">
                        {isOpen ? 'Thu gọn ▲' : 'Mở rộng ▼'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="p-4 border-t border-gray-100 bg-slate-50/30 space-y-4 text-xs">
                        {/* Summary */}
                        <div className="space-y-1">
                          <h5 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] font-mono">Tóm tắt đại cương</h5>
                          <p className="text-gray-600 leading-relaxed bg-white border border-gray-200 p-3 rounded-lg font-light">
                            {chapter.summary}
                          </p>
                        </div>

                        {/* Flashcards peek */}
                        <div className="space-y-1.5">
                          <h5 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] font-mono">📌 Cặp thẻ ghi nhớ trọng điểm</h5>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {chapter.flashcards.slice(0, 2).map((fc, i) => (
                              <div key={i} className="bg-white p-3 rounded-lg border border-gray-200/60 text-xs">
                                <p className="font-bold text-gray-800 font-mono text-[10px] text-red-600">Q: {fc.question}</p>
                                <p className="text-gray-600 font-light mt-1">A: {fc.answer}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Mistakes Peek */}
                        <div className="space-y-1.5">
                          <h5 className="font-bold text-red-850 uppercase tracking-wider text-[10px] font-mono">⚠️ Bẫy thi thi cử thường gặp</h5>
                          <div className="bg-red-50/20 border border-red-100 p-3 rounded-lg text-red-950 font-light leading-relaxed">
                            {chapter.commonMistakes[0]?.mistake} ➔ <strong>Cách tránh:</strong> {chapter.commonMistakes[0]?.correction}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: Quick Reference lookup */}
        {activeTab === 'reference' && (
          <div className="space-y-4 pb-10 max-w-4xl mx-auto animate-fade-in">
            {/* Sub navigation filter */}
            <div className="flex justify-center shrink-0">
              <div className="flex items-center bg-gray-100 p-1 rounded-xl text-xs font-semibold gap-1">
                <button
                  onClick={() => setRefSubTab('definitions')}
                  className={`px-4 py-1.5 rounded-lg cursor-pointer transition-all ${
                    refSubTab === 'definitions' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Thuật ngữ & Định nghĩa ({compiledDefinitions.length})
                </button>
                <button
                  onClick={() => setRefSubTab('formulas')}
                  className={`px-4 py-1.5 rounded-lg cursor-pointer transition-all ${
                    refSubTab === 'formulas' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Công thức mật mã ({compiledFormulas.length})
                </button>
                <button
                  onClick={() => setRefSubTab('topics')}
                  className={`px-4 py-1.5 rounded-lg cursor-pointer transition-all ${
                    refSubTab === 'topics' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Chủ đề cốt lõi môn học
                </button>
              </div>
            </div>

            {/* Output view list */}
            {refSubTab === 'definitions' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {compiledDefinitions.map((item, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-2xs space-y-1.5">
                    <h4 className="font-bold text-xs text-indigo-950 font-mono flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full shrink-0" />
                      {item.term}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed font-light">{item.definition}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Formulas list */}
            {refSubTab === 'formulas' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {compiledFormulas.map((item, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-2xs flex flex-col justify-between gap-3">
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-gray-900 font-mono">{item.name}</h4>
                      <p className="text-[11px] text-gray-500">{item.usage}</p>
                    </div>
                    <div className="bg-slate-900 text-green-400 p-2.5 rounded-lg text-xs font-mono font-bold border border-slate-850">
                      {item.formula}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Core topics table */}
            {refSubTab === 'topics' && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
                <h4 className="font-bold text-sm text-gray-900">Ma Trận Phân Bổ Kiến Thức Trọng Tâm</h4>
                <p className="text-xs text-gray-500 leading-relaxed font-light">
                  Phân loại nội dung học tập và thi cử phục vụ cho việc ôn tập rà soát lỗ hổng kiến thức trước khi bước vào phòng thi chính thức.
                </p>

                <div className="space-y-3.5 pt-2">
                  <div className="grid grid-cols-3 text-xs font-semibold text-gray-400 uppercase tracking-wider pb-1.5 border-b border-gray-100">
                    <div>Chủ đề lớn</div>
                    <span className="text-center">Tỷ trọng thi (%)</span>
                    <span className="text-right">Tài liệu trọng tâm</span>
                  </div>

                  <div className="grid grid-cols-3 text-xs items-center py-1">
                    <span className="font-bold text-gray-800">Mật mã học cổ điển & hiện đại</span>
                    <span className="text-center font-mono font-semibold text-indigo-600">35%</span>
                    <span className="text-right text-gray-500">Chương 1, 2.1, 2.2</span>
                  </div>

                  <div className="grid grid-cols-3 text-xs items-center py-1">
                    <span className="font-bold text-gray-800">Tường lửa & An ninh mạng</span>
                    <span className="text-center font-mono font-semibold text-emerald-600">20%</span>
                    <span className="text-right text-gray-500">Chương 4, LAB 5</span>
                  </div>

                  <div className="grid grid-cols-3 text-xs items-center py-1">
                    <span className="font-bold text-gray-800">Bảo mật CSDL & SQL Injection</span>
                    <span className="text-center font-mono font-semibold text-amber-600">15%</span>
                    <span className="text-right text-gray-500">Chương 3, LAB 4</span>
                  </div>

                  <div className="grid grid-cols-3 text-xs items-center py-1">
                    <span className="font-bold text-gray-800">Tràn bộ đệm & An toàn OS</span>
                    <span className="text-center font-mono font-semibold text-rose-600">20%</span>
                    <span className="text-right text-gray-500">Chương 5, LAB 6</span>
                  </div>

                  <div className="grid grid-cols-3 text-xs items-center py-1">
                    <span className="font-bold text-gray-800">Mã độc Trojan & Kiểm soát quyền</span>
                    <span className="text-center font-mono font-semibold text-violet-600">10%</span>
                    <span className="text-right text-gray-500">Chương 6</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
