import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HorizontalCenterExample = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.item}>Item 1</Text>
      <Text style={styles.item}>Item 2</Text>
      <Text style={styles.item}>Item 3</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // Centers content vertically in a column direction
    alignItems: 'center',   // Centers content horizontally in a column direction
    backgroundColor: '#f0f0f0',
  },
  item: {
    padding: 10,
    margin: 5,
    backgroundColor: 'lightblue',
  },
});

export default HorizontalCenterExample;
