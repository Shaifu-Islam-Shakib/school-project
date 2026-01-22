import RootNavigation from '../src/navigation/RootNavigation.tsx';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '../src/redux/store.tsx'
import { MenuProvider } from 'react-native-popup-menu';
import
PluginsScreen
  from '../app-example/tab.tsx'
import {
  Provider
}
  from 'react-redux'
export
  default
  function
  Index() {
  return (
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
       <MenuProvider>
          <RootNavigation />
       </MenuProvider>
        </PersistGate>
      </Provider> 
    
  );
}
