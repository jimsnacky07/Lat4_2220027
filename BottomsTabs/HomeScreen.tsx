import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Selamat Datang di Halaman Home!</Text>
      <Text style={styles.textSub}>Ini adalah contoh tampilan Tab Navigation.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'orange',
  },
  textSub: {
    fontSize: 14,
    color: 'gray',
    marginTop: 10,
  },
});
