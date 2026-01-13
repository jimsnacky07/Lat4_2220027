import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UserScreen from './UserScreen';
import ChangePasswordScreen from './ChangePasswordScreen';
import FormGantiFoto from './FormGantiFoto';

export default function StackUser() {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator initialRouteName="UserScreen">
      <Stack.Screen
        name="UserScreen"
        component={UserScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ChangePasswordScreen"
        component={ChangePasswordScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="FormGantiFoto"
        component={FormGantiFoto}
        options={{
          headerShown: true,
          headerTitle: 'Ganti Foto',
        }}
      />
    </Stack.Navigator>
  );
}
