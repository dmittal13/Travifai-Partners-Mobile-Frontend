import React from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {CommonActions, useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {AmenitiesStackParamList} from '../../../navigation/AmenitiesStack';
import CustomHeader from '../../../components/Hotelier/CustomHeader';
import {useAppSelector} from '../../../store/hooks';
import {submitAmenities} from '../../../api/hotelOnboardingApi';
import {useDispatch} from 'react-redux';
import {setProgress} from '../../../store/dashboard/onboardingSlice';

const categories: {
  label: string;
  screen: keyof AmenitiesStackParamList;
  key: keyof ReturnType<typeof useAppSelector>['amenities'];
}[] = [
  {label: 'Mandatory', screen: 'Mandatory', key: 'MANDATORY'},
  {label: 'Basic Facilities', screen: 'BasicFacilities', key: 'BASIC'},
  {label: 'General Services', screen: 'GeneralServices', key: 'SERVICES'},
  {
    label: 'Outdoor Activities and Sports',
    screen: 'OutdoorActivities',
    key: 'OUTDOOR',
  },
  {label: 'Common Area', screen: 'CommonArea', key: 'COMMON_AREAS'},
  {label: 'Food and Drink', screen: 'FoodAndDrink', key: 'FOOD_DRINK'},
  {label: 'Health and wellness', screen: 'HealthAndWellness', key: 'HEALTH'},
  {
    label: 'Business Center and Conferences',
    screen: 'BusinessCenter',
    key: 'BUSINESS',
  },
  {label: 'Beauty and Spa', screen: 'BeautyAndSpa', key: 'BEAUTY_SPA'},
];

type NavigationProp = NativeStackNavigationProp<AmenitiesStackParamList>;

const AmenitiesScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const amenities = useAppSelector(state => state.amenities);
  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await submitAmenities(amenities);
      const percentage = 100;
      dispatch(
        setProgress({
          section: 'amenities',
          value: percentage,
        }),
      );
      Alert.alert('Success', 'Amenities submitted successfully.');
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {
              name: 'Onboarding',
            },
          ],
        }),
      );
    } catch (error: any) {
      Alert.alert(
        'Submission Failed',
        error?.response?.data?.message ||
          error.message ||
          'Something went wrong',
      );
    } finally {
      setLoading(false);
    }
  };

  const getCount = (categoryKey: keyof typeof amenities): number =>
    amenities[categoryKey]
      ? Object.values(amenities[categoryKey]).filter(Boolean).length
      : 0;

  return (
    <>
      <CustomHeader title="Amenities" showBack customBackScreen="Onboarding" />

      <ScrollView contentContainerStyle={styles.container}>
        {categories.map(({label, screen, key}) => (
          <TouchableOpacity
            key={screen}
            style={styles.button}
            onPress={() => navigation.navigate(screen)}>
            <Text style={styles.buttonText}>
              {label} ({getCount(key)})
            </Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={styles.submit}
          onPress={handleSubmit}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <Text style={styles.submitText}>Submit your Amenities</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </>
  );
};

export default AmenitiesScreen;

const styles = StyleSheet.create({
  container: {padding: 20, backgroundColor: '#FDEBED'},
  button: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  buttonText: {fontSize: 16, fontWeight: 'bold', color: '#000'},
  submit: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    alignItems: 'center',
  },
  submitText: {fontSize: 18, fontWeight: 'bold'},
});
