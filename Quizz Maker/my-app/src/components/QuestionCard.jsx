import React, { useState } from 'react';

const QuestionCard = ({ question, onAnswerSelect, questionNumber, totalQuestions }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [answered, setAnswered] = useState(false);

  const handleOptionClick = (option) => {
    if (answered) return; // Prevent multiple selections
    
    setSelectedOption(option);
    setAnswered(true);
    
    // Add a small delay to show the selection before moving to next question
    setTimeout(() => {
      onAnswerSelect(option);
      setSelectedOption(null);
      setAnswered(false);
    }, 500);
  };

  const getOptionClasses = (option) => {
    let baseClasses = "w-full p-4 text-left rounded-lg border-2 transition-all duration-200 cursor-pointer hover:shadow-md ";
    
    if (answered) {
      if (option === question.answer) {
        return baseClasses + "border-green-500 bg-green-50 text-green-800";
      } else if (option === selectedOption && option !== question.answer) {
        return baseClasses + "border-red-500 bg-red-50 text-red-800";
      } else {
        return baseClasses + "border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed";
      }
    } else {
      return baseClasses + "border-gray-200 bg-white hover:border-indigo-300 hover:bg-indigo-50";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">
            Question {questionNumber} of {totalQuestions}
          </span>
        </div>
        <h2 className="text-xl font-semibold text-gray-800 leading-relaxed">
          {question.question}
        </h2>
      </div>

      <div className="space-y-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionClick(option)}
            disabled={answered}
            className={getOptionClasses(option)}
          >
            <div className="flex items-center">
              <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-sm font-medium mr-3">
                {String.fromCharCode(65 + index)} {/* A, B, C, D */}
              </span>
              <span className="font-medium">{option}</span>
            </div>
          </button>
        ))}
      </div>

      {answered && (
        <div className="mt-6 p-4 rounded-lg bg-blue-50 border border-blue-200">
          <p className="text-blue-800 text-center font-medium">
            {selectedOption === question.answer ? '✅ Correct!' : '❌ Incorrect!'}
          </p>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
