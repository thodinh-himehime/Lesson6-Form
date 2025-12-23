# 📝 Form Đăng ký tài khoản sinh viên

## 📚 Mô tả
Form đăng ký tài khoản sinh viên được xây dựng với React + Vite. Nó bao gồm các tính năng xác thực dữ liệu toàn diện và giao diện người dùng đẹp.

## ✨ Tính năng

### Các trường thông tin
1. **Họ và tên**
   - Bắt buộc nhập
   - Tối thiểu 3 ký tự

2. **Email**
   - Bắt buộc nhập
   - Đúng định dạng email
   - Phải có đuôi `@student.edu.vn`

3. **Mật khẩu**
   - Bắt buộc nhập
   - Tối thiểu 6 ký tự
   - Phải chứa ít nhất 1 chữ hoa
   - Phải chứa ít nhất 1 chữ số

4. **Xác nhận mật khẩu**
   - Bắt buộc nhập
   - Phải khớp với mật khẩu

5. **Mã sinh viên**
   - Bắt buộc nhập
   - Đúng định dạng: 8 chữ số

6. **Số điện thoại**
   - Bắt buộc nhập
   - Số điện thoại VN (10 số, bắt đầu bằng 0)

7. **Điều khoản**
   - Bắt buộc phải tick (đồng ý)

### Chức năng
- ✅ Hiển thị lỗi validation cho từng trường
- ✅ Disable nút "Register" khi form chưa hợp lệ
- ✅ Validation real-time khi người dùng nhập/blur
- ✅ Sau khi submit, hiển thị thông báo "Đăng ký thành công"
- ✅ Console log data form khi submit thành công
- ✅ Tự động reset form sau 2 giây

## 🚀 Khởi động

### Cài đặt dependencies
```bash
npm install
```

### Chạy máy chủ phát triển
```bash
npm run dev
```

Ứng dụng sẽ mở tại `http://localhost:5173/`

### Build cho production
```bash
npm run build
```

### Xem preview của build
```bash
npm run preview
```

## 📁 Cấu trúc dự án

```
src/
├── App.jsx                          # Component chính
├── App.css                          # Style của App
├── index.css                        # Global styles
├── main.jsx                         # Entry point
└── components/
    ├── StudentRegistrationForm.jsx  # Component form
    └── StudentRegistrationForm.css  # Style của form
```

## 📦 Dependencies

- **React**: ^18.3.1
- **Vite**: ^7.2.4
- **@vitejs/plugin-react**: ^4.3.0

## 🎨 Thiết kế

- Giao diện responsive (mobile-friendly)
- Gradient background (purple to violet)
- Smooth animations khi form được tải
- Error messages với styling rõ ràng
- Disabled button state khi form không valid

## 📝 Ví dụ dữ liệu

Khi form được submit thành công, data sẽ có dạng:

```javascript
{
  studentName: "Nguyen Van A",
  email: "nguyenvana@student.edu.vn",
  password: "Pass123",
  confirmPassword: "Pass123",
  studentid: "12345678",
  phoneNumber: "0912345678",
  terms: true
}
```

## 🔍 Validation Rules

### Real-time validation
- Mỗi khi người dùng typing hoặc blur khỏi field
- Error message được hiển thị ngay lập tức

### Submit validation
- Kiểm tra tất cả các field trước khi submit
- Nếu có lỗi, không cho phép submit

## 🎯 Hướng dẫn sử dụng

1. Mở form tại `http://localhost:5173/`
2. Điền thông tin vào các field (tuân thủ các rules)
3. Khi tất cả fields đều valid, nút "Đăng ký" sẽ active
4. Click nút "Đăng ký" để submit
5. Nếu hợp lệ, sẽ hiển thị thông báo "Đăng ký thành công!"
6. Data sẽ được log ra console

## 💡 Lưu ý

- Tất cả các field đều bắt buộc
- Validation được thực hiện real-time
- Form tự động reset sau khi submit thành công
- Check console (F12) để xem data được log

## 📞 Hỗ trợ

Nếu có bất kỳ vấn đề nào, vui lòng kiểm tra:
- Console browser (F12) để xem error messages
- Network tab để kiểm tra request/response
- Đảm bảo npm install đã chạy thành công

---

**Bài tập**: CÂU 1 - Đăng ký tài khoản sinh viên (30 điểm)  
**Ngôn ngữ**: React + JavaScript  
**Build tool**: Vite
