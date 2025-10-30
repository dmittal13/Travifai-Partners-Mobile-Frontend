import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AmenitiesScreen from '../screens/Hotelier/Profile/AmenitiesScreen';
import MandatoryAmenitiesScreen from '../screens/Hotelier/Profile/AmenitiesSubscreens/MandatoryAmenitiesScreen';
import BasicFacilitiesScreen from '../screens/Hotelier/Profile/AmenitiesSubscreens/BasicFacilitiesScreen';
import GeneralServicesScreen from '../screens/Hotelier/Profile/AmenitiesSubscreens/GeneralServicesScreen';
import OutdoorActivitiesScreen from '../screens/Hotelier/Profile/AmenitiesSubscreens/OutdoorActivitiesScreen';
import CommonAreaScreen from '../screens/Hotelier/Profile/AmenitiesSubscreens/CommonAreaScreen';
import FoodAndDrinkScreen from '../screens/Hotelier/Profile/AmenitiesSubscreens/FoodAndDrinkScreen';
import HealthAndWellnessScreen from '../screens/Hotelier/Profile/AmenitiesSubscreens/HealthAndWellnessScreen';
import BusinessCenterScreen from '../screens/Hotelier/Profile/AmenitiesSubscreens/BusinessCenterScreen';
import BeautyAndSpaScreen from '../screens/Hotelier/Profile/AmenitiesSubscreens/BeautyAndSpaScreen';
import OnboardingTabsScreen from '../screens/Hotelier/OnboardingTabsScreen';

export type AmenitiesStackParamList = {
  AmenitiesMain: undefined;
  Mandatory: undefined;
  BasicFacilities: undefined;
  GeneralServices: undefined;
  OutdoorActivities: undefined;
  CommonArea: undefined;
  FoodAndDrink: undefined;
  HealthAndWellness: undefined;
  BusinessCenter: undefined;
  BeautyAndSpa: undefined;
  Onboarding: undefined;
};

const Stack = createNativeStackNavigator<AmenitiesStackParamList>();

const AmenitiesStack = () => (
  <Stack.Navigator
    screenOptions={{headerShown: false, gestureEnabled: true}}
    initialRouteName="AmenitiesMain">
    <Stack.Screen name="AmenitiesMain" component={AmenitiesScreen} />
    <Stack.Screen name="Mandatory" component={MandatoryAmenitiesScreen} />
    <Stack.Screen name="BasicFacilities" component={BasicFacilitiesScreen} />
    <Stack.Screen name="GeneralServices" component={GeneralServicesScreen} />
    <Stack.Screen
      name="OutdoorActivities"
      component={OutdoorActivitiesScreen}
    />
    <Stack.Screen name="CommonArea" component={CommonAreaScreen} />
    <Stack.Screen name="FoodAndDrink" component={FoodAndDrinkScreen} />
    <Stack.Screen
      name="HealthAndWellness"
      component={HealthAndWellnessScreen}
    />
    <Stack.Screen name="BusinessCenter" component={BusinessCenterScreen} />
    <Stack.Screen name="BeautyAndSpa" component={BeautyAndSpaScreen} />
    <Stack.Screen name="Onboarding" component={OnboardingTabsScreen} />
  </Stack.Navigator>
);

export default AmenitiesStack;
