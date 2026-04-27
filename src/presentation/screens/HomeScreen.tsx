import React from 'react';
import {ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {HelpTopicsSection} from '../components/HelpTopicsSection';
import {useHomeViewModel} from '../viewmodels/useHomeViewModel';

export function HomeScreen() {
  const viewModel = useHomeViewModel();

  return (
    <View style={styles.wrapper}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.screenTitle}>Insurance Help Center</Text>
        <Text style={styles.screenSubtitle}>
          Explore help topics or open assistant for conversational guidance.
        </Text>

        {viewModel.isLoading ? (
          <View style={styles.stateBox}>
            <ActivityIndicator size="small" color="#2563eb" />
            <Text style={styles.stateText}>Loading help content...</Text>
          </View>
        ) : null}

        {viewModel.error ? (
          <View style={styles.stateBox}>
            <Text style={styles.errorText}>{viewModel.error}</Text>
          </View>
        ) : null}

        <HelpTopicsSection
          searchText={viewModel.searchQuery}
          onSearchTextChange={viewModel.setSearchQuery}
          topics={viewModel.filteredTopics}
          selectedTopicId={viewModel.selectedTopicId}
          onSelectTopic={viewModel.setSelectedTopicId}
          selectedTopic={viewModel.selectedTopic}
        />
      </ScrollView>

      <Pressable
        style={styles.fab}
        onPress={viewModel.navigateToAssistant}
        accessibilityRole="button"
        accessibilityLabel="Open AI assistant">
        <Text style={styles.fabText}>Chat</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 110,
  },
  screenTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
  },
  screenSubtitle: {
    fontSize: 14,
    color: '#4b5563',
    marginTop: 6,
    marginBottom: 8,
  },
  stateBox: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 12,
    gap: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  stateText: {
    color: '#374151',
    fontSize: 14,
  },
  errorText: {
    color: '#dc2626',
    fontSize: 14,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  fabText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
