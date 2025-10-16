import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import PlacesListScreen from '../screens/PlacesListScreen';
import PlaceDetailsScreen from '../screens/PlaceDetailsScreen';
import { COLORS } from '../constants';

const Stack = createStackNavigator<RootStackParamList>();

const PlacesStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary,
        },
        headerTintColor: COLORS.surface,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="PlacesList" 
        component={PlacesListScreen} 
        options={{ 
          title: 'Nearby Places',
        }}
      />
      <Stack.Screen 
        name="PlaceDetails" 
        component={PlaceDetailsScreen} 
        options={{ 
          title: 'Place Details',
          headerBackTitle: 'Back',
        }}
      />
    </Stack.Navigator>
  );
};

export default PlacesStack;
