export type HelpTopic = {
  id: string;
  title: string;
  summary: string;
  details: string[];
  tags: string[];
};

export type HelpContent = {
  topics: HelpTopic[];
  sampleQuestions: string[];
};
