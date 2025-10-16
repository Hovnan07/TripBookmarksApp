import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { TabParamList } from '../types';
import { COLORS } from '../constants';

import PlacesStack from './PlacesStack';
import BookmarksScreen from '../screens/BookmarksScreen';
import BluetoothScreen from '../screens/BluetoothScreen';
    
const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;
          
          switch (route.name) {
            case 'Places':
              iconName = 'place';
              break;
            case 'Bookmarks':
              iconName = 'bookmark';
              break;
            case 'Bluetooth':
              iconName = 'bluetooth';
              break;
            default:
              iconName = 'help';
          }
          
          return (
            <Icon 
              name={iconName} 
              size={size} 
              color={color} 
            />
          );
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.text.secondary,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: '#e0e0e0',
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerStyle: {
          backgroundColor: COLORS.primary,
        },
        headerTintColor: COLORS.surface,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Places" 
        component={PlacesStack} 
        options={{ 
          headerShown: false,
          title: 'Places'
        }} 
      />
      <Tab.Screen 
        name="Bookmarks" 
        component={BookmarksScreen} 
        options={{
          title: 'Bookmarks'
        }}
      />
      <Tab.Screen 
        name="Bluetooth" 
        component={BluetoothScreen} 
        options={{ 
          title: 'Bluetooth Devices'
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
