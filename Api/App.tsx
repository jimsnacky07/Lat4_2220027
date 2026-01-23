import React, { useState, useEffect } from 'react';
import { View, Platform, ActivityIndicator } from 'react-native';
import { useLinkBuilder, useTheme } from '@react-navigation/native';
import { Text, PlatformPressable } from '@react-navigation/elements';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import StackHome from './src/HomeStack/StackHome';
import ActivityScreen from './src/ActivityScreen';
import ScanQrScreen from './src/ScanQrScreen';
import ReportScreen from './src/ReportScreen';
import StackUser from './src/UserStack/StackUser';
import Icon from 'react-native-vector-icons/Ionicons';

function MyTabBar({ state, descriptors, navigation }: { state: any, descriptors: any, navigation: any }) {
  const { colors } = useTheme();
  const { buildHref } = useLinkBuilder();

  const icons = {
    Home: 'home-outline',
    Activity: 'file-tray-stacked-outline',
    Scan: 'qr-code-outline',
    Report: 'document-outline',
    User: 'person-outline',
  };

  const activeIcons = {
    Home: 'home',
    Activity: 'file-tray-stacked',
    Scan: 'qr-code',
    Report: 'document',
    User: 'person',
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        elevation: 2,
        borderTopColor: '#FFA729',
        borderTopWidth: 5,
        // borderTopLeftRadius: 15,
        // borderTopRightRadius: 15,
        backgroundColor: '#2575FC',
      }}
    >
      {state.routes.map((route: any, index: any) => {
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

        return (
          <PlatformPressable
            key={route.key}
            href={buildHref(route.name, route.params)}
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              padding: 10,
            }}
          >
            <Icon
              name={isFocused ? (activeIcons as any)[route.name] : (icons as any)[route.name]}
              size={24}
              color={isFocused ? '#FFA729' : 'black'}
            />

            <Text
              style={{
                color: isFocused ? '#FFA729' : 'black',
                fontSize: 12,
                fontWeight: '500',
                marginTop: 4,
              }}
            >
              {label}
            </Text>
          </PlatformPressable>
        );
      })}
    </View>
  );
}

export default function App() {
  const Tab = createBottomTabNavigator();

  return (
    <Tab.Navigator tabBar={props => <MyTabBar {...props} />}>
      <Tab.Screen
        name="Home"
        component={StackHome}
        options={{
          headerShown: false,
          headerTitleStyle: { color: 'white' },
          headerStyle: { backgroundColor: '#FFA729' },
        }}
      />

      <Tab.Screen
        name="Activity"
        component={ActivityScreen}
        options={{
          headerShown: false,
          headerTitleStyle: { color: 'white' },
          headerStyle: { backgroundColor: '#FFA729' },
        }}
      />
      <Tab.Screen
        name="Scan"
        component={ScanQrScreen}
        options={{
          headerShown: false,
          headerTitleStyle: { color: 'white' },
          headerStyle: { backgroundColor: '#FFA729' },
        }}
      />
      <Tab.Screen
        name="Report"
        component={ReportScreen}
        options={{
          headerShown: false,
          headerTitleStyle: { color: 'white' },
          headerStyle: { backgroundColor: '#FFA729' },
        }}
      />
      <Tab.Screen
        name="User"
        component={StackUser}
        options={{
          headerShown: false,
          headerTitleStyle: { color: 'white' },
          headerStyle: { backgroundColor: '#FFA729' },
        }}
      />
    </Tab.Navigator>
  );
}
