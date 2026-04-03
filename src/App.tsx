import { useState, useTransition, useOptimistic } from 'react';
import { FeedbackForm } from './components/FeedbackForm';
import { FeedbackList } from './components/FeedbackList';
import { submitFeedback, getFeedbacks, type Feedback } from './actions/feedback';
import './styles.css';

export default function App() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [isPending, startTransition] = useTransition();
  const [optimisticFeedbacks, addOptimisticFeedback] = useOptimistic(
    [],
    (state: Feedback[], newFeedback: Feedback) => [...state, newFeedback]
  );
  const [formKey, setFormKey] = useState(0);

  async function handleSubmit(formData: FormData) {
    const optimisticFeedback: Feedback = {
      id: crypto.randomUUID(),
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      rating: parseInt(formData.get('rating') as string),
      message: formData.get('message') as string,
      createdAt: new Date(),
    };

    addOptimisticFeedback(optimisticFeedback);
    setFormKey(k => k + 1);

    startTransition(async () => {
      await submitFeedback(formData);
      const updatedFeedbacks = await getFeedbacks();
      setFeedbacks(updatedFeedbacks);
    });
  }

  return (
    <div className="app-container">
      <div className="background-effects">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <header className="app-header">
        <div className="logo">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="3" fill="url(#logoGrad)" opacity="0.2"/>
            <rect x="3" y="3" width="18" height="18" rx="3" stroke="url(#logoGrad)" strokeWidth="2"/>
            <path d="M8 12l3 3 5-6" stroke="url(#logoGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <defs>
              <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1"/>
                <stop offset="100%" stopColor="#8b5cf6"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <h1 className="app-title">Feedback Hub</h1>
        <p className="app-tagline">Share. Connect. Improve.</p>
      </header>
      
      <main className="main-content">
        <FeedbackForm onSubmit={handleSubmit} isPending={isPending} formKey={formKey} />
        <FeedbackList feedbacks={feedbacks} optimisticFeedbacks={optimisticFeedbacks} />
      </main>
    </div>
  );
}
