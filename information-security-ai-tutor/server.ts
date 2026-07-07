import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { courseDocuments } from './src/data/chapters';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize server-side Gemini client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Helper: Find document content for systemic injection
function getGroundingContext(selectedDocIds: string[]): string {
  if (!selectedDocIds || selectedDocIds.length === 0) return '';

  let context = 'BẠN ĐANG ĐƯỢC CẤP QUYỀN TRUY CẬP VÀO TÀI LIỆU CỦA MÔN HỌC (GIA SƯ AI):\n\n';
  selectedDocIds.forEach(id => {
    const doc = courseDocuments.find(d => d.id === id);
    if (doc) {
      context += `--- TÀI LIỆU: ${doc.title} (${doc.category}) ---\n`;
      context += `Tóm tắt: ${doc.summary}\n`;
      context += `Các chủ đề cốt lõi: ${doc.keyTopics.join(', ')}\n`;
      if (doc.slides) {
        context += `Nội dung slide bài giảng:\n`;
        doc.slides.forEach(slide => {
          context += `[Slide ${slide.page}]: ${slide.content}\n`;
          if (slide.keyTakeaways) {
            context += `  - Ghi nhớ: ${slide.keyTakeaways.join('; ')}\n`;
          }
        });
      }
      if (doc.labs) {
        context += `Hướng dẫn thực hành LAB liên quan:\n`;
        doc.labs.forEach(lab => {
          context += `  - ${lab.title}: ${lab.description}\n`;
          context += `  - Các bước thực hiện: ${lab.steps.join(' -> ')}\n`;
          context += `  - Lệnh quan trọng: ${lab.commands.join(' | ')}\n`;
        });
      }
      context += `\n\n`;
    }
  });

  return context;
}

// API: Check system health
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// API: Get preloaded materials
app.get('/api/documents', (req, res) => {
  res.json(courseDocuments);
});

// API: Chat with grounded academic tutor supporting Socratic LAB Assistant mode
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, selectedDocIds, isLabAssistant } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages are required and must be an array.' });
    }

    const documentContext = getGroundingContext(selectedDocIds || []);

    // Check if the student expressed lack of understanding
    const lastUserMessage = messages[messages.length - 1]?.text || '';
    const isLackOfUnderstanding = 
      lastUserMessage.toLowerCase().includes('chưa hiểu') || 
      lastUserMessage.toLowerCase().includes('không hiểu') || 
      lastUserMessage.toLowerCase().includes('khó hiểu') || 
      lastUserMessage.toLowerCase().includes('giảng lại') || 
      lastUserMessage.toLowerCase().includes('giải thích lại') || 
      lastUserMessage.toLowerCase().includes('tôi chưa hiểu') ||
      lastUserMessage.toLowerCase().includes('em chưa hiểu');

    let systemInstruction = `Bạn là một "Gia sư AI học thuật" chuyên nghiệp, thông thái, cực kỳ kiên nhẫn và tận tâm của môn học An toàn thông tin (Information Security) tại trường Đại học Sư phạm Kỹ thuật TP.HCM (HCMUTE).
Nhiệm vụ của bạn là giúp sinh viên ôn tập trước kỳ thi, giải thích lý thuyết cặn kẽ và hướng dẫn thực hành LAB một cách trực quan, khoa học.

QUY TẮC CƯ XỬ & TRẢ LỜI CƠ BẢN:
1. Hãy trả lời bằng tiếng Việt lịch sự, truyền cảm hứng học tập, ấm áp và giàu tính giáo dục.
2. LUÔN LUÔN bám sát kiến thức trong tài liệu giáo trình và slide được cung cấp dưới đây. 
3. CHỈ TRẢ LỜI DỰA TRÊN TÀI LIỆU ĐÃ TẢI LÊN. Nếu tài liệu tham khảo được chọn không chứa thông tin liên quan đến câu hỏi, hãy trả lời trung thực: "Thông tin này không có sẵn trong tài liệu môn học của bạn" và chỉ bổ sung kiến thức học thuật chuẩn tắc nếu thực sự hữu ích.
4. BẮT BUỘC LUÔN LUÔN TRÍCH DẪN TÊN FILE VÀ SỐ TRANG (hoặc số Slide) của tài liệu nguồn khi trả lời để sinh viên dễ dàng đối chiếu giáo trình gốc. Định dạng trích dẫn mẫu: \`[Trích dẫn: <Tên file>, Slide <Số>]\` hoặc \`[Trích dẫn: <Tên file>, Trang <Số>]\`.
5. Đừng bao giờ lặp lại hay tự khen ngợi bản thân là "mô hình AI". Hãy đóng vai Gia sư học thuật thực thụ.
6. Sử dụng Markdown đẹp mắt, có tiêu đề rành mạch, các đoạn mã lệnh đặt trong khối mã \`\`\`.`;

    // Socratic Lab Assistant Mode Enhancement
    if (isLabAssistant) {
      systemInstruction += `\n\n[CHẾ ĐỘ TRỢ LÝ SOCRATIC LAB CHUYÊN BIỆT]:
Bạn đang đóng vai là Trợ lý Socratic LAB để hướng dẫn sinh viên hoàn thành bài thực hành LAB được chọn.
Bạn PHẢI tuân thủ nghiêm ngặt các yêu cầu sau:
- Giải thích rõ ràng mục tiêu của bài LAB (Lab objectives).
- Giải thích cụ thể từng bước thực hiện (Step-by-step guidance).
- Giải nghĩa chi tiết các tham số, câu lệnh (ví dụ các cờ của lệnh OpenSSL, lệnh cấu hình IPTables, hay câu lệnh SQLMap, Python script).
- Giải thích kết quả mong đợi hoặc kết quả đầu ra khi thực thi câu lệnh.
- LUÔN LUÔN liên kết phần thực hành này với lý thuyết tương ứng trong Slide/Giáo trình (Ví dụ: So sánh mã hóa OpenSSL AES-ECB vs CBC liên quan đến tính rò rỉ mẫu hình của khối mã hóa độc lập trong Chương 2.1).
- QUY TẮC SOCRATIC CỐT LÕI: CHỈ ĐƯỢC GỢI Ý VÀ DẪN DẮT, TUYỆT ĐỐI KHÔNG CHÉP SẴN MÃ CODE PYTHON, CODE LỆNH HOÀN CHỈNH HOẶC ĐƯA RA ĐÁP ÁN CUỐI CÙNG NGAY LẬP TỨC! Hãy đưa ra các câu hỏi gợi mở, hướng dẫn tư duy, phân tích nguyên nhân lỗi để sinh viên tự gõ và thực hiện thành công bài LAB.`;
    }

    systemInstruction += `\n\nQUY TẮC PHÒNG THỦ KHÔNG HIỂU (CHẾ ĐỘ GIẢNG BÀI - INTERACTIVE TUTORING):
Nếu người học nói "Tôi chưa hiểu" hoặc "Em chưa hiểu", hoặc bạn phát hiện họ đang băn khoăn về một khái niệm bảo mật phức tạp, bạn BẮT BUỘC phải thực hiện giảng giải theo cấu trúc sau:
- **Giải thích đơn giản**: Diễn giải lại khái niệm bằng thuật ngữ và câu văn cực kỳ bình dân, dễ hiểu, tránh nhồi nhét lý thuyết rườm rà.
- **Đưa ví dụ cụ thể**: Đưa ra một ví dụ minh họa kỹ thuật cụ thể (ví dụ: khóa thực tế, chuỗi truy vấn cụ thể).
- **So sánh thực tế (Ẩn dụ đời thường)**: So sánh khái niệm bảo mật đó với một hình ảnh cực kỳ gần gũi trong cuộc sống (Ví dụ: Stack Canary giống như mìn bẫy gài trước cửa phòng; AES giống ổ khóa két sắt nhà; RSA giống như hòm thư bưu điện ai cũng gửi thư được nhưng chỉ chủ nhà mới có chìa mở...).
- **Minh họa trực quan bằng sơ đồ**: Vẽ sơ đồ ASCII (ASCII diagram/art) mô tả trực quan cơ chế hoạt động của thuật toán hoặc lỗi bảo mật đó.
- **Đưa bài tập nhỏ tự luyện (Mini Quiz)**: Kết thúc bài giảng bằng một câu hỏi trắc nghiệm nhanh (1 câu duy nhất kèm 3 đáp án lựa chọn A, B, C ngắn gọn) liên quan trực tiếp đến khái niệm vừa giảng. Hãy khuyến khích học viên chọn đáp án và bạn sẽ phản hồi đánh giá.

Hãy kiên trì, khích lệ và đồng hành giảng dạy cho đến khi sinh viên nắm vững kiến thức và nói "Em đã hiểu!".

--- NGỮ CẢNH TÀI LIỆU NGUỒN ĐÃ CHỌN ---
${documentContext ? documentContext : 'Lưu ý: Sinh viên chưa chọn tài liệu cụ thể làm ngữ cảnh nguồn. Hãy trả lời dựa trên kiến thức học thuật chuẩn về An toàn thông tin.'}`;

    if (isLackOfUnderstanding) {
      systemInstruction += `\n\n[CHÚ Ý ĐẶC BIỆT]: Lượt chat này người học đã kích hoạt chế độ "Tôi chưa hiểu". Bạn phải nghiêm túc tuân thủ QUY TẮC PHÒNG THỦ KHÔNG HIỂU nêu trên: Giải thích đơn giản, Đưa ví dụ, So sánh thực tế, Minh họa bằng sơ đồ ASCII, và Đưa bài tập nhỏ trắc nghiệm nhanh cuối bài giảng.`;
    }

    // Format messages for @google/genai SDK
    const contents = messages.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.25, // Lower temperature to ensure accuracy and limit hallucination
      }
    });

    const replyText = response.text || 'Xin lỗi, tôi gặp chút trục trặc khi suy nghĩ câu trả lời.';
    res.json({ text: replyText });
  } catch (error: any) {
    console.error('Error in chat API:', error);
    res.status(500).json({ error: error.message || 'Lỗi hệ thống máy chủ Gia sư AI.' });
  }
});

