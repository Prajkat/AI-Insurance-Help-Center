import React from 'react';
import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {HelpTopic} from '../../domain/entities/HelpTopic';

type Props = {
  searchText: string;
  onSearchTextChange: (value: string) => void;
  topics: HelpTopic[];
  selectedTopicId: string | null;
  onSelectTopic: (topicId: string) => void;
  selectedTopic: HelpTopic | null;
};

export function HelpTopicsSection({
  searchText,
  onSearchTextChange,
  topics,
  selectedTopicId,
  onSelectTopic,
  selectedTopic,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Search and browse help topics</Text>
      <TextInput
        style={styles.searchInput}
        value={searchText}
        onChangeText={onSearchTextChange}
        placeholder="Search insurance questions"
        placeholderTextColor="#6b7280"
      />
      <View style={styles.topicList}>
        {topics.map(topic => (
          <Pressable
            key={topic.id}
            onPress={() => onSelectTopic(topic.id)}
            style={[
              styles.topicItem,
              selectedTopicId === topic.id ? styles.topicItemSelected : null,
            ]}>
            <Text style={styles.topicTitle}>{topic.title}</Text>
            <Text style={styles.topicSummary}>{topic.summary}</Text>
          </Pressable>
        ))}
      </View>

      {selectedTopic ? (
        <View style={styles.detailBox}>
          <Text style={styles.detailTitle}>{selectedTopic.title}</Text>
          {selectedTopic.details.map((item, index) => (
            <Text key={`${selectedTopic.id}-${item}`} style={styles.detailItem}>
              {index + 1}. {item}
            </Text>
          ))}
        </View>
      ) : null}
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
  searchInput: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
    backgroundColor: '#f9fafb',
  },
  topicList: {
    marginTop: 12,
    gap: 10,
  },
  topicItem: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    backgroundColor: '#ffffff',
  },
  topicItemSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#eff6ff',
  },
  topicTitle: {
    color: '#111827',
    fontWeight: '600',
    fontSize: 15,
  },
  topicSummary: {
    color: '#4b5563',
    fontSize: 13,
    marginTop: 4,
  },
  detailBox: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 12,
    gap: 6,
  },
  detailTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 4,
  },
  detailItem: {
    color: '#374151',
    fontSize: 13,
    lineHeight: 19,
  },
});
