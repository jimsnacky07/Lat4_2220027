import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer, useTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { PlatformPressable } from '@react-navigation/elements';
import Ionicons from '@react-native-vector-icons/ionicons';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import EvilIcons from '@react-native-vector-icons/evil-icons';

import HomeScreen from './HomeScreen';
import ProfileScreen from './ProfileScreen';

const Tab = createBottomTabNavigator();

function MyTabBar({ state, descriptors, navigation }) {
  const { colors } = useTheme();

  return (
    <View style={{ flexDirection: 'row', backgroundColor: '#f8f8f8' }}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        // Menentukan ikon berdasarkan nama tab
        let iconComponent;
        if (route.name === 'Home') {
          iconComponent = (
            <Ionicons
              name={isFocused ? 'home' : 'home-outline'}
              size={22}
              color={isFocused ? colors.primary : colors.text}
            />
          );
        } else if (route.name === 'Profile') {
          iconComponent = (
            <FontAwesome6
              name={isFocused ? 'user' : 'user'}
              size={22}
              color={isFocused ? colors.primary : colors.text}
            />
          );
        } else {
          iconComponent = (
            <EvilIcons
              name="question"
              size={22}
              color={isFocused ? colors.primary : colors.text}
            />
          );
        }

        return (
          <PlatformPressable
            key={route.key}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              padding: 10,
            }}
          >
            {iconComponent}
            <Text style={{ color: isFocused ? colors.primary : colors.text }}>
              {label}
            </Text>
          </PlatformPressable>
        );
      })}
    </View>
  );
}

export default function Index() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: 'orange' },
          headerTintColor: 'white',
          headerTitleAlign: 'center',
        }}
        tabBar={props => <MyTabBar {...props} />}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerTitle: 'My Home' }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ headerTitle: 'My Profile' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
