import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';

const OnboardingCompleteScreen = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../../assets/Images/check.png')}
        style={styles.icon}
        resizeMode="contain"
      />
      <Text style={styles.title}>Congratulations!</Text>
      <Text style={styles.subtitle}>
        Your property has been registered and under approval. Property will be
        approved and live in next working 48 hours.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdebed',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  icon: {
    width: 80,
    height: 80,
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default OnboardingCompleteScreen;
