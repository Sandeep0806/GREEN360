import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const AdminDashboard = () => {
  const analyticsData = {
    totalUsers: 1250,
    compliantHouseholds: 980,
    nonCompliantHouseholds: 270,
    totalReports: 45,
    resolvedReports: 38,
    trainingCompleted: 850,
    segregationPercentage: 78,
  };

  const recentReports = [
    {
      id: 1,
      type: 'Illegal Dumping',
      location: 'Green Street, Block A',
      status: 'pending',
      timestamp: '2 hours ago',
    },
    {
      id: 2,
      type: 'Mixed Waste',
      location: 'Eco Lane, Building 5',
      status: 'verified',
      timestamp: '4 hours ago',
    },
    {
      id: 3,
      type: 'Hazardous Waste',
      location: 'Clean Avenue, Plot 12',
      status: 'resolved',
      timestamp: '1 day ago',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#FF9800';
      case 'verified': return '#2196F3';
      case 'resolved': return '#4CAF50';
      default: return '#666';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return 'time';
      case 'verified': return 'checkmark-circle';
      case 'resolved': return 'checkmark-done';
      default: return 'help-circle';
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#2E7D32', '#4CAF50']} style={styles.header}>
        <Text style={styles.headerTitle}>Admin Dashboard</Text>
        <Text style={styles.headerSubtitle}>Waste Management Overview</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Key Metrics */}
        <View style={styles.metricsContainer}>
          <View style={styles.metricCard}>
            <Ionicons name="people" size={24} color="#2E7D32" />
            <Text style={styles.metricValue}>{analyticsData.totalUsers}</Text>
            <Text style={styles.metricLabel}>Total Users</Text>
          </View>
          
          <View style={styles.metricCard}>
            <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
            <Text style={styles.metricValue}>{analyticsData.compliantHouseholds}</Text>
            <Text style={styles.metricLabel}>Compliant</Text>
          </View>
          
          <View style={styles.metricCard}>
            <Ionicons name="warning" size={24} color="#FF9800" />
            <Text style={styles.metricValue}>{analyticsData.nonCompliantHouseholds}</Text>
            <Text style={styles.metricLabel}>Non-Compliant</Text>
          </View>
        </View>

        {/* Segregation Progress */}
        <View style={styles.progressContainer}>
          <Text style={styles.sectionTitle}>Waste Segregation Progress</Text>
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>Overall Segregation Rate</Text>
              <Text style={styles.progressPercentage}>{analyticsData.segregationPercentage}%</Text>
            </View>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${analyticsData.segregationPercentage}%` }
                ]} 
              />
            </View>
            <Text style={styles.progressSubtitle}>
              {analyticsData.compliantHouseholds} out of {analyticsData.totalUsers} households
            </Text>
          </View>
        </View>

        {/* Training Statistics */}
        <View style={styles.trainingContainer}>
          <Text style={styles.sectionTitle}>Training Statistics</Text>
          <View style={styles.trainingCard}>
            <View style={styles.trainingItem}>
              <Ionicons name="school" size={20} color="#2196F3" />
              <Text style={styles.trainingText}>
                {analyticsData.trainingCompleted} users completed training
              </Text>
            </View>
            <View style={styles.trainingItem}>
              <Ionicons name="ribbon" size={20} color="#FFD700" />
              <Text style={styles.trainingText}>
                {Math.round((analyticsData.trainingCompleted / analyticsData.totalUsers) * 100)}% completion rate
              </Text>
            </View>
          </View>
        </View>

        {/* Recent Reports */}
        <View style={styles.reportsContainer}>
          <View style={styles.reportsHeader}>
            <Text style={styles.sectionTitle}>Recent Reports</Text>
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View All</Text>
              <Ionicons name="chevron-forward" size={16} color="#2E7D32" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.reportsList}>
            {recentReports.map((report) => (
              <View key={report.id} style={styles.reportItem}>
                <View style={styles.reportIcon}>
                  <Ionicons 
                    name={getStatusIcon(report.status)} 
                    size={20} 
                    color={getStatusColor(report.status)} 
                  />
                </View>
                
                <View style={styles.reportInfo}>
                  <Text style={styles.reportType}>{report.type}</Text>
                  <Text style={styles.reportLocation}>{report.location}</Text>
                  <Text style={styles.reportTime}>{report.timestamp}</Text>
                </View>
                
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(report.status) }]}>
                  <Text style={styles.statusText}>{report.status.toUpperCase()}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="map" size={24} color="#2E7D32" />
              <Text style={styles.actionText}>View Map</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="analytics" size={24} color="#2E7D32" />
              <Text style={styles.actionText}>Analytics</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="notifications" size={24} color="#2E7D32" />
              <Text style={styles.actionText}>Send Alert</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="document-text" size={24} color="#2E7D32" />
              <Text style={styles.actionText}>Generate Report</Text>
            </TouchableOpacity>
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 20,
  },
  metricCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    width: (width - 60) / 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 10,
    marginBottom: 5,
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  progressContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  progressCard: {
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
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  progressPercentage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  progressSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  trainingContainer: {
    marginBottom: 20,
  },
  trainingCard: {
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
  trainingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  trainingText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 15,
  },
  reportsContainer: {
    marginBottom: 20,
  },
  reportsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: '600',
    marginRight: 5,
  },
  reportsList: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  reportItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  reportIcon: {
    width: 40,
    alignItems: 'center',
  },
  reportInfo: {
    flex: 1,
    marginLeft: 15,
  },
  reportType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  reportLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  reportTime: {
    fontSize: 12,
    color: '#999',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    color: 'white',
  },
  actionsContainer: {
    marginBottom: 30,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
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
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2E7D32',
    marginTop: 10,
  },
});

export default AdminDashboard;
