import {useEffect, useMemo} from 'react';
import {appContainer} from '../../app/container';
import {useHelpCenterStore} from '../store/helpCenterStore';

export function useHomeViewModel() {
  const {state, dispatch} = useHelpCenterStore();

  useEffect(() => {
    let mounted = true;

    async function load() {
      dispatch({type: 'LOAD_START'});
      try {
        const data = await appContainer.loadHelpContent.execute();
        if (!mounted) {
          return;
        }
        dispatch({
          type: 'LOAD_SUCCESS',
          payload: {topics: data.topics, sampleQuestions: data.sampleQuestions},
        });
      } catch {
        if (!mounted) {
          return;
        }
        dispatch({
          type: 'LOAD_ERROR',
          payload: 'Failed to load help content.',
        });
      }
    }

    load();

    return () => {
      mounted = false;
    };
  }, [dispatch]);

  const filteredTopics = useMemo(
    () => appContainer.searchHelpTopics.execute(state.topics, state.searchQuery),
    [state.topics, state.searchQuery],
  );

  const selectedTopic = useMemo(
    () =>
      appContainer.getHelpTopicById.execute(state.topics, state.selectedTopicId),
    [state.topics, state.selectedTopicId],
  );

  return {
    isLoading: state.isLoading,
    error: state.error,
    searchQuery: state.searchQuery,
    filteredTopics,
    selectedTopicId: state.selectedTopicId,
    selectedTopic,
    setSearchQuery: (value: string) =>
      dispatch({type: 'SET_SEARCH_QUERY', payload: value}),
    setSelectedTopicId: (id: string) =>
      dispatch({type: 'SET_SELECTED_TOPIC', payload: id}),
    navigateToAssistant: () => dispatch({type: 'SET_ROUTE', payload: 'assistant'}),
  };
}
