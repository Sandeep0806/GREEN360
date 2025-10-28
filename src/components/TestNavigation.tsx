import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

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
  Games: undefined;
  Shop: undefined;
};

type TestNavigationProp = StackNavigationProp<RootStackParamList>;

const TestNavigation = () => {
  const navigation = useNavigation<TestNavigationProp>();

  const handleTestNavigation = () => {
    console.log('=== TEST NAVIGATION ===');
    console.log('Navigation object:', navigation);
    console.log('Navigation methods:', Object.keys(navigation));
    console.log('navigate function:', typeof navigation.navigate);
    
    // Dashboard navigation removed
    console.log('Dashboard navigation has been disabled');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Test Navigation</Text>
      <TouchableOpacity style={styles.button} onPress={handleTestNavigation}>
        <Text style={styles.buttonText}>Test Navigation (Dashboard Disabled)</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#2E7D32',
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TestNavigation;




