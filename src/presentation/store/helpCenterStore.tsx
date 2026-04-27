import React, {createContext, useContext, useMemo, useReducer} from 'react';
import {ChatMessage} from '../../domain/entities/ChatMessage';
import {HelpTopic} from '../../domain/entities/HelpTopic';
import {Intent} from '../../domain/valueObjects/Intent';

export type RouteName = 'home' | 'assistant';

type HelpCenterState = {
  route: RouteName;
  isLoading: boolean;
  error: string | null;
  topics: HelpTopic[];
  sampleQuestions: string[];
  searchQuery: string;
  selectedTopicId: string | null;
  chatInput: string;
  chatMessages: ChatMessage[];
  lastIntent: Intent | null;
};

type HelpCenterAction =
  | {type: 'SET_ROUTE'; payload: RouteName}
  | {type: 'LOAD_START'}
  | {type: 'LOAD_SUCCESS'; payload: {topics: HelpTopic[]; sampleQuestions: string[]}}
  | {type: 'LOAD_ERROR'; payload: string}
  | {type: 'SET_SEARCH_QUERY'; payload: string}
  | {type: 'SET_SELECTED_TOPIC'; payload: string | null}
  | {type: 'SET_CHAT_INPUT'; payload: string}
  | {type: 'ADD_CHAT_MESSAGES'; payload: {user: ChatMessage; assistant: ChatMessage; intent: Intent}}
  | {type: 'RESET_CHAT'};

const initialState: HelpCenterState = {
  route: 'home',
  isLoading: false,
  error: null,
  topics: [],
  sampleQuestions: [],
  searchQuery: '',
  selectedTopicId: null,
  chatInput: '',
  chatMessages: [
    {
      id: 'intro',
      role: 'assistant',
      text: 'Hi, I am your insurance assistant. Ask any question and I will provide practical step-by-step guidance.',
    },
  ],
  lastIntent: null,
};

function helpCenterReducer(
  state: HelpCenterState,
  action: HelpCenterAction,
): HelpCenterState {
  switch (action.type) {
    case 'SET_ROUTE':
      return {...state, route: action.payload};
    case 'LOAD_START':
      return {...state, isLoading: true, error: null};
    case 'LOAD_SUCCESS':
      return {
        ...state,
        isLoading: false,
        error: null,
        topics: action.payload.topics,
        sampleQuestions: action.payload.sampleQuestions,
      };
    case 'LOAD_ERROR':
      return {...state, isLoading: false, error: action.payload};
    case 'SET_SEARCH_QUERY':
      return {...state, searchQuery: action.payload};
    case 'SET_SELECTED_TOPIC':
      return {...state, selectedTopicId: action.payload};
    case 'SET_CHAT_INPUT':
      return {...state, chatInput: action.payload};
    case 'ADD_CHAT_MESSAGES':
      return {
        ...state,
        chatMessages: [
          ...state.chatMessages,
          action.payload.user,
          action.payload.assistant,
        ],
        chatInput: '',
        lastIntent: action.payload.intent,
      };
    case 'RESET_CHAT':
      return {
        ...state,
        chatInput: '',
        chatMessages: initialState.chatMessages,
        lastIntent: null,
      };
    default:
      return state;
  }
}

type HelpCenterStoreValue = {
  state: HelpCenterState;
  dispatch: React.Dispatch<HelpCenterAction>;
};

const HelpCenterStoreContext = createContext<HelpCenterStoreValue | null>(null);

export function HelpCenterStoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(helpCenterReducer, initialState);
  const value = useMemo(() => ({state, dispatch}), [state]);

  return (
    <HelpCenterStoreContext.Provider value={value}>
      {children}
    </HelpCenterStoreContext.Provider>
  );
}

export function useHelpCenterStore() {
  const context = useContext(HelpCenterStoreContext);
  if (!context) {
    throw new Error(
      'useHelpCenterStore must be used inside HelpCenterStoreProvider.',
    );
  }
  return context;
}
