import { useState } from 'react';
import { SERVICE_CATEGORIES, YEAR_OPTIONS } from '../data/sampleQueue';

// Basic token request form.
// TODO: Add form validation, error messages, automatic token creation,
// LocalStorage persistence, and redirect to My Token page after submission.
export default function TokenForm({ onSubmitToken }) {
  const [formData, setFormData] = useState({
    studentName: '',
    studentId: '',
    department: '',
    yearOfStudy: YEAR_OPTIONS[0],
    serviceType: SERVICE_CATEGORIES[0],
    description: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // TODO: Validate required fields (studentName, studentId, department, etc.) before submitting.
    if (onSubmitToken) {
      onSubmitToken(formData);
    } else {
      console.log('TODO: Handle token form submission:', formData);
    }
  };

  return (
    <form className="token-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="studentName">Student Name</label>
        <input
          id="studentName"
          name="studentName"
          type="text"
          value={formData.studentName}
          onChange={handleChange}
          placeholder="Enter full name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="studentId">Student ID</label>
        <input
          id="studentId"
          name="studentId"
          type="text"
          value={formData.studentId}
          onChange={handleChange}
          placeholder="e.g. CS2023014"
        />
      </div>

      <div className="form-group">
        <label htmlFor="department">Department</label>
        <input
          id="department"
          name="department"
          type="text"
          value={formData.department}
          onChange={handleChange}
          placeholder="e.g. Computer Science"
        />
      </div>

      <div className="form-group">
        <label htmlFor="yearOfStudy">Year of Study</label>
        <select
          id="yearOfStudy"
          name="yearOfStudy"
          value={formData.yearOfStudy}
          onChange={handleChange}
        >
          {YEAR_OPTIONS.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="serviceType">Service Required</label>
        <select
          id="serviceType"
          name="serviceType"
          value={formData.serviceType}
          onChange={handleChange}
        >
          {SERVICE_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="description">Optional Description</label>
        <textarea
          id="description"
          name="description"
          rows="3"
          value={formData.description}
          onChange={handleChange}
          placeholder="Any notes (e.g. number of pages, binding type)"
        />
      </div>

      <button type="submit">Request Token</button>
    </form>
  );
}
