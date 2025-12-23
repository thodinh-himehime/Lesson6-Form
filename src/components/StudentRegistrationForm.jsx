import { useState, useMemo } from 'react';
import './StudentRegistrationForm.css';

function StudentRegistrationForm({ onComplete }) {
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    password: '',
    confirmPassword: '',
    studentid: '',
    phoneNumber: '',
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Memoize form validation to prevent infinite loops
  const isFormValid = useMemo(() => {
    const newErrors = {};

    // Validate all fields
    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Họ và tên là bắt buộc';
    } else if (formData.studentName.trim().length < 3) {
      newErrors.studentName = 'Họ và tên phải tối thiểu 3 ký tự';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email là bắt buộc';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email không đúng định dạng';
    } else if (!formData.email.endsWith('@student.edu.vn')) {
      newErrors.email = 'Email phải có đuôi @student.edu.vn';
    }

    if (!formData.password) {
      newErrors.password = 'Mật khẩu là bắt buộc';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Mật khẩu phải tối thiểu 6 ký tự';
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = 'Mật khẩu phải chứa ít nhất 1 chữ hoa';
    } else if (!/[0-9]/.test(formData.password)) {
      newErrors.password = 'Mật khẩu phải chứa ít nhất 1 chữ số';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Xác nhận mật khẩu là bắt buộc';
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp';
    }

    if (!formData.studentid.trim()) {
      newErrors.studentid = 'Mã sinh viên là bắt buộc';
    } else if (!/^\d{8}$/.test(formData.studentid)) {
      newErrors.studentid = 'Mã sinh viên phải đúng 8 chữ số';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Số điện thoại là bắt buộc';
    } else if (!/^0\d{9}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Số điện thoại VN phải 10 số, bắt đầu bằng 0';
    }

    if (!formData.terms) {
      newErrors.terms = 'Bạn phải đồng ý với điều khoản';
    }

    return Object.keys(newErrors).length === 0;
  }, [formData]);

  // Validation rules
  const validateField = (name, value) => {
    const newErrors = { ...errors };
    delete newErrors[name];

    switch (name) {
      case 'studentName':
        if (!value.trim()) {
          newErrors.studentName = 'Họ và tên là bắt buộc';
        } else if (value.trim().length < 3) {
          newErrors.studentName = 'Họ và tên phải tối thiểu 3 ký tự';
        }
        break;

      case 'email':
        if (!value.trim()) {
          newErrors.email = 'Email là bắt buộc';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors.email = 'Email không đúng định dạng';
        } else if (!value.endsWith('@student.edu.vn')) {
          newErrors.email = 'Email phải có đuôi @student.edu.vn';
        }
        break;

      case 'password':
        if (!value) {
          newErrors.password = 'Mật khẩu là bắt buộc';
        } else if (value.length < 6) {
          newErrors.password = 'Mật khẩu phải tối thiểu 6 ký tự';
        } else if (!/[A-Z]/.test(value)) {
          newErrors.password = 'Mật khẩu phải chứa ít nhất 1 chữ hoa';
        } else if (!/[0-9]/.test(value)) {
          newErrors.password = 'Mật khẩu phải chứa ít nhất 1 chữ số';
        }
        break;

      case 'confirmPassword':
        if (!value) {
          newErrors.confirmPassword = 'Xác nhận mật khẩu là bắt buộc';
        } else if (value !== formData.password) {
          newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp';
        }
        break;

      case 'studentid':
        if (!value.trim()) {
          newErrors.studentid = 'Mã sinh viên là bắt buộc';
        } else if (!/^\d{8}$/.test(value)) {
          newErrors.studentid = 'Mã sinh viên phải đúng 8 chữ số';
        }
        break;

      case 'phoneNumber':
        if (!value.trim()) {
          newErrors.phoneNumber = 'Số điện thoại là bắt buộc';
        } else if (!/^0\d{9}$/.test(value)) {
          newErrors.phoneNumber = 'Số điện thoại VN phải 10 số, bắt đầu bằng 0';
        }
        break;

      case 'terms':
        if (!value) {
          newErrors.terms = 'Bạn phải đồng ý với điều khoản';
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    validateField(name, newValue);
  };

  const handleBlur = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    validateField(name, newValue);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isFormValid) {
      // Prepare registration data
      const registrationData = {
        studentName: formData.studentName,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        studentid: formData.studentid,
        phoneNumber: formData.phoneNumber,
        terms: formData.terms,
      };

      // Show success message
      alert('Đăng ký thành công!');
      
      // Log data to console
      console.log('Registration Data:', registrationData);

      setSubmitted(true);

      // Call onComplete callback after a delay
      setTimeout(() => {
        if (onComplete) {
          onComplete(registrationData);
        }
      }, 1500);
    }
  };

  return (
    <div className="registration-container">
      <div className="form-wrapper">
        <h1>Đăng ký tài khoản sinh viên</h1>
        <p className="form-subtitle">Vui lòng điền đầy đủ thông tin để tạo tài khoản</p>

        {submitted && (
          <div className="success-message">
            ✓ Đăng ký thành công! Vui lòng kiểm tra email để xác nhận tài khoản.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Student Name */}
          <div className="form-group">
            <label htmlFor="studentName" data-required="*">Họ và tên</label>
            <input
              type="text"
              id="studentName"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.studentName ? 'input-error' : ''}
              placeholder="Nhập họ và tên của bạn"
            />
            {errors.studentName && (
              <span className="error-message">{errors.studentName}</span>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email" data-required="*">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.email ? 'input-error' : ''}
              placeholder="example@student.edu.vn"
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password" data-required="*">Mật khẩu</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.password ? 'input-error' : ''}
              placeholder="Tối thiểu 6 ký tự (1 chữ hoa, 1 chữ số)"
            />
            {errors.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label htmlFor="confirmPassword" data-required="*">Xác nhận mật khẩu</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.confirmPassword ? 'input-error' : ''}
              placeholder="Nhập lại mật khẩu"
            />
            {errors.confirmPassword && (
              <span className="error-message">{errors.confirmPassword}</span>
            )}
          </div>

          {/* Student ID */}
          <div className="form-group">
            <label htmlFor="studentid" data-required="*">Mã sinh viên</label>
            <input
              type="text"
              id="studentid"
              name="studentid"
              value={formData.studentid}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.studentid ? 'input-error' : ''}
              placeholder="8 chữ số"
            />
            {errors.studentid && (
              <span className="error-message">{errors.studentid}</span>
            )}
          </div>

          {/* Phone Number */}
          <div className="form-group">
            <label htmlFor="phoneNumber" data-required="*">Số điện thoại</label>
            <input
              type="text"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.phoneNumber ? 'input-error' : ''}
              placeholder="0xxxxxxxxx"
            />
            {errors.phoneNumber && (
              <span className="error-message">{errors.phoneNumber}</span>
            )}
          </div>

          {/* Terms Checkbox */}
          <div className="form-group checkbox-group">
            <input
              type="checkbox"
              id="terms"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.terms ? 'checkbox-error' : ''}
            />
            <label htmlFor="terms" className="checkbox-label">
              Tôi đồng ý với <a href="#terms">Điều khoản sử dụng</a> và <a href="#privacy">Chính sách bảo mật</a> <span className="required-asterisk">*</span>
            </label>
            {errors.terms && (
              <span className="error-message">{errors.terms}</span>
            )}
          </div>
          {/* Submit Button */}
          <button
            type="submit"
            className="submit-btn"
            disabled={!isFormValid}
          >
            Đăng ký
          </button>

          <p className="login-link">
            Bạn đã có tài khoản? <a href="#login">Đăng nhập tại đây</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default StudentRegistrationForm;
