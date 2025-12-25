const express = require('express');
const router = express.Router();
const pollController = require('../controllers/pollController');
const { protect } = require('../middleware/auth');
const { voteValidation } = require('../utils/validators');

router.post('/:pollId/vote', protect, voteValidation, pollController.vote);
router.get('/:pollId/results', protect, pollController.getResults);

module.exports = router;