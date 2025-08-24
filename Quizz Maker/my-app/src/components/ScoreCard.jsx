import React from 'react';

const ScoreCard = ({ score, totalQuestions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getScoreMessage = () => {
    if (percentage >= 90) return "Excellent! You're a quiz master! 🏆";
    if (percentage >= 80) return "Great job! You really know your stuff! 🎯";
    if (percentage >= 70) return "Good work! You have solid knowledge! 👍";
    if (percentage >= 60) return "Not bad! Keep learning and improving! 📚";
    if (percentage >= 50) return "You're on the right track! Keep practicing! 💪";
    return "Don't worry! Practice makes perfect! 🌟";
  };

  const getScoreColor = () => {
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h1>
          <p className="text-gray-600">Here's how you did:</p>
        </div>

        <div className="mb-6">
          <div className="relative inline-block">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-gray-200"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - score / totalQuestions)}`}
                className={`${getScoreColor()} transition-all duration-1000 ease-out`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-2xl font-bold ${getScoreColor()}`}>
                {percentage}%
              </span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-4xl font-bold text-gray-800 mb-2">
            {score} / {totalQuestions}
          </p>
          <p className="text-gray-600">Correct Answers</p>
        </div>

        <div className="mb-8">
          <p className="text-lg text-gray-700 font-medium">
            {getScoreMessage()}
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={onRestart}
            className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-200 transform hover:scale-105"
          >
            Take Quiz Again
          </button>
          
          <button
            onClick={() => window.location.href = '/admin'}
            className="w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200"
          >
            Add More Questions
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScoreCard;
