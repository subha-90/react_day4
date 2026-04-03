'use client';

import { useRef, useState } from 'react';

interface FeedbackFormProps {
  onSubmit: (formData: FormData) => void;
  isPending: boolean;
  formKey?: number;
}

export function FeedbackForm({ onSubmit, isPending, formKey = 0 }: FeedbackFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [ratingValue, setRatingValue] = useState(0);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set('rating', ratingValue.toString());
    onSubmit(formData);
    setSelectedRating(0);
    setHoverRating(0);
    setRatingValue(0);
  }

  return (
    <div className="form-wrapper">
      <form ref={formRef} onSubmit={handleSubmit} className="feedback-form" key={formKey}>
        <div className="form-header">
          <div className="form-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <h2 className="form-title">Share Your Experience</h2>
          <p className="form-subtitle">We'd love to hear your thoughts</p>
        </div>
        
        <div className="form-grid">
          <div className="input-group">
            <label htmlFor="name" className="input-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="input-field"
              placeholder="John Doe"
            />
          </div>

          <div className="input-group">
            <label htmlFor="email" className="input-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="input-field"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div className="input-group rating-group">
          <label className="input-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            Your Rating
          </label>
          <div className="star-rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={`star-btn ${star <= (hoverRating || selectedRating) ? 'active' : ''}`}
                onClick={() => {
                  setSelectedRating(star);
                  setRatingValue(star);
                }}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
              >
                <svg viewBox="0 0 24 24" className="star-icon">
                  <defs>
                    <linearGradient id={`starGrad${star}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fbbf24"/>
                      <stop offset="100%" stopColor="#f59e0b"/>
                    </linearGradient>
                  </defs>
                  <polygon 
                    points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                    fill={star <= (hoverRating || selectedRating) ? `url(#starGrad${star})` : 'transparent'}
                    stroke={star <= (hoverRating || selectedRating) ? '#f59e0b' : '#6b7280'}
                    strokeWidth="1.5"
                  />
                </svg>
              </button>
            ))}
            <input type="hidden" id="rating" name="rating" value={ratingValue} />
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="message" className="input-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="21" y1="10" x2="7" y2="10"/>
              <line x1="21" y1="6" x2="3" y2="6"/>
              <line x1="21" y1="14" x2="3" y2="14"/>
              <line x1="21" y1="18" x2="7" y2="18"/>
            </svg>
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            className="textarea-field"
            placeholder="Tell us about your experience..."
          />
        </div>

        <button type="submit" disabled={isPending} className="submit-btn">
          {isPending ? (
            <>
              <span className="spinner"></span>
              Submitting...
            </>
          ) : (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
              Submit Feedback
            </>
          )}
        </button>
      </form>
    </div>
  );
}
