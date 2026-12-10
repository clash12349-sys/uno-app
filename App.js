
import 'react-native-gesture-handler';

import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import { NavigationContainer } from '@react-navigation/native';

import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';

import { Ionicons } from '@expo/vector-icons';

// Import screens
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import ReserveScreen from './screens/ReserveScreen';
import MapScreen from './screens/MapScreen';
import FAQScreen from './screens/FAQScreen';

const Drawer = createDrawerNavigator();

export default function App() {
  const [screen, setScreen] = useState('Welcome');

  // LOGIN SCREEN
  if (screen === 'Login') {
    return (
      <>
        <StatusBar style="dark" />
        <LoginScreen
          onBack={() => setScreen('Welcome')}
          onLoginSuccess={() => setScreen('Home')}
        />
      </>
    );
  }

  // DRAWER NAVIGATION
  if (screen === 'Home') {
    return (
      <NavigationContainer>
        <StatusBar style="auto" />

        <Drawer.Navigator
          initialRouteName="Home"
          drawerContent={(props) => (
            <CustomDrawer {...props} />
          )}
          screenOptions={{
            drawerActiveTintColor: '#2563EB',
            drawerActiveBackgroundColor: '#DBEAFE',
            drawerItemStyle: {
              borderRadius: 24,
            },
            headerStyle: {
              backgroundColor: '#FFFFFF',
            },
            headerTintColor: '#0F172A',
          }}
        >

          {/* HOME SCREEN */}
          <Drawer.Screen name="Home">
            {({ navigation }) => (
              <HomeScreen
                onPrevious={() => setScreen('Login')}
                onViewMap={() => navigation.navigate('Map')}
                onReserve={() => navigation.navigate('Reserve')}
                onFAQ={() => navigation.navigate('FAQ')}
              />
            )}
          </Drawer.Screen>

          {/* RESERVATION SCREEN */}
          <Drawer.Screen name="Reserve">
            {({ navigation }) => (
              <ReserveScreen
                onPrevious={() => navigation.navigate('Home')}
              />
            )}
          </Drawer.Screen>

          {/* MAP SCREEN */}
          <Drawer.Screen name="Map">
            {({ navigation }) => (
              <MapScreen
                onPrevious={() => navigation.navigate('Home')}
              />
            )}
          </Drawer.Screen>

          {/* FAQ SCREEN */}
          <Drawer.Screen name="FAQ">
            {({ navigation }) => (
              <FAQScreen
                onPrevious={() => navigation.navigate('Home')}
              />
            )}
          </Drawer.Screen>

        </Drawer.Navigator>
      </NavigationContainer>
    );
  }

  // WELCOME SCREEN
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <Text style={styles.icon}>📚</Text>

      <Text style={styles.title}>
        UNO 2nd Floor Study Rooms
      </Text>

      <Text style={styles.subtitle}>
        Earl K. Long Library
      </Text>

      <Text style={styles.description}>
        Welcome to the 2nd Floor Study Rooms!
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => setScreen('Login')}
      >
        <Text style={styles.buttonText}>
          Get Started
        </Text>
      </Pressable>
    </View>
  );
}

// CUSTOM DRAWER
function CustomDrawer(props) {
  return (
    <DrawerContentScrollView {...props}>

      <View style={styles.drawerHeader}>
        <Text style={styles.appName}>
          Uno App
        </Text>
      </View>

      <DrawerItemList {...props} />

    </DrawerContentScrollView>
  );
}

// STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  icon: {
    fontSize: 65,
    marginBottom: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 17,
    color: '#64748B',
    marginBottom: 25,
  },

  description: {
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 15,
    paddingHorizontal: 45,
    borderRadius: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },

  drawerHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    marginBottom: 8,
  },

  appName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
});
