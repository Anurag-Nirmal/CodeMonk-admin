const { validationResult } = require('express-validator');
const Problem = require('../models/Problem');

// @desc    Get all problems (admin only)
// @route   GET /api/admin/problems
// @access  Private/Admin
exports.getAllProblems = async (req, res) => {
  try {
    const problems = await Problem.find()
      .populate('createdBy', 'email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: problems.length,
      data: problems,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get problem by ID (admin only)
// @route   GET /api/admin/problems/:id
// @access  Private/Admin
exports.getProblemById = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id).populate(
      'createdBy',
      'email'
    );

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found',
      });
    }

    res.status(200).json({
      success: true,
      data: problem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create problem (admin only)
// @route   POST /api/admin/problems
// @access  Private/Admin
exports.createProblem = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const problemData = {
      ...req.body,
      createdBy: req.user._id,
    };

    const problem = await Problem.create(problemData);

    res.status(201).json({
      success: true,
      data: problem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update problem (admin only)
// @route   PUT /api/admin/problems/:id
// @access  Private/Admin
exports.updateProblem = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    let problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found',
      });
    }

    problem = await Problem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: problem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
