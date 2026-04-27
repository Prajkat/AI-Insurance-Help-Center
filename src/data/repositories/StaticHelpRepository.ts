import localHelpContent from '../../shared/data/help-content.json';
import {HelpContent} from '../../domain/entities/HelpTopic';
import {HelpRepository} from '../../domain/repositories/HelpRepository';

const HELP_CONTENT_URL = 'https://example.com/api/help-content.json';

export class StaticHelpRepository implements HelpRepository {
  async fetchHelpContent(): Promise<HelpContent> {
    try {
      const response = await fetch(HELP_CONTENT_URL);
      if (!response.ok) {
        throw new Error(`Network error: ${response.status}`);
      }

      return (await response.json()) as HelpContent;
    } catch {
      return localHelpContent as HelpContent;
    }
  }
}
