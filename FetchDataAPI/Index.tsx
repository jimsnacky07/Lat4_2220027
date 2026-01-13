import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useLinkBuilder } from '@react-navigation/native';
import {
  createBottomTabNavigator,
  BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PlatformPressable } from '@react-navigation/elements';

// --- Import halaman-halaman ---
import AlbumScreen from './AlbumScreen';
import ArtikelScreen from './ArtikelScreen';
import Data from './Informasi/Data';
import FormAddInformasi from './Informasi/FormAddInformasi';
import ProfileScreen from './Contact/ContactScreen';
import FormTambahProfile from './Contact/FormAddContact';
import FrmEditInformasi from './Informasi/FormEditInformasi';
import FrmEditProfile from './Contact/FormEditContact';
import ProfilScreen from './ProfilScreen';

// ============================
// Custom Tab Bar
// ============================
function MyTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { buildHref } = useLinkBuilder();

  const icons: Record<string, string> = {
    Artikel: 'newspaper-outline',
    Album: 'images-outline',
    Informasi: 'list-outline',
    Contact: 'call-outline',
    Profile: 'person-outline',
  };

  const activeIcons: Record<string, string> = {
    Artikel: 'newspaper',
    Album: 'images',
    Informasi: 'list',
    Contact: 'call',
    Profile: 'person-outline',
  };

  return (
    <View style={styles.tabContainer}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? (options.tabBarLabel as string)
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
            key={`tab-${index}`}
            href={buildHref(route.name, route.params)}
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tabButton}
          >
            <Ionicons
              name={
                isFocused
                  ? activeIcons[route.name]
                  : icons[route.name] || 'ellipse-outline'
              }
              size={24}
              color={isFocused ? '#570606' : '#808080'}
            />
            <Text
              style={{
                color: isFocused ? '#570606' : '#808080',
                fontSize: 12,
                marginTop: 2,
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

// ============================
// Stack Navigator untuk Informasi
// ============================
export type InformasiStackParamList = {
  InformasiList: undefined;
  FormAddInformasi: undefined;
  FormEditInformasi: undefined;
};

const Stack = createNativeStackNavigator<InformasiStackParamList>();
const Tab = createBottomTabNavigator();

function InformasiStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="InformasiList"
        component={Data}
        options={{
          headerShown: true,
          title: 'Informasi',
          headerStyle: { backgroundColor: '#570606' },
          headerTintColor: '#fff',
        }}
      />
      <Stack.Screen
        name="FormAddInformasi"
        component={FormAddInformasi}
        options={{
          headerShown: true,
          title: 'Tambah Informasi',
          headerStyle: { backgroundColor: '#570606' },
          headerTintColor: '#fff',
        }}
      />
      <Stack.Screen
        name="FormEditInformasi"
        component={FrmEditInformasi}
        options={{
          headerTitle: 'Edit Informasi',
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: '#2596be',
          },
          headerTintColor: 'white',
        }}
      />
    </Stack.Navigator>
  );
}

// ============================
// Stack Navigator untuk Contact
// ============================
export type ContactStackParamList = {
  ContactList: undefined;
  FormAddContact: undefined;
  FormEditProfile: undefined;
};

const ContactStack = createNativeStackNavigator<ContactStackParamList>();

function ContactStackScreen() {
  return (
    <ContactStack.Navigator>
      <ContactStack.Screen
        name="ContactList"
        component={ProfileScreen}
        options={{
          headerShown: true,
          title: 'Contact',
          headerStyle: { backgroundColor: '#570606' },
          headerTintColor: '#fff',
        }}
      />
      <ContactStack.Screen
        name="FormAddContact"
        component={FormTambahProfile}
        options={{
          headerShown: true,
          title: 'Tambah Contact',
          headerStyle: { backgroundColor: '#570606' },
          headerTintColor: '#fff',
        }}
      />
      <ContactStack.Screen
        name="FormEditProfile"
        component={FrmEditProfile}
        options={{
          headerTitle: 'Edit Profile',
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: '#2596be',
          },
          headerTintColor: 'white',
        }}
      />
    </ContactStack.Navigator>
  );
}
export type ProfilStackParamList = {
  ProfileList: undefined;
  FormAddProfile: undefined;
  FormEditProfile: undefined;
};

const ProfileStack = createNativeStackNavigator<ProfilStackParamList>();

function ProfilStackScreen() {
  return (
    <ProfileStack.Navigator>
      <ProfileStack.Screen
        name="ProfileList"
        component={ProfilScreen}
        options={{
          headerShown: true,
          title: 'Profile',
          headerStyle: { backgroundColor: '#570606' },
          headerTintColor: '#fff',
        }}
      />
    </ProfileStack.Navigator>
  );
}

// ============================
// Root Navigation
// ============================
export default function Index() {
  return (
    <Tab.Navigator tabBar={props => <MyTabBar {...props} />}>
      <Tab.Screen
        name="Artikel"
        component={ArtikelScreen}
        options={{
          headerShown: true,
          headerTitle: 'Artikel',
          headerTitleStyle: { color: 'white' },
          headerStyle: { backgroundColor: '#570606' },
        }}
      />
      <Tab.Screen
        name="Album"
        component={AlbumScreen}
        options={{
          headerShown: true,
          headerTitle: 'Album',
          headerTitleStyle: { color: 'white' },
          headerStyle: { backgroundColor: '#570606' },
        }}
      />
      <Tab.Screen
        name="Informasi"
        component={InformasiStack}
        options={{
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Contact"
        component={ContactStackScreen} // 🔹 ganti dari ProfileScreen
        options={{
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfilStackScreen}
        options={{
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
}

// ============================
// Styling
// ============================
const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
});
