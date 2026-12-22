'use client';
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { apiClient } from '@/lib/api';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: { id: string; text: string; score?: number }[];
};

type ChatState = {
  messages: Message[];
  isLoading: boolean;
  /** The message that got no answer, kept so it can be sent again. */
  failed: string | null;
};

type Action = 
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_FAILED'; payload: string | null };

const initialState: ChatState = {
  messages: [],
  isLoading: false,
  failed: null,
};

function chatReducer(state: ChatState, action: Action): ChatState {
  switch (action.type) {
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_FAILED':
      return { ...state, failed: action.payload };
    default:
      return state;
  }
}

const ChatContext = createContext<{
  state: ChatState;
  sendMessage: (content: string) => Promise<void>;
  retry: () => Promise<void>;
} | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const requestAnswer = async (content: string) => {
    dispatch({ type: 'SET_FAILED', payload: null });
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await apiClient.post('/api/chat', { message: content });
      if (!response.answer) throw new Error('Empty answer');
      dispatch({
        type: 'ADD_MESSAGE',
        payload: { id: crypto.randomUUID(), role: 'assistant', content: response.answer, sources: response.sources },
      });
    } catch (error) {
      console.warn("Failed to send chat message:", error);
      dispatch({ type: 'SET_FAILED', payload: content });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const sendMessage = async (content: string) => {
    dispatch({ type: 'ADD_MESSAGE', payload: { id: crypto.randomUUID(), role: 'user', content } });
    await requestAnswer(content);
  };

  const retry = async () => {
    if (state.failed) await requestAnswer(state.failed);
  };

  return (
    <ChatContext.Provider value={{ state, sendMessage, retry }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChatStore = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatStore must be used within a ChatProvider');
  }
  return context;
};
