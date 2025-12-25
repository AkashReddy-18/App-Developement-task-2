import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function RootLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#2196F3', headerShown: false }}>
      <Tabs.Screen name="index" options={{ 
        title: 'Home',
        tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
      }} />
      <Tabs.Screen name="search" options={{ 
        title: 'Search',
        headerShown: true,
        tabBarIcon: ({ color }) => <Ionicons name="search" size={24} color={color} />,
      }} />
      <Tabs.Screen name="saved" options={{ 
        title: 'Saved',
        headerShown: true,
        tabBarIcon: ({ color }) => <Ionicons name="bookmark" size={24} color={color} />,
      }} />
      {/* Hide the Detail and Profile screens from the bottom bar */}
      <Tabs.Screen name="details" options={{ href: null }} />
      <Tabs.Screen name="profile" options={{ href: null }} />
    </Tabs>
  );
}