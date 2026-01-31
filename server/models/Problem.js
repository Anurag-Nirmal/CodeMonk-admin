const mongoose = require('mongoose');

const sampleTestCaseSchema = new mongoose.Schema({
  input: {
    type: String,
    required: true,
  },
  output: {
    type: String,
    required: true,
  },
  explanation: {
    type: String,
  },
});

const hiddenTestCaseSchema = new mongoose.Schema({
  input: {
    type: String,
    required: true,
  },
  output: {
    type: String,
    required: true,
  },
});

const problemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      required: [true, 'Difficulty is required'],
    },
    topics: {
      type: [String],
      required: [true, 'At least one topic is required'],
    },
    constraints: {
      type: [String],
      required: [true, 'Constraints are required'],
    },
    sampleTestCases: {
      type: [sampleTestCaseSchema],
      required: [true, 'At least one sample test case is required'],
    },
    hiddenTestCases: {
      type: [hiddenTestCaseSchema],
      required: [true, 'At least one hidden test case is required'],
    },
    timeLimit: {
      type: Number,
      required: [true, 'Time limit is required'],
      min: 100,
    },
    memoryLimit: {
      type: Number,
      required: [true, 'Memory limit is required'],
      min: 1,
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Problem', problemSchema);
