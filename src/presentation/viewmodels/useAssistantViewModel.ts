import {appContainer} from '../../app/container';
import {ChatMessage} from '../../domain/entities/ChatMessage';
import {useHelpCenterStore} from '../store/helpCenterStore';

export function useAssistantViewModel() {
  const {state, dispatch} = useHelpCenterStore();

  function askQuestion(rawQuestion: string) {
    const question = rawQuestion.trim();
    if (!question) {
      return;
    }

    const reply = appContainer.generateAssistantReply.execute(
      question,
      state.lastIntent,
    );

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: question,
    };
    const assistantMessage: ChatMessage = {
      id: `assistant-${Date.now() + 1}`,
      role: 'assistant',
      text: reply.text,
    };

    dispatch({
      type: 'ADD_CHAT_MESSAGES',
      payload: {
        user: userMessage,
        assistant: assistantMessage,
        intent: reply.intent,
      },
    });
  }

  return {
    sampleQuestions: state.sampleQuestions,
    chatMessages: state.chatMessages,
    chatInput: state.chatInput,
    setChatInput: (value: string) =>
      dispatch({type: 'SET_CHAT_INPUT', payload: value}),
    askQuestion,
    navigateHome: () => dispatch({type: 'SET_ROUTE', payload: 'home'}),
  };
}
