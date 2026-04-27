import {HelpTopic} from '../entities/HelpTopic';

export class GetHelpTopicById {
  execute(topics: HelpTopic[], topicId: string | null): HelpTopic | null {
    if (!topicId) {
      return null;
    }

    return topics.find(topic => topic.id === topicId) ?? null;
  }
}
