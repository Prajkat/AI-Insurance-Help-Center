import React from 'react';
import {SafeAreaView, StatusBar, StyleSheet} from 'react-native';
import {useHelpCenterStore} from '../store/helpCenterStore';
import {AssistantScreen} from './AssistantScreen';
import {HomeScreen} from './HomeScreen';

export function RootNavigator() {
  const {state} = useHelpCenterStore();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      {state.route === 'home' ? <HomeScreen /> : <AssistantScreen />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
});
