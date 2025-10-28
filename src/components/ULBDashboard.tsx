import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ViewStyle, TextStyle, Dimensions, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, NavigationProp } from '@react-navigation/native';

const { width } = Dimensions.get('window');

// Navigation types
type RootStackParamList = {
  Splash: undefined;
  Analytics: undefined;
  MapView: undefined;
  WasteWorkerDashboard: undefined;
  Training: undefined;
  Upload: undefined;
  Report: undefined;
  Leaderboard: undefined;
  Games: undefined;
  Shop: undefined;
};

interface User {
  id: string;
  name: string;
  mobile: string;
  location: string;
  role: string;
  points: number;
  rank: number;
  trainingCompleted: boolean;
  weeklyGoal?: number;
  weeklyProgress?: number;
}

interface ULBDashboardProps {
  onBack?: () => void;
  onLogout?: () => void;
  userRole?: string;
  user?: User;
  onNavigate?: (page: string) => void;
}

const ULBDashboard = ({ onBack, onLogout, userRole, user, onNavigate }: ULBDashboardProps) => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [selectedTab, setSelectedTab] = useState('overview');

  const handleNavigation = (page: string) => {
    console.log('ULB Navigating to:', page);
    if (onNavigate) {
      onNavigate(page);
    } else {
      try {
        navigation.navigate(page as any);
        console.log('ULB Navigation successful to:', page);
      } catch (error) {
        console.error('ULB Navigation error:', error);
      }
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      navigation.navigate('Splash');
    }
  };

  const handleNavigateToAnalytics = () => {
    navigation.navigate('Analytics');
  };

  const handleNavigateToMap = () => {
    navigation.navigate('MapView');
  };

  // Default user data for ULB Officer
  const defaultUser = {
    points: 520,
    rank: 8,
    weeklyGoal: 150,
    weeklyProgress: 125,
    trainingCompleted: true,
    ...user
  };

  const featureCards = [
    {
      id: 1,
      title: 'Ward Map',
      subtitle: 'Interactive ward overview',
      icon: 'map',
      color: '#4CAF50',
      gradient: ['#4CAF50', '#66BB6A'] as const,
      onPress: () => handleNavigateToMap(),
    },
    {
      id: 2,
      title: 'Reports',
      subtitle: 'View and manage reports',
      icon: 'document-text',
      color: '#2196F3',
      gradient: ['#2196F3', '#42A5F5'] as const,
      onPress: () => handleNavigation('Report'),
    },
    {
      id: 3,
      title: 'Analytics',
      subtitle: 'View detailed analytics',
      icon: 'analytics',
      color: '#FF9800',
      gradient: ['#FF9800', '#FFB74D'] as const,
      onPress: () => handleNavigateToAnalytics(),
    },
  ];

  const stats = [
    { label: 'Compliant', value: '847', icon: 'checkmark-circle', color: '#4CAF50' },
    { label: 'Non-Compliant', value: '152', icon: 'close-circle', color: '#F44336' },
    { label: 'Pending Reports', value: '23', icon: 'time', color: '#FF9800' },
    { label: 'Total Households', value: '1,022', icon: 'home', color: '#2196F3' },
  ];

  const recentReports = [
    { id: 1, type: 'Illegal Dumping', location: 'Sector 12 Market', status: 'Resolved', priority: 'High' },
    { id: 2, type: 'Overflowing Bins', location: 'Central Park', status: 'In Progress', priority: 'Medium' },
    { id: 3, type: 'Mixed Waste', location: 'Residential Block C', status: 'Pending', priority: 'Low' },
  ];

  const tabs = [
    { id: 'overview', name: 'Overview', icon: 'grid' },
    { id: 'reports', name: 'Reports', icon: 'document' },
    { id: 'analytics', name: 'Analytics', icon: 'bar-chart' },
    { id: 'map', name: 'Map', icon: 'map' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2E7D32" />
      
      {/* Enhanced Header */}
      <LinearGradient colors={['#2E7D32', '#4CAF50']} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Welcome, {user?.name || 'ULB Officer'} 👋</Text>
            <Text style={styles.subGreeting}>Ward Compliance Dashboard</Text>
          </View>
          <TouchableOpacity style={styles.profileButton} onPress={handleLogout}>
            <Ionicons name="log-out" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Ionicons name={stat.icon as any} size={24} color={stat.color} />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Feature Cards */}
        <View style={styles.featuresContainer}>
          <Text style={styles.sectionTitle}>Available Features</Text>
          <View style={styles.featureGrid}>
            {featureCards.map((card) => (
              <TouchableOpacity
                key={card.id}
                style={styles.featureCard}
                onPress={card.onPress}
              >
                <LinearGradient
                  colors={card.gradient}
                  style={styles.cardGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.cardContent}>
                    <View style={styles.cardIconContainer}>
                      <Ionicons name={card.icon as any} size={30} color="white" />
                    </View>
                    <View style={styles.cardTextContainer}>
                      <Text style={styles.cardTitle}>{card.title}</Text>
                      <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color="white" />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Reports */}
        <View style={styles.reportsContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Reports</Text>
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          {recentReports.map((report) => (
            <View key={report.id} style={styles.reportCard}>
              <View style={styles.reportHeader}>
                <Text style={styles.reportType}>{report.type}</Text>
                <View style={[
                  styles.priorityBadge,
                  { backgroundColor: report.priority === 'High' ? '#F44336' : report.priority === 'Medium' ? '#FF9800' : '#4CAF50' }
                ]}>
                  <Text style={styles.priorityText}>{report.priority}</Text>
                </View>
              </View>
              <Text style={styles.reportLocation}>{report.location}</Text>
              <View style={styles.reportFooter}>
                <Text style={styles.reportStatus}>{report.status}</Text>
                <TouchableOpacity style={styles.viewButton}>
                  <Text style={styles.viewButtonText}>View Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subGreeting: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 10,
  },
  headerStats: {
    flexDirection: 'row',
    gap: 15,
  },
  headerStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  headerStatText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 5,
  },
  profileButton: {
    padding: 5,
    marginTop: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  weeklyGoalContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginTop: -30,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  weeklyGoalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  weeklyGoalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  weeklyGoalSubtitle: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: '600',
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBarBackground: {
    flex: 1,
    height: 10,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
    marginRight: 10,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 5,
  },
  progressPercentage: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
    minWidth: 40,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 5,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: '#E8F5E8',
  },
  tabText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 5,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#2E7D32',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    width: (width - 60) / 2,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  featuresContainer: {
    marginBottom: 30,
  },
  featureGrid: {
    marginTop: 15,
  },
  featureCard: {
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardGradient: {
    padding: 20,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardIconContainer: {
    marginRight: 15,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  reportsContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  viewAllButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  viewAllText: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '600',
  },
  reportCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reportType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '600',
  },
  reportLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  reportFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reportStatus: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '600',
  },
  viewButton: {
    backgroundColor: '#2E7D32',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  viewButtonText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '600',
  },
  actionsContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    width: '48%',
    marginBottom: 15,
  },
  actionText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    marginTop: 8,
  },
  activityContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activityCard: {
    marginTop: 15,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  activityText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
    marginRight: 8,
  },
  activityTime: {
    fontSize: 12,
    color: '#666',
    minWidth: 80,
    textAlign: 'right',
  },
});

export default ULBDashboard;
