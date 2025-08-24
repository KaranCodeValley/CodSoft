import React, { useState, useEffect } from 'react';
import axios from 'axios';
import QuestionForm from './QuestionForm';
import QuestionsList from './QuestionsList';

const AdminPanel = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/questions/admin');
      setQuestions(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch questions. Please try again.');
      setLoading(false);
    }
  };

  const handleQuestionAdded = (newQuestion) => {
    setQuestions([...questions, newQuestion]);
    setShowForm(false);
  };

  const handleQuestionDeleted = (questionId) => {
    setQuestions(questions.filter(q => q._id !== questionId));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading questions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Panel</h1>
        <p className="text-gray-600">Manage quiz questions and answers</p>
      </div>

      {error && (
        <div className="max-w-md mx-auto mb-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Add New Question</h2>
              <button
                onClick={() => setShowForm(!showForm)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  showForm
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {showForm ? 'Cancel' : 'Add Question'}
              </button>
            </div>

            {showForm && (
              <QuestionForm 
                onQuestionAdded={handleQuestionAdded}
                onCancel={() => setShowForm(false)}
              />
            )}

            {!showForm && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <p className="text-gray-600 mb-4">Click "Add Question" to create a new quiz question</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Questions List */}
        <div className="lg:col-span-2">
          <QuestionsList 
            questions={questions}
            onQuestionDeleted={handleQuestionDeleted}
            onRefresh={fetchQuestions}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
