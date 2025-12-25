const { body, param } = require('express-validator');

exports.registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

exports.loginValidation = [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required')
];

exports.createEventValidation = [
  body('title').trim().notEmpty().withMessage('Event title is required'),
  body('description').trim().notEmpty().withMessage('Event description is required'),
  body('dateOptions').isArray({ min: 1 }).withMessage('At least one date option is required'),
  body('pollQuestion').trim().notEmpty().withMessage('Poll question is required'),
  body('pollOptions').isArray({ min: 2 }).withMessage('At least two poll options are required')
];

exports.voteValidation = [
  param('pollId').isMongoId().withMessage('Invalid poll ID'),
  body('optionIndex').isInt({ min: 0 }).withMessage('Invalid option index')
];