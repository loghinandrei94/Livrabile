import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, 
        tabBarActiveTintColor: '#00B894', // Verdele BodyTalk modern
        tabBarInactiveTintColor: '#888',
        tabBarStyle: { 
          backgroundColor: '#ffffff', // Am pus alb pentru un aspect mai medical/curat
          borderTopColor: '#eee',
          height: 65,
          paddingBottom: 10
        },
      }}
    >
      {/* 1. MEDICAMENTE (Pagina principală) */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Pastile',
          tabBarIcon: ({ color }) => <FontAwesome name="medkit" size={24} color={color} />,
        }}
      />

      {/* 2. JURNAL (Fișierul jurnal.js) */}
      <Tabs.Screen
        name="jurnal"
        options={{
          title: 'Jurnal',
          tabBarIcon: ({ color }) => <FontAwesome name="book" size={24} color={color} />,
        }}
      />

      {/* 3. NUTRIȚIE (Fișierul ai_food.js) */}
      <Tabs.Screen
        name="ai_food"
        options={{
          title: 'Nutriție',
          tabBarIcon: ({ color }) => <FontAwesome name="cutlery" size={24} color={color} />,
        }}
      />

      {/* 4. STARE (Fișierul mood.js) */}
      <Tabs.Screen
        name="mood"
        options={{
          title: 'Stare',
          tabBarIcon: ({ color }) => <FontAwesome name="smile-o" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}