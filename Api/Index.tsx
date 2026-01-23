import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainApp from './App';
import Login from './LoginScreen';
import Register from './RegisterScreen';
import ScanQr from './src/ScanQrScreen';
import FormValidasiScanQR from './src/FormValidasiScanQR';

export default function Index() {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="MainApp"
          component={MainApp}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Login"
          component={Login}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="ScanQr"
          component={ScanQr}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="FormValidasiScanQR"
          component={FormValidasiScanQR}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
