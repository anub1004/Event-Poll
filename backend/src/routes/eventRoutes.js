const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');
const { protect } = require('../middleware/auth');
const { createEventValidation } = require('../utils/validators');

router.post('/', protect, createEventValidation, eventController.createEvent);
router.get('/', protect, eventController.getUserEvents);
router.get('/:id', protect, eventController.getEvent);
router.put('/:id', protect, eventController.updateEvent);
router.delete('/:id', protect, eventController.deleteEvent);
router.post('/:id/invite', protect, eventController.inviteUser);
router.post('/:id/respond', protect, eventController.respondToInvitation);

module.exports = router;