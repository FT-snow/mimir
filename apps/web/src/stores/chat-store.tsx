'use client';
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { apiClient } from '@/lib/api';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: { id: string; title: string; snippet: string }[];
};

type ChatState = {
  messages: Message[];
  isLoading: boolean;
};

type Action = 
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'UPDATE_LAST_MESSAGE'; payload: string };

const initialState: ChatState = {
  messages: [],
  isLoading: false,
};

function chatReducer(state: ChatState, action: Action): ChatState {
  switch (action.type) {
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'UPDATE_LAST_MESSAGE':
      const newMessages = [...state.messages];
      if (newMessages.length > 0) {
        newMessages[newMessages.length - 1].content += action.payload;
      }
      return { ...state, messages: newMessages };
    default:
      return state;
  }
}

const ChatContext = createContext<{
  state: ChatState;
  dispatch: React.Dispatch<Action>;
  sendMessage: (content: string) => Promise<void>;
} | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const sendMessage = async (content: string) => {
    dispatch({ type: 'ADD_MESSAGE', payload: { id: Date.now().toString(), role: 'user', content } });
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      // Assuming a /chat endpoint exists on the backend.
      const response = await apiClient.post('/api/chat', { message: content });
      dispatch({ type: 'ADD_MESSAGE', payload: { id: (Date.now() + 1).toString(), role: 'assistant', content: response.message } });
    } catch (error) {
      console.warn("Failed to send chat message:", error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  return (
    <ChatContext.Provider value={{ state, dispatch, sendMessage }}>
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
