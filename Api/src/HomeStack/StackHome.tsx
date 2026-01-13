import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePage from './HomeScreen';
import MasukUangPage from './MasukUangPage';
import DetailKasUangMasuk from './DetailKasUangMasuk';
import FormTambahUangMasuk from './FormTambahUangMasuk';
import FormEditKasUangMasuk from './FormEditKasUangMasuk';
import KeluarUangPage from './KeluarUangPage';
import DetailKasUangKeluar from './DetailKasUangKeluar';
import FormTambahUangKeluar from './FormTambahUangKeluar';
import FormEditKasUangKeluar from './FormEditKasUangKeluar';
import FormKirimUang from './FormKirimUang';
import FormMintaUang from './FormMintaUang';

// Placeholder screens untuk fitur yang belum dibuat
function MintaUangScreen() {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>Minta Uang</Text>
      <Text style={styles.placeholderSubtext}>Fitur dalam pengembangan</Text>
    </View>
  );
}

function KirimUangScreen() {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>Kirim Uang</Text>
      <Text style={styles.placeholderSubtext}>Fitur dalam pengembangan</Text>
    </View>
  );
}

function KeluarUangScreen() {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>Keluar Uang</Text>
      <Text style={styles.placeholderSubtext}>Fitur dalam pengembangan</Text>
    </View>
  );
}

function LaporanScreen() {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>Laporan</Text>
      <Text style={styles.placeholderSubtext}>Fitur dalam pengembangan</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  placeholderText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  placeholderSubtext: {
    fontSize: 14,
    color: '#888',
    marginTop: 10,
  },
});

export default function StackHome() {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator initialRouteName="HomePage">
      <Stack.Screen
        name="HomePage"
        component={HomePage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="MasukUang"
        component={MasukUangPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DetailUangMasuk"
        component={DetailKasUangMasuk}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="TambahUangMasuk"
        component={FormTambahUangMasuk}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EditUangMasuk"
        component={FormEditKasUangMasuk}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="MintaUang"
        component={FormMintaUang}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="KeluarUang"
        component={KeluarUangPage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DetailUangKeluar"
        component={DetailKasUangKeluar}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="TambahUangKeluar"
        component={FormTambahUangKeluar}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EditUangKeluar"
        component={FormEditKasUangKeluar}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Laporan"
        component={LaporanScreen}
        options={{ headerShown: true, headerTitle: 'Laporan' }}
      />
      <Stack.Screen
        name="KirimUang"
        component={FormKirimUang}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
