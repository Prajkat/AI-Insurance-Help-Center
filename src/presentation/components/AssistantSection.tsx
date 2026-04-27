import React from 'react';
import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {ChatMessage} from '../../domain/entities/ChatMessage';

type Props = {
  sampleQuestions: string[];
  onSampleQuestionPress: (question: string) => void;
  chatMessages: ChatMessage[];
  chatInput: string;
  onChatInputChange: (value: string) => void;
  onAskQuestion: (question: string) => void;
};

export function AssistantSection({
  sampleQuestions,
  onSampleQuestionPress,
  chatMessages,
  chatInput,
  onChatInputChange,
  onAskQuestion,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>AI assistant</Text>
      <Text style={styles.assistantHint}>
        Ask follow-up questions and get step-by-step guidance.
      </Text>

      <View style={styles.sampleContainer}>
        {sampleQuestions.map(question => (
          <Pressable
            key={question}
            onPress={() => onSampleQuestionPress(question)}
            style={styles.sampleQuestion}>
            <Text style={styles.sampleQuestionText}>{question}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.chatBox}>
        {chatMessages.map(message => (
          <View
            key={message.id}
            style={[
              styles.messageBubble,
              message.role === 'user' ? styles.userMessage : styles.assistantMessage,
            ]}>
            <Text
              style={[
                styles.messageText,
                message.role === 'user'
                  ? styles.userMessageText
                  : styles.assistantMessageText,
              ]}>
              {message.text}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.chatInputRow}>
        <TextInput
          style={styles.chatInput}
          value={chatInput}
          onChangeText={onChatInputChange}
          placeholder="Ask your insurance question"
          placeholderTextColor="#6b7280"
        />
        <Pressable style={styles.sendButton} onPress={() => onAskQuestion(chatInput)}>
          <Text style={styles.sendButtonText}>Ask</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  assistantHint: {
    color: '#4b5563',
    fontSize: 13,
    marginBottom: 10,
  },
  sampleContainer: {
    gap: 8,
  },
  sampleQuestion: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sampleQuestionText: {
    color: '#1f2937',
    fontSize: 13,
  },
  chatBox: {
    marginTop: 12,
    gap: 8,
  },
  messageBubble: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    maxWidth: '95%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#2563eb',
  },
  assistantMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#e5e7eb',
  },
  messageText: {
    fontSize: 13,
    lineHeight: 18,
  },
  userMessageText: {
    color: '#ffffff',
  },
  assistantMessageText: {
    color: '#111827',
  },
  chatInputRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  chatInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#ffffff',
  },
  sendButton: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    paddingHorizontal: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
});
