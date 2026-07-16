import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import App from './App'

describe('Employee Directory App', () => {
  beforeEach(() => {
    // Mock window.confirm to always return true
    vi.spyOn(window, 'confirm').mockImplementation(() => true)
  })

  afterEach(() => {
    cleanup()
  })

  it('renders App title and initial list of employees', () => {
    render(<App />)
    expect(screen.getByText('Danh Bạ Nhân Viên')).toBeDefined()
    expect(screen.getByText('Nguyễn Văn A')).toBeDefined()
    expect(screen.getByText('Trần Thị B')).toBeDefined()
    expect(screen.getByText('Lê Văn C')).toBeDefined()
    expect(screen.getByText('Phạm Thị D')).toBeDefined()
  })

  it('filters employees by search query', () => {
    render(<App />)
    const searchInput = screen.getByLabelText('Tìm kiếm')
    
    // Type name
    fireEvent.change(searchInput, { target: { value: 'Nguyễn Văn A' } })
    expect(screen.getByText('Nguyễn Văn A')).toBeDefined()
    expect(screen.queryByText('Trần Thị B')).toBeNull()

    // Type phone
    fireEvent.change(searchInput, { target: { value: '0904567890' } })
    expect(screen.getByText('Phạm Thị D')).toBeDefined()
    expect(screen.queryByText('Nguyễn Văn A')).toBeNull()
  })

  it('filters employees by department', () => {
    render(<App />)
    const deptSelect = screen.getByLabelText('Lọc theo phòng ban')
    
    // Filter by Nhân sự
    fireEvent.change(deptSelect, { target: { value: 'Nhân sự' } })
    expect(screen.getByText('Trần Thị B')).toBeDefined()
    expect(screen.queryByText('Nguyễn Văn A')).toBeNull()
  })

  it('filters employees by status', () => {
    render(<App />)
    const statusSelect = screen.getByLabelText('Lọc theo trạng thái')
    
    // Filter by Nghỉ phép
    fireEvent.change(statusSelect, { target: { value: 'Nghỉ phép' } })
    expect(screen.getByText('Lê Văn C')).toBeDefined()
    expect(screen.queryByText('Nguyễn Văn A')).toBeNull()
  })

  it('adds a new employee successfully', () => {
    render(<App />)
    
    // Fill form
    fireEvent.change(screen.getByLabelText('Họ và tên *'), { target: { value: 'Hoàng Văn E' } })
    fireEvent.change(screen.getByLabelText('Chức vụ *'), { target: { value: 'Tester' } })
    fireEvent.change(screen.getByLabelText('Phòng ban'), { target: { value: 'Tài chính' } })
    fireEvent.change(screen.getByLabelText('Email *'), { target: { value: 'hoangvane@company.com' } })
    fireEvent.change(screen.getByLabelText('Số điện thoại *'), { target: { value: '0909999999' } })
    
    // Submit
    const submitBtn = screen.getByText('Lưu nhân viên')
    fireEvent.click(submitBtn)
    
    // Check if added
    expect(screen.getByText('Hoàng Văn E')).toBeDefined()
    expect(screen.getByText('Tester')).toBeDefined()
    expect(screen.getByText('hoangvane@company.com')).toBeDefined()
  })

  it('shows error message if required fields are missing', () => {
    render(<App />)
    const submitBtn = screen.getByText('Lưu nhân viên')
    fireEvent.click(submitBtn)
    
    expect(screen.getByText('Vui lòng điền đầy đủ các thông tin bắt buộc.')).toBeDefined()
  })

  it('deletes an employee when clicking delete button', () => {
    render(<App />)
    
    const initialCards = screen.getAllByTestId('employee-card')
    expect(initialCards.length).toBe(4)
    
    // Click delete on the first employee card (Nguyễn Văn A)
    const deleteButtons = screen.getAllByRole('button', { name: 'Xóa' })
    fireEvent.click(deleteButtons[0])
    
    // Confirm delete call happened
    expect(window.confirm).toHaveBeenCalled()
    
    // Check card is gone
    expect(screen.queryByText('Nguyễn Văn A')).toBeNull()
  })
})
