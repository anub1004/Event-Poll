const Poll = require('../models/Poll').default;
const Event = require('../models/Event').default;

exports.vote = async (pollId, optionIndex, userId) => {
  const poll = await Poll.findById(pollId);

  if (!poll) {
    throw new Error('Poll not found');
  }

  if (!poll.isActive) {
    throw new Error('Poll is not active');
  }

  if (optionIndex < 0 || optionIndex >= poll.options.length) {
    throw new Error('Invalid option index');
  }

  const event = await Event.findById(poll.event);
  const isParticipant = event.participants.some(
    p => p.user.toString() === userId
  );

  if (!isParticipant) {
    throw new Error('You must be a participant to vote');
  }

  if (!poll.allowMultipleVotes) {
    poll.options.forEach(option => {
      option.votes = option.votes.filter(
        vote => vote.user.toString() !== userId
      );
    });
  }

  const alreadyVoted = poll.options[optionIndex].votes.some(
    vote => vote.user.toString() === userId
  );

  if (alreadyVoted) {
    throw new Error('You have already voted for this option');
  }

  poll.options[optionIndex].votes.push({ user: userId });
  await poll.save();

  return await Poll.findById(pollId).populate('options.votes.user', 'name email');
};

exports.getPollResults = async (pollId) => {
  const poll = await Poll.findById(pollId)
    .populate('options.votes.user', 'name email');

  if (!poll) {
    throw new Error('Poll not found');
  }

  const results = poll.options.map(option => ({
    text: option.text,
    voteCount: option.votes.length,
    voters: option.votes.map(v => ({
      name: v.user.name,
      email: v.user.email,
      votedAt: v.votedAt
    }))
  }));

  return {
    question: poll.question,
    totalVotes: results.reduce((sum, r) => sum + r.voteCount, 0),
    results
  };
};