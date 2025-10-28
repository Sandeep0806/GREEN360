import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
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
  Games: undefined;
  Shop: undefined;
};

type LeaderboardNavigationProp = StackNavigationProp<RootStackParamList>;

interface User {
  id: string;
  name?: string;
  mobile?: string;
  points: number;
  rank?: number;
}

interface LeaderboardUser {
  id: string;
  name: string;
  points: number;
  rank: number;
  avatar: string;
}

interface LeaderboardScreenProps {
  onBack?: () => void;
  currentUser?: User;
}

const LeaderboardScreen = ({ onBack, currentUser }: LeaderboardScreenProps) => {
  const navigation = useNavigation<LeaderboardNavigationProp>();
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await fetch('http://192.168.29.100:8001/leaderboard');
        const result = await response.json();
        if (result.success) {
          const formattedData: LeaderboardUser[] = result.leaderboard.map((user: any, index: number) => ({
            id: user.id,
            name: user.name || `User ${user.mobile}`,
            points: user.points,
            rank: index + 1,
            avatar: ['🏆', '🥈', '🥉', '🌱', '♻️', '⭐', '🌿', '🦸', '🧙', '⚔️'][index] || '👤'
          }));
          setLeaderboardData(formattedData);
        }
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
        // Fallback to mock data
        setLeaderboardData([
          { id: '1', name: 'Eco Warrior', points: 1250, rank: 1, avatar: '🏆' },
          { id: '2', name: 'Green Guardian', points: 1180, rank: 2, avatar: '🥈' },
          { id: '3', name: 'Waste Warrior', points: 1100, rank: 3, avatar: '🥉' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  const periods = [
    { id: 'weekly', name: 'Weekly' },
    { id: 'monthly', name: 'Monthly' },
    { id: 'yearly', name: 'Yearly' },
  ];

  const getCurrentUserRank = () => {
    if (!currentUser) return null;
    return {
      name: currentUser.name || 'You',
      points: currentUser.points || 0,
      rank: currentUser.rank || 15,
      avatar: '👤',
    };
  };

  const currentUserData = getCurrentUserRank();

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#2E7D32', '#4CAF50']} style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Leaderboard</Text>
        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period.id}
              style={[
                styles.periodButton,
                selectedPeriod === period.id && styles.selectedPeriod,
              ]}
              onPress={() => setSelectedPeriod(period.id)}
            >
              <Text
                style={[
                  styles.periodText,
                  selectedPeriod === period.id && styles.selectedPeriodText,
                ]}
              >
                {period.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>
      
      <ScrollView style={styles.content}>
        {/* Top 3 Podium */}
        <View style={styles.podiumContainer}>
          <View style={styles.podium}>
            {leaderboardData.slice(0, 3).map((user, index) => (
              <View key={user.id} style={[styles.podiumItem, { marginTop: index === 0 ? 0 : index === 1 ? 20 : 40 }]}>
                <Text style={styles.podiumAvatar}>{user.avatar}</Text>
                <Text style={styles.podiumName}>{user.name}</Text>
                <Text style={styles.podiumPoints}>{user.points} pts</Text>
                <View style={[styles.podiumRank, { backgroundColor: index === 0 ? '#FFD700' : index === 1 ? '#C0C0C0' : '#CD7F32' }]}>
                  <Text style={styles.podiumRankText}>{user.rank}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Leaderboard List */}
        <View style={styles.leaderboardContainer}>
          <Text style={styles.sectionTitle}>Top Performers</Text>
          {leaderboardData.map((user, index) => (
            <View key={user.id} style={styles.leaderboardItem}>
              <View style={styles.rankContainer}>
                <Text style={styles.rankNumber}>{user.rank}</Text>
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.userAvatar}>{user.avatar}</Text>
                <View style={styles.userDetails}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userPoints}>{user.points} points</Text>
                </View>
              </View>
              {user.rank <= 3 && (
                <Ionicons 
                  name={user.rank === 1 ? 'trophy' : user.rank === 2 ? 'medal' : 'ribbon'} 
                  size={24} 
                  color={user.rank === 1 ? '#FFD700' : user.rank === 2 ? '#C0C0C0' : '#CD7F32'} 
                />
              )}
            </View>
          ))}
        </View>

        {/* Current User Stats */}
        {currentUserData && (
          <View style={styles.currentUserContainer}>
            <Text style={styles.sectionTitle}>Your Performance</Text>
            <View style={styles.currentUserCard}>
              <View style={styles.currentUserInfo}>
                <Text style={styles.currentUserAvatar}>{currentUserData.avatar}</Text>
                <View style={styles.currentUserDetails}>
                  <Text style={styles.currentUserName}>{currentUserData.name}</Text>
                  <Text style={styles.currentUserPoints}>{currentUserData.points} points</Text>
                  <Text style={styles.currentUserRank}>Rank #{currentUserData.rank}</Text>
                </View>
              </View>
              <View style={styles.achievementBadges}>
                <View style={styles.badge}>
                  <Ionicons name="star" size={16} color="#FFD700" />
                  <Text style={styles.badgeText}>Active</Text>
                </View>
                <View style={styles.badge}>
                  <Ionicons name="leaf" size={16} color="#4CAF50" />
                  <Text style={styles.badgeText}>Eco</Text>
                </View>
              </View>
            </View>
          </View>
        )}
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    padding: 4,
  },
  periodButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  selectedPeriod: {
    backgroundColor: 'white',
  },
  periodText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '600',
  },
  selectedPeriodText: {
    color: '#2E7D32',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  podiumContainer: {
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
  podium: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },
  podiumItem: {
    alignItems: 'center',
    flex: 1,
  },
  podiumAvatar: {
    fontSize: 40,
    marginBottom: 10,
  },
  podiumName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 5,
  },
  podiumPoints: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
  },
  podiumRank: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  podiumRankText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  leaderboardContainer: {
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  rankContainer: {
    width: 30,
    alignItems: 'center',
  },
  rankNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 15,
  },
  userAvatar: {
    fontSize: 24,
    marginRight: 15,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  userPoints: {
    fontSize: 14,
    color: '#666',
  },
  currentUserContainer: {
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
  currentUserCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  currentUserInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  currentUserAvatar: {
    fontSize: 30,
    marginRight: 15,
  },
  currentUserDetails: {
    flex: 1,
  },
  currentUserName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  currentUserPoints: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: '600',
    marginBottom: 2,
  },
  currentUserRank: {
    fontSize: 14,
    color: '#666',
  },
  achievementBadges: {
    flexDirection: 'row',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 5,
  },
  badgeText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
});

export default LeaderboardScreen;