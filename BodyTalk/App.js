import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';

// Importăm paginile tale din folderul screens
import LoginScreen from './screens/LoginScreen';
import PillsScreen from './screens/PillsScreen';
import StepsScreen from './screens/StepsScreen';
import FoodAIScreen from './screens/FoodAIScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Prima dată afișăm ecranul de Login
  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#121212' }, // Antet negru
          headerTintColor: '#4CAF50', // Scris verde
          tabBarStyle: { 
            backgroundColor: '#121212', // Meniu jos negru
            borderTopColor: '#333',
            height: 60,
            paddingBottom: 10
          },
          tabBarActiveTintColor: '#4CAF50', // Pictogramă activă verde
          tabBarInactiveTintColor: '#888',  // Pictogramă inactivă gri
        }}
      >
        <Tab.Screen name="Medicație" component={PillsScreen} />
        <Tab.Screen name="Pași" component={StepsScreen} />
        <Tab.Screen name="Nutriție AI" component={FoodAIScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}