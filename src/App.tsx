import { useState } from 'react'
import './App.css'

function App() {
  // Simulator State
  const defaultCode = `// Hàm tính tổng hai số và in ra log
function tinhTongHaiSo(soThuNhat, soThuHai) {
  const ketQua = soThuNhat + soThuHai;
  console.log("Kết quả là: " + ketQua);
  return ketQua;
}`;

  const [inputCode, setInputCode] = useState(defaultCode);
  const [minifiedCode, setMinifiedCode] = useState('');
  const [hashResult, setHashResult] = useState('');
  const [originalSize, setOriginalSize] = useState(0);
  const [minifiedSize, setMinifiedSize] = useState(0);
  const [isProcessed, setIsProcessed] = useState(false);

  // Accordion State
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

  // Minification & Hash logic
  const handleProcessBuild = () => {
    // Calculate original size (bytes)
    const origSize = new Blob([inputCode]).size;
    setOriginalSize(origSize);

    // Minification
    let mini = inputCode;
    // 1. Remove single line comments
    mini = mini.replace(/\/\/.*$/gm, '');
    // 2. Remove multi-line comments
    mini = mini.replace(/\/\*[\s\S]*?\*\//g, '');
    // 3. Rename common variables to keep it simple but realistic
    mini = mini.replace(/tinhTongHaiSo/g, 't');
    mini = mini.replace(/soThuNhat/g, 'a');
    mini = mini.replace(/soThuHai/g, 'b');
    mini = mini.replace(/ketQua/g, 'c');
    // 4. Remove extra whitespaces
    mini = mini.replace(/\s+/g, ' ');
    // 5. Remove spaces around operators and symbols
    mini = mini.replace(/\s*([{}()=+\-*/,;:])\s*/g, '$1');
    mini = mini.trim();

    setMinifiedCode(mini);

    // Calculate minified size
    const miniSize = new Blob([mini]).size;
    setMinifiedSize(miniSize);

    // Calculate simple hash
    let hash = 0;
    for (let i = 0; i < mini.length; i++) {
      hash = (hash << 5) - hash + mini.charCodeAt(i);
      hash |= 0;
    }
    const hashStr = Math.abs(hash).toString(16).substring(0, 8);
    setHashResult(hashStr);

    setIsProcessed(true);
  };

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">BÀI TẬP 6: ĐÓNG GÓI & PHÂN TÍCH QUÁ TRÌNH BUILD</h1>
        <p className="subtitle">
          Tìm hiểu sự khác biệt giữa môi trường Development và Production trong React (Vite)
        </p>
      </header>

      {/* Section 1: So sánh Dev vs Prod */}
      <section className="section-card">
        <h2 className="section-title">1. So sánh Môi trường Development & Production</h2>
        <div className="table-responsive">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Tiêu chí so sánh</th>
                <th>Môi trường Development (Dev)</th>
                <th>Môi trường Production (Prod - Build)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">Mục đích chính</td>
                <td>Dành cho lập trình viên phát triển, debug nhanh, hỗ trợ HMR.</td>
                <td>Dành cho người dùng cuối, tối ưu hóa tốc độ tải trang và băng thông.</td>
              </tr>
              <tr>
                <td className="font-bold">Cấu trúc file</td>
                <td>Nhiều file mã nguồn thô (.ts, .tsx, .css), phân tách rõ ràng.</td>
                <td>Được gộp thành ít file tĩnh hơn trong thư mục <code>dist/</code>.</td>
              </tr>
              <tr>
                <td className="font-bold">Định dạng mã nguồn</td>
                <td>Giữ nguyên khoảng trắng, xuống dòng, chú thích, tên biến rõ nghĩa.</td>
                <td>Bị nén (minified), loại bỏ comment, rút ngắn tên biến/hàm tối đa.</td>
              </tr>
              <tr>
                <td className="font-bold">Tên file static (JS/CSS)</td>
                <td>Giữ nguyên tên tệp gốc dễ nhận diện (ví dụ: <code>main.tsx</code>).</td>
                <td>Được đính kèm mã băm (hash) để tránh lỗi cache (ví dụ: <code>index-C1s2A8.js</code>).</td>
              </tr>
              <tr>
                <td className="font-bold">Dung lượng dự án</td>
                <td>Rất nặng (thường &gt; 300MB do chứa thư mục <code>node_modules</code>).</td>
                <td>Rất nhẹ (chỉ vài trăm KB đến vài MB, không cần <code>node_modules</code>).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Trình mô phỏng Đóng gói */}
      <section className="section-card">
        <h2 className="section-title">2. Trình mô phỏng Đóng gói (Minification & Hashing)</h2>
        <p className="section-description">
          Hãy nhập đoạn code JavaScript/TypeScript của bạn vào ô dưới đây và bấm nút chạy thử để xem cách công cụ build (như Vite/Rollup) tối ưu hóa kích thước file và sinh mã hash:
        </p>

        <div className="simulator-grid">
          <div className="input-panel">
            <label className="panel-label">Mã nguồn gốc (Môi trường Dev):</label>
            <textarea
              className="code-textarea"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              placeholder="Nhập code JS ở đây..."
              rows={8}
            />
            <div className="flex-center" style={{ marginTop: '12px' }}>
              <button className="build-btn" onClick={handleProcessBuild}>
                Chạy Đóng Gói (Minify & Hash)
              </button>
            </div>
          </div>

          <div className="output-panel">
            <label className="panel-label">Kết quả đóng gói (Môi trường Prod):</label>
            {isProcessed ? (
              <div className="build-results">
                <div className="result-item">
                  <span className="result-label">Tên file sinh ra (đã hash):</span>
                  <code className="text-accent">main-{hashResult}.js</code>
                </div>

                <div className="result-item stats-row">
                  <div>
                    <span className="result-label">Kích thước gốc:</span>
                    <strong>{originalSize} bytes</strong>
                  </div>
                  <div>
                    <span className="result-label">Kích thước sau build:</span>
                    <strong>{minifiedSize} bytes</strong>
                  </div>
                  <div>
                    <span className="result-label">Tỷ lệ tối ưu:</span>
                    <strong className="text-success">
                      -{Math.round(((originalSize - minifiedSize) / originalSize) * 100)}%
                    </strong>
                  </div>
                </div>

                <div className="code-output-container">
                  <span className="result-label">Nội dung file sau khi Minify:</span>
                  <pre className="minified-code-box">
                    <code>{minifiedCode}</code>
                  </pre>
                </div>
              </div>
            ) : (
              <div className="empty-result flex-center">
                <p>Hãy nhấn nút "Chạy Đóng Gói" ở bên trái để xem kết quả mô phỏng.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Câu hỏi lý thuyết mở rộng (Bẫy dữ liệu) */}
      <section className="section-card">
        <h2 className="section-title">3. Trả lời Câu hỏi lý thuyết (Q&A)</h2>
        <div className="accordion-list">
          <div className={`accordion-item ${activeAccordion === 0 ? 'active' : ''}`}>
            <button className="accordion-header" onClick={() => toggleAccordion(0)}>
              <span>Tại sao mã nguồn JavaScript trong file sinh ra lại bị thay đổi tên (hash)?</span>
              <span className="accordion-icon">{activeAccordion === 0 ? '−' : '+'}</span>
            </button>
            <div className="accordion-content">
              <p>
                <strong>Trả lời:</strong> Việc đổi tên file thành định dạng chứa mã băm (hash) dựa trên nội dung tệp (ví dụ: <code>index-C1s2A8.js</code>) là để phục vụ cơ chế <strong>Cache Busting</strong>.
              </p>
              <p style={{ marginTop: '8px' }}>
                Khi người dùng truy cập web, trình duyệt thường lưu trữ (cache) các file tĩnh. Nếu chúng ta cập nhật code mới nhưng tên file vẫn là <code>index.js</code>, trình duyệt sẽ sử dụng lại file cũ từ bộ nhớ cache của nó, dẫn đến việc người dùng không thấy giao diện mới hoặc gặp lỗi logic.
              </p>
              <p style={{ marginTop: '8px' }}>
                Khi áp dụng mã băm:
              </p>
              <ul style={{ marginTop: '4px', paddingLeft: '20px' }}>
                <li>Nếu code thay đổi: Tên file thay đổi (ví dụ sang <code>index-XyZ123.js</code>) -&gt; Trình duyệt bắt buộc phải tải file mới từ server.</li>
                <li>Nếu code giữ nguyên: Tên file không đổi -&gt; Trình duyệt tiếp tục sử dụng file đã cache -&gt; Tối ưu hóa tốc độ tải trang cực kỳ tốt.</li>
              </ul>
            </div>
          </div>

          <div className={`accordion-item ${activeAccordion === 1 ? 'active' : ''}`}>
            <button className="accordion-header" onClick={() => toggleAccordion(1)}>
              <span>Tại sao mã nguồn sau khi build lại trở nên không thể đọc hiểu bằng mắt thường?</span>
              <span className="accordion-icon">{activeAccordion === 1 ? '−' : '+'}</span>
            </button>
            <div className="accordion-content">
              <p>
                <strong>Trả lời:</strong> Đây là kết quả của quá trình <strong>Minification (Nén mã nguồn)</strong> và <strong>Obfuscation (Làm rối mã nguồn)</strong>. Các công cụ build sẽ:
              </p>
              <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
                <li>Xóa bỏ tất cả các khoảng trắng, dấu xuống dòng, chú thích (comments) dư thừa.</li>
                <li>Rút ngắn tên biến, tên hàm dài dòng thành 1-2 ký tự (ví dụ: từ <code>tinhTongHaiSo</code> thành <code>t</code>).</li>
                <li>Gộp nhiều file mã nguồn rời rạc thành một vài bundle duy nhất.</li>
              </ul>
              <p style={{ marginTop: '8px' }}>
                Mục đích là làm giảm kích thước file tải về xuống mức tối thiểu (có thể giảm tới 70-80%), giúp trình duyệt tải ứng dụng và thông dịch code nhanh hơn, đồng thời tiết kiệm đáng kể chi phí băng thông cho máy chủ và người dùng. Ngoài ra, nó cũng giúp bảo mật phần nào các thuật toán logic của ứng dụng trước việc đọc trộm code trực tiếp từ F12.
              </p>
            </div>
          </div>

          <div className={`accordion-item ${activeAccordion === 2 ? 'active' : ''}`}>
            <button className="accordion-header" onClick={() => toggleAccordion(2)}>
              <span>Làm thế nào để debug lỗi trên môi trường Production khi code đã bị nén và làm rối?</span>
              <span className="accordion-icon">{activeAccordion === 2 ? '−' : '+'}</span>
            </button>
            <div className="accordion-content">
              <p>
                <strong>Trả lời:</strong> Để debug mã nguồn đã bị nén trên môi trường Production, các công cụ build hỗ trợ tạo ra các tệp <strong>Source Maps</strong> (thường có phần mở rộng là <code>.map</code>, ví dụ: <code>index-C1s2A8.js.map</code>).
              </p>
              <p style={{ marginTop: '8px' }}>
                Tệp Source Map lưu trữ ánh xạ (mapping) giữa mã nguồn đã nén (production code) và mã nguồn gốc (development code). Khi chúng ta mở F12 DevTools của trình duyệt lên debug, trình duyệt sẽ tự động tải các tệp <code>.map</code> này (nếu có) và hiển thị lại cấu trúc code thô ban đầu để chúng ta đặt breakpoint hoặc xem dòng bị lỗi chính xác, trong khi người dùng bình thường vẫn chỉ tải các file đã nén cực nhẹ.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer-bar">
        <p>Học viên: Bài tập 6 - Đóng gói và Phân tích quá trình Build</p>
        <p className="footer-sub">Môn học: ReactJS - Module 03</p>
      </footer>
    </div>
  )
}

export default App
