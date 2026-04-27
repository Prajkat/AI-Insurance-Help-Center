import {HelpTopic} from '../entities/HelpTopic';

function normalize(text: string): string {
  return text.toLowerCase().trim();
}

export class SearchHelpTopics {
  execute(topics: HelpTopic[], query: string): HelpTopic[] {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) {
      return topics;
    }

    return topics.filter(topic => {
      const searchable = `${topic.title} ${topic.summary} ${topic.tags.join(' ')}`.toLowerCase();
      return searchable.includes(normalizedQuery);
    });
  }
}
