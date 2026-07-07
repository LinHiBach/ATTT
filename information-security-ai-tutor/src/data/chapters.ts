import { Document, QuizQuestion } from '../types';

export const courseDocuments: Document[] = [
  {
    id: 'crypto-intro',
    title: 'Chương 1: Introduction to Cryptography (Slide)',
    category: 'Cryptography',
    type: 'chapter',
    pagesCount: 28,
    description: 'Tổng quan lịch sử mật mã học, các phương pháp thay thế (Caesar, Playfair, Vigenère) và chuyển vị (Rail Fence).',
    summary: 'Giới thiệu về mục tiêu bảo mật (CIA Triad), lịch sử mật mã cổ điển và hiện đại. Tập trung vào các kỹ thuật mật mã thay thế dòng/khối và chuyển vị.',
    keyTopics: ['Lịch sử mật mã học', 'Mật mã Caesar', 'Mật mã Playfair', 'Mật mã Vigenère', 'Mật mã Rail Fence'],
    slides: [
      {
        page: 1,
        content: 'Introduction to Cryptography. Lecturer: Nguyễn Thị Thanh Vân - FIT - HCMUTE. Nội dung: Lịch sử mã hóa, Kỹ thuật thay thế (Caesar, Monoalphabetic, Playfair, Polyalphabetic), Kỹ thuật chuyển vị (Rail Fence), Mã hóa đối xứng và bất đối xứng, Hàm băm (Hash), Chữ ký số.',
        keyTakeaways: ['Mã hóa cổ điển dựa trên ký tự', 'Mật mã hiện đại xử lý trên bit']
      },
      {
        page: 10,
        content: 'Mật mã Caesar: Được phát minh bởi Julius Caesar. Là hệ mật mã thay thế đơn giản nhất bằng cách dịch chuyển k vị trí trong bảng chữ cái.',
        keyTakeaways: ['Bản mã C = (p + k) mod 26', 'Bản rõ p = (C - k) mod 26', 'Dễ bị tấn công vét cạn (chỉ có 25 khóa)']
      },
      {
        page: 15,
        content: 'Mật mã Playfair: Mật mã thay thế đa ký tự nổi tiếng nhất. Sử dụng ma trận khóa 5x5 để mã hóa từng cặp ký tự (digrams).',
        keyTakeaways: ['Nếu ký tự trùng nhau, chèn chữ chêm như X (ví dụ balloon -> ba lx lo on)', 'Nếu cùng hàng: dịch phải', 'Nếu cùng cột: dịch dưới', 'Khác hàng/cột: tạo hình chữ nhật và lấy ký tự góc chéo']
      },
      {
        page: 19,
        content: 'Mật mã Vigenère: Mật mã đa ký tự dựa trên 26 phép dịch Caesar. Khóa là một từ lặp lại nhiều lần để có độ dài bằng bản rõ.',
        keyTakeaways: ['Sử dụng bảng Vigenère', 'Chống lại phân tích tần suất ký tự tốt hơn mã hóa đơn ký tự']
      },
      {
        page: 22,
        content: 'Kỹ thuật chuyển vị Rail Fence: Viết bản rõ theo các đường chéo và đọc lại theo hàng. Ví dụ với độ sâu d = 2: "meet me after the toga party" -> "MEMATRHTGPRYETEFETEOAAT".',
        keyTakeaways: ['Sắp xếp lại vị trí ký tự chứ không thay thế']
      }
    ]
  },
  {
    id: 'crypto-curriculum',
    title: 'Chương 1: Introduction to Cryptography (Giáo trình)',
    category: 'Cryptography',
    type: 'chapter',
    pagesCount: 45,
    description: 'Giáo trình chi tiết về nguồn gốc, lý thuyết thông tin bảo mật và định nghĩa toán học mật mã học cổ điển.',
    summary: 'Phân tích chi tiết các mục tiêu bảo mật (Bảo mật, Toàn vẹn, Khả dụng), các mô hình tấn công mạng thụ động/chủ động, và cơ sở toán học của kỹ thuật thay thế đa bảng chữ cái.',
    keyTopics: ['Lý thuyết mật mã cổ điển', 'Mô hình tấn công thụ động', 'Mô hình tấn công chủ động', 'Nguyên lý Kerckhoffs'],
    slides: [
      {
        page: 2,
        content: 'Nguyên lý Kerckhoffs: Độ an toàn của một hệ mật phụ thuộc hoàn toàn vào sự bí mật của khóa (Key), chứ không phụ thuộc vào sự bí mật của thuật toán mã hóa (Algorithm).',
        keyTakeaways: ['Thuật toán nên được công khai để kiểm thử', 'Chỉ có khóa là cần giữ bí mật tuyệt đối']
      }
    ]
  },
  {
    id: 'symmetric-encryption',
    title: 'Chương 2.1: Symmetric Encryption & Block Ciphers (Slide)',
    category: 'Cryptography',
    type: 'chapter',
    pagesCount: 48,
    description: 'Chi tiết các thuật toán mã hóa đối xứng khối (DES, 3DES, AES) và các chế độ vận hành (ECB, CBC, CFB, OFB, CTR).',
    summary: 'Tìm hiểu sâu về mật mã đối xứng, sự khác biệt giữa mật mã khối (Block Cipher) và mật mã dòng (Stream Cipher). Các cấu trúc Feistel và phi Feistel, chi tiết thuật toán DES và AES.',
    keyTopics: ['Mật mã khối vs Mật mã dòng', 'Cấu trúc Feistel', 'Thuật toán DES & 3DES', 'Thuật toán AES', '5 Chế độ vận hành (Modes of Operation)'],
    slides: [
      {
        page: 3,
        content: 'Mật mã khối (Block Cipher) xử lý dữ liệu theo từng khối b-bit. Mật mã dòng (Stream Cipher) mã hóa luồng bit liên tục, thường dùng phép XOR giữa luồng bit khóa và bản rõ.',
        keyTakeaways: ['Stream cipher nhanh hơn, không cần đệm (padding)', 'Block cipher phổ biến hơn cho lưu trữ']
      },
      {
        page: 13,
        content: 'Cấu trúc Feistel: Cấu trúc lặp nổi tiếng dùng trong DES. Chia đôi khối dữ liệu (L, R). L_i = R_i-1; R_i = L_i-1 XOR F(R_i-1, K_i). Chỉ có mixer trong vòng cuối, không có swapper.',
        keyTakeaways: ['Tính tự nghịch đảo (Invertible) giúp giải mã dùng cùng thuật toán nhưng đảo ngược thứ tự khóa vòng']
      },
      {
        page: 21,
        content: '5 Chế độ vận hành chuẩn hóa bởi NIST: ECB (Electronic Codebook), CBC (Cipher Block Chaining), CFB (Cipher Feedback), OFB (Output Feedback), CTR (Counter).',
        keyTakeaways: [
          'ECB: Độc lập từng khối, lộ mẫu hình (pattern leakage)',
          'CBC: Khối trước xích với khối sau qua XOR, cần IV. Lỗi lan truyền (error propagation)',
          'CFB/OFB: Biến block cipher thành stream cipher',
          'CTR: Sử dụng bộ đếm, hỗ trợ xử lý song song, không lan truyền lỗi'
        ]
      },
      {
        page: 29,
        content: 'DES (Data Encryption Standard): Mã hóa khối 64-bit sử dụng khóa hiệu dụng 56-bit (8 bit chẵn lẻ bị loại bỏ). Có 16 vòng Feistel.',
        keyTakeaways: ['Yếu do khóa quá ngắn (56-bit dễ bị tấn công vét cạn)', '3DES khắc phục bằng cách dùng 3 khóa (112 hoặc 168-bit)']
      },
      {
        page: 43,
        content: 'AES (Advanced Encryption Standard): Thay thế DES. Kích thước khối 128-bit, khóa 128, 192, hoặc 256-bit. Sử dụng cấu trúc phi Feistel với các biến đổi: SubBytes, ShiftRows, MixColumns, AddRoundKey.',
        keyTakeaways: ['Cực kỳ bảo mật, chưa có cuộc tấn công toán học hiệu quả nào']
      }
    ]
  },
  {
    id: 'symmetric-curriculum',
    title: 'Chương 2.1: Symmetric Encryption (Giáo trình)',
    category: 'Cryptography',
    type: 'chapter',
    pagesCount: 60,
    description: 'Giáo trình chi tiết về mật mã học đối xứng, chứng minh toán học và phân tích độ an toàn của AES.',
    summary: 'Cung cấp cơ sở toán học trường Galois GF(2^8) được dùng trong phép MixColumns của AES. Lý giải thiết kế của S-box để chống lại các tấn công vi sai (differential cryptanalysis).',
    keyTopics: ['Galois Field GF(2^8)', 'Tấn công vi sai', 'S-Box AES', 'Độ bền mã hóa đối xứng'],
    slides: [
      {
        page: 15,
        content: 'Phép biến đổi SubBytes trong AES: Là một phép thay thế phi tuyến tính áp dụng độc lập cho từng byte. Sử dụng phép nghịch đảo nhân trong trường GF(2^8), theo sau là một phép biến đổi affine.',
        keyTakeaways: ['Tạo tính hỗn loạn (Confusion) cực cao cho bản mã']
      }
    ]
  },
  {
    id: 'asymmetric-encryption',
    title: 'Chương 2.2: Asymmetric Encryption & Key Management (Slide)',
    category: 'Cryptography',
    type: 'chapter',
    pagesCount: 35,
    description: 'Toán học trong mật mã học, thuật toán RSA, trao đổi khóa Diffie-Hellman, Hạ tầng khóa công khai PKI và X.509.',
    summary: 'Tìm hiểu nền tảng toán học số học modulo (Số nguyên tố, Phi-hàm Euler, Định lý Fermat nhỏ, Định lý Euler, Euclid mở rộng). Thuật toán RSA, giao thức Diffie-Hellman và cơ chế phân phối khóa qua CA & chứng chỉ X.509.',
    keyTopics: ['Số học Modulo', 'Định lý Fermat nhỏ & Định lý Euler', 'Thuật toán RSA', 'Trao đổi khóa Diffie-Hellman', 'Hạ tầng PKI & Chứng chỉ X.509'],
    slides: [
      {
        page: 5,
        content: 'Cơ sở toán học: Hàm một chiều (One-way function) dễ tính toán xuôi nhưng cực kỳ khó tính ngược. Hàm một chiều có cửa sập (Trapdoor one-way function) dễ tính ngược nếu biết thông tin bí mật (khóa/cửa sập). Ví dụ: Bài toán phân tích thừa số nguyên tố n = p * q, hay bài toán logarit rời rạc.',
        keyTakeaways: ['RSA dựa trên phân tích thừa số nguyên tố', 'Diffie-Hellman dựa trên bài toán logarit rời rạc']
      },
      {
        page: 15,
        content: 'Định lý Fermat nhỏ và Euler: Thiết lập nền móng cho việc tạo khóa nghịch đảo modulo. Sử dụng phi-hàm Euler để tính toán số lượng số nguyên tố cùng nhau nhỏ hơn n.',
        keyTakeaways: ['Nghịch đảo nhân modulo cực kỳ quan trọng đối với RSA', 'Giải bằng Extended Euclidean']
      },
      {
        page: 24,
        content: 'Thuật toán RSA: Hệ mã hóa công khai nổi tiếng nhất. Tạo ra 2 khóa (e, n) công khai và (d, n) bí mật.',
        keyTakeaways: ['Mã hóa: C = M^e mod n', 'Giải mã: M = C^d mod n', 'Bảo mật dựa trên độ khó của việc phân tích một số n lớn thành hai thừa số nguyên tố p và q']
      }
    ]
  },
  {
    id: 'asymmetric-curriculum',
    title: 'Chương 2.2: Asymmetric Encryption & Key Management (Giáo trình)',
    category: 'Cryptography',
    type: 'chapter',
    pagesCount: 52,
    description: 'Giáo trình chi tiết về mật mã khóa công khai, thuật toán trao đổi khóa và hạ tầng CA/PKI quốc tế.',
    summary: 'Lý giải cơ sở khoa học của chữ ký số và cơ chế xác thực. Chi tiết kiến trúc của hạ tầng PKI, cách thức hoạt động của Certificate Authorities (CAs) và định dạng chứng chỉ X.509.',
    keyTopics: ['Hạ tầng PKI', 'X.509 Certificate', 'Chứng thực số (CA)', 'Thuật toán chữ ký số DSS'],
    slides: [
      {
        page: 30,
        content: 'Cấu trúc chứng chỉ X.509 bao gồm: Phiên bản, Số sê-ri, Thuật toán chữ ký, Nhà phát hành (Issuer), Thời hạn hiệu lực, Chủ thể (Subject), Khóa công khai của chủ thể, và Chữ ký số của CA.',
        keyTakeaways: ['Giúp giải quyết bài toán mạo danh khóa công khai (Man-in-the-Middle)']
      }
    ]
  },
  {
    id: 'database-security',
    title: 'Chương 3: Database Security & SQL Injection (Slide)',
    category: 'Database Security',
    type: 'chapter',
    pagesCount: 25,
    description: 'Mối đe dọa CSDL, phương thức SQLi, thực hành với DVWA & SQLMap và cách phòng ngừa.',
    summary: 'Tìm hiểu sâu về an toàn dữ liệu, rò rỉ dữ liệu thông qua SQLi, các dạng tấn công Blind SQLi và cách dùng Prepared Statements để lọc sạch đầu vào.',
    keyTopics: ['Lỗi SQL Injection', 'Union-based Injection', 'Prepared Statements', 'Bảo mật DVWA'],
    slides: [
      {
        page: 16,
        content: 'Cơ chế SQL Injection: Nối chuỗi SQL không kiểm soát cho phép người dùng thay đổi truy vấn. Nhập nháy đơn để bẻ cấu trúc.',
        keyTakeaways: ['Prepared Statements biên dịch trước cấu trúc SQL, chỉ nhận giá trị tham số']
      }
    ]
  },
  {
    id: 'database-curriculum',
    title: 'Chương 3: Database Security & SQL Injection (Giáo trình)',
    category: 'Database Security',
    type: 'chapter',
    pagesCount: 40,
    description: 'Giáo trình nâng cao về bảo mật cơ sở dữ liệu, kiểm soát truy cập và phòng vệ SQL Injection.',
    summary: 'Tập trung vào các kỹ thuật phân quyền (DAC, MAC, RBAC) trong DBMS và phương pháp xây dựng bức tường lửa cơ sở dữ liệu (Database Firewall) kết hợp phòng ngừa mã SQL nguy hiểm.',
    keyTopics: ['Phân quyền CSDL', 'DAC & RBAC trong CSDL', 'Phòng thủ SQL Injection chuyên sâu', 'Lọc sạch Input (Sanitizing)'],
    slides: [
      {
        page: 8,
        content: 'Kiểm soát truy cập dựa trên vai trò (RBAC) trong CSDL: Gán quyền cho vai trò (Role), sau đó gán người dùng vào vai trò đó. Tránh việc cấp quyền trực tiếp cho từng tài khoản riêng lẻ.',
        keyTakeaways: ['Dễ quản lý bảo mật CSDL khi nhân sự thay đổi']
      }
    ]
  },
  {
    id: 'network-security-slide',
    title: 'Chương 4: Network Security & Firewalls (Slide)',
    category: 'Network Security',
    type: 'chapter',
    pagesCount: 42,
    description: 'Các tầng bảo mật mạng, kiến trúc Firewall (Lọc gói, Trạng thái), IPS/IDS và các lệnh cấu hình IPTables.',
    summary: 'Giải thích hoạt động của Tường lửa lọc gói tin tĩnh (Stateless Packet Filtering) và tường lửa động (Stateful Inspection). Cách triển khai hệ thống phát hiện xâm nhập IDS/IPS Snort và cấu hình thực tế bộ lọc netfilter/IPTables trên Linux.',
    keyTopics: ['Kiến trúc Firewall', 'Stateful vs Stateless', 'IDS vs IPS Snort', 'Lệnh IPTables cơ bản'],
    slides: [
      {
        page: 5,
        content: 'Tường lửa lọc trạng thái (Stateful Firewall) theo dõi trạng thái các kết nối mạng đang hoạt động (TCP handshake, sequence numbers). Nó chỉ cho phép gói tin đi qua nếu gói tin đó thuộc về một kết nối hợp lệ đã thiết lập trước.',
        keyTakeaways: ['Bảo mật hơn nhiều so với stateless firewall chỉ kiểm tra header tĩnh']
      },
      {
        page: 25,
        content: 'IPTables trong Linux cấu trúc gồm 3 thành phần chính: Tables (Filter, NAT, Mangle), Chains (INPUT, OUTPUT, FORWARD) và Rules (Các quy tắc xử lý ACCEPT, DROP, REJECT).',
        keyTakeaways: ['Lệnh mẫu: iptables -A INPUT -p tcp --dport 22 -j ACCEPT']
      }
    ]
  },
  {
    id: 'network-security-text',
    title: 'Chương 4: Network Security & Firewalls (Giáo trình)',
    category: 'Network Security',
    type: 'chapter',
    pagesCount: 55,
    description: 'Giáo trình chi tiết về mạng máy tính an toàn, giao thức TLS/SSL, VPN và bảo vệ biên mạng.',
    summary: 'Giới thiệu sâu về mô hình OSI bảo mật, hoạt động bắt tay của SSL/TLS, giao thức IPSec ở tầng mạng và cách cấu hình VPN an toàn cho doanh nghiệp.',
    keyTopics: ['Giao thức SSL/TLS', 'IPSec VPN', 'Bảo mật tầng ứng dụng', 'Cấu hình mạng DMZ'],
    slides: [
      {
        page: 18,
        content: 'Quá trình bắt tay TLS (TLS Handshake): ClientHello -> ServerHello (kèm chứng chỉ CA) -> Xác minh chứng chỉ -> Trao đổi khóa phiên (Symmetric Session Key) qua mã hóa bất đối xứng -> Bắt đầu truyền dữ liệu mã hóa đối xứng.',
        keyTakeaways: ['Kết hợp tối ưu giữa bảo mật mã hóa bất đối xứng và tốc độ của mã hóa đối xứng']
      }
    ]
  },
  {
    id: 'os-security-slide',
    title: 'Chương 5: OS Security & Stack Overflow (Slide)',
    category: 'OS Security',
    type: 'chapter',
    pagesCount: 38,
    description: 'Kiến trúc bộ nhớ tiến trình, lỗi tràn bộ đệm Stack (Buffer Overflow) và các kỹ thuật chống tràn bộ đệm.',
    summary: 'Phân tích cách hệ điều hành tổ chức bộ nhớ (Code, Data, Heap, Stack). Cách hoạt động của Stack Frame, cơ chế tràn bộ đệm Stack để đè địa chỉ trả về (Return Address) nhằm chiếm quyền điều khiển. Giới thiệu các phòng thủ ASLR, DEP/NX, Stack Canary.',
    keyTopics: ['Bộ nhớ Stack Frame', 'Return Address Hijacking', 'Stack Canary', 'ASLR & DEP/NX'],
    slides: [
      {
        page: 12,
        content: 'Lỗi tràn bộ đệm xảy ra khi chương trình viết nhiều dữ liệu vào một bộ đệm trong bộ nhớ hơn dung lượng được phân bổ. Khi dùng các hàm không an toàn trong C như strcpy, gets, scanf, dữ liệu tràn sẽ đè lên Return Address của hàm hiện tại.',
        keyTakeaways: ['Return Address bị đè sang địa chỉ chứa mã độc (Shellcode) của kẻ tấn công']
      },
      {
        page: 28,
        content: 'Cơ chế Stack Canary: Chèn một giá trị ngẫu nhiên (Canary) ngay trước địa chỉ trả về trên Stack. Trước khi kết thúc hàm, chương trình kiểm tra Canary. Nếu Canary bị đổi, chương trình lập tức dừng để chống hack.',
        keyTakeaways: ['Ngăn chặn hầu hết các tấn công tràn bộ đệm đơn giản']
      }
    ]
  },
  {
    id: 'os-security-text',
    title: 'Chương 5: OS Security & Stack Overflow (Giáo trình)',
    category: 'OS Security',
    type: 'chapter',
    pagesCount: 48,
    description: 'Giáo trình an toàn hệ điều hành, quản lý bộ nhớ bảo mật và phát triển phần mềm an toàn.',
    summary: 'Cung cấp lý thuyết sâu sắc về các lỗi lập trình phổ biến trong ngôn ngữ C/C++, cách sử dụng các công cụ phân tích mã nguồn tĩnh và động để dò tìm lỗi tràn bộ đệm.',
    keyTopics: ['Lập trình an toàn', 'Hàm strcpy vs strncpy', 'Static Analysis Tools', 'Phân tích mã Assembly'],
    slides: [
      {
        page: 20,
        content: 'Giải pháp lập trình an toàn: Thay thế hoàn toàn các hàm không an toàn (strcpy, gets, strcat) bằng các phiên bản giới hạn kích thước an toàn (strncpy, fgets, strncat).',
        keyTakeaways: ['Luôn kiểm tra biên (boundary check) của mảng/bộ đệm']
      }
    ]
  },
  {
    id: 'malware-access-slide',
    title: 'Chương 6: Malware & Access Control (Slide)',
    category: 'Malware',
    type: 'chapter',
    pagesCount: 32,
    description: 'Phân loại mã độc (Virus, Worm, Trojan, Ransomware) và các kỹ thuật kiểm soát truy cập.',
    summary: 'Nghiên cứu cơ chế tự nhân bản của Worm, ẩn nấp của Trojan, mã hóa tống tiền của Ransomware. Giới thiệu các mô hình kiểm soát quyền truy cập hệ thống như DAC, MAC và RBAC.',
    keyTopics: ['Mã độc Trojan & Ransomware', 'Kiểm soát truy cập DAC', 'Kiểm soát truy cập MAC', 'Kiểm soát truy cập RBAC'],
    slides: [
      {
        page: 10,
        content: 'Sự khác biệt cốt lõi: Virus cần file vật chủ hoạt động để kích hoạt và lây lan. Worm là chương trình độc lập, tự động quét mạng và nhân bản qua lỗ hổng bảo mật mà không cần sự can thiệp của con người.',
        keyTakeaways: ['Worm lây lan với tốc độ nhanh hơn virus gấp nhiều lần']
      }
    ]
  },
  {
    id: 'malware-access-text',
    title: 'Chương 6: Access Control & Authorization (Giáo trình)',
    category: 'Access Control',
    type: 'chapter',
    pagesCount: 44,
    description: 'Giáo trình chuyên sâu về các mô hình xác thực người dùng và kiểm soát đặc quyền truy cập.',
    summary: 'Nêu bật nguyên tắc đặc quyền tối thiểu (Least Privilege). Tìm hiểu chi tiết cơ chế phân quyền bảo mật cao trong các hệ thống chính phủ và quân sự (Mô hình Bell-LaPadula chống rò rỉ thông tin, Mô hình Biba bảo toàn tính toàn vẹn).',
    keyTopics: ['Nguyên tắc Least Privilege', 'Mô hình Bell-LaPadula', 'Mô hình Biba', 'Multi-Factor Authentication'],
    slides: [
      {
        page: 22,
        content: 'Mô hình bảo mật Bell-LaPadula (Chống rò rỉ): Quy tắc "No read up" (Không đọc tài liệu có độ mật cao hơn) và Quy tắc "No write down" (Không viết thông tin xuống tài liệu có độ mật thấp hơn).',
        keyTakeaways: ['Thiết kế để bảo vệ tính bí mật (Confidentiality) tuyệt đối']
      }
    ]
  },
  {
    id: 'lab1-ciphers-exercise',
    title: 'LAB 1: Classical Ciphers (File bài tập)',
    category: 'Cryptography',
    type: 'lab',
    pagesCount: 8,
    description: 'Bài tập thực hành giải mật mã cổ điển bằng tay và lập trình Python tối ưu hóa.',
    summary: 'Yêu cầu sinh viên thực hiện giải mã các bản tin Caesar, xây dựng ma trận Playfair 5x5 để mã hóa tên cá nhân, và viết script Python tự động bẻ khóa Caesar bằng phân tích tần suất ký tự.',
    keyTopics: ['Giải mã Caesar bằng tay', 'Xây dựng khóa Playfair', 'Script Python phân tích tần suất'],
    labs: [
      {
        title: 'Thực hành mật mã Caesar và Playfair',
        description: 'Mã hóa và giải mã bản tin cổ điển bằng phương pháp thay thế đơn ký tự và đa ký tự.',
        steps: ['Thực hiện tính khóa dịch Caesar', 'Tạo bảng khóa Playfair 5x5', 'Mã hóa bản tin mẫu'],
        commands: ['python caesar_decrypter.py -f ciphertext.txt']
      }
    ]
  },
  {
    id: 'lab1-ciphers-guide',
    title: 'LAB 1: Classical Ciphers (Slide hướng dẫn)',
    category: 'Cryptography',
    type: 'lab',
    pagesCount: 15,
    description: 'Slide hướng dẫn chi tiết cách vẽ ma trận Playfair và thuật toán phân tích tần suất chữ cái.',
    summary: 'Hướng dẫn từng bước cách xử lý các trường hợp đặc biệt của Playfair (trùng chữ cái, chữ chêm X, dịch phải, dịch dưới, chéo góc) kèm ví dụ trực quan dễ hiểu.',
    keyTopics: ['Quy tắc chêm chữ Playfair', 'Phép toán modulo mật mã', 'Sơ đồ dịch chuyển Playfair'],
    slides: [
      {
        page: 5,
        content: 'Mẹo Playfair: Nếu cặp chữ cái trùng nhau như "EE" trong "MEET", ta phải chèn chữ chêm "X" vào giữa thành "ME" và "XT". Bảng chữ cái 5x5 gộp chung "I" và "J" vào một ô.',
        keyTakeaways: ['Xác định đúng cặp ký tự trước khi đối chiếu ma trận']
      }
    ]
  },
  {
    id: 'lab2-symmetric-exercise',
    title: 'LAB 2: Symmetric Encryption & OpenSSL (File bài tập)',
    category: 'Cryptography',
    type: 'lab',
    pagesCount: 10,
    description: 'Thực hành mã hóa đối xứng, băm dữ liệu và phân biệt các chế độ ECB, CBC bằng công cụ OpenSSL.',
    summary: 'Sinh viên sẽ dùng công cụ dòng lệnh OpenSSL để mã hóa file ảnh .bmp bằng AES-128-ECB và AES-128-CBC, sau đó so sánh kết quả trực quan để thấy rõ nhược điểm lộ mẫu hình của chế độ ECB.',
    keyTopics: ['Mã hóa OpenSSL', 'Mẫu hình rò rỉ ECB', 'Khởi tạo Vector IV trong CBC', 'Tính toán mã băm SHA256'],
    labs: [
      {
        title: 'Thực hành mã hóa đối xứng với OpenSSL',
        description: 'Mã hóa tệp tin và so sánh chế độ vận hành khối ECB vs CBC.',
        steps: ['Sử dụng OpenSSL mã hóa file ảnh bằng ECB', 'Sử dụng OpenSSL mã hóa file ảnh bằng CBC', 'Phân tích sự khác biệt về hình ảnh kết quả'],
        commands: [
          'openssl enc -aes-128-ecb -e -in plaintext.bmp -out cipher_ecb.bmp -K 00112233445566778899aabbccddeeff',
          'openssl enc -aes-128-cbc -e -in plaintext.bmp -out cipher_cbc.bmp -K 00112233445566778899aabbccddeeff -iv 00000000000000000000000000000000'
        ]
      }
    ]
  },
  {
    id: 'lab2-symmetric-guide',
    title: 'LAB 2: Symmetric Encryption & OpenSSL (Slide hướng dẫn)',
    category: 'Cryptography',
    type: 'lab',
    pagesCount: 18,
    description: 'Slide giải thích các cờ dòng lệnh OpenSSL và cách chuyển đổi file HEX sang Binary.',
    summary: 'Hướng dẫn chi tiết ý nghĩa các tham số của lệnh openssl: -e (mã hóa), -d (giải mã), -K (khóa HEX), -iv (vector khởi tạo HEX), -in (tệp nguồn), -out (tệp đích).',
    keyTopics: ['Tham số dòng lệnh OpenSSL', 'Định dạng HEX khóa AES', 'Quản lý khóa bí mật đối xứng'],
    slides: [
      {
        page: 7,
        content: 'Lưu ý cực kỳ quan trọng trong đề thi thực hành: Cờ -K trong lệnh openssl yêu cầu nhập khóa dưới dạng chuỗi thập lục phân (HEX) chứ không phải chuỗi ký tự thường. Nếu nhập sai, độ bền mật mã sẽ bị giảm sút nghiêm trọng.',
        keyTakeaways: ['Khóa HEX 128-bit phải dài đúng 32 ký tự HEX']
      }
    ]
  },
  {
    id: 'lab3-asymmetric-exercise',
    title: 'LAB 3: RSA & PKI Implementation (File bài tập)',
    category: 'Cryptography',
    type: 'lab',
    pagesCount: 12,
    description: 'Thực hành tạo cặp khóa RSA, ký số tệp tin và cài đặt máy chủ CA chứng chỉ cục bộ.',
    summary: 'Yêu cầu sinh viên tạo cặp khóa RSA 2048-bit bằng openssl, thực hiện trích xuất khóa công khai, tạo tệp tin văn bản chữ ký số và tự phát hành chứng chỉ số tự ký.',
    keyTopics: ['Tạo khóa RSA 2048-bit', 'Trích xuất Public Key', 'Tạo chữ ký số tệp tin', 'Chứng chỉ tự ký X.509'],
    labs: [
      {
        title: 'Mã hóa bất đối xứng RSA và Chứng chỉ số',
        description: 'Tạo cặp khóa, thực hiện ký xác thực và kiểm tra tính toàn vẹn tài liệu.',
        steps: ['Tạo Private Key RSA', 'Trích xuất Public Key từ Private Key', 'Thực hiện ký số tệp tin văn bản'],
        commands: [
          'openssl genpkey -algorithm RSA -out private_key.pem -pkeyopt rsa_keygen_bits:2048',
          'openssl rsa -pubout -in private_key.pem -out public_key.pem',
          'openssl dgst -sha256 -sign private_key.pem -out signature.bin plaintext.txt'
        ]
      }
    ]
  },
  {
    id: 'lab3-asymmetric-guide',
    title: 'LAB 3: RSA & PKI Implementation (Slide hướng dẫn)',
    category: 'Cryptography',
    type: 'lab',
    pagesCount: 22,
    description: 'Slide hướng dẫn từng bước thiết lập CA với OpenSSL trên Linux.',
    summary: 'Các bước thiết lập thư mục CA, ghi nhận chứng chỉ đã cấp, sinh yêu cầu ký chứng chỉ CSR và ký duyệt chứng chỉ số cho sinh viên khác.',
    keyTopics: ['Thư mục Root CA', 'Sinh file CSR', 'Ký duyệt chứng chỉ số', 'Xác minh chuỗi chứng thực Chain of Trust']
  },
  {
    id: 'lab4-sqli-exercise',
    title: 'LAB 4: SQL Injection on DVWA (File bài tập)',
    category: 'Database Security',
    type: 'lab',
    pagesCount: 14,
    description: 'Thực hành tấn công và phòng vệ lỗi SQL Injection trên môi trường máy ảo DVWA.',
    summary: 'Sinh viên thực hành khai thác SQL Injection thủ công ở mức bảo mật Low, Medium để lấy thông tin phiên bản cơ sở dữ liệu, tên bảng và mật khẩu quản trị viên (đã hash), sau đó dùng SQLMap để tự động hóa.',
    keyTopics: ['Khai thác SQLi thủ công', 'DVWA Security Levels', 'Sử dụng SQLMap', 'Kỹ thuật lấy Password hashes'],
    labs: [
      {
        title: 'Khai thác SQL Injection trên DVWA',
        description: 'Thực hành các kỹ thuật chèn mã SQL vào tham số URL để rút trích dữ liệu DBMS.',
        steps: ['Chèn mã nháy đơn kiểm tra lỗi', 'Sử dụng UNION SELECT đoán số cột', 'Dùng SQLMap dò quét tự động'],
        commands: [
          "1' UNION SELECT null, version() -- -",
          'sqlmap -u "http://10.0.2.15/dvwa/vulnerabilities/sqli/?id=1&Submit=Submit" --cookie="PHPSESSID=abc" --dbs'
        ]
      }
    ]
  },
  {
    id: 'lab4-sqli-guide',
    title: 'LAB 4: SQL Injection on DVWA (Slide hướng dẫn)',
    category: 'Database Security',
    type: 'lab',
    pagesCount: 25,
    description: 'Slide hướng dẫn cấu hình DVWA bằng Docker và phân tích log truy vấn MySQL.',
    summary: 'Phân tích mã nguồn PHP bị lỗi của DVWA và đối chiếu với mã nguồn đã sửa bằng Prepared Statements ở mức bảo mật Impossible.',
    keyTopics: ['Mã nguồn PHP lỗi SQLi', 'Tham số hóa truy vấn SQL', 'Phòng thủ bằng Prepared Statements']
  },
  {
    id: 'lab5-firewalls-exercise',
    title: 'LAB 5: Firewalls & IPTables (File bài tập)',
    category: 'Network Security',
    type: 'lab',
    pagesCount: 9,
    description: 'Bài tập thực hành cấu hình luật tường lửa Linux để chặn lọc cổng dịch vụ mạng.',
    summary: 'Triển khai máy ảo Linux, thực hiện thiết lập tường lửa ngăn chặn ping ICMP, giới hạn số kết nối SSH đồng thời và chặn tất cả lưu lượng ngoại trừ cổng web 80/443.',
    keyTopics: ['Chặn ping ICMP', 'Giới hạn kết nối SSH', 'Triển khai luật Default DROP', 'Cấu hình cổng dịch vụ'],
    labs: [
      {
        title: 'Cấu hình bảo vệ máy chủ bằng IPTables',
        description: 'Tạo các quy tắc chặn lọc gói tin tinh vi bảo vệ tài nguyên máy chủ mạng.',
        steps: ['Thiết lập chính sách mặc định DROP', 'Cho phép SSH kết nối từ IP an toàn', 'Chặn ping từ bên ngoài'],
        commands: [
          'iptables -P INPUT DROP',
          'iptables -A INPUT -p tcp --dport 22 -s 192.168.1.100 -j ACCEPT',
          'iptables -A INPUT -p icmp --icmp-type echo-request -j DROP'
        ]
      }
    ]
  },
  {
    id: 'lab5-firewalls-guide',
    title: 'LAB 5: Firewalls & IPTables (Slide hướng dẫn)',
    category: 'Network Security',
    type: 'lab',
    pagesCount: 16,
    description: 'Slide hướng dẫn thứ tự ưu tiên các luật IPTables và lệnh sao lưu rules.',
    summary: 'Lý giải tại sao luật chặn SSH nhầm có thể làm mất kết nối điều khiển từ xa và cách thiết lập sao lưu iptables-save để tự động khôi phục luật khi reboot.',
    keyTopics: ['Thứ tự duyệt luật IPTables', 'iptables-save và iptables-restore', 'An toàn SSH điều khiển'],
    slides: [
      {
        page: 4,
        content: 'Quy tắc duyệt luật IPTables: Duyệt từ trên xuống dưới. Khi gặp luật đầu tiên khớp (match), hệ thống thực hiện hành động (target) và dừng không duyệt tiếp. Nếu duyệt hết không khớp, chính sách mặc định (Default Policy) sẽ được áp dụng.',
        keyTakeaways: ['Đặt các luật cụ thể lên trước, luật chung chung hoặc mặc định ở cuối']
      }
    ]
  },
  {
    id: 'lab6-buffer-exercise',
    title: 'LAB 6: Stack Buffer Overflow (File bài tập)',
    category: 'OS Security',
    type: 'lab',
    pagesCount: 11,
    description: 'Bài tập thực hành viết chương trình khai thác tràn bộ đệm đè Return Address trên máy ảo Linux x86.',
    summary: 'Yêu cầu sinh viên biên dịch chương trình C có lỗi gets() với cờ tắt cơ sở bảo vệ (ASLR off, Stack protector off), xác định khoảng cách đệm bằng GDB, tìm địa chỉ thanh ghi EIP và thực hiện chèn shellcode chiếm shell root.',
    keyTopics: ['Biên dịch tắt cơ chế bảo vệ', 'Xác định offset bằng GDB pattern', 'Viết payload khai thác Python', 'Chiếm shell quản trị'],
    labs: [
      {
        title: 'Khai thác lỗi tràn bộ đệm Stack thực tế',
        description: 'Sử dụng trình gỡ lỗi GDB và script Python chèn mã Shellcode để vượt kiểm soát tiến trình.',
        steps: ['Biên dịch file C có lỗi gets', 'Dùng GDB dò tìm khoảng cách từ bộ đệm đến EIP', 'Chèn Shellcode chạy lệnh /bin/sh'],
        commands: [
          'gcc -fno-stack-protector -z execstack -o vulnerable vulnerable.c',
          'gdb ./vulnerable',
          'python2 -c "print \'A\'*64 + \'\\xef\\xbe\\xad\\xde\'" | ./vulnerable'
        ]
      }
    ]
  },
  {
    id: 'lab6-buffer-guide',
    title: 'LAB 6: Stack Buffer Overflow (Slide hướng dẫn)',
    category: 'OS Security',
    type: 'lab',
    pagesCount: 20,
    description: 'Slide hướng dẫn các lệnh GDB cơ bản và cách tính offset chính xác.',
    summary: 'Slide minh họa chi tiết cấu trúc stack frame khi thực thi hàm, vị trí lưu trữ con trỏ ESP, EBP, và EIP cùng hướng dẫn dùng công cụ pattern_create để tính offset ghi đè.',
    keyTopics: ['Thanh ghi ESP, EBP, EIP', 'Giao diện Debug GDB', 'Mã Shellcode x86', 'Phòng thủ ASLR & DEP'],
    slides: [
      {
        page: 11,
        content: 'Thanh ghi EIP (Instruction Pointer) cực kỳ quan trọng trong khai thác tràn bộ đệm vì nó chứa địa chỉ của lệnh tiếp theo sẽ thực thi. Nếu đè được EIP bằng địa chỉ của shellcode, ta sẽ bắt vi xử lý chạy mã độc của mình.',
        keyTakeaways: ['Đo khoảng cách đè EIP chính xác bằng GDB']
      }
    ]
  },
  {
    id: 'mock-exam-1',
    title: 'Tài liệu ôn tập: Đề thi thử lý thuyết số 1',
    category: 'Cryptography',
    type: 'chapter',
    pagesCount: 5,
    description: 'Đề thi mẫu kiểm tra kiến thức lý thuyết giữa kỳ và cuối kỳ môn An toàn thông tin.',
    summary: 'Tuyển tập 20 câu hỏi trắc nghiệm tự luyện về mật mã đối xứng, bất đối xứng, trao đổi khóa và hạ tầng CA kèm lời giải nháp sơ lược.',
    keyTopics: ['Đề thi mẫu lý thuyết', 'Lời giải nháp RSA', 'Câu hỏi ôn tập tổng hợp']
  },
  {
    id: 'mock-exam-2',
    title: 'Tài liệu ôn tập: Đề thi thử thực hành số 2',
    category: 'Network Security',
    type: 'chapter',
    pagesCount: 6,
    description: 'Đề thi mẫu thực hành trên máy ảo Linux cấu hình bảo mật và dò tìm SQL Injection.',
    summary: 'Các bài tập thực hành mẫu yêu cầu hoàn thành các lệnh OpenSSL mã hóa file, viết lệnh IPTables bảo vệ máy ảo và viết chuỗi khai thác SQLi trên trang đăng nhập.',
    keyTopics: ['Đề thi mẫu thực hành', 'Bài tập thực hành tổng hợp', 'Mẹo thi thực hành']
  },
  {
    id: 'study-guide-detail',
    title: 'Tài liệu ôn tập: Đề cương ôn tập học thuật chi tiết',
    category: 'Access Control',
    type: 'chapter',
    pagesCount: 15,
    description: 'Đề cương tổng kết toàn bộ nội dung lý thuyết phục vụ ôn thi cuối kỳ.',
    summary: 'Đề cương chi tiết tóm tắt tất cả các chương từ tổng quan mật mã, mã hóa khối, mã hóa công khai, bảo mật CSDL, tường lửa, tràn bộ đệm cho đến mô hình kiểm soát truy cập.',
    keyTopics: ['Đề cương ôn thi cuối kỳ', 'Tóm tắt toàn bộ môn học', 'Kiến thức trọng tâm môn học']
  },
  {
    id: 'math-formulas-slide',
    title: 'Slide bổ trợ: Tổng hợp công thức toán học mật mã',
    category: 'Cryptography',
    type: 'chapter',
    pagesCount: 10,
    description: 'Slide tóm tắt các công thức toán học số học modulo cần thiết cho việc tính khóa RSA.',
    summary: 'Slide tổng hợp nhanh lý thuyết số học modulo, phi hàm Euler, định lý Fermat nhỏ, thuật toán Euclid mở rộng tìm số nghịch đảo giúp sinh viên tra cứu nhanh khi ôn luyện bài tập tính toán.',
    keyTopics: ['Công thức nghịch đảo modulo', 'Cách tính nhanh Phi hàm', 'Thuật toán Euclid mở rộng']
  },
  {
    id: 'aes-standard-supplementary',
    title: 'Tài liệu bổ trợ: Chuẩn mã hóa AES (NIST FIPS 197)',
    category: 'Cryptography',
    type: 'chapter',
    pagesCount: 26,
    description: 'Tài liệu tiêu chuẩn kỹ thuật quốc tế về thuật toán mã hóa đối xứng nâng cao AES.',
    summary: 'Bản đặc tả kỹ thuật chi tiết của chính phủ Mỹ về thuật toán AES, lý giải toán học đằng sau các phép quay ma trận byte, biến đổi Affine và bảng quy đổi giá trị S-box.',
    keyTopics: ['Đặc tả kỹ thuật AES', 'S-Box AES chuẩn', 'Ma trận trạng thái State Matrix']
  },
  {
    id: 'rsa-standard-supplementary',
    title: 'Tài liệu bổ trợ: Chuẩn mã hóa RSA (PKCS #1)',
    category: 'Cryptography',
    type: 'chapter',
    pagesCount: 32,
    description: 'Tài liệu tiêu chuẩn công nghệ thông tin quốc tế về mật mã mã hóa công khai RSA.',
    summary: 'Đặc tả tiêu chuẩn mật mã khóa công khai PKCS #1 phiên bản mới nhất, định dạng mã hóa chữ ký số RSASSA-PSS và cơ chế padding bảo vệ chống tấn công Blind RSA.',
    keyTopics: ['Tiêu chuẩn PKCS #1', 'Cơ chế RSA Padding', 'Tấn công Blind RSA']
  },
  {
    id: 'linux-security-cmd',
    title: 'Slide bổ trợ: Cẩm nang lệnh Linux Security & Toolkits',
    category: 'OS Security',
    type: 'chapter',
    pagesCount: 12,
    description: 'Cẩm nang tra cứu nhanh các câu lệnh Linux dùng trong các bài LAB môn học.',
    summary: 'Tóm tắt đầy đủ các câu lệnh Linux thông dụng như chmod, chown, grep, find, lsof, netstat, nmap, netcat, tcpdump phục vụ cho việc thực hành LAB an toàn thông tin.',
    keyTopics: ['Lệnh Linux thông dụng', 'Câu lệnh bảo mật hệ thống', 'Tra cứu nhanh lệnh thực hành']
  },
  {
    id: 'lab-report-guide',
    title: 'Tài liệu hướng dẫn: Cách viết báo cáo thực hành chuẩn FIT-HCMUTE',
    category: 'Malware',
    type: 'lab',
    pagesCount: 6,
    description: 'Hướng dẫn cách trình bày kết quả thực hành LAB, chụp ảnh minh họa lệnh và giải thích code.',
    summary: 'Tài liệu quy định cấu trúc báo cáo thực hành chuẩn bao gồm phần chụp màn hình chạy lệnh thành công, phân tích kết quả, và trả lời các câu hỏi mở rộng trong bài LAB.',
    keyTopics: ['Quy chuẩn viết báo cáo', 'Chụp ảnh minh họa chạy lệnh', 'Cấu trúc bài viết báo cáo']
  },
  {
    id: 'syllabus-exam-rules',
    title: 'Tài liệu hướng dẫn: Quy chế thi cử & Đề cương chi tiết môn học',
    category: 'Access Control',
    type: 'chapter',
    pagesCount: 8,
    description: 'Đề cương chi tiết môn học An toàn thông tin, thang điểm và quy định phòng thi thực hành.',
    summary: 'Chi tiết phân bổ điểm học tập (chuyên cần, báo cáo LAB, điểm thi giữa kỳ và điểm thi cuối kỳ), quy định sử dụng tài liệu trong phòng thi lý thuyết và thực hành.',
    keyTopics: ['Thang điểm môn học', 'Quy chế phòng thi thực hành', 'Syllabus môn học HCMUTE']
  }
];

