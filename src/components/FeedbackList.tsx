import type { Feedback } from '../actions/feedback';

interface FeedbackListProps {
  feedbacks: Feedback[];
  optimisticFeedbacks: Feedback[];
}

function StarDisplay({ rating }: { rating: number }) {
  return (
    <div className="star-display">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 24 24"
          className={`star-item ${star <= rating ? 'filled' : 'empty'}`}
        >
          <defs>
            <linearGradient id={`listStarGrad${star}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24"/>
              <stop offset="100%" stopColor="#f59e0b"/>
            </linearGradient>
          </defs>
          <polygon 
            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            fill={star <= rating ? 'url(#listStarGrad' + star + ')' : 'transparent'}
            stroke={star <= rating ? '#f59e0b' : '#4b5563'}
            strokeWidth="1"
          />
        </svg>
      ))}
      <span className="rating-text">{rating}/5</span>
    </div>
  );
}

function FeedbackCard({ feedback, isOptimistic }: { feedback: Feedback; isOptimistic: boolean }) {
  return (
    <div className={`feedback-card ${isOptimistic ? 'optimistic' : ''}`}>
      <div className="card-glow"></div>
      <div className="card-content">
        <div className="card-header">
          <div className="user-info">
            <div className="avatar">
              {feedback.name.charAt(0).toUpperCase()}
            </div>
            <div className="user-details">
              <h3 className="user-name">{feedback.name}</h3>
              <p className="user-email">{feedback.email}</p>
            </div>
          </div>
          <StarDisplay rating={feedback.rating} />
        </div>
        
        <div className="message-box">
          <div className="message-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <p className="message-text">{feedback.message}</p>
        </div>
        
        <div className="card-footer">
          <div className="timestamp">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            {new Date(feedback.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
          {isOptimistic && (
            <span className="pending-badge">
              <span className="pulse"></span>
              Posting...
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function FeedbackList({ feedbacks, optimisticFeedbacks }: FeedbackListProps) {
  const allFeedbacks = [...optimisticFeedbacks, ...feedbacks];

  if (allFeedbacks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            <line x1="9" y1="10" x2="15" y2="10"/>
          </svg>
        </div>
        <h3 className="empty-title">No feedback yet</h3>
        <p className="empty-text">Be the first to share your thoughts and help us improve!</p>
      </div>
    );
  }

  const avgRating = allFeedbacks.length > 0 
    ? (allFeedbacks.reduce((acc, f) => acc + f.rating, 0) / allFeedbacks.length).toFixed(1)
    : '0.0';

  return (
    <div className="feedback-list-wrapper">
      <div className="list-header">
        <div className="header-stats">
          <h2 className="list-title">Community Feedback</h2>
          <p className="list-subtitle">{allFeedbacks.length} {allFeedbacks.length === 1 ? 'review' : 'reviews'} collected</p>
        </div>
        <div className="avg-rating-box">
          <span className="avg-number">{avgRating}</span>
          <div className="avg-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} viewBox="0 0 24 24" className={`avg-star ${star <= Math.round(parseFloat(avgRating)) ? 'filled' : ''}`}>
                <polygon 
                  points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                  fill={star <= Math.round(parseFloat(avgRating)) ? '#fbbf24' : 'transparent'}
                  stroke={star <= Math.round(parseFloat(avgRating)) ? '#f59e0b' : '#6b7280'}
                  strokeWidth="1.5"
                />
              </svg>
            ))}
          </div>
        </div>
      </div>
      <div className="feedback-list">
        {allFeedbacks.map((feedback) => (
          <FeedbackCard 
            key={feedback.id} 
            feedback={feedback}
            isOptimistic={optimisticFeedbacks.some(f => f.id === feedback.id)}
          />
        ))}
      </div>
    </div>
  );
}