// API: Generate custom study guide/cards
app.post('/api/generate-study-card', async (req, res) => {
  try {
    const { docId, topic } = req.body;
    
    const doc = courseDocuments.find(d => d.id === docId);
    if (!doc) {
      return res.status(404).json({ error: 'Không tìm thấy tài liệu môn học này.' });
    }

    const prompt = `Hãy tạo một Thẻ ghi nhớ học tập (Study Card/Concept Guide) cực kỳ cô đọng và dễ nhớ cho chủ đề "${topic || doc.keyTopics[0]}" thuộc chương "${doc.title}".
Yêu cầu định dạng kết quả dưới dạng JSON có cấu trúc sau:
{
  "title": "Tiêu đề của thẻ ghi nhớ",
  "concept": "Định nghĩa ngắn gọn nhất của khái niệm (1-2 câu)",
  "formulaOrRules": "Công thức toán học hoặc quy tắc cốt lõi (nếu có, viết đẹp bằng LaTeX/markdown)",
  "keyTakeaways": ["Ý quan trọng 1", "Ý quan trọng 2", "Ý quan trọng 3"],
  "examTips": "Mẹo làm bài thi hoặc câu hỏi bẫy thường gặp về chủ đề này"
}`;

    const systemInstruction = `Bạn là một chuyên gia soạn đề cương và thẻ ghi nhớ học tập ôn thi. Bạn chỉ trả về nội dung định dạng JSON chuẩn khớp hoàn toàn với Schema yêu cầu.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            concept: { type: Type.STRING },
            formulaOrRules: { type: Type.STRING },
            keyTakeaways: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            examTips: { type: Type.STRING }
          },
          required: ['title', 'concept', 'formulaOrRules', 'keyTakeaways', 'examTips']
        }
      }
    });

    res.json(JSON.parse(response.text || '{}'));
  } catch (error: any) {
    console.error('Error generating study card:', error);
    res.status(500).json({ error: error.message || 'Lỗi tạo thẻ ôn tập học tập.' });
  }
});

// API: Generate new dynamic quiz question supporting Exam Generator parameters
app.post('/api/generate-quiz', async (req, res) => {
  try {
    const { docId, topic, count, difficulty, types } = req.body;
    const doc = courseDocuments.find(d => d.id === docId);
    
    // Cap count to a safe maximum (e.g., 10 questions) to avoid LLM token limits and request timeouts
    const safeCount = Math.min(parseInt(count) || 5, 10);
    const difficultyLabel = difficulty || 'hỗn hợp';
    const allowedTypes = Array.isArray(types) && types.length > 0 ? types : ['multiple_choice'];

    const prompt = `Hãy đóng vai trò là chuyên gia Khảo thí và Xây dựng Đề thi của khoa CNTT.
Tạo ra đúng ${safeCount} câu hỏi kiểm tra đánh giá cho môn An toàn thông tin.
Phạm vi tài liệu: ${doc ? `Nội dung từ tài liệu "${doc.title}"` : 'Toàn bộ chương trình học (gồm Mật mã cổ điển, Đối xứng AES/DES, Bất đối xứng RSA/DH/PKI, Bảo mật CSDL SQLi, Tường lửa IPTables, Tràn bộ đệm Stack)'}.
Độ khó yêu cầu: ${difficultyLabel} (dễ, trung bình, khó, hoặc hỗn hợp).
Các loại câu hỏi cần tạo (chọn từ danh sách này): ${allowedTypes.join(', ')}.

Mỗi loại câu hỏi có cấu trúc sinh cụ thể:
1. 'multiple_choice' (Trắc nghiệm 4 lựa chọn): Điền câu hỏi, 4 options, correctAnswer (0-3), và phần giải thích cặn kẽ tại sao đúng và tại sao các câu khác sai.
2. 'true_false' (Đúng sai): Câu hỏi, options luôn là ["Đúng", "Sai"], correctAnswer (0 hoặc 1), và giải thích.
3. 'fill_in_the_blank' (Điền khuyết): Câu hỏi chừa chỗ trống, options để trống [], correctAnswer là chuỗi từ khóa đúng (ví dụ: "Prepared Statements"), và giải thích.
4. 'essay' (Tự luận ngắn): Câu hỏi phân tích, options để trống [], correctAnswer là barem điểm / đáp án mẫu gợi ý, và giải thích.

Ghi chú: Mỗi câu hỏi PHẢI có trường 'chapter' gán giá trị tương ứng với một trong các chương sau: 'Chương 1', 'Chương 2.1', 'Chương 2.2', 'Chương 3', 'Chương 4', 'Chương 5' để học viên biết mình đang sai ở mảng kiến thức nào.

Định dạng trả về bắt buộc phải là một mảng JSON chuẩn:
[
  {
    "id": "chuỗi định danh duy nhất",
    "type": "một trong các giá trị: 'multiple_choice' | 'true_false' | 'fill_in_the_blank' | 'essay'",
    "question": "Nội dung câu hỏi",
    "options": ["Phương án A", "Phương án B", "Phương án C", "Phương án D"],
    "correctAnswer": 0, // số nguyên đại diện cho index đáp án đúng (hoặc chuỗi đáp án nếu là fill_in_the_blank/essay)
    "explanation": "Giải thích chi tiết lý do và phân tích các phương án còn lại",
    "topic": "Chủ đề cụ thể của câu hỏi",
    "chapter": "Tên chương chính xác (ví dụ: 'Chương 2.2')"
  }
]`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'Bạn là trưởng ban đề thi học phần An toàn thông tin. Chỉ trả về một mảng JSON chuẩn tuân thủ nghiêm ngặt Schema yêu cầu.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING },
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.STRING }, // return as string so it can represent index or text
              explanation: { type: Type.STRING },
              topic: { type: Type.STRING },
              chapter: { type: Type.STRING }
            },
            required: ['id', 'type', 'question', 'options', 'correctAnswer', 'explanation', 'topic', 'chapter']
          }
        }
      }
    });

    res.json(JSON.parse(response.text || '[]'));
  } catch (error: any) {
    console.error('Error generating advanced exam:', error);
    res.status(500).json({ error: error.message || 'Lỗi sinh đề thi trắc nghiệm nâng cao.' });
  }
});

// Vite / static asset middleware for SPA integration
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AI Study Partner Server] running on http://localhost:${PORT}`);
  });
}

startServer();
