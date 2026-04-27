import React from 'react';
import {RootNavigator} from './src/presentation/screens/RootNavigator';
import {HelpCenterStoreProvider} from './src/presentation/store/helpCenterStore';

function App() {
  return (
    <HelpCenterStoreProvider>
      <RootNavigator />
    </HelpCenterStoreProvider>
  );
}

export default App;
