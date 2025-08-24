# 🚀 Quick Start Guide

Get your Quiz App running in 5 minutes!

## ⚡ Super Quick Start (Windows)

1. **Double-click** `start-app.bat` or run `start-app.ps1` in PowerShell
2. **Wait** for both servers to start
3. **Open** http://localhost:5173 in your browser
4. **Enjoy** your quiz app! 🎉

## 🔧 Manual Setup

### 1. Install Dependencies
```bash
# Frontend
npm install

# Backend
cd backend
npm install
cd ..
```

### 2. Setup Environment
```bash
# Copy the template
copy backend\env.example backend\.env

# Edit backend\.env and add your MongoDB URI
# MONGODB_URI=mongodb://localhost:27017/quiz-app
```

### 3. Start MongoDB
- **Local**: Run `mongod` in a terminal
- **Cloud**: Use MongoDB Atlas (free tier available)

### 4. Run the App
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
npm run dev
```

## 🌟 What You Get

- **Interactive Quiz**: Take quizzes with beautiful UI
- **Admin Panel**: Add/edit questions at `/admin`
- **Real-time Scoring**: See results immediately
- **Responsive Design**: Works on all devices
- **Sample Data**: 8 questions included to get started

## 📱 Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Admin Panel**: http://localhost:5173/admin

## 🆘 Need Help?

- Check the main README.md for detailed instructions
- Ensure MongoDB is running
- Check both terminal windows for error messages
- Verify ports 5000 and 5173 are available

---

**Happy Quizzing! 🎯**
