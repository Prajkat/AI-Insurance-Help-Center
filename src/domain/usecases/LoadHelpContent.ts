import {HelpContent} from '../entities/HelpTopic';
import {HelpRepository} from '../repositories/HelpRepository';

export class LoadHelpContent {
  constructor(private readonly helpRepository: HelpRepository) {}

  async execute(): Promise<HelpContent> {
    return this.helpRepository.fetchHelpContent();
  }
}
