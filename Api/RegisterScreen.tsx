import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Alert } from 'react-native';
import { Input } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import { LinearGradient } from 'react-native-linear-gradient';
import { ipAddress } from './IpPublic';

const RegisterScreen = ({ navigation }: { navigation: any }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [loading, setLoading] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);

  // State untuk error
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const handleRegister = async () => {
    setLoading(true);

    setErrors({
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
    });

    if (password !== passwordConfirmation) {
      setLoading(false);
      setErrors(prev => ({
        ...prev,
        password_confirmation: 'Password confirmation does not match.',
      }));
      return;
    }

    try {
      const response = await fetch(`${ipAddress}/register`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
          password_confirmation: passwordConfirmation,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        navigation.replace('Login');
      } else {
        setLoading(false);

        if (data.errors) {
          const newErrors = { ...errors };

          if (data.errors.name) {
            newErrors.name = data.errors.name[0];
          }

          if (data.errors.email) {
            newErrors.email = data.errors.email[0];
          }

          if (data.errors.password) {
            newErrors.password = data.errors.password[0];
          }

          if (data.errors.password_confirmation) {
            newErrors.password_confirmation =
              data.errors.password_confirmation[0];
          }

          setErrors(newErrors);
        } else {
          Alert.alert(
            'Registration Failed',
            data.message || 'Something went wrong',
          );
        }
      }
    } catch (error) {
      setLoading(false);
      Alert.alert('Error', `An error occurred: ${error}`);
    }
  };

  return (
    <LinearGradient
      colors={['#2575FC', '#04A9F5']}
      style={styles.gradientBackground}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Create Account</Text>

        <Input
          placeholder="Full Name"
          placeholderTextColor="#f9f9f9c7"
          leftIcon={
            <Icon name="person" size={24} color="white" />
          }
          value={name}
          onChangeText={setName}
          inputStyle={styles.inputStyle}
          containerStyle={styles.inputContainer}
        />
        {errors.name ? (
          <Text style={styles.errorText}>{errors.name}</Text>
        ) : null}

        <Input
          placeholder="Email"
          placeholderTextColor="#f9f9f9c7"
          leftIcon={<Icon name="mail" size={24} color="white" />}
          value={email}
          onChangeText={setEmail}
          inputStyle={styles.inputStyle}
          keyboardType="email-address"
          autoCapitalize="none"
          containerStyle={styles.inputContainer}
        />
        {errors.email ? (
          <Text style={styles.errorText}>{errors.email}</Text>
        ) : null}

        <Input
          placeholder="Password"
          placeholderTextColor="#f9f9f9c7"
          leftIcon={
            <Icon name="lock-closed" size={24} color="white" />
          }
          rightIcon={
            <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
              <Icon
                name={isPasswordVisible ? 'eye-off' : 'eye'}
                size={24}
                color="white"
              />
            </TouchableOpacity>
          }
          value={password}
          onChangeText={setPassword}
          inputStyle={styles.inputStyle}
          secureTextEntry={!isPasswordVisible}
          containerStyle={styles.inputContainer}
        />
        {errors.password ? (
          <Text style={styles.errorText}>{errors.password}</Text>
        ) : null}

        <Input
          placeholder="Confirm Password"
          placeholderTextColor="#f9f9f9c7"
          leftIcon={
            <Icon name="lock-closed" size={24} color="white" />
          }
          rightIcon={
            <TouchableOpacity onPress={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}>
              <Icon
                name={isConfirmPasswordVisible ? 'eye-off' : 'eye'}
                size={24}
                color="white"
              />
            </TouchableOpacity>
          }
          value={passwordConfirmation}
          onChangeText={setPasswordConfirmation}
          inputStyle={styles.inputStyle}
          secureTextEntry={!isConfirmPasswordVisible}
          containerStyle={styles.inputContainer}
        />
        {errors.password_confirmation ? (
          <Text style={styles.errorText}>{errors.password_confirmation}</Text>
        ) : null}

        <TouchableOpacity
          style={styles.registerButton}
          onPress={handleRegister}
          disabled={loading}
        >
          <Text style={styles.textRegisterButton}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginText}>Already have an account? Login</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    marginHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 15,
  },
  inputStyle: {
    color: '#FFFFFF',
  },
  registerButton: {
    alignItems: 'center',
    backgroundColor: '#FFA729',
    borderRadius: 10,
    paddingVertical: 12,
  },
  textRegisterButton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  loginText: {
    textAlign: 'center',
    marginTop: 10,
    color: '#FFFFFF',
    fontSize: 16,
  },
  errorText: {
    color: '#FF5252',
    fontSize: 12,
    marginTop: -10,
    marginBottom: 15,
  },
});

export default RegisterScreen;
