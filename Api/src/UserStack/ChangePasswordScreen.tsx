import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, ActivityIndicator, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Input, Button, Text } from 'react-native-elements';
import { ipAddress } from '../../IpPublic';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';

export default function ChangePasswordScreen({ navigation }: { navigation: any }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [loading, setLoading] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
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
          setName(data?.user?.name || '');
          setEmail(data?.user?.email || '');
        } else {
          Alert.alert('Error', data.message || 'Failed to fetch user data');
        }
      } catch (error: any) {
        Alert.alert('Error', `An error occurred: ${error.message}`);
      }
    };

    fetchUserData();
  }, [navigation]);

  const handleUpdateUser = async () => {
    if (loading) return; // cegah double submit

    if (password !== passwordConfirmation) {
      Alert.alert('Error', 'Password dan Konfirmasi Password harus sama');
      return;
    }

    setLoading(true);

    try {
      const token = await AsyncStorage.getItem('userToken');

      const response = await fetch(`${ipAddress}/update-user`, {
        method: 'PUT',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          email,
          password,
          password_confirmation: passwordConfirmation,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Success', 'Data user berhasil diperbarui');
        navigation.goBack();
      } else {
        Alert.alert('Error', data.message || 'Failed to update user data');
      }
    } catch (error: any) {
      Alert.alert('Error', `An error occurred: ${error.message}`);
    }

    setLoading(false);
  };

  return (
    <LinearGradient colors={['#2575FC', '#2575FC']} style={styles.container}>
      <Text style={styles.title}>Update Akun</Text>

      <View style={styles.formContainer}>
        <Input
          placeholder="Name"
          value={name}
          onChangeText={setName}
          leftIcon={<Icon name="person" size={24} color="gray" />}
        />

        <Input
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          leftIcon={<Icon name="mail" size={24} color="gray" />}
          containerStyle={styles.inputContainer}
        />

        <Input
          placeholder="Password Baru"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!isPasswordVisible}
          leftIcon={<Icon name="lock-closed" size={24} color="gray" />}
          rightIcon={
            <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
              <Icon
                name={isPasswordVisible ? 'eye-off' : 'eye'}
                size={24}
                color="gray"
              />
            </TouchableOpacity>
          }
          containerStyle={styles.inputContainer}
        />

        <Input
          placeholder="Konfirmasi Password"
          value={passwordConfirmation}
          onChangeText={setPasswordConfirmation}
          secureTextEntry={!isConfirmPasswordVisible}
          leftIcon={<Icon name="lock-closed" size={24} color="gray" />}
          rightIcon={
            <TouchableOpacity onPress={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}>
              <Icon
                name={isConfirmPasswordVisible ? 'eye-off' : 'eye'}
                size={24}
                color="gray"
              />
            </TouchableOpacity>
          }
          containerStyle={styles.inputContainer}
        />

        <Button
          title={loading ? <ActivityIndicator color="white" /> : 'Update Data'}
          onPress={handleUpdateUser}
          disabled={loading}
          buttonStyle={styles.button}
          containerStyle={styles.buttonContainer}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'white',
  },
  formContainer: {
    width: '100%',
    maxWidth: 400,
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 10,
    elevation: 5,
  },
  inputContainer: {
    marginBottom: 15,
  },
  buttonContainer: {
    width: '100%',
    marginTop: 20,
  },
  button: {
    backgroundColor: '#FFA729',
    borderRadius: 5,
  },
});
