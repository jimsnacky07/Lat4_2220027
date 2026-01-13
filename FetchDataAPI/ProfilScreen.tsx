// src/screens/ProfileScreen.tsx
import React, { ReactNode } from 'react';
import { StyleSheet, View, Text, Image, ScrollView } from 'react-native';
import { Card, Button } from 'react-native-elements';

interface CustomCardProps {
  children: ReactNode;
  containerStyle?: object;
}

export default function ProfileScreen() {
  const profile = {
    name: 'Yudha Bima Sakti',
    nim: '2220027',
    prodi: 'Sistem Komputer',
    angkatan: '2022',
    bio: 'Mahasiswa STMIK-AMIK Jayanusa jurusan Sistem Komputer. Sedang belajar membuat aplikasi React Native CLI.',
    avatar: require('../assets/images/blackhole.jpg'), // ✅ path benar
  };

  return (
    <ScrollView style={styles.container}>
      <Card containerStyle={styles.card}>
        <View style={styles.header}>
          <Image source={profile.avatar} style={styles.avatar} />
          <View style={styles.info}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.sub}>{profile.nim}</Text>
            <Text style={styles.sub}>
              {profile.prodi} • Angkatan {profile.angkatan}
            </Text>
          </View>
        </View>

        <Card.Divider />
        <Text style={styles.bio}>{profile.bio}</Text>

        <Button
          title="Hubungi"
          buttonStyle={styles.button}
          containerStyle={{ marginTop: 12 }}
        />
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f7f7' },
  card: { borderRadius: 12, borderWidth: 0, margin: 12, padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 90, height: 90, borderRadius: 12, marginRight: 12 },
  info: { flex: 1 },
  name: { fontSize: 18, fontWeight: '700' },
  sub: { fontSize: 14, color: '#666', marginTop: 4 },
  bio: { marginTop: 8, fontSize: 14, color: '#333', lineHeight: 20 },
  button: { backgroundColor: '#2596be', borderRadius: 10 },
});
