import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import ULBDashboard from './ULBDashboard';
import WasteWorkerDashboard from './WasteWorkerDashboard';
import CitizenDashboard from './CitizenDashboard';

const DashboardTest = () => {
  const [currentDashboard, setCurrentDashboard] = useState<'selector' | 'ulb' | 'worker' | 'citizen'>('selector');

  const handleBack = () => {
    setCurrentDashboard('selector');
  };

  const handleLogout = () => {
    setCurrentDashboard('selector');
  };

  if (currentDashboard === 'ulb') {
    return (
      <ULBDashboard 
        onBack={handleBack}
        onLogout={handleLogout}
        userRole="ulb"
      />
    );
  }

  if (currentDashboard === 'worker') {
    return (
      <WasteWorkerDashboard 
        onBack={handleBack}
        onLogout={handleLogout}
        userRole="waste-worker"
        workerName="Rajesh Kumar"
      />
    );
  }

  if (currentDashboard === 'citizen') {
    const sampleUser = {
      id: '1',
      name: 'John Doe',
      mobile: '+91 9876543210',
      location: 'Sector 12, Chandigarh',
      role: 'citizen',
      points: 310,
      rank: 13,
      trainingCompleted: true,
      weeklyGoal: 100,
      weeklyProgress: 75,
    };

    return (
      <CitizenDashboard 
        user={sampleUser}
        onNavigate={(page) => console.log('Navigate to:', page)}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#2E7D32', '#4CAF50']} style={styles.header}>
        <Text style={styles.title}>Green360 Dashboard Demo</Text>
        <Text style={styles.subtitle}>Choose a dashboard to view</Text>
      </LinearGradient>

      <View style={styles.content}>
        <TouchableOpacity 
          style={styles.dashboardCard}
          onPress={() => setCurrentDashboard('ulb')}
        >
          <LinearGradient colors={['#2196F3', '#42A5F5']} style={styles.cardGradient}>
            <Ionicons name="business" size={40} color="white" />
            <Text style={styles.cardTitle}>ULB Dashboard</Text>
            <Text style={styles.cardSubtitle}>Urban Local Body Management</Text>
            <View style={styles.statsPreview}>
              <Text style={styles.previewText}>• Compliant: 847</Text>
              <Text style={styles.previewText}>• Non-Compliant: 152</Text>
              <Text style={styles.previewText}>• Pending Reports: 23</Text>
              <Text style={styles.previewText}>• Total Households: 1,022</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.dashboardCard}
          onPress={() => setCurrentDashboard('worker')}
        >
          <LinearGradient colors={['#FF9800', '#FFB74D']} style={styles.cardGradient}>
            <Ionicons name="construct" size={40} color="white" />
            <Text style={styles.cardTitle}>Waste Worker Dashboard</Text>
            <Text style={styles.cardSubtitle}>Field Worker Management</Text>
            <View style={styles.statsPreview}>
              <Text style={styles.previewText}>• Compliant: 847</Text>
              <Text style={styles.previewText}>• Non-Compliant: 152</Text>
              <Text style={styles.previewText}>• Pending Reports: 23</Text>
              <Text style={styles.previewText}>• Total Households: 1,022</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.dashboardCard}
          onPress={() => setCurrentDashboard('citizen')}
        >
          <LinearGradient colors={['#4CAF50', '#66BB6A']} style={styles.cardGradient}>
            <Ionicons name="person" size={40} color="white" />
            <Text style={styles.cardTitle}>Citizen Dashboard</Text>
            <Text style={styles.cardSubtitle}>Citizen Engagement Portal</Text>
            <View style={styles.statsPreview}>
              <Text style={styles.previewText}>• Total Points: 310</Text>
              <Text style={styles.previewText}>• Current Rank: #13</Text>
              <Text style={styles.previewText}>• Weekly Goal: 75/100</Text>
              <Text style={styles.previewText}>• Training: Completed</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  dashboardCard: {
    marginBottom: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  cardGradient: {
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 15,
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 15,
  },
  statsPreview: {
    alignSelf: 'stretch',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 15,
  },
  previewText: {
    fontSize: 14,
    color: 'white',
    marginBottom: 4,
    fontWeight: '500',
  },
});

export default DashboardTest;