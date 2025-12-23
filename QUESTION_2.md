# 📚 Câu 2: Form Đăng ký Khóa học và Tính học phí

## 📝 Mô tả
Form đăng ký khóa học cho sinh viên với tính năng tự động tính toán học phí dựa trên khóa học chọn, số tháng học, và mã giảm giá.

## ✨ Tính năng

### 1. Các trường thông tin

#### Student ID (Mã sinh viên)
- Bắt buộc nhập
- Dùng để xác định sinh viên đang đăng ký

#### Course (Khóa học)
- Bắt buộc chọn
- 4 lựa chọn khóa học:
  - **Web Development** → 5,000,000 VNĐ
  - **Mobile App Development** → 6,000,000 VNĐ
  - **Data Science** → 7,000,000 VNĐ
  - **AI & Machine Learning** → 8,000,000 VNĐ

#### Course Fee (Học phí khóa học)
- Tự động điền khi chọn khóa học
- Dùng `watch` + `setValue`
- Readonly (chỉ đọc)
- Định dạng tiền VNĐ

#### Number of Months (Số tháng học)
- Bắt buộc nhập
- Từ 1 đến 12 tháng
- Tự động validate range

#### Discount Code (Mã giảm giá)
- Không bắt buộc
- 3 mã hợp lệ:
  - `STUDENT10` → Giảm 10%
  - `STUDENT20` → Giảm 20%
  - `EARLYBIRD` → Giảm 15%
- Hiển thị thông báo lỗi nếu mã không hợp lệ

#### Discount Percentage (% giảm giá)
- Tự động hiển thị khi nhập mã đúng
- Dùng `watch` + `setValue`
- Readonly
- Chỉ hiển thị khi có mã giảm giá hợp lệ

#### Total Fee (Tổng học phí)
- Tự động tính: `Course Fee × Số tháng × (1 - Discount%/100)`
- Dùng `watch` + `setValue`
- Readonly
- Định dạng tiền VNĐ
- Hiển thị "🎁 Bạn được miễn phí tài liệu học!" nếu tổng > 50,000,000 VNĐ

### 2. Chức năng yêu cầu

✅ **Watch Course** → Tự động update Course Fee  
✅ **Watch Discount Code** → Validate mã, set Discount Percentage  
✅ **Watch Course Fee, Number of Months, Discount Percentage** → Calculate Total Fee  
✅ **Real-time Validation** → Hiển thị lỗi ngay lập tức  
✅ **Disable Button** → Khi form chưa hợp lệ  
✅ **Benefit Message** → Miễn phí tài liệu khi tổng học phí > 50 triệu  

## 💻 Cấu trúc dữ liệu

```javascript
{
  studentId: "12345678",          // Mã sinh viên
  course: "Web Development",       // Khóa học chọn
  courseFee: 5000000,             // Học phí khóa học
  numberOfMonths: 6,              // Số tháng học
  discountCode: "STUDENT20",       // Mã giảm giá
  discountPercentage: 20,          // % giảm giá
  totalFee: 24000000              // Tổng học phí (calculated)
}
```

## 🎯 Công thức tính

```
Tổng học phí = Course Fee × Số tháng × (1 - Discount % / 100)

Ví dụ:
- Khóa Web Development: 5,000,000 VNĐ
- Số tháng: 6 tháng
- Mã giảm giá: STUDENT20 (20%)
- Tổng = 5,000,000 × 6 × (1 - 20/100) = 24,000,000 VNĐ
```

## 🔍 Ví dụ sử dụng

### Trường hợp 1: Không có mã giảm giá
```
Khóa: AI & Machine Learning (8,000,000 VNĐ)
Số tháng: 3 tháng
Mã giảm giá: (không nhập)
Tổng = 8,000,000 × 3 = 24,000,000 VNĐ
```

### Trường hợp 2: Có mã giảm giá
```
Khóa: Data Science (7,000,000 VNĐ)
Số tháng: 8 tháng
Mã giảm giá: EARLYBIRD (15%)
Tổng = 7,000,000 × 8 × (1 - 15/100) = 47,600,000 VNĐ
```

### Trường hợp 3: Được miễn phí tài liệu
```
Khóa: AI & Machine Learning (8,000,000 VNĐ)
Số tháng: 7 tháng
Mã giảm giá: STUDENT10 (10%)
Tổng = 8,000,000 × 7 × (1 - 10/100) = 50,400,000 VNĐ
✅ Được miễn phí tài liệu học!
```

## 📋 Validation Rules

### Student ID
- ✅ Bắt buộc nhập
- ✅ Không để trống

### Course
- ✅ Bắt buộc chọn
- ✅ Phải là một trong 4 khóa học

### Number of Months
- ✅ Bắt buộc nhập
- ✅ Phải từ 1 đến 12
- ✅ Chỉ nhận số nguyên

### Discount Code
- ✅ Không bắt buộc
- ✅ Nếu nhập phải là một trong: STUDENT10, STUDENT20, EARLYBIRD
- ✅ Không phân biệt hoa thường (tự động convert UPPERCASE)
- ✅ Hiển thị lỗi nếu mã không hợp lệ

## 🚀 Tech Stack

- **React Hooks**: `useState`, `useMemo`
- **Watch pattern**: Dùng callback để track changes
- **Auto-calculation**: useMemo để optimize performance
- **Form validation**: Real-time validation

## 📱 Responsive Design

- Adapts to mobile screens
- Touch-friendly buttons
- Readable on all device sizes

## 🎨 Styling

- Gradient background
- Smooth animations
- Clear visual feedback
- Accessible color contrast

---

**Bài tập**: CÂU 2 - Đăng ký khóa học và tính học phí  
**Ngôn ngữ**: React + JavaScript  
**Form Type**: Enrollment / Course Selection
