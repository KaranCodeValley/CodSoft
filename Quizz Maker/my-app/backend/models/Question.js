import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Question is required'],
    trim: true
  },
  options: {
    type: [String],
    required: [true, 'Options are required'],
    validate: {
      validator: function(options) {
        return options.length === 4;
      },
      message: 'Question must have exactly 4 options'
    }
  },
  answer: {
    type: String,
    required: [true, 'Correct answer is required'],
    trim: true
  }
}, {
  timestamps: true
});

// Validate that answer is one of the options
questionSchema.pre('save', function(next) {
  if (!this.options.includes(this.answer)) {
    next(new Error('Answer must be one of the provided options'));
  }
  next();
});

export default mongoose.model('Question', questionSchema);
