import React, { useState } from 'react';
import axios from 'axios';

const QuestionsList = ({ questions, onQuestionDeleted, onRefresh }) => {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (questionId) => {
    if (!window.confirm('Are you sure you want to delete this question?')) {
      return;
    }

    setDeletingId(questionId);
    try {
      await axios.delete(`http://localhost:5000/api/questions/${questionId}`);
      onQuestionDeleted(questionId);
    } catch (err) {
      console.error('Error deleting question:', err);
      alert('Failed to delete question. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Questions Yet</h3>
        <p className="text-gray-500">Start by adding your first quiz question using the form on the left.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">
          Questions ({questions.length})
        </h2>
        <button
          onClick={onRefresh}
          className="px-3 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors"
        >
          Refresh
        </button>
      </div>

      <div className="space-y-4">
        {questions.map((question, index) => (
          <div
            key={question._id || index}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="w-6 h-6 bg-indigo-100 text-indigo-600 text-sm font-medium rounded-full flex items-center justify-center">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-medium text-gray-800">
                    {question.question}
                  </h3>
                </div>

                <div className="ml-9 space-y-2">
                  {question.options.map((option, optIndex) => (
                    <div key={optIndex} className="flex items-center space-x-2">
                      <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center text-xs font-medium ${
                        option === question.answer
                          ? 'border-green-500 bg-green-100 text-green-700'
                          : 'border-gray-300 text-gray-500'
                      }`}>
                        {String.fromCharCode(65 + optIndex)}
                      </span>
                      <span className={`text-sm ${
                        option === question.answer
                          ? 'text-green-700 font-medium'
                          : 'text-green-600'
                      }`}>
                        {option}
                        {option === question.answer && (
                          <span className="ml-2 text-green-600">✓ Correct Answer</span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 ml-9 text-xs text-gray-500">
                  Created: {new Date(question.createdAt).toLocaleDateString()}
                </div>
              </div>

              <button
                onClick={() => handleDelete(question._id)}
                disabled={deletingId === question._id}
                className="ml-4 p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                title="Delete question"
              >
                {deletingId === question._id ? (
                  <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionsList;
