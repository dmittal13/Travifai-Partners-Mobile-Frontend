import {StyleSheet, Text, View} from 'react-native';
import React from 'react';

const SettingsTab = () => {
  return (
    <View style={styles.screenBackground}>
      <Text>SettingsTab</Text>
    </View>
  );
};

export default SettingsTab;

const styles = StyleSheet.create({
  screenBackground: {
    backgroundColor: '#000',
    height: '100%',
  },
});
