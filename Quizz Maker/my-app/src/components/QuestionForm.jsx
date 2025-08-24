import React, { useState } from 'react';
import axios from 'axios';

const QuestionForm = ({ onQuestionAdded, onCancel }) => {
  const [formData, setFormData] = useState({
    question: '',
    options: ['', '', '', ''],
    answer: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.question.trim()) {
      newErrors.question = 'Question is required';
    }

    if (formData.options.some(option => !option.trim())) {
      newErrors.options = 'All options are required';
    }

    if (!formData.answer.trim()) {
      newErrors.answer = 'Correct answer is required';
    } else if (!formData.options.includes(formData.answer)) {
      newErrors.answer = 'Answer must be one of the provided options';
    }

    // Check for duplicate options
    const uniqueOptions = new Set(formData.options.map(opt => opt.trim().toLowerCase()));
    if (uniqueOptions.size !== formData.options.length) {
      newErrors.options = 'All options must be unique';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
    
    // Clear option errors when user starts typing
    if (errors.options) {
      setErrors({ ...errors, options: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/questions', formData);
      onQuestionAdded(response.data);
      
      // Reset form
      setFormData({
        question: '',
        options: ['', '', '', ''],
        answer: ''
      });
      setErrors({});
    } catch (err) {
      console.error('Error adding question:', err);
      setErrors({ submit: 'Failed to add question. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      question: '',
      options: ['', '', '', ''],
      answer: ''
    });
    setErrors({});
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Question Field */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Question *
        </label>
        <textarea
          value={formData.question}
          onChange={(e) => {
            setFormData({ ...formData, question: e.target.value });
            if (errors.question) setErrors({ ...errors, question: null });
          }}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
            errors.question ? 'border-red-500' : 'border-gray-300'
          }`}
          rows="3"
          placeholder="Enter your question here..."
        />
        {errors.question && (
          <p className="text-red-500 text-sm mt-1">{errors.question}</p>
        )}
      </div>

      {/* Options Fields */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Options * (4 unique options)
        </label>
        <div className="space-y-2">
          {formData.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-sm font-medium flex items-center justify-center">
                {String.fromCharCode(65 + index)}
              </span>
              <input
                type="text"
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
                className={`flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  errors.options ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder={`Option ${String.fromCharCode(65 + index)}`}
              />
            </div>
          ))}
        </div>
        {errors.options && (
          <p className="text-red-500 text-sm mt-1">{errors.options}</p>
        )}
      </div>

      {/* Answer Field */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Correct Answer *
        </label>
        <select
          value={formData.answer}
          onChange={(e) => {
            setFormData({ ...formData, answer: e.target.value });
            if (errors.answer) setErrors({ ...errors, answer: null });
          }}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
            errors.answer ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          <option value="">Select the correct answer</option>
          {formData.options.map((option, index) => (
            <option key={index} value={option} disabled={!option.trim()}>
              {option || `Option ${String.fromCharCode(65 + index)}`}
            </option>
          ))}
        </select>
        {errors.answer && (
          <p className="text-red-500 text-sm mt-1">{errors.answer}</p>
        )}
      </div>

      {/* Submit Error */}
      {errors.submit && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-red-600 text-sm">{errors.submit}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Adding...' : 'Add Question'}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default QuestionForm;
