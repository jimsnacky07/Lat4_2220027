import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ipAddress } from '../../IpPublic';
import { useFocusEffect } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function HomeScreen({ navigation }: { navigation: any }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [jumlahSaldo, setJumlahSaldo] = useState<number>(0);

  const formatRupiah = (angka: number) => {
    if (!angka) return 'Rp 0';
    return 'Rp. ' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  // === AUTORISASI: cek token & ambil data user ===
  const fetchSaldoUser = async () => {
    const token = await AsyncStorage.getItem('userToken');
    try {
      const response = await fetch(`${ipAddress}/get-saldo`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      const res = await response.json();
      if (response.ok) {
        let data = res.data;
        setJumlahSaldo(data.jumlahsaldo_2220027);
      }
    } catch (error) {
      Alert.alert('Error', `An error occurred: ${error}`);
    } finally {
      // setLoading(false);
    }
  };

  const fetchUserProfile = async () => {
    const token = await AsyncStorage.getItem('userToken');

    if (!token) {
      navigation.replace('Login');
      return;
    }

    try {
      const response = await fetch(`${ipAddress}/data-pengguna`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
      } else {
        Alert.alert('Error', data.message || 'Failed to fetch user data');
        navigation.replace('Login');
      }
    } catch (error: any) {
      Alert.alert('Error', `An error occurred: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchUserProfile();
      fetchSaldoUser();
    }, []),
  );

  // tampilan loading saat cek token / ambil user
  if (loading) {
    return (
      <LinearGradient
        colors={['#1E88E5', '#04A9F5']}
        style={styles.loadingContainer}
      >
        <Text style={styles.loadingText}>Loading...</Text>
      </LinearGradient>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* HEADER SALDO */}
      <LinearGradient
        colors={['#1E88E5', '#04A9F5']}
        style={styles.headerSaldo}
      >
        <View style={styles.headerContainer}>
          <View>
            <Text style={styles.saldoText}>Saldo</Text>
            <Text style={styles.saldoAmount}>{formatRupiah(jumlahSaldo)}</Text>
          </View>

          <Image
            source={require('../../assets/img/logo.png')}
            style={styles.logo}
          />
        </View>

        {/* BUTTON MINTA & KIRIM */}
        <View style={styles.buttonContainer}>
          <View style={{ marginLeft: 20 }}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate('MintaUang')}
            >
              <Icon name="cash-outline" size={20} color="white" />
            </TouchableOpacity>
            <Text style={styles.buttonText}>Minta</Text>
          </View>

          <View style={{ marginLeft: 20 }}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate('KirimUang')}
            >
              <Ionicons name="send-outline" size={20} color="white" />
            </TouchableOpacity>
            <Text style={styles.buttonText}>Kirim</Text>
          </View>
        </View>
      </LinearGradient>

      {/* MENU MASUK / KELUAR / LAPORAN */}
      <LinearGradient
        colors={['#efeef0', '#ffffff']}
        style={styles.menuContainer}
      >
        <Text style={styles.menuTextHeader}>Pilih Menu</Text>

        <View style={styles.menuContent}>
          <TouchableOpacity onPress={() => navigation.navigate('MasukUang')}>
            <Image
              source={require('../../assets/img/uangmasuk.png')}
              style={styles.menuIcon}
            />
            <Text style={styles.menuText}>Masuk</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('KeluarUang')}>
            <Image
              source={require('../../assets/img/uangkeluar.png')}
              style={styles.menuIcon}
            />
            <Text style={styles.menuText}>Keluar</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Laporan')}>
            <Image
              source={require('../../assets/img/report.png')}
              style={styles.menuIcon}
            />
            <Text style={styles.menuText}>Laporan</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2575FC',
  },
  headerSaldo: {
    marginVertical: 20,
    marginHorizontal: 20,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  saldoText: {
    color: 'white',
    fontSize: 18,
  },
  saldoAmount: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  logo: {
    width: 60,
    height: 60,
    elevation: 3,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 30,
    backgroundColor: '#FFA726',
    padding: 10,
    borderRadius: 50,
  },
  buttonText: {
    color: 'white',
    marginTop: 3,
    fontSize: 13,
    fontWeight: '600',
  },
  menuContainer: {
    marginVertical: 20,
    marginHorizontal: 20,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  menuTextHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 10,
  },
  menuContent: {
    flexDirection: 'row',
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  menuIcon: {
    width: 50,
    height: 50,
    marginBottom: 3,
  },
  menuText: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 13,
    color: '#333',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
