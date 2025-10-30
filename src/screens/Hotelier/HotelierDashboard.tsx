// src/screens/hotelier/HotelierDashboard.tsx
import React from 'react';
import {Text} from 'react-native';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';

import {store, persistor} from '../../store/dashboard/store';

const HotelierDashboard = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <Text>Welcome</Text>
    </PersistGate>
  </Provider>
);

export default HotelierDashboard;
