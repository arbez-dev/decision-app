import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { HomeScreen } from '../features/home/screens/HomeScreen';
import DecisionScreen from '../screens/DecisionScreen';
import ProfileScreen from '../screens/ProfileScreen';

type BottomTabParamList = {
  Home: undefined;
  Decisions: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#111111',
        tabBarInactiveTintColor: '#4f4f4f',
        tabBarStyle: {
          backgroundColor: '#8D8D8D',
          borderTopWidth: 0,
          height: 80,
          paddingTop: 8,
          paddingBottom: 8,
        },
        tabBarIcon: ({ color, focused }) => {
          const iconSize = focused ? 24 : 22;

          if (route.name === 'Home') {
            return <Ionicons name={focused ? 'home' : 'home-outline'} size={iconSize} color={color} />;
          }

          if (route.name === 'Decisions') {
            return <Ionicons name={focused ? 'list' : 'list-outline'} size={iconSize} color={color} />;
          }

          return <Ionicons name={focused ? 'person' : 'person-outline'} size={iconSize} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Decisions" component={DecisionScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
