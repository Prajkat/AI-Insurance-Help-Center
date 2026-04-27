import {HelpContent} from '../entities/HelpTopic';

export interface HelpRepository {
  fetchHelpContent(): Promise<HelpContent>;
}