export const sampleQuizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Trong mã hóa bất đối xứng RSA, nếu chọn p = 3, q = 11, khóa công khai e = 7. Giá trị của khóa bí mật d là bao nhiêu?',
    options: ['3', '7', '23', '15'],
    correctAnswer: 0,
    explanation: 'Ta có n = p * q = 33. Phi(n) = (p-1)*(q-1) = 2 * 10 = 20. Khóa công khai e = 7. Cần tìm d sao cho (d * 7) mod 20 = 1. Với d = 3, ta có (3 * 7) mod 20 = 21 mod 20 = 1. Do đó d = 3.',
    topic: 'Asymmetric Encryption'
  },
  {
    id: 'q2',
    question: 'Cơ chế Stack Canary bảo vệ chương trình chống lại lỗi gì?',
    options: ['Tấn công từ chối dịch vụ (DoS)', 'Tràn bộ đệm Stack (Buffer Overflow)', 'Nghe trộm mật khẩu', 'Tấn công SQL Injection'],
    correctAnswer: 1,
    explanation: 'Stack Canary chèn một giá trị ngẫu nhiên trước Return Address trên Stack. Khi hàm chuẩn bị trả về, nếu giá trị này bị ghi đè, chương trình phát hiện có tràn bộ đệm và dừng hoạt động lập tức.',
    topic: 'OS Security'
  },
  {
    id: 'q3',
    question: 'Hãy chọn lệnh IPTable để chặn tất cả gói tin ICMP (ping) đi vào máy chủ và loại bỏ im lặng.',
    options: [
      'iptables -A INPUT -p icmp --icmp-type echo-request -j DROP',
      'iptables -A INPUT -p icmp -j ACCEPT',
      'iptables -A OUTPUT -p icmp -j REJECT',
      'iptables -A INPUT -p tcp --dport 80 -j DROP'
    ],
    correctAnswer: 0,
    explanation: 'Xích INPUT quản lý luồng gói tin đi vào. Giao thức icmp loại echo-request đại diện cho lệnh ping. Hành động DROP bỏ gói tin im lặng mà không báo lỗi.',
    topic: 'Network Security'
  }
];
