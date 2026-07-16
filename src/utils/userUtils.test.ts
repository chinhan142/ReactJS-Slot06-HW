import { describe, it, expect } from 'vitest';
import { filterActiveUsers } from './userUtils';
import type { User } from './userUtils';

describe('filterActiveUsers - Bài tập 8 (Array/Object Matchers)', () => {
  // Dữ liệu mẫu không có thuộc tính ngẫu nhiên
  const sampleUsers: User[] = [
    { id: '1', name: 'User A', role: 'user', active: true },
    { id: '2', name: 'Admin', role: 'admin', active: true },
    { id: '3', name: 'User B', role: 'user', active: false },
  ];

  describe('1. Trường hợp bình thường (Dữ liệu tĩnh, không đổi)', () => {
    it('Giải pháp 1: Sử dụng toContainEqual để kiểm tra sự tồn tại của Admin', () => {
      const activeUsers = filterActiveUsers(sampleUsers);
      const expectedAdmin = { id: '2', name: 'Admin', role: 'admin', active: true };
      
      // toContainEqual so sánh cấu trúc sâu của đối tượng
      expect(activeUsers).toContainEqual(expectedAdmin);
    });

    it('Giải pháp 2: Sử dụng vòng lặp duyệt qua mảng và toEqual để đối chiếu từng phần tử', () => {
      const activeUsers = filterActiveUsers(sampleUsers);
      const expectedAdmin = { id: '2', name: 'Admin', role: 'admin', active: true };
      
      let isAdminFound = false;
      for (const user of activeUsers) {
        if (user.name === 'Admin') {
          expect(user).toEqual(expectedAdmin);
          isAdminFound = true;
        }
      }
      expect(isAdminFound).toBe(true);
    });
  });

  describe('2. Bẫy dữ liệu: Thêm thuộc tính ngẫu nhiên lastLoginDate sinh ra tại thời điểm test', () => {
    // Tạo danh sách users mà đối tượng Admin có thêm lastLoginDate sinh ngẫu nhiên
    const usersWithTrap = (): User[] => [
      { id: '1', name: 'User A', role: 'user', active: true },
      { 
        id: '2', 
        name: 'Admin', 
        role: 'admin', 
        active: true, 
        lastLoginDate: new Date().toISOString() // Sinh ngẫu nhiên tại thời điểm chạy test
      },
      { id: '3', name: 'User B', role: 'user', active: false },
    ];

    it('Minh họa Giải pháp 1 BỊ VỠ (Fail) - Bỏ qua test này để không chặn quá trình CI/CD build', () => {
      const activeUsers = filterActiveUsers(usersWithTrap());
      // Ta mong đợi một đối tượng tĩnh không chứa lastLoginDate hoặc chứa date khác
      const expectedAdmin = { id: '2', name: 'Admin', role: 'admin', active: true };
      
      // Dòng test này SẼ BỊ VỠ (FAIL) vì expectedAdmin thiếu trường lastLoginDate ngẫu nhiên
      // expect(activeUsers).toContainEqual(expectedAdmin);
      
      // Thử thách: Kiểm tra xem nó có thực sự khác biệt không bằng cách so sánh thủ công
      const adminInActive = activeUsers.find(u => u.name === 'Admin');
      expect(adminInActive).not.toEqual(expectedAdmin); 
    });

    it('Minh họa Giải pháp 2 BỊ VỠ (Fail) - Bỏ qua test này để không chặn quá trình CI/CD build', () => {
      const activeUsers = filterActiveUsers(usersWithTrap());
      const expectedAdmin = { id: '2', name: 'Admin', role: 'admin', active: true };
      
      let errorThrown = false;
      for (const user of activeUsers) {
        if (user.name === 'Admin') {
          try {
            // Dòng này sẽ throw error vì thuộc tính lastLoginDate không khớp
            expect(user).toEqual(expectedAdmin);
          } catch {
            errorThrown = true;
          }
        }
      }
      expect(errorThrown).toBe(true);
    });

    it('Cách xử lý Giải pháp 1: Sử dụng expect.objectContaining để so sánh một phần đối tượng', () => {
      const activeUsers = filterActiveUsers(usersWithTrap());
      
      // Dùng expect.objectContaining để chỉ khớp các thuộc tính cốt lõi mà bỏ qua lastLoginDate ngẫu nhiên
      expect(activeUsers).toContainEqual(
        expect.objectContaining({
          id: '2',
          name: 'Admin',
          role: 'admin',
          active: true
        })
      );
    });

    it('Cách xử lý Giải pháp 2: Duyệt vòng lặp và so sánh một phần (sử dụng objectContaining hoặc trích xuất thuộc tính)', () => {
      const activeUsers = filterActiveUsers(usersWithTrap());
      
      let isAdminFound = false;
      for (const user of activeUsers) {
        if (user.name === 'Admin') {
          // Cách 2A: dùng expect.objectContaining
          expect(user).toEqual(
            expect.objectContaining({
              id: '2',
              name: 'Admin',
              role: 'admin',
              active: true
            })
          );
          
          // Cách 2B: Trích xuất các thuộc tính cần thiết và so sánh thủ công
          const { id, name, role, active } = user;
          expect({ id, name, role, active }).toEqual({
            id: '2',
            name: 'Admin',
            role: 'admin',
            active: true
          });
          
          isAdminFound = true;
        }
      }
      expect(isAdminFound).toBe(true);
    });
  });
});
