import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import mobileAds from 'react-native-google-mobile-ads';

import HomeScreen from './src/screens/HomeScreen';
import IncomeScreen from './src/screens/IncomeScreen';
import ExpenseScreen from './src/screens/ExpenseScreen';
import ReportScreen from './src/screens/ReportScreen';
import { initDatabase } from './src/utils/database';

const Tab = createBottomTabNavigator();

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Initialize database and AdMob
    Promise.all([
      initDatabase(),
      mobileAds().initialize(),
    ]).then(() => setIsReady(true));
  }, []);

  if (!isReady) return null;

  return (
    <>
      <StatusBar style="light" backgroundColor="#059669" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#059669',
            tabBarInactiveTintColor: '#9CA3AF',
            tabBarStyle: {
              backgroundColor: '#FFFFFF',
              borderTopWidth: 1,
              borderTopColor: '#E5E7EB',
              height: 60,
              paddingBottom: 8,
              paddingTop: 8,
            },
            headerStyle: {
              backgroundColor: '#059669',
            },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {
              fontWeight: '600',
            },
          }}
        >
          <Tab.Screen
            name="Beranda"
            component={HomeScreen}
            options={{
              tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
            }}
          />
          <Tab.Screen
            name="Pemasukan"
            component={IncomeScreen}
            options={{
              tabBarIcon: ({ color, size }) => <TrendingUp color={color} size={size} />,
            }}
          />
          <Tab.Screen
            name="Pengeluaran"
            component={ExpenseScreen}
            options={{
              tabBarIcon: ({ color, size }) => <TrendingDown color={color} size={size} />,
            }}
          />
          <Tab.Screen
            name="Laporan"
            component={ReportScreen}
            options={{
              tabBarIcon: ({ color, size }) => <BarChart3 color={color} size={size} />,
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}
