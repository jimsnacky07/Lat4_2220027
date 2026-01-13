// src/screens/UserScreen.tsx
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Avatar, FAB } from 'react-native-elements';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ipAddress, IpSaja } from '../../IpPublic';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

const UserScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // =====================================
  // FETCH USER PROFILE (BENAR)
  // =====================================
  const fetchUserProfile = useCallback(async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem('userToken');
      if (!token) {
        navigation.replace('Login');
        return;
      }

      const response = await fetch(`${ipAddress}/data-pengguna`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data?.user);
      } else {
        Alert.alert('Error', data.message || 'Failed to fetch user data');
        navigation.replace('Login');
      }
    } catch (error: any) {
      Alert.alert('Error', `An error occurred: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, [navigation]);

  // =====================================
  // useFocusEffect DIPANGGIL BENAR
  // =====================================
  useFocusEffect(
    useCallback(() => {
      fetchUserProfile();
    }, [fetchUserProfile]),
  );

  // =====================================
  // LOGOUT
  // =====================================
  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Apakah Anda yakin ingin keluar?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Keluar',
          onPress: async () => {
            const token = await AsyncStorage.getItem('userToken');

            if (token) {
              try {
                const response = await fetch(`${ipAddress}/logout`, {
                  method: 'POST',
                  headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                  },
                });

                const data = await response.json();

                if (response.ok) {
                  await AsyncStorage.removeItem('userToken');
                  navigation.replace('Login' as never);
                } else {
                  Alert.alert('Error', data.message || 'Logout failed');
                }
              } catch (error) {
                Alert.alert('Error', `An error occurred: ${error}`);
              }
            } else {
              navigation.replace('Login' as never);
            }
          },
        },
      ],
      { cancelable: false },
    );
  };

  // LOADING SCREEN
  if (loading) {
    return (
      <LinearGradient
        colors={['#2575FC', '#2575FC']}
        style={styles.loadingContainer}
      >
        <Text style={styles.loadingText}>Loading...</Text>
        <ActivityIndicator size="large" color="white" />
      </LinearGradient>
    );
  }

  // MAIN UI
  return (
    <LinearGradient colors={['#2575FC', '#2575FC']} style={styles.container}>
      <View style={styles.profileHeader}>
        <TouchableOpacity onPress={() => navigation.navigate('FormGantiFoto')}>
          <Avatar
            rounded
            size="xlarge"
            source={
              user?.photo2220027
                ? { uri: IpSaja + user.photo2220027 }
                : require('../../assets/img/logo.png')
            }
            containerStyle={styles.avatar}
          />
        </TouchableOpacity>

        <Text style={styles.username}>{user?.name || '-'}</Text>
        <Text style={styles.email}>{user?.email || '-'}</Text>

        <TouchableOpacity onPress={handleLogout}>
          <View style={styles.logoutButton}>
            <Icon name="log-out-outline" size={20} color="white" />
            <Text style={styles.logoutText}>Keluar Aplikasi</Text>
          </View>
        </TouchableOpacity>
      </View>

      <FAB
        color="#FFA729"
        icon={<Icon name="pencil" size={20} color="white" />}
        onPress={() => navigation.navigate('ChangePasswordScreen' as never)}
        placement="right"
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 20,
  },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  profileHeader: { alignItems: 'center', marginBottom: 30, marginTop: 50 },
  avatar: {
    marginBottom: 20,
    borderWidth: 4,
    borderColor: '#ffffff',
    elevation: 8,
  },
  username: { fontSize: 28, fontWeight: 'bold', color: 'white' },
  email: { fontSize: 16, color: '#ffffff', marginBottom: 30 },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFA729',
    padding: 10,
    borderRadius: 10,
  },
  logoutText: {
    color: 'white',
    marginLeft: 10,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default UserScreen;
