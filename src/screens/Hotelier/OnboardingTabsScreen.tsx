import React from 'react';
import {Text, TouchableOpacity, ScrollView, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {useNavigation, NavigationProp} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {RootState} from '../../store/dashboard/store';
import TileProgressBar from '../../components/Hotelier/TileProgressBar';
import CustomHeader from '../../components/Hotelier/CustomHeader';

type RootStackParamList = {
  HotelProfileStack: {
    screen: string;
    params?: any;
  };
};

type NavigationProps = NavigationProp<RootStackParamList>;

const tiles = [
  {key: 'personal', label: 'Personal Information', screen: 'PersonalInfo'},
  {key: 'property', label: 'Property Information', screen: 'HotelInfo'},
  {key: 'room', label: 'Building Rooms', screen: 'RoomInfo'},
  {key: 'connectivity', label: 'Connectivity Partners', screen: 'Connectivity'},
  {key: 'usp', label: 'Property USP', screen: 'USP'},
  {key: 'amenities', label: 'Amenities / Add Ons', screen: 'Amenities'},
  {key: 'documents', label: 'Documents', screen: 'Document'},
  {key: 'rules', label: 'Property Rules and Information', screen: 'Rules'},
];

const OnboardingTabsScreen = () => {
  const navigation = useNavigation<NavigationProps>();

  const progress = useSelector((state: RootState) => state.onboarding.progress);

  const goToForm = (section: string) => {
    try {
      if (section == 'Amenities') {
        navigation.navigate('HotelProfileStack', {
          screen: 'Amenities',
          params: {
            screen: 'AmenitiesMain',
            key: `amenities-${Date.now()}`,
          },
        });
      } else {
        navigation.navigate('HotelProfileStack', {
          screen: section,
        });
      }
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };
  const handleFinalSubmit = () => {
    try {
      navigation.navigate('HotelProfileStack', {
        screen: 'Complete',
      });
    } catch (error) {
      console.error('Final submit navigation error:', error);
    }
  };

  const allCompleted = tiles.every(tile => (progress[tile.key] ?? 0) === 100);

  return (
    <>
      <CustomHeader
        title="Onboarding"
        showLogout
        customBackScreen="Onboarding"
      />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Complete Your Hotel Profile</Text>

        {tiles.map(({key, label, screen}) => {
          const percentage = progress[key] ?? 0;
          const isComplete = percentage === 100;

          return (
            <TouchableOpacity
              key={key}
              style={styles.tile}
              onPress={() => goToForm(screen)}>
              <Text style={styles.tileText}>{label}</Text>
              {isComplete ? (
                <Icon name="check-circle" size={18} color="green" />
              ) : (
                <TileProgressBar progress={percentage} />
              )}
            </TouchableOpacity>
          );
        })}

        {allCompleted && (
          <TouchableOpacity
            style={styles.finalSubmit}
            onPress={handleFinalSubmit}>
            <Text style={styles.submitText}>Submit & Complete Onboarding</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {padding: 20, backgroundColor: '#ffeef2', flexGrow: 1},
  title: {fontSize: 20, fontWeight: 'bold', marginBottom: 20},
  tile: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  tileText: {fontSize: 16, flexShrink: 1},
  finalSubmit: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  submitText: {color: '#fff', fontWeight: 'bold', fontSize: 16},
});

export default OnboardingTabsScreen;
