import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from './src/components/SplashScreen';
import LoginRegister from './src/components/LoginRegister';
import TestNavigation from './src/components/TestNavigation';
import CitizenDashboard from './src/components/CitizenDashboard';
import TrainingModule from './src/components/TrainingModule';
import PhotoUpload from './src/components/PhotoUpload';
import ReportWaste from './src/components/ReportWaste';
import LeaderboardScreen from './src/components/LeaderboardScreen';
import ULBDashboard from './src/components/ULBDashboard';
import WasteWorkerDashboard from './src/components/WasteWorkerDashboard';
import DashboardTest from './src/components/DashboardTest';
import GamesModule from './src/components/GamesModule';
import CouponsShop from './src/components/CouponsShop';
import ProfileScreen from './src/components/ProfileScreen';

type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  Dashboard: undefined;
  Training: undefined;
  Upload: undefined;
  Report: undefined;
  Leaderboard: undefined;
  ULBDashboard: undefined;
  WasteWorkerDashboard: undefined;
  DashboardTest: undefined;
  Games: undefined;
  Shop: undefined;
  Profile: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <View style={styles.container}>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Login" component={LoginRegister} />
          <Stack.Screen name="Register" component={LoginRegister} />
          <Stack.Screen name="Dashboard" component={CitizenDashboard} />
          <Stack.Screen name="Training" component={TrainingModule} />
          <Stack.Screen name="Upload" component={PhotoUpload} />
          <Stack.Screen name="Report" component={ReportWaste} />
          <Stack.Screen name="Leaderboard" component={LeaderboardScreen} />
          <Stack.Screen name="ULBDashboard" component={ULBDashboard} />
          <Stack.Screen name="WasteWorkerDashboard" component={WasteWorkerDashboard} />
          <Stack.Screen name="DashboardTest" component={DashboardTest} />
          <Stack.Screen name="Games" component={GamesModule} />
          <Stack.Screen name="Shop" component={CouponsShop} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
        </Stack.Navigator>
        <StatusBar style="auto" />
      </View>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});