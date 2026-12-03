import 'react-native-gesture-handler';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import ReserveScreen from './screens/ReserveScreen';
import MapScreen from './screens/MapScreen';
import FAQScreen from './screens/FAQScreen';

const Drawer = createDrawerNavigator();

function CustomDrawer(props) {
  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.drawerHeader}>
        <Text style={styles.appName}>Uno App</Text>
      </View>
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawer {...props} />}
        screenOptions={{
          drawerActiveTintColor: '#2563EB',
          drawerActiveBackgroundColor: '#DBEAFE',
          drawerItemStyle: { borderRadius: 24 },
        }}
      >
        <Drawer.Screen
          name="Home"
          component={HomeScreen}
          options={{ drawerIcon: ({ color, size }) => <Ionicons name="home-outline" color={color} size={size} /> }}
        />
        <Drawer.Screen
          name="Reserve"
          component={ReserveScreen}
          options={{ drawerIcon: ({ color, size }) => <Ionicons name="calendar-outline" color={color} size={size} /> }}
        />
        <Drawer.Screen
          name="Map"
          component={MapScreen}
          options={{ drawerIcon: ({ color, size }) => <Ionicons name="map-outline" color={color} size={size} /> }}
        />
        <Drawer.Screen
          name="FAQ"
          component={FAQScreen}
          options={{ drawerIcon: ({ color, size }) => <Ionicons name="help-circle-outline" color={color} size={size} /> }}
        />
      </Drawer.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  drawerHeader: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#E2E8F0', marginBottom: 8 },
  appName: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
});