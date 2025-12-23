import React, { useState } from 'react';
import StudentRegistrationForm from './components/StudentRegistrationForm';
import CourseEnrollmentForm from './components/CourseEnrollmentForm';
import './App.css';

function App() {
  const [currentForm, setCurrentForm] = useState('registration'); // 'registration' or 'enrollment'
  const [studentData, setStudentData] = useState(null);

  const handleRegistrationComplete = (data) => {
    setStudentData(data);
    setCurrentForm('enrollment');
  };

  return (
    <div className="app">
      {currentForm === 'registration' && (
        <StudentRegistrationForm onComplete={handleRegistrationComplete} />
      )}
      {currentForm === 'enrollment' && (
        <CourseEnrollmentForm studentData={studentData} />
      )}
    </div>
  );
}

export default App;
