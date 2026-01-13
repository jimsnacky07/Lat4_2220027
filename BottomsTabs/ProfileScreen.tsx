import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../assets/images/profile.png')} 
        style={styles.profileImage}
      />
      <Text style={styles.text}>Ini adalah Halaman Profile!</Text>
      <Text style={styles.textSub}>
        Kamu bisa menambahkan data profil di sini.
      </Text>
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
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: 'orange',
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
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});
