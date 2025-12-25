import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import PollVoting from '../Polls/PollVoting';
import PollResults from '../Polls/PollResults';
import Loading from '../Common/Loading';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteMessage, setInviteMessage] = useState('');
  const [showInvite, setShowInvite] = useState(false);

  const fetchEvent = async () => {
    try {
      const response = await eventAPI.getById(id);
      setEvent(response.data.data);
    } catch (err) {
      console.error('Failed to fetch event', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await eventAPI.delete(id);
        navigate('/dashboard');
      } catch (err) {
        alert('Failed to delete event');
      }
    }
  };

  const handleInvite = async (e) => {
    e.preventDefault();
    try {
      await eventAPI.invite(id, inviteEmail);
      setInviteMessage('Invitation sent successfully!');
      setInviteEmail('');
      setTimeout(() => setInviteMessage(''), 3000);
    } catch (err) {
      setInviteMessage(err.response?.data?.message || 'Failed to send invitation');
    }
  };

  if (loading) return <Loading />;
  if (!event) return (
    <div className="text-center py-16">
      <div className="text-6xl mb-4">🔍</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Event Not Found</h2>
      <p className="text-gray-600 mb-6">The event you're looking for doesn't exist or has been removed.</p>
      <button
        onClick={() => navigate('/dashboard')}
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 hover:scale-105 shadow-lg"
      >
        ← Back to Dashboard
      </button>
    </div>
  );

  const isCreator = event.creator._id === user._id;
  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <span
              className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${
                event.status === 'active'
                  ? 'bg-gradient-to-r from-green-400 to-green-500 text-white'
                  : 'bg-gradient-to-r from-gray-400 to-gray-500 text-white'
              }`}
            >
              <span className="mr-2">{event.status === 'active' ? '🟢' : '⚪'}</span>
              {event.status}
            </span>
            {isCreator && (
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-400 to-blue-500 text-white">
                <span className="mr-2">👑</span>
                You're the creator
              </span>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all duration-200 font-semibold"
            >
              ← Back to Dashboard
            </button>
            {isCreator && (
              <>
                <button
                  onClick={() => navigate(`/events/${id}/edit`)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 hover:scale-105 shadow-lg"
                >
                  ✏️ Edit Event
                </button>
                <button
                  onClick={handleDelete}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold hover:from-red-600 hover:to-red-700 transition-all duration-200 hover:scale-105 shadow-lg"
                >
                  🗑️ Delete Event
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Event Info */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
            {event.title}
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Creator Info */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <span className="mr-2">👤</span>
            Event Creator
          </h2>
          <div className="space-y-2">
            <p className="text-gray-700 font-medium">{event.creator.name}</p>
            <p className="text-gray-600">{event.creator.email}</p>
          </div>
        </div>
      </div>

      {/* Date Options */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="mr-3">📅</span>
          Date Options
        </h2>
        <div className="grid gap-4">
          {event.dateOptions.map((option, idx) => (
            <div key={idx} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                <span className="text-lg font-medium text-gray-800">
                  {formatDate(option.date)} at {option.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Participants */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="mr-3">👥</span>
          Participants ({event.participants.length})
        </h2>
        {event.participants.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">👥</div>
            <p className="text-gray-500 font-medium">No participants yet</p>
            <p className="text-gray-400 text-sm">Participants will appear here once they join</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {event.participants.map((p) => (
              <div key={p.user._id} className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4 border border-green-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    {p.user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-lg font-medium text-gray-800">{p.user.name}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Invite Form */}
      {isCreator && (
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
          <button
            onClick={() => setShowInvite(!showInvite)}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 hover:scale-105 shadow-lg mb-6 flex items-center justify-center gap-2"
          >
            <span>{showInvite ? '➖' : '➕'}</span>
            {showInvite ? 'Hide Invite Form' : 'Invite Participants'}
          </button>

          {showInvite && (
            <form onSubmit={handleInvite} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Participant's Email Address
                </label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="Enter participant's email"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/70 backdrop-blur-sm"
                />
              </div>
              {inviteMessage && (
                <div className={`p-4 rounded-xl ${
                  inviteMessage.includes('success')
                    ? 'bg-green-50 border border-green-200 text-green-800'
                    : 'bg-red-50 border border-red-200 text-red-800'
                }`}>
                  <p className="font-medium">{inviteMessage}</p>
                </div>
              )}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-200 hover:scale-105 shadow-lg"
              >
                📧 Send Invitation
              </button>
            </form>
          )}
        </div>
      )}

      {/* Poll Voting */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="mr-3">📊</span>
          Event Poll
        </h2>
        <PollVoting event={event} />
      </div>

      {/* Poll Results */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="mr-3">📈</span>
          Poll Results
        </h2>
        <PollResults event={event} />
      </div>
    </div>
  );
};

export default EventDetails;
