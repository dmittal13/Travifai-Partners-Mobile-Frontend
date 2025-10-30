import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Platform,
  SafeAreaView,
  useColorScheme,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {ArrowLeft, LogOut} from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import {Alert} from 'react-native';

interface Props {
  title?: string;
  showBack?: boolean;
  showLogout?: boolean;
  showLogo?: boolean;
  logoSource?: any;
  customBackScreen?: string;
}

const CustomHeader: React.FC<Props> = ({
  title,
  showBack = false,
  showLogout = false,
  showLogo = false,
  logoSource,
  customBackScreen,
}) => {
  const navigation = useNavigation();
  const route = useRoute();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const handleLogout = () => {
    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to log out?',
      [
        {
          text: 'No, take me back',
          style: 'cancel',
        },
        {
          text: 'Yes, log out',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              Toast.show({
                type: 'success',
                text1: 'Logged out successfully',
              });
              navigation.reset({
                index: 0,
                routes: [{name: 'Splash' as never}],
              });
            } catch (error: any) {
              Toast.show({
                type: 'error',
                text1: 'Logout failed',
                text2: error?.message || '',
              });
            }
          },
        },
      ],
      {cancelable: true},
    );
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, {backgroundColor: isDark ? '#111' : '#fff'}]}>
      <View style={styles.container}>
        {showBack ? (
          <TouchableOpacity
            style={styles.sideButton}
            onPress={() => {
              if (customBackScreen) {
                navigation.navigate(customBackScreen as never);
              } else {
                navigation.goBack();
              }
            }}>
            <ArrowLeft size={24} color={isDark ? '#fff' : '#000'} />
          </TouchableOpacity>
        ) : (
          <View style={styles.sideButton} />
        )}

        {showLogo && logoSource ? (
          <Image source={logoSource} style={styles.logo} resizeMode="contain" />
        ) : (
          <Text style={[styles.title, {color: isDark ? '#fff' : '#000'}]}>
            {title || route.name}
          </Text>
        )}

        {showLogout ? (
          <TouchableOpacity style={styles.sideButton} onPress={handleLogout}>
            <LogOut size={24} color={isDark ? '#fff' : '#000'} />
          </TouchableOpacity>
        ) : (
          <View style={styles.sideButton} />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    width: '100%',
    paddingTop: Platform.OS === 'ios' ? 0 : 8,
    zIndex: 100,
  },
  container: {
    width: '100%',
    height: 56,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 2,
  },
  sideButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  logo: {
    height: 30,
    width: 100,
  },
});

export default CustomHeader;
