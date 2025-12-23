import { useState, useMemo } from 'react';
import './CourseEnrollmentForm.css';
import { CheckIcon, UserIcon, EmailIcon, BookIcon, SuccessIcon } from './Icons';

const COURSES = {
  'Web Development': 5000000,
  'Mobile App Development': 6000000,
  'Data Science': 7000000,
  'AI & Machine Learning': 8000000,
};

const DISCOUNT_CODES = {
  'STUDENT10': 10,
  'STUDENT20': 20,
  'EARLYBIRD': 15,
};

function CourseEnrollmentForm({ studentData }) {
  const [formData, setFormData] = useState({
    studentIdVerify: '',
    course: '',
    courseFee: 0,
    numberOfMonths: 1,
    discountCode: '',
    discountPercentage: 0,
    totalFee: 0,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [discountMessage, setDiscountMessage] = useState('');

  // Watch course and update courseFee
  const handleCourseChange = (e) => {
    const selectedCourse = e.target.value;
    const fee = COURSES[selectedCourse] || 0;

    setFormData((prev) => ({
      ...prev,
      course: selectedCourse,
      courseFee: fee,
    }));

    // Clear course error
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors.course;
      return newErrors;
    });
  };

  // Watch numberOfMonths
  const handleNumberOfMonthsChange = (e) => {
    const value = parseInt(e.target.value) || 0;

    if (value === 0 || value < 1 || value > 12) {
      setErrors((prev) => ({
        ...prev,
        numberOfMonths: 'Vui lòng chọn số tháng',
      }));
      setFormData((prev) => ({
        ...prev,
        numberOfMonths: 0,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      numberOfMonths: value,
    }));

    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors.numberOfMonths;
      return newErrors;
    });
  };

  // Watch discountCode and update discountPercentage
  const handleDiscountCodeChange = (e) => {
    const code = e.target.value.toUpperCase();
    setFormData((prev) => ({
      ...prev,
      discountCode: code,
    }));

    if (code === '') {
      setFormData((prev) => ({
        ...prev,
        discountPercentage: 0,
      }));
      setDiscountMessage('');
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.discountCode;
        return newErrors;
      });
      return;
    }

    if (DISCOUNT_CODES[code]) {
      const percentage = DISCOUNT_CODES[code];
      setFormData((prev) => ({
        ...prev,
        discountPercentage: percentage,
      }));
      setDiscountMessage(<><CheckIcon /> Mã giảm giá hợp lệ! Giảm {percentage}%</>);
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.discountCode;
        return newErrors;
      });
    } else {
      setFormData((prev) => ({
        ...prev,
        discountPercentage: 0,
      }));
      setDiscountMessage('');
      setErrors((prev) => ({
        ...prev,
        discountCode: 'Mã giảm giá không hợp lệ',
      }));
    }
  };

  // Calculate totalFee using useMemo
  const totalFee = useMemo(() => {
    const baseAmount = formData.courseFee * formData.numberOfMonths;
    const discountAmount = baseAmount * (formData.discountPercentage / 100);
    return baseAmount - discountAmount;
  }, [formData.courseFee, formData.numberOfMonths, formData.discountPercentage]);

  // Update totalFee when it changes
  const handleStudentIdChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({
      ...prev,
      studentId: value,
    }));

    if (!value.trim()) {
      setErrors((prev) => ({
        ...prev,
        studentId: 'Mã sinh viên là bắt buộc',
      }));
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.studentId;
        return newErrors;
      });
    }
  };

  // Handle student ID verify
  const handleStudentIdVerifyChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({
      ...prev,
      studentIdVerify: value,
    }));

    if (!value.trim()) {
      setErrors((prev) => ({
        ...prev,
        studentIdVerify: 'Vui lòng nhập mã sinh viên',
      }));
    } else if (value.trim() !== (studentData?.studentid || '')) {
      setErrors((prev) => ({
        ...prev,
        studentIdVerify: 'Mã sinh viên không khớp với thông tin đã đăng ký',
      }));
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.studentIdVerify;
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.studentIdVerify.trim()) {
      newErrors.studentIdVerify = 'Vui lòng nhập mã sinh viên';
    } else if (formData.studentIdVerify.trim() !== (studentData?.studentid || '')) {
      newErrors.studentIdVerify = 'Mã sinh viên không khớp với thông tin đã đăng ký';
    }

    if (!formData.course) {
      newErrors.course = 'Vui lòng chọn khóa học';
    }

    if (formData.numberOfMonths < 1 || formData.numberOfMonths > 12) {
      newErrors.numberOfMonths = 'Vui lòng chọn số tháng';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isFormValid = useMemo(() => {
    const hasNoErrors = Object.keys(errors).length === 0;
    return (
      hasNoErrors &&
      formData.studentIdVerify.trim() !== '' &&
      formData.course !== '' &&
      formData.numberOfMonths >= 1 &&
      formData.numberOfMonths <= 12
    );
  }, [formData, errors]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      const enrollmentData = {
        studentId: formData.studentIdVerify,
        course: formData.course,
        courseFee: formData.courseFee,
        numberOfMonths: formData.numberOfMonths,
        discountCode: formData.discountCode || 'Không có',
        discountPercentage: formData.discountPercentage,
        totalFee: totalFee,
      };

      alert(`Đăng ký khóa học thành công!\nTổng học phí: ${totalFee.toLocaleString('vi-VN')} VNĐ`);

      console.log('Enrollment Data:', enrollmentData);

      setSubmitted(true);

      // Reset form after 2 seconds
      setTimeout(() => {
        setFormData({
          studentIdVerify: '',
          course: '',
          courseFee: 0,
          numberOfMonths: 1,
          discountCode: '',
          discountPercentage: 0,
          totalFee: 0,
        });
        setErrors({});
        setDiscountMessage('');
        setSubmitted(false);
      }, 2000);
    }
  };

  return (
    <div className="enrollment-container">
      <div className="form-wrapper">
        <h1>Đăng ký khóa học</h1>

        {submitted && (
          <div className="success-message">
            <SuccessIcon /> Đăng ký khóa học thành công!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Student Info Section */}
          <h2 className="section-title">Thông tin sinh viên</h2>
          {studentData && (
            <div className="student-info-banner">
              <p><UserIcon /> <strong>Sinh viên:</strong> {studentData.studentName}</p>
              <p><EmailIcon /> <strong>Email:</strong> {studentData.email}</p>
            </div>
          )}

          {/* Student ID Verify */}
          <div className="form-group">
            <label htmlFor="studentIdVerify" data-required="*">Mã sinh viên</label>
            <input
              type="text"
              id="studentIdVerify"
              value={formData.studentIdVerify}
              onChange={handleStudentIdVerifyChange}
              className={errors.studentIdVerify ? 'input-error' : ''}
              placeholder="Nhập mã sinh viên của bạn"
            />
            {errors.studentIdVerify && (
              <span className="error-message">{errors.studentIdVerify}</span>
            )}
          </div>

          {/* Course Selection */}
          <div className="form-group">
            <label htmlFor="course" data-required="*">Khóa học</label>
            <select
              id="course"
              value={formData.course}
              onChange={handleCourseChange}
              className={`course-select ${errors.course ? 'input-error' : ''}`}
            >
              <option value="">-- Chọn khóa học --</option>
              {Object.keys(COURSES).map((courseName) => (
                <option key={courseName} value={courseName}>
                  {courseName} - {COURSES[courseName].toLocaleString('vi-VN')} VNĐ
                </option>
              ))}
            </select>
            {errors.course && (
              <span className="error-message">{errors.course}</span>
            )}
          </div>

          {/* Course Fee (Read-only) */}
          <div className="form-group">
            <label htmlFor="courseFee">Học phí khóa học</label>
            <input
              type="text"
              id="courseFee"
              value={formData.courseFee > 0 ? `${formData.courseFee.toLocaleString('vi-VN')} VNĐ` : ''}
              readOnly
              className="input-readonly"
              placeholder="Tự động cập nhật khi bạn chọn khoá học"
            />
          </div>

          {/* Number of Months */}
          <div className="form-group">
            <label htmlFor="numberOfMonths" data-required="*">Số tháng học</label>
            <select
              id="numberOfMonths"
              value={formData.numberOfMonths}
              onChange={handleNumberOfMonthsChange}
              className={`months-select ${errors.numberOfMonths ? 'input-error' : ''}`}
            >
              <option value="">-- Chọn số tháng --</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                <option key={month} value={month}>
                  {month} tháng
                </option>
              ))}
            </select>
            {errors.numberOfMonths && (
              <span className="error-message">{errors.numberOfMonths}</span>
            )}
          </div>

          {/* Discount Code */}
          <div className="form-group">
            <label htmlFor="discountCode">Mã giảm giá (tùy chọn)</label>
            <input
              type="text"
              id="discountCode"
              value={formData.discountCode}
              onChange={handleDiscountCodeChange}
              className={errors.discountCode ? 'input-error' : ''}
              placeholder="VD: STUDENT10, STUDENT20, EARLYBIRD"
            />
            {discountMessage && (
              <span className="success-hint">{discountMessage}</span>
            )}
            {errors.discountCode && (
              <span className="error-message">{errors.discountCode}</span>
            )}
          </div>

          {/* Discount Codes Info */}
          <div className="discount-codes-info">
            <h3>💡 Mã giảm giá áp dụng cho khoá học:</h3>
            <ul>
              <li><strong>STUDENT10</strong> → Giảm 10%</li>
              <li><strong>STUDENT20</strong> → Giảm 20%</li>
              <li><strong>EARLYBIRD</strong> → Giảm 15%</li>
            </ul>
          </div>

          {/* Discount Percentage (Read-only) */}
          {formData.discountPercentage > 0 && (
            <div className="form-group">
              <label htmlFor="discountPercentage">Phần trăm giảm giá</label>
              <input
                type="text"
                id="discountPercentage"
                value={`${formData.discountPercentage}%`}
                readOnly
                className="input-readonly"
              />
            </div>
          )}

          {/* Total Fee (Read-only) */}
          <div className="form-group">
            <label htmlFor="totalFee">Tổng học phí</label>
            <input
              type="text"
              id="totalFee"
              value={totalFee > 0 ? `${totalFee.toLocaleString('vi-VN')} VNĐ` : ''}
              readOnly
              className="input-readonly total-fee"
            />
            {totalFee > 50000000 && (
              <span className="benefit-message">
                <BookIcon /> Bạn được miễn phí tài liệu học!
              </span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="submit-btn"
            disabled={!isFormValid}
          >
            Đăng ký khóa học
          </button>
        </form>
      </div>
    </div>
  );
}

export default CourseEnrollmentForm;
