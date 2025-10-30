// src/components/Form/InputCard.tsx
import React from 'react';
import {TextInput, View, StyleSheet} from 'react-native';

const InputCard = ({icon, ...props}) => (
  <View style={styles.card}>
    {icon && <View style={styles.icon}>{icon}</View>}
    <TextInput style={styles.input} {...props} />
  </View>
);

export default InputCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
  },
  icon: {marginRight: 10},
  input: {flex: 1, fontSize: 16},
});
