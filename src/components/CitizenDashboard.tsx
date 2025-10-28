import React from 'react';
import { 
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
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
  WasteWorkerDashboard: undefined;
  Games: undefined;
  Shop: undefined;
};

type CitizenDashboardNavigationProp = StackNavigationProp<RootStackParamList, 'Dashboard'>;

const { width } = Dimensions.get('window');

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

interface CitizenDashboardProps {
  user?: User;
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
}

const CitizenDashboard = ({ user, onNavigate, onLogout }: CitizenDashboardProps) => {
  const navigation = useNavigation<CitizenDashboardNavigationProp>();

  const handleNavigation = (page: string) => {
    console.log('Navigating to:', page);
    if (onNavigate) {
      onNavigate(page);
    } else {
      try {
        navigation.navigate(page as any);
        console.log('Navigation successful to:', page);
      } catch (error) {
        console.error('Navigation error:', error);
      }
    }
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      navigation.navigate('Splash');
    }
  };

  const featureCards = [
    {
      id: 1,
      title: 'Training Modules',
      subtitle: 'Complete training modules',
      icon: 'school',
      color: '#FF6B6B',
      gradient: ['#FF6B6B', '#FF8E8E'] as const,
      onPress: () => handleNavigation('Training'),
    },
    {
      id: 2,
      title: '🎮 Educational Games',
      subtitle: 'Play and learn about waste management',
      icon: 'game-controller',
      color: '#9C27B0',
      gradient: ['#9C27B0', '#BA68C8'] as const,
      onPress: () => handleNavigation('Games'),
    },
    {
      id: 3,
      title: 'Upload Waste Photo',
      subtitle: 'Verify waste segregation',
      icon: 'camera',
      color: '#4ECDC4',
      gradient: ['#4ECDC4', '#7EDDD6'] as const,
      onPress: () => handleNavigation('Upload'),
    },
    {
      id: 4,
      title: '🏆 Leaderboard',
      subtitle: 'Track rewards and ranking',
      icon: 'trophy',
      color: '#45B7D1',
      gradient: ['#45B7D1', '#6BC5D8'] as const,
      onPress: () => handleNavigation('Leaderboard'),
    },
    {
      id: 5,
      title: 'Report Waste Issue',
      subtitle: 'Submit illegal dumping reports',
      icon: 'location',
      color: '#96CEB4',
      gradient: ['#96CEB4', '#A8D5BA'] as const,
      onPress: () => handleNavigation('Report'),
    },
    {
      id: 6,
      title: 'Coupon Shop',
      subtitle: 'Redeem points for rewards',
      icon: 'gift',
      color: '#E91E63',
      gradient: ['#E91E63', '#F06292'] as const,
      onPress: () => handleNavigation('Shop'),
    },
    {
      id: 7,
      title: 'Shop Utilities',
      subtitle: 'Purchase compost kits & dustbins',
      icon: 'storefront',
      color: '#FECA57',
      gradient: ['#FECA57', '#FED976'] as const,
      onPress: () => handleNavigation('Shop'),
    },
  ];

  // Default user data with the requested values
  const defaultUser = {
    points: 310,
    rank: 13,
    weeklyGoal: 100,
    weeklyProgress: 75,
    trainingCompleted: true,
    ...user
  };

  const stats = [
    { label: 'Total Points', value: defaultUser.points.toString(), icon: 'star', color: '#FFD700' },
    { label: 'Current Rank', value: `#${defaultUser.rank}`, icon: 'trophy', color: '#FF6B6B' },
    { label: 'Weekly Goal', value: `${defaultUser.weeklyProgress}/${defaultUser.weeklyGoal}`, icon: 'flag', color: '#4CAF50' },
    { label: 'Training Status', value: defaultUser.trainingCompleted ? 'Completed' : 'In Progress', icon: 'checkmark-circle', color: '#2196F3' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2E7D32" />
      
      {/* Header */}
      <LinearGradient colors={['#2E7D32', '#4CAF50']} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Welcome, {user?.name || 'Citizen'} 👋</Text>
            <Text style={styles.subGreeting}>Ready to make a difference today?</Text>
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
        {/* Weekly Goal Progress */}
        <View style={styles.weeklyGoalContainer}>
          <View style={styles.weeklyGoalHeader}>
            <Text style={styles.weeklyGoalTitle}>Weekly Goal Progress</Text>
            <Text style={styles.weeklyGoalSubtitle}>{defaultUser.weeklyProgress}/{defaultUser.weeklyGoal} points</Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBarBackground}>
              <View 
                style={[
                  styles.progressBarFill, 
                  { width: `${(defaultUser.weeklyProgress / defaultUser.weeklyGoal) * 100}%` }
                ]} 
              />
            </View>
            <Text style={styles.progressPercentage}>
              {Math.round((defaultUser.weeklyProgress / defaultUser.weeklyGoal) * 100)}%
            </Text>
          </View>
        </View>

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

        {/* Recent Activity */}
        <View style={styles.activityContainer}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityCard}>
            <View style={styles.activityItem}>
              <Ionicons name="star" size={20} color="#FFD700" />
              <Text style={styles.activityText}>Earned 25 points from waste photo upload</Text>
              <Text style={styles.activityTime}>1 hour ago</Text>
            </View>
            <View style={styles.activityItem}>
              <Ionicons name="game-controller" size={20} color="#9C27B0" />
              <Text style={styles.activityText}>Completed "Waste Sorting Game" - 30 points!</Text>
              <Text style={styles.activityTime}>3 hours ago</Text>
            </View>
            <View style={styles.activityItem}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={styles.activityText}>Completed "Composting Basics" training module</Text>
              <Text style={styles.activityTime}>1 day ago</Text>
            </View>
            <View style={styles.activityItem}>
              <Ionicons name="camera" size={20} color="#2196F3" />
              <Text style={styles.activityText}>Uploaded waste photo - Correctly segregated!</Text>
              <Text style={styles.activityTime}>2 days ago</Text>
            </View>
            <View style={styles.activityItem}>
              <Ionicons name="gift" size={20} color="#E91E63" />
              <Text style={styles.activityText}>Redeemed compost kit from coupon shop</Text>
              <Text style={styles.activityTime}>3 days ago</Text>
            </View>
            <View style={styles.activityItem}>
              <Ionicons name="location" size={20} color="#FF9800" />
              <Text style={styles.activityText}>Reported illegal dumping - 20 points earned</Text>
              <Text style={styles.activityTime}>5 days ago</Text>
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
    // Grid layout will be handled by individual card styling
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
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
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  activityContainer: {
    marginBottom: 30,
  },
  activityCard: {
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
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  activityText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
  },
  activityTime: {
    fontSize: 12,
    color: '#666',
  },
});

export default CitizenDashboard;