import express from 'express';
import Question from '../models/Question.js';

const router = express.Router();

// GET all questions (for quiz - includes answers for scoring)
router.get('/', async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching questions', error: error.message });
  }
});

// POST new question (admin only)
router.post('/', async (req, res) => {
  try {
    const { question, options, answer } = req.body;
    
    // Validation
    if (!question || !options || !answer) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    
    if (!Array.isArray(options) || options.length !== 4) {
      return res.status(400).json({ message: 'Question must have exactly 4 options' });
    }
    
    if (!options.includes(answer)) {
      return res.status(400).json({ message: 'Answer must be one of the provided options' });
    }
    
    const newQuestion = new Question({
      question,
      options,
      answer
    });
    
    const savedQuestion = await newQuestion.save();
    res.status(201).json(savedQuestion);
  } catch (error) {
    res.status(500).json({ message: 'Error creating question', error: error.message });
  }
});

// DELETE question by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedQuestion = await Question.findByIdAndDelete(id);
    
    if (!deletedQuestion) {
      return res.status(404).json({ message: 'Question not found' });
    }
    
    res.json({ message: 'Question deleted successfully', deletedQuestion });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting question', error: error.message });
  }
});

// GET questions with answers (for admin verification)
router.get('/admin', async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching questions', error: error.message });
  }
});

export default router;
