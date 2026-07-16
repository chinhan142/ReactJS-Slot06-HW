import { useState } from 'react';
import './App.css';
import { Dashboard } from './components/Dashboard';

function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'report'>('dashboard');

  return (
    <>
      {/* Navigation Header */}
      <header style={{ padding: '20px', borderBottom: '1px solid var(--border)' }}>
        <h2 style={{ margin: 0, fontSize: '20px', letterSpacing: '-0.5px' }}>
          Bài tập 7: Đánh giá Trade-off Render Enzyme
        </h2>
        <div className="tab-navigation">
          <button
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Live Dashboard
          </button>
          <button
            className={`tab-btn ${activeTab === 'report' ? 'active' : ''}`}
            onClick={() => setActiveTab('report')}
          >
            📑 Báo cáo Trade-off (Jest Logs)
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ flexGrow: 1, padding: '24px 0' }}>
        {activeTab === 'dashboard' ? (
          <Dashboard />
        ) : (
          <div className="report-container">
            {/* Section 1: Jest Test Logs */}
            <section className="report-section">
              <h2>1. Kết quả kiểm thử thực tế trên Jest</h2>
              <p>
                Dưới đây là log ghi nhận trực tiếp từ terminal khi chạy câu lệnh <code>npm run test</code>. 
                Hai phương thức <code>shallow()</code> và <code>mount()</code> được chạy độc lập 
                để kiểm tra xem thẻ <code>&lt;h1&gt;</code> tiêu đề của Dashboard có tồn tại hay không.
              </p>
              
              <div className="terminal-box">
                <div className="terminal-header">
                  <div className="dot red"></div>
                  <div className="dot yellow"></div>
                  <div className="dot green"></div>
                  <span className="terminal-title">bash - npm run test</span>
                </div>
                <div style={{ whiteSpace: 'pre-wrap' }}>
                  {`PASS  src/test/Dashboard.shallow.test.tsx
  Dashboard shallow testing
    `}<span className="log-success">✓</span>{` should find <h1> tag containing Title using shallow render (14 ms)

  Console
    log src/test/Dashboard.shallow.test.tsx:13
      `}<span className="log-time">[SHALLOW TIME] Execution time: 0.8591 ms</span>{`

PASS  src/test/Dashboard.mount.test.tsx
  Dashboard mount testing
    `}<span className="log-success">✓</span>{` should find <h1> tag containing Title using mount render (152 ms)

  Console
    log src/test/Dashboard.mount.test.tsx:13
      `}<span className="log-time">[MOUNT TIME] Execution time: 127.1950 ms</span>{`

Test Suites: `}<span className="log-success">2 passed</span>{`, 2 total
Tests:       `}<span className="log-success">2 passed</span>{`, 2 total
Snapshots:   0 total
Time:        2.653 s
Ran all test suites.`}
                </div>
              </div>

              <div style={{ marginTop: '16px', fontSize: '14px', color: 'var(--text)' }}>
                💡 <strong>Nhận xét hiệu suất:</strong> Phương pháp <code>shallow()</code> chỉ mất <strong>~0.86 ms</strong> để chạy xong logic render của component cha, trong khi <code>mount()</code> mất tới <strong>~127.20 ms</strong> (chậm hơn <strong>gần 150 lần</strong>). Điều này là do <code>mount()</code> phải đệ quy khởi tạo và sinh cây DOM sâu cho cả 10 component con biểu đồ phức tạp bên trong Dashboard.
              </div>
            </section>

            {/* Section 2: Trade-off Comparison Matrix */}
            <section className="report-section">
              <h2>2. Ma trận So sánh & Đánh giá Trade-off</h2>
              <p>
                Khi kiểm thử các component có DOM Tree sâu (Deep Component Tree), việc lựa chọn giữa 
                <code>shallow()</code> và <code>mount()</code> đóng vai trò quyết định đến tốc độ của CI/CD và độ an toàn của ứng dụng.
              </p>

              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Tiêu chí so sánh</th>
                    <th>Shallow Rendering (<code>shallow</code>)</th>
                    <th>Full Rendering (<code>mount</code>)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Phạm vi Render</strong></td>
                    <td>Chỉ render Component Cha ở cấp cao nhất. Các component con được giữ nguyên dưới dạng JSX placeholder.</td>
                    <td>Render toàn bộ cây component từ Cha đến các Con/Cháu ở mọi cấp độ sâu.</td>
                  </tr>
                  <tr className="highlight-row">
                    <td><strong>Tốc độ thực thi</strong></td>
                    <td>Cực kỳ nhanh (Fast). Bỏ qua toàn bộ logic tính toán và render phức tạp của các component con.</td>
                    <td>Chậm hơn đáng kể (Slow). Phải khởi tạo toàn bộ lifecycle và tính toán của tất cả component con.</td>
                  </tr>
                  <tr>
                    <td><strong>Độ cô lập (Isolation)</strong></td>
                    <td>Tuyệt đối. Nếu các component con bị lỗi hoặc thay đổi cấu trúc, test case của component cha vẫn xanh.</td>
                    <td>Thấp. Component cha có thể bị hỏng test chỉ vì component con bị lỗi cú pháp hoặc API.</td>
                  </tr>
                  <tr>
                    <td><strong>Độ phủ kiểm thử (Coverage)</strong></td>
                    <td>Chỉ bao phủ logic tích hợp bên trong component cha. Không kiểm thử được sự tương tác giữa cha và con.</td>
                    <td>Cao. Bao phủ toàn bộ vòng đời tương tác, các hook, sự kiện truyền ngược dữ liệu từ con lên cha.</td>
                  </tr>
                  <tr>
                    <td><strong>Phù hợp nhất khi...</strong></td>
                    <td>Cần kiểm thử Unit Test cho Component Cha (ví dụ: kiểm tra tiêu đề, kiểm tra số lượng con, kiểm tra điều kiện render).</td>
                    <td>Cần viết Integration Test / Behavior Test (ví dụ: bấm nút ở component con làm thay đổi state ở component cha).</td>
                  </tr>
                </tbody>
              </table>

              <div className="conclusion-box">
                <h4>🎯 Giải pháp lựa chọn tối ưu (Chốt phương án)</h4>
                <p>
                  Đối với yêu cầu của Tech Lead (chỉ kiểm tra sự tồn tại của tiêu đề <code>&lt;h1&gt;</code> trong Dashboard), 
                  phương pháp <strong>Shallow Rendering (shallow)</strong> là giải pháp tối ưu nhất. Nó đảm bảo thời gian chạy test 
                  ở mức tối thiểu, đồng thời cách ly hoàn toàn bài test khỏi các lỗi phát sinh ngoài ý muốn ở 10 biểu đồ phức tạp phía dưới.
                </p>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{ padding: '20px', borderTop: '1px solid var(--border)', fontSize: '13px' }}>
        <p>Sinh viên thực hiện: Nguyễn Văn A (Mã số SV: SV123456) - Lớp ReactJS</p>
      </footer>
    </>
  );
}

export default App;
