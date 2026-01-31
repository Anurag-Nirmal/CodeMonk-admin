const express = require('express');
const { body } = require('express-validator');
const {
  getAllProblems,
  getProblemById,
  createProblem,
  updateProblem,
} = require('../controllers/problem.controller');
const { protect } = require('../middleware/auth.middleware');
const { adminOnly } = require('../middleware/admin.middleware');

const router = express.Router();

// All admin problem routes require authentication
router.use(protect);
router.use(adminOnly);

// Validation rules
const problemValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('difficulty')
    .isIn(['Easy', 'Medium', 'Hard'])
    .withMessage('Difficulty must be Easy, Medium, or Hard'),
  body('topics')
    .isArray({ min: 1 })
    .withMessage('At least one topic is required'),
  body('constraints')
    .isArray({ min: 1 })
    .withMessage('At least one constraint is required'),
  body('sampleTestCases')
    .isArray({ min: 1 })
    .withMessage('At least one sample test case is required'),
  body('sampleTestCases.*.input')
    .notEmpty()
    .withMessage('Sample test case input is required'),
  body('sampleTestCases.*.output')
    .notEmpty()
    .withMessage('Sample test case output is required'),
  body('hiddenTestCases')
    .isArray({ min: 1 })
    .withMessage('At least one hidden test case is required'),
  body('hiddenTestCases.*.input')
    .notEmpty()
    .withMessage('Hidden test case input is required'),
  body('hiddenTestCases.*.output')
    .notEmpty()
    .withMessage('Hidden test case output is required'),
  body('timeLimit')
    .isInt({ min: 100 })
    .withMessage('Time limit must be at least 100ms'),
  body('memoryLimit')
    .isInt({ min: 1 })
    .withMessage('Memory limit must be at least 1MB'),
  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived'])
    .withMessage('Status must be draft, published, or archived'),
];

// Routes
router.get('/', getAllProblems);
router.get('/:id', getProblemById);
router.post('/', problemValidation, createProblem);
router.put('/:id', problemValidation, updateProblem);

module.exports = router;
