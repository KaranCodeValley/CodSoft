# Quiz App - Full Stack Application

A complete quiz application built with React frontend and Node.js backend, featuring an interactive quiz interface and admin panel for question management.

## 🚀 Features

### User Quiz Interface
- Interactive quiz with 4-option multiple choice questions
- Real-time progress tracking with progress bar
- Immediate feedback on answer selection
- Beautiful score display with percentage and encouraging messages
- Responsive design for mobile and desktop

### Admin Panel
- Add new questions with validation
- View all existing questions with correct answers
- Form validation (no empty fields, unique options)
- Clean and intuitive interface

### Backend API
- RESTful API endpoints for questions
- MongoDB integration with Mongoose
- CORS enabled for frontend access
- Data validation and error handling

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite + TailwindCSS
- **Backend**: Node.js + Express.js + MongoDB
- **Database**: MongoDB with Mongoose ODM
- **HTTP Client**: Axios
- **Routing**: React Router DOM

## 📁 Project Structure

```
quiz-app/
├── backend/                 # Backend server
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── env.example         # Environment variables template
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # App entry point
│   ├── package.json        # Frontend dependencies
│   └── vite.config.js      # Vite configuration
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### 1. Clone and Setup
```bash
# Navigate to the project directory
cd "Quizz Maker/my-app"

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Environment Setup
```bash
# Copy the environment template
cp backend/env.example backend/.env

# Edit the .env file with your MongoDB connection string
# MONGODB_URI=mongodb://localhost:27017/quiz-app
# PORT=5000
```

### 3. Start MongoDB
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud service)
# Update the MONGODB_URI in .env file
```

### 4. Run the Application

#### Terminal 1 - Backend
```bash
cd backend
npm run dev
# Server will start on http://localhost:5000
```

#### Terminal 2 - Frontend
```bash
# In the root directory
npm run dev
# Frontend will start on http://localhost:5173
```

## 📱 Usage

### Taking the Quiz
1. Open the application in your browser
2. Click "Take Quiz" to start
3. Answer questions by clicking on options
4. View your final score and percentage
5. Restart the quiz or add more questions

### Admin Panel
1. Navigate to `/admin` route
2. Click "Add Question" to create new questions
3. Fill in the question, 4 options, and correct answer
4. Submit to save to the database
5. View and manage existing questions

## 🔧 API Endpoints

### Questions
- `GET /api/questions` - Get all questions (without answers)
- `POST /api/questions` - Add a new question
- `GET /api/questions/admin` - Get all questions with answers (admin only)

### Request/Response Format
```json
// POST /api/questions
{
  "question": "What is the capital of France?",
  "options": ["London", "Berlin", "Paris", "Madrid"],
  "answer": "Paris"
}
```

## 🎨 Customization

### Styling
- Modify TailwindCSS classes in components
- Update color schemes in `tailwind.config.js`
- Customize animations and transitions

### Adding Features
- Implement user authentication
- Add question categories
- Include image support for questions
- Add timer functionality
- Implement question difficulty levels

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env` file
   - Verify network access for cloud MongoDB

2. **Frontend Can't Connect to Backend**
   - Ensure backend server is running on port 5000
   - Check CORS configuration
   - Verify API endpoint URLs

3. **Port Already in Use**
   - Change PORT in `.env` file
   - Kill processes using the port
   - Use different ports for frontend/backend

### Development Tips
- Use `npm run dev` for development with hot reload
- Check browser console for frontend errors
- Monitor terminal for backend logs
- Use MongoDB Compass for database visualization

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

If you encounter any issues or have questions:
- Check the troubleshooting section
- Review the API documentation
- Open an issue on GitHub

---

**Happy Quizzing! 🎯**
