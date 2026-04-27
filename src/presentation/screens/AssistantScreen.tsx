import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {AssistantSection} from '../components/AssistantSection';
import {useAssistantViewModel} from '../viewmodels/useAssistantViewModel';

export function AssistantScreen() {
  const viewModel = useAssistantViewModel();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={viewModel.navigateHome}>
          <Text style={styles.backButtonText}>Back</Text>
        </Pressable>
        <Text style={styles.title}>AI Assistant</Text>
      </View>

      <AssistantSection
        sampleQuestions={viewModel.sampleQuestions}
        onSampleQuestionPress={viewModel.askQuestion}
        chatMessages={viewModel.chatMessages}
        chatInput={viewModel.chatInput}
        onChatInputChange={viewModel.setChatInput}
        onAskQuestion={viewModel.askQuestion}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backButton: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#ffffff',
  },
  backButtonText: {
    color: '#111827',
    fontWeight: '600',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
});
