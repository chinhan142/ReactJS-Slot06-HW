import { useState } from 'react';
import { filterActiveUsers } from './utils/userUtils';
import type { User } from './utils/userUtils';
import './App.css';

function App() {
  // Danh sách user mẫu ban đầu
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'Nguyễn Văn A', role: 'User', active: true },
    { id: '2', name: 'Admin', role: 'Admin', active: true },
    { id: '3', name: 'Trần Thị B', role: 'User', active: false },
    { id: '4', name: 'Phạm Minh C', role: 'User', active: true },
  ]);

  // Trạng thái kích hoạt bẫy dữ liệu (sinh lastLoginDate ngẫu nhiên cho Admin)
  const [trapActive, setTrapActive] = useState(false);

  // Thêm user mới đơn giản
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('User');
  const [newActive, setNewActive] = useState(true);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const newUser: User = {
      id: Date.now().toString(),
      name: newName,
      role: newRole,
      active: newActive,
    };
    setUsers([...users, newUser]);
    setNewName('');
  };

  // Toggle trạng thái active của user
  const toggleActive = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, active: !u.active } : u));
  };

  // Đối tượng mong đợi dùng trong assertion test
  const expectedAdmin = { id: '2', name: 'Admin', role: 'Admin', active: true };

  // Xử lý danh sách user thực tế (áp dụng bẫy dữ liệu nếu được kích hoạt)
  const usersForFiltering = users.map(u => {
    if (u.name === 'Admin' && trapActive) {
      // Giả lập sinh ra thuộc tính lastLoginDate ngẫu nhiên tại thời điểm chạy test
      return { 
        ...u, 
        lastLoginDate: new Date().toLocaleTimeString('vi-VN') 
      };
    }
    return u;
  });

  // Lấy danh sách active users thông qua hàm helper cần test
  const activeUsers = filterActiveUsers(usersForFiltering);

  // Tìm đối tượng Admin thực tế sau khi lọc
  const actualAdmin = activeUsers.find(u => u.name === 'Admin');

  // --- GIẢ LẬP KẾT QUẢ CHẠY TEST ---

  // Giải pháp 1: toContainEqual
  // So sánh deep equality toàn bộ thuộc tính của Admin trong mảng so với expectedAdmin
  const solution1Pass = activeUsers.some(user => {
    if (user.name !== 'Admin') return false;
    // Kiểm tra xem đối tượng có khớp hoàn toàn tất cả các thuộc tính không
    const keysUser = Object.keys(user) as (keyof typeof user)[];
    const keysExpected = Object.keys(expectedAdmin) as (keyof typeof expectedAdmin)[];
    if (keysUser.length !== keysExpected.length) return false;
    return keysUser.every(k => user[k] === expectedAdmin[k as keyof typeof expectedAdmin]);
  });

  // Giải pháp 2: Duyệt vòng lặp và toEqual
  // Ở đây nếu tìm thấy Admin thì so sánh deep equality, nếu không tìm thấy coi như fail
  const solution2Pass = actualAdmin ? (() => {
    const keysUser = Object.keys(actualAdmin) as (keyof typeof actualAdmin)[];
    const keysExpected = Object.keys(expectedAdmin) as (keyof typeof expectedAdmin)[];
    if (keysUser.length !== keysExpected.length) return false;
    return keysUser.every(k => actualAdmin[k] === expectedAdmin[k as keyof typeof expectedAdmin]);
  })() : false;

  // Sửa lỗi Giải pháp 1 & 2: Dùng objectContaining (chỉ so sánh tập con các thuộc tính cần thiết)
  const fixPass = actualAdmin ? (
    actualAdmin.id === expectedAdmin.id &&
    actualAdmin.name === expectedAdmin.name &&
    actualAdmin.role === expectedAdmin.role &&
    actualAdmin.active === expectedAdmin.active
  ) : false;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Bài Tập 8: Array/Object Matchers</h1>
        <p className="student-info">Môn: ReactJS & Redux - Slot 06 Homework</p>
      </header>

      <main className="grid-layout">
        {/* CỘT TRÁI: QUẢN LÝ DANH SÁCH USER */}
        <section className="card user-section">
          <h2>Danh Sách Users Mẫu</h2>
          <p className="section-desc">Thay đổi trạng thái hoặc thêm mới để kiểm chứng hành vi lọc.</p>

          <table className="user-table">
            <thead>
              <tr>
                <th>Tên</th>
                <th>Vai trò</th>
                <th>Trạng thái</th>
                <th>lastLoginDate</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => {
                const isTargetAdmin = u.name === 'Admin';
                const simulatedDate = isTargetAdmin && trapActive ? 'Sinh ngẫu nhiên' : '(Trống)';
                return (
                  <tr key={u.id} className={isTargetAdmin ? 'admin-row' : ''}>
                    <td className="font-bold">{u.name}</td>
                    <td><span className={`role-badge ${u.role.toLowerCase()}`}>{u.role}</span></td>
                    <td>
                      <span className={`status-badge ${u.active ? 'active' : 'inactive'}`}>
                        {u.active ? 'Hoạt động' : 'Khóa'}
                      </span>
                    </td>
                    <td className="code-text">{u.lastLoginDate || simulatedDate}</td>
                    <td>
                      <button 
                        onClick={() => toggleActive(u.id)}
                        className="btn btn-sm btn-outline"
                      >
                        Đổi trạng thái
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Form thêm user mới để làm phong phú dữ liệu */}
          <form onSubmit={handleAddUser} className="add-user-form">
            <h3>Thêm User Mới</h3>
            <div className="form-group-inline">
              <input
                type="text"
                placeholder="Nhập tên..."
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="input-text"
              />
              <select 
                value={newRole} 
                onChange={(e) => setNewRole(e.target.value)}
                className="select-dropdown"
              >
                <option value="User">User</option>
                <option value="Admin">Admin</option>
                <option value="Moderator">Moderator</option>
              </select>
              <label className="checkbox-label">
                <input 
                  type="checkbox" 
                  checked={newActive} 
                  onChange={(e) => setNewActive(e.target.checked)} 
                />
                Active
              </label>
              <button type="submit" className="btn btn-primary">Thêm</button>
            </div>
          </form>
        </section>

        {/* CỘT PHẢI: GIẢ LẬP VÀ PHÂN TÍCH TEST */}
        <section className="card test-section">
          <h2>Bộ Giả Lập & Phân Tích Test Assertion</h2>
          
          {/* Checkbox kích hoạt bẫy dữ liệu */}
          <div className="trap-control">
            <label className="trap-switch">
              <input 
                type="checkbox" 
                checked={trapActive} 
                onChange={(e) => setTrapActive(e.target.checked)} 
              />
              <span className="slider"></span>
              <strong className="trap-label">
                Kích hoạt bẫy dữ liệu (Tự động sinh <code>lastLoginDate</code> cho Admin)
              </strong>
            </label>
            <p className="trap-desc">
              Khi kích hoạt, hàm filter trả về Admin có thuộc tính <code>lastLoginDate</code>. 
              Các test case mong đợi thông thường (chỉ có id, name, role, active) sẽ bị vỡ.
            </p>
          </div>

          <div className="test-results">
            {/* TEST CASE 1 */}
            <div className={`test-card ${solution1Pass ? 'pass-border' : 'fail-border'}`}>
              <div className="test-header">
                <span className="test-name">Giải pháp 1: <code>toContainEqual(expectedAdmin)</code></span>
                <span className={`status-pill ${solution1Pass ? 'pass' : 'fail'}`}>
                  {solution1Pass ? 'PASS' : 'FAIL'}
                </span>
              </div>
              <div className="test-body">
                <p><strong>Assertion:</strong> <code>expect(activeUsers).toContainEqual(expectedAdmin)</code></p>
                <p className="test-comment text-sm">
                  {solution1Pass 
                    ? '✓ Khớp hoàn toàn cấu trúc đối tượng do dữ liệu tĩnh không đổi.' 
                    : '✗ Thất bại vì đối tượng trong mảng chứa lastLoginDate nhưng expectedAdmin thì không.'
                  }
                </p>
              </div>
            </div>

            {/* TEST CASE 2 */}
            <div className={`test-card ${solution2Pass ? 'pass-border' : 'fail-border'}`}>
              <div className="test-header">
                <span className="test-name">Giải pháp 2: Vòng lặp + <code>toEqual(expectedAdmin)</code></span>
                <span className={`status-pill ${solution2Pass ? 'pass' : 'fail'}`}>
                  {solution2Pass ? 'PASS' : 'FAIL'}
                </span>
              </div>
              <div className="test-body">
                <p><strong>Assertion:</strong> <code>expect(user).toEqual(expectedAdmin)</code> trong loop</p>
                <p className="test-comment text-sm">
                  {solution2Pass 
                    ? '✓ Tìm thấy Admin và so sánh khớp hoàn toàn các trường dữ liệu.' 
                    : '✗ Thất bại do phép so sánh toEqual kiểm tra toàn bộ các thuộc tính bao gồm cả lastLoginDate ngẫu nhiên.'
                  }
                </p>
              </div>
            </div>

            {/* CÁCH GIẢI QUYẾT BẪY DỮ LIỆU */}
            <div className={`test-card ${fixPass ? 'pass-border' : 'fail-border'} fix-card`}>
              <div className="test-header">
                <span className="test-name">Giải pháp khắc phục bẫy dữ liệu (Dùng <code>objectContaining</code>)</span>
                <span className={`status-pill ${fixPass ? 'pass' : 'fail'}`}>{fixPass ? 'PASS' : 'FAIL'}</span>
              </div>
              <div className="test-body">
                <p><strong>Assertion 1:</strong> <code>expect(activeUsers).toContainEqual(expect.objectContaining(expectedAdmin))</code></p>
                <p><strong>Assertion 2:</strong> <code>expect(user).toEqual(expect.objectContaining(expectedAdmin))</code></p>
                <p className="test-comment text-sm text-green">
                  ✓ Luôn ĐẠT (PASS) vì <code>expect.objectContaining</code> chỉ đối chiếu các thuộc tính được liệt kê trong expectedAdmin mà bỏ qua các trường bổ sung ngẫu nhiên.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* BÁO CÁO LÝ THUYẾT BÀI TẬP (Dành cho Giảng Viên chấm điểm) */}
      <section className="card report-card">
        <h2>Báo cáo phân tích Đa giải pháp & Bẫy dữ liệu (Bài Tập 8)</h2>
        <div className="report-content">
          <div className="report-item">
            <h4>1. Phân tích bẫy dữ liệu (Data Trap):</h4>
            <p>
              Nếu đối tượng "Admin" trong danh sách trả về từ API hoặc hàm xử lý có thêm thuộc tính ngẫu nhiên <code>lastLoginDate</code> sinh ra tại thời điểm chạy test (chẳng hạn dùng <code>new Date()</code>), thì cả <strong>Giải pháp 1</strong> (sử dụng <code>toContainEqual</code>) và <strong>Giải pháp 2</strong> (sử dụng vòng lặp kết hợp <code>toEqual</code>) đều sẽ <strong>bị vỡ (FAIL)</strong>.
            </p>
            <p>
              Nguyên nhân là do cả hai phương thức kiểm tra trên đều thực hiện so sánh khớp hoàn hảo (strict structure matching). Phép so sánh sẽ thất bại do đối tượng thực tế dư thừa trường thông tin <code>lastLoginDate</code> so với khuôn mẫu so sánh tĩnh đã định nghĩa trước trong test case.
            </p>
          </div>
          
          <div className="report-item">
            <h4>2. Giải pháp khắc phục hiệu quả:</h4>
            <ul>
              <li>
                <strong>Sử dụng Matcher nâng cao:</strong> Thay thế bằng <code>expect.objectContaining(...)</code>. Phương thức này yêu cầu đối tượng thực tế phải chứa ít nhất các thuộc tính chỉ định, các thuộc tính khác sinh ra tự động sẽ được bỏ qua.
              </li>
              <li>
                <strong>Trích xuất thuộc tính trước khi so sánh:</strong> Trong vòng lặp, ta có thể chỉ lấy ra các trường cần đối chiếu (ví dụ: <code>const &#123; id, name, role, active &#125; = user</code>) và so sánh cụ thể các trường đó bằng <code>toEqual()</code>.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
