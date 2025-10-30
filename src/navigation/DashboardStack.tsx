import React, {useEffect, useState} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import HotelProfileStack from './HotelProfileStack';
import OnboardingTabsScreen from '../screens/Hotelier/OnboardingTabsScreen';
import TaxiDashboard from '../screens/Dashboards/TaxiDashboard';
import TravelAgencyDashboard from '../screens/Dashboards/TravelAgencyDashboard';
import OnboardingCompleteScreen from '../screens/Hotelier/Profile/OnboardingCompleteScreen';
import {getAuthData} from '../utils/session';
import {useSelector} from 'react-redux';
import {RootState} from '../store/dashboard/store';
import {ActivityIndicator, View} from 'react-native';
import HotelierDashboard from '../screens/Hotelier/HotelierDashboard';

export type DashboardParamList = {
  HotelierDashboard: undefined;
  TaxiDashboard: undefined;
  TravelAgencyDashboard: undefined;
  Onboarding: undefined;
  Complete: undefined;
  HotelProfileStack: {screen: string};
};

const Stack = createNativeStackNavigator<DashboardParamList>();

const DashboardStack = () => {
  const [role, setRole] = useState<string | null>(null);

  const isHydrated = useSelector((state: any) => state._persist?.rehydrated);

  const progress = useSelector((state: RootState) => state.onboarding.progress);

  const allSectionsComplete = Object.values(progress).every(p => p === 100);

  useEffect(() => {
    const init = async () => {
      const {role} = await getAuthData();
      setRole(role);
    };
    init();
  }, []);

  if (!isHydrated || role === null) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {role === 'Hotelier' ? (
        allSectionsComplete ? (
          <Stack.Screen name="Complete" component={OnboardingCompleteScreen} />
        ) : (
          <>
            <Stack.Screen name="Onboarding" component={OnboardingTabsScreen} />
            <Stack.Screen
              name="HotelProfileStack"
              component={HotelProfileStack}
            />
          </>
        )
      ) : role === 'Taxi Driver' ? (
        <Stack.Screen name="TaxiDashboard" component={TaxiDashboard} />
      ) : role === 'Travel Agency' ? (
        <Stack.Screen
          name="TravelAgencyDashboard"
          component={TravelAgencyDashboard}
        />
      ) : (
        <Stack.Screen name="HotelProfileStack" component={HotelierDashboard} />
      )}
    </Stack.Navigator>
  );
};

export default DashboardStack;
