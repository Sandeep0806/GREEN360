import React from 'react';
import { View, StyleSheet } from 'react-native';
import CitizenDashboard from './CitizenDashboard';

// Test component to demonstrate the enhanced CitizenDashboard
const CitizenDashboardTest = () => {
  // Sample user data matching your requirements
  const testUser = {
    id: '1',
    name: 'John Doe',
    mobile: '+1234567890',
    location: 'Green City',
    role: 'citizen',
    points: 310,
    rank: 13,
    trainingCompleted: true,
    weeklyGoal: 100,
    weeklyProgress: 75,
  };

  const handleNavigation = (page: string) => {
    console.log(`Navigating to: ${page}`);
    // In a real app, this would handle navigation
  };

  const handleLogout = () => {
    console.log('Logging out...');
    // In a real app, this would handle logout
  };

  return (
    <View style={styles.container}>
      <CitizenDashboard 
        user={testUser}
        onNavigate={handleNavigation}
        onLogout={handleLogout}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default CitizenDashboardTest;