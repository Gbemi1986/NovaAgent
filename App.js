// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from './screens/LoginScreen';
import PasswordResetScreen from './screens/PasswordResetScreen';
import AgentDashboardScreen from './screens/AgentDashboardScreen';
import RegisterClientScreen from './screens/RegisterClientScreen';
import ClientsListScreen from './screens/ClientsListScreen';
import ClientDetailsScreen from './screens/ClientDetailsScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="PasswordReset" component={PasswordResetScreen} />
        <Stack.Screen name="AgentDashboard" component={AgentDashboardScreen} />
        <Stack.Screen name="RegisterClient" component={RegisterClientScreen} />
        <Stack.Screen name="ClientsList" component={ClientsListScreen} />
        <Stack.Screen name="ClientDetails" component={ClientDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
