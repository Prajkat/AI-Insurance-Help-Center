import {StaticHelpRepository} from '../data/repositories/StaticHelpRepository';
import {GetHelpTopicById} from '../domain/usecases/GetHelpTopicById';
import {GenerateAssistantReply} from '../domain/usecases/GenerateAssistantReply';
import {LoadHelpContent} from '../domain/usecases/LoadHelpContent';
import {SearchHelpTopics} from '../domain/usecases/SearchHelpTopics';

const helpRepository = new StaticHelpRepository();

export const appContainer = {
  loadHelpContent: new LoadHelpContent(helpRepository),
  searchHelpTopics: new SearchHelpTopics(),
  getHelpTopicById: new GetHelpTopicById(),
  generateAssistantReply: new GenerateAssistantReply(),
};
