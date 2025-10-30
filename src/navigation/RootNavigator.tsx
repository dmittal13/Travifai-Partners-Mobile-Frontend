import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createNavigationContainerRef} from '@react-navigation/native';
import SplashScreen from '../screens/SplashScreen';
// import HomeScreen from '../screens/HomeScreen';
import AuthStack from './AuthStack';
import DashboardStack from './DashboardStack';
import AmenitiesStack from './AmenitiesStack';

export const navigationRef = createNavigationContainerRef();

export function navigate(name: string, params?: object) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name as never, params as never);
  }
}

export function resetTo(name: string) {
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{name: name as never}],
    });
  }
}

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Dashboard: undefined;
  // Home: undefined;
  Amenities: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Auth" component={AuthStack} />
      <Stack.Screen name="Dashboard" component={DashboardStack} />
      {/* <Stack.Screen name="Home" component={HomeScreen} /> */}
      <Stack.Screen name="Amenities" component={AmenitiesStack} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
