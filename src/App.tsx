import { useState } from 'react'
import './App.css'

interface Employee {
  id: string
  name: string
  role: string
  department: string
  email: string
  phone: string
  status: 'Hoạt động' | 'Nghỉ phép'
}

const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'Nguyễn Văn A',
    role: 'Trưởng phòng Kỹ thuật',
    department: 'Kỹ thuật',
    email: 'nguyenvana@company.com',
    phone: '0901234567',
    status: 'Hoạt động'
  },
  {
    id: '2',
    name: 'Trần Thị B',
    role: 'Chuyên viên Nhân sự',
    department: 'Nhân sự',
    email: 'tranthib@company.com',
    phone: '0902345678',
    status: 'Hoạt động'
  },
  {
    id: '3',
    name: 'Lê Văn C',
    role: 'Nhân viên Kinh doanh',
    department: 'Kinh doanh',
    email: 'levanc@company.com',
    phone: '0903456789',
    status: 'Nghỉ phép'
  },
  {
    id: '4',
    name: 'Phạm Thị D',
    role: 'Trưởng nhóm Marketing',
    department: 'Marketing',
    email: 'phamthid@company.com',
    phone: '0904567890',
    status: 'Hoạt động'
  }
]

function App() {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDept, setSelectedDept] = useState('Tất cả')
  const [selectedStatus, setSelectedStatus] = useState('Tất cả')

  // Form state
  const [newName, setNewName] = useState('')
  const [newRole, setNewRole] = useState('')
  const [newDept, setNewDept] = useState('Kỹ thuật')
  const [newEmail, setNewEmail] = useState('')
  const [newPhone, setNewPhone] = useState('')
  const [newStatus, setNewStatus] = useState<'Hoạt động' | 'Nghỉ phép'>('Hoạt động')

  const [formError, setFormError] = useState('')

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName.trim() || !newRole.trim() || !newEmail.trim() || !newPhone.trim()) {
      setFormError('Vui lòng điền đầy đủ các thông tin bắt buộc.')
      return
    }

    const newEmployee: Employee = {
      id: Date.now().toString(),
      name: newName.trim(),
      role: newRole.trim(),
      department: newDept,
      email: newEmail.trim(),
      phone: newPhone.trim(),
      status: newStatus
    }

    setEmployees([...employees, newEmployee])
    
    // Reset form
    setNewName('')
    setNewRole('')
    setNewDept('Kỹ thuật')
    setNewEmail('')
    setNewPhone('')
    setNewStatus('Hoạt động')
    setFormError('')
  }

  const handleDeleteEmployee = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa nhân viên này khỏi danh bạ?')) {
      setEmployees(employees.filter(emp => emp.id !== id))
    }
  }

  // Filter employees
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.phone.includes(searchQuery)
    
    const matchesDept = selectedDept === 'Tất cả' || emp.department === selectedDept
    const matchesStatus = selectedStatus === 'Tất cả' || emp.status === selectedStatus

    return matchesSearch && matchesDept && matchesStatus
  })

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Danh Bạ Nhân Viên</h1>
        <p className="app-subtitle">Hệ thống quản lý thông tin nội bộ công ty</p>
      </header>

      <div className="main-content">
        {/* Left column: Add form & Filters */}
        <aside className="sidebar">
          <section className="form-section card">
            <h2>Thêm Nhân Viên Mới</h2>
            <form onSubmit={handleAddEmployee} className="employee-form" data-testid="employee-form">
              {formError && <div className="error-message" role="alert">{formError}</div>}
              
              <div className="form-group">
                <label htmlFor="name">Họ và tên *</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Nhập họ và tên"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="role">Chức vụ *</label>
                <input
                  id="role"
                  type="text"
                  placeholder="Ví dụ: Lập trình viên"
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="department">Phòng ban</label>
                <select
                  id="department"
                  value={newDept}
                  onChange={(e) => setNewDept(e.target.value)}
                >
                  <option value="Kỹ thuật">Kỹ thuật</option>
                  <option value="Nhân sự">Nhân sự</option>
                  <option value="Kinh doanh">Kinh doanh</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Tài chính">Tài chính</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  type="email"
                  placeholder="nhanvien@company.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Số điện thoại *</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Nhập số điện thoại"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="status">Trạng thái</label>
                <select
                  id="status"
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as 'Hoạt động' | 'Nghỉ phép')}
                >
                  <option value="Hoạt động">Hoạt động</option>
                  <option value="Nghỉ phép">Nghỉ phép</option>
                </select>
              </div>

              <button type="submit" className="btn-primary">Lưu nhân viên</button>
            </form>
          </section>

          <section className="filter-section card">
            <h2>Bộ lọc tìm kiếm</h2>
            
            <div className="form-group">
              <label htmlFor="search">Tìm kiếm</label>
              <input
                id="search"
                type="text"
                placeholder="Tìm theo tên, email, sđt..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="filter-dept">Lọc theo phòng ban</label>
              <select
                id="filter-dept"
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
              >
                <option value="Tất cả">Tất cả phòng ban</option>
                <option value="Kỹ thuật">Kỹ thuật</option>
                <option value="Nhân sự">Nhân sự</option>
                <option value="Kinh doanh">Kinh doanh</option>
                <option value="Marketing">Marketing</option>
                <option value="Tài chính">Tài chính</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="filter-status">Lọc theo trạng thái</label>
              <select
                id="filter-status"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="Tất cả">Tất cả trạng thái</option>
                <option value="Hoạt động">Hoạt động</option>
                <option value="Nghỉ phép">Nghỉ phép</option>
              </select>
            </div>
          </section>
        </aside>

        {/* Right column: List */}
        <main className="employee-list-section">
          <div className="list-header">
            <h2>Danh sách nhân viên ({filteredEmployees.length})</h2>
          </div>

          {filteredEmployees.length === 0 ? (
            <div className="empty-state card">
              <p>Không tìm thấy nhân viên nào phù hợp với bộ lọc.</p>
            </div>
          ) : (
            <div className="employee-grid">
              {filteredEmployees.map((emp) => (
                <div key={emp.id} className="employee-card card" data-testid="employee-card">
                  <div className="card-header">
                    <div className="avatar-placeholder">
                      {emp.name.split(' ').pop()?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div className="title-info">
                      <h3>{emp.name}</h3>
                      <p className="role-tag">{emp.role}</p>
                    </div>
                  </div>
                  
                  <div className="card-body">
                    <p><strong>Phòng:</strong> {emp.department}</p>
                    <p><strong>Email:</strong> {emp.email}</p>
                    <p><strong>SĐT:</strong> {emp.phone}</p>
                    <p className="status-container">
                      <strong>Trạng thái:</strong>{' '}
                      <span className={`status-badge ${emp.status === 'Hoạt động' ? 'active' : 'on-leave'}`}>
                        {emp.status}
                      </span>
                    </p>
                  </div>

                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => handleDeleteEmployee(emp.id)}
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      <footer className="app-footer">
        <p>© 2026 Hệ thống thông tin nội bộ. Bài tập số 10 - CI/CD Pipeline Automation.</p>
      </footer>
    </div>
  )
}

export default App
