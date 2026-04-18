const API_BASE = '/api/v1';

interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: { message: string } | null;
}

interface Token {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

interface User {
  id: number;
  email: string;
  username: string;
  full_name: string | null;
  is_active: boolean;
  created_at: string;
}

interface Progress {
  id: number;
  user_id: number;
  subject: string;
  topic_id: string;
  completed: boolean;
  score: number;
  time_spent: number;
  last_accessed: string;
}

interface QuizAttempt {
  id: number;
  user_id: number;
  topic_id: string;
  subject: string;
  score: number;
  total_questions: number;
  correct_answers: number;
  completed: boolean;
  created_at: string;
}

const getAuthHeader = (): Record<string, string> => {
  const token = localStorage.getItem('access_token');
  if (token) {
    return { Authorization: `Bearer ${token}` };
  }
  return {};
};

const handleResponse = async <T>(response: Response): Promise<T> => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || 'An error occurred');
  }
  return data;
};

export const authApi = {
  register: async (email: string, username: string, password: string, fullName?: string) => {
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, username, password, full_name: fullName }),
    });
    return handleResponse<User>(response);
  },

  login: async (email: string, password: string) => {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData,
    });
    const tokenData = await handleResponse<Token>(response);
    localStorage.setItem('access_token', tokenData.access_token);
    localStorage.setItem('refresh_token', tokenData.refresh_token);
    return tokenData;
  },

  getMe: async () => {
    const response = await fetch(`${API_BASE}/auth/me`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse<User>(response);
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },
};

export const progressApi = {
  getProgress: async (subject?: string) => {
    const params = subject ? `?subject=${subject}` : '';
    const response = await fetch(`${API_BASE}/progress${params}`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse<ApiResponse<Progress[]>>(response);
  },

  saveProgress: async (subject: string, topicId: string, completed: boolean, score: number, timeSpent: number) => {
    const response = await fetch(`${API_BASE}/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify({ subject, topic_id: topicId, completed, score, time_spent: timeSpent }),
    });
    return handleResponse<ApiResponse<Progress>>(response);
  },
};

export const quizApi = {
  submit: async (topicId: string, subject: string, answers: { question_id: string; answer: string; is_correct: boolean }[]) => {
    const response = await fetch(`${API_BASE}/quiz/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify({ topic_id: topicId, subject, answers }),
    });
    return handleResponse<ApiResponse<QuizAttempt>>(response);
  },

  getHistory: async (subject?: string, topicId?: string) => {
    const params = new URLSearchParams();
    if (subject) params.append('subject', subject);
    if (topicId) params.append('topic_id', topicId);
    const query = params.toString() ? `?${params.toString()}` : '';
    const response = await fetch(`${API_BASE}/quiz/history${query}`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse<ApiResponse<QuizAttempt[]>>(response);
  },
};