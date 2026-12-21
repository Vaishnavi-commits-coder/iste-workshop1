import { useState } from 'react';
import { SERVICE_CATEGORIES, YEAR_OPTIONS } from '../data/sampleQueue';

const INITIAL_FORM = {
  studentName: '',
  studentId: '',
  department: '',
  yearOfStudy: YEAR_OPTIONS[0],
  serviceType: SERVICE_CATEGORIES[0],
  description: '',
};

export default function TokenForm({ onSubmitToken }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.studentName.trim()) {
      nextErrors.studentName = 'Student name is required.';
    }
    if (!formData.studentId.trim()) {
      nextErrors.studentId = 'Student ID is required.';
    }
    if (!formData.department.trim()) {
      nextErrors.department = 'Department is required.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const cleanedData = {
      ...formData,
      studentName: formData.studentName.trim(),
      studentId: formData.studentId.trim(),
      department: formData.department.trim(),
      description: formData.description.trim(),
    };

    if (onSubmitToken) {
      onSubmitToken(cleanedData);
      setFormData(INITIAL_FORM);
      setErrors({});
    }
  };

  return (
    <form className="token-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="studentName">Student Name</label>
        <input
          id="studentName"
          name="studentName"
          type="text"
          value={formData.studentName}
          onChange={handleChange}
          placeholder="Enter full name"
          aria-invalid={Boolean(errors.studentName)}
        />
        {errors.studentName && (
          <span className="field-error">{errors.studentName}</span>
        )}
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
          aria-invalid={Boolean(errors.studentId)}
        />
        {errors.studentId && (
          <span className="field-error">{errors.studentId}</span>
        )}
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
          aria-invalid={Boolean(errors.department)}
        />
        {errors.department && (
          <span className="field-error">{errors.department}</span>
        )}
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
