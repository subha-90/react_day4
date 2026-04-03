export interface Feedback {
  id: string;
  name: string;
  email: string;
  rating: number;
  message: string;
  createdAt: Date;
}

let feedbacks: Feedback[] = [];

export async function submitFeedback(formData: FormData): Promise<Feedback> {
  await new Promise(resolve => setTimeout(resolve, 500));

  const feedback: Feedback = {
    id: crypto.randomUUID(),
    name: formData.get('name') as string,
    email: formData.get('email') as string,
    rating: parseInt(formData.get('rating') as string),
    message: formData.get('message') as string,
    createdAt: new Date(),
  };

  feedbacks.unshift(feedback);
  return feedback;
}

export async function getFeedbacks(): Promise<Feedback[]> {
  return feedbacks;
}
