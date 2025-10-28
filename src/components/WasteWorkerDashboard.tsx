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

interface WasteWorkerDashboardProps {
  onBack?: () => void;
  onLogout?: () => void;
  userRole?: string;
  workerName?: string;
  user?: User;
  onNavigate?: (page: string) => void;
}

const WasteWorkerDashboard = ({ onBack, onLogout, userRole, workerName, user, onNavigate }: WasteWorkerDashboardProps) => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [selectedTab, setSelectedTab] = useState('overview');

  const handleNavigation = (page: string) => {
    console.log('Worker Navigating to:', page);
    if (onNavigate) {
      onNavigate(page);
    } else {
      try {
        navigation.navigate(page as any);
        console.log('Worker Navigation successful to:', page);
      } catch (error) {
        console.error('Worker Navigation error:', error);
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

  // Default user data for Waste Worker
  const defaultUser = {
    points: 420,
    rank: 15,
    weeklyGoal: 120,
    weeklyProgress: 95,
    trainingCompleted: true,
    ...user
  };

  const featureCards = [
    {
      id: 1,
      title: 'Route Map',
      subtitle: 'Interactive route map',
      icon: 'map',
      color: '#4CAF50',
      gradient: ['#4CAF50', '#66BB6A'] as const,
      onPress: () => handleNavigateToMap(),
    },
    {
      id: 2,
      title: 'Reports',
      subtitle: 'Report route issues',
      icon: 'document-text',
      color: '#2196F3',
      gradient: ['#2196F3', '#42A5F5'] as const,
      onPress: () => handleNavigation('Report'),
    },
    {
      id: 3,
      title: 'Analytics',
      subtitle: 'View route performance',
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

  const todaysTasks = [
    { id: 1, type: 'Collection Route', location: 'Ward 12 - Sector A', status: 'In Progress', priority: 'High', time: '09:00 AM' },
    { id: 2, type: 'Bin Maintenance', location: 'Central Park Area', status: 'Pending', priority: 'Medium', time: '11:30 AM' },
    { id: 3, type: 'Complaint Resolution', location: 'Residential Block C', status: 'Assigned', priority: 'High', time: '02:00 PM' },
  ];

  const tabs = [
    { id: 'overview', name: 'Overview', icon: 'grid' },
    { id: 'tasks', name: 'Tasks', icon: 'list' },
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
            <Text style={styles.greeting}>Welcome, {user?.name || workerName || 'Worker'} 👋</Text>
            <Text style={styles.subGreeting}>Ready for today's collection route?</Text>
            <View style={styles.headerStats}>
              <View style={styles.headerStatItem}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={styles.headerStatText}>{defaultUser.points} Points</Text>
              </View>
              <View style={styles.headerStatItem}>
                <Ionicons name="trophy" size={16} color="#FFD700" />
                <Text style={styles.headerStatText}>Rank #{defaultUser.rank}</Text>
              </View>
            </View>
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

        {/* Today's Tasks */}
        <View style={styles.tasksContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Tasks</Text>
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          {todaysTasks.map((task) => (
            <View key={task.id} style={styles.taskCard}>
              <View style={styles.taskHeader}>
                <Text style={styles.taskType}>{task.type}</Text>
                <View style={styles.taskTime}>
                  <Ionicons name="time" size={14} color="#666" />
                  <Text style={styles.taskTimeText}>{task.time}</Text>
                </View>
              </View>
              <Text style={styles.taskLocation}>{task.location}</Text>
              <View style={styles.taskFooter}>
                <View style={[
                  styles.priorityBadge,
                  { backgroundColor: task.priority === 'High' ? '#F44336' : task.priority === 'Medium' ? '#FF9800' : '#4CAF50' }
                ]}>
                  <Text style={styles.priorityText}>{task.priority}</Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: task.status === 'In Progress' ? '#2196F3' : task.status === 'Pending' ? '#FF9800' : '#4CAF50' }
                ]}>
                  <Text style={styles.statusText}>{task.status}</Text>
                </View>
                <TouchableOpacity style={styles.viewButton}>
                  <Text style={styles.viewButtonText}>Start Task</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard} onPress={handleNavigateToMap}>
              <Ionicons name="map" size={30} color="#4CAF50" />
              <Text style={styles.actionText}>Ward Map Overview</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <Ionicons name="document-text" size={30} color="#2196F3" />
              <Text style={styles.actionText}>Community Reports</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard} onPress={handleNavigateToAnalytics}>
              <Ionicons name="analytics" size={30} color="#FF9800" />
              <Text style={styles.actionText}>Analysis</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <Ionicons name="camera" size={30} color="#9C27B0" />
              <Text style={styles.actionText}>Photo Upload</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Compliance Statistics */}
        <View style={styles.complianceContainer}>
          <Text style={styles.sectionTitle}>Compliance Overview</Text>
          <View style={styles.complianceGrid}>
            <View style={styles.complianceCard}>
              <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
              <Text style={styles.complianceValue}>847</Text>
              <Text style={styles.complianceLabel}>Compliant</Text>
            </View>
            <View style={styles.complianceCard}>
              <Ionicons name="close-circle" size={24} color="#F44336" />
              <Text style={styles.complianceValue}>152</Text>
              <Text style={styles.complianceLabel}>Non-Compliant</Text>
            </View>
            <View style={styles.complianceCard}>
              <Ionicons name="time" size={24} color="#FF9800" />
              <Text style={styles.complianceValue}>23</Text>
              <Text style={styles.complianceLabel}>Pending Reports</Text>
            </View>
            <View style={styles.complianceCard}>
              <Ionicons name="home" size={24} color="#2196F3" />
              <Text style={styles.complianceValue}>1,022</Text>
              <Text style={styles.complianceLabel}>Total Households</Text>
            </View>
          </View>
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
  tasksContainer: {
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
  taskCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  taskType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  taskTime: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskTimeText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  taskLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    color: 'white',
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
    textAlign: 'center',
  },
  complianceContainer: {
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
  complianceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  complianceCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    width: '48%',
    marginBottom: 10,
  },
  complianceValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
    marginBottom: 4,
  },
  complianceLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});

export default WasteWorkerDashboard;