import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export function AnalyticsDashboard() {
  // Mock data for analytics
  const segregationData = [
    { name: "Wet Waste", value: 45, color: "#10b981" },
    { name: "Dry Waste", value: 35, color: "#3b82f6" },
    { name: "Hazardous", value: 5, color: "#ef4444" },
    { name: "Mixed/Unsegregated", value: 15, color: "#6b7280" }
  ];

  const trainingData = [
    { category: "Citizens", completed: 245, total: 323, percentage: 76 },
    { category: "Waste Workers", completed: 18, total: 22, percentage: 82 },
    { category: "Building Managers", completed: 34, total: 45, percentage: 76 }
  ];

  const hotspotData = [
    { area: "Sector 12 Market", reports: 15, severity: "High" },
    { area: "Central Park", reports: 8, severity: "Medium" },
    { area: "Residential Block C", reports: 12, severity: "High" },
    { area: "School Area", reports: 5, severity: "Low" },
    { area: "Commercial Strip", reports: 10, severity: "Medium" }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "high": return "#ef4444";
      case "medium": return "#f59e0b";
      case "low": return "#10b981";
      default: return "#6b7280";
    }
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={['#2E7D32', '#4CAF50']} style={styles.header}>
        <Text style={styles.headerTitle}>Analytics Dashboard</Text>
        <Text style={styles.headerSubtitle}>Waste Management Insights</Text>
      </LinearGradient>

      {/* Key Metrics */}
      <View style={styles.metricsContainer}>
        <View style={styles.metricCard}>
          <Ionicons name="leaf" size={24} color="#10b981" />
          <Text style={styles.metricValue}>85%</Text>
          <Text style={styles.metricLabel}>Segregation Rate</Text>
        </View>
        
        <View style={styles.metricCard}>
          <Ionicons name="people" size={24} color="#3b82f6" />
          <Text style={styles.metricValue}>297</Text>
          <Text style={styles.metricLabel}>Active Users</Text>
        </View>
        
        <View style={styles.metricCard}>
          <Ionicons name="warning" size={24} color="#f59e0b" />
          <Text style={styles.metricValue}>31</Text>
          <Text style={styles.metricLabel}>This Week Reports</Text>
        </View>
        
        <View style={styles.metricCard}>
          <Ionicons name="trophy" size={24} color="#8b5cf6" />
          <Text style={styles.metricValue}>76%</Text>
          <Text style={styles.metricLabel}>Training Complete</Text>
        </View>
      </View>

      {/* Waste Segregation Breakdown */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Waste Segregation Breakdown</Text>
        {segregationData.map((item, index) => (
          <View key={index} style={styles.dataRow}>
            <View style={[styles.colorIndicator, { backgroundColor: item.color }]} />
            <Text style={styles.dataLabel}>{item.name}</Text>
            <Text style={styles.dataValue}>{item.value}%</Text>
          </View>
        ))}
      </View>

      {/* Training Progress */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Training Completion Status</Text>
        {trainingData.map((item, index) => (
          <View key={index} style={styles.trainingRow}>
            <Text style={styles.trainingCategory}>{item.category}</Text>
            <View style={styles.trainingStats}>
              <Text style={styles.trainingText}>
                {item.completed}/{item.total} ({item.percentage}%)
              </Text>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${item.percentage}%` }
                  ]} 
                />
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Dumping Hotspots */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Dumping Hotspots</Text>
        {hotspotData.map((hotspot, index) => (
          <View key={index} style={styles.hotspotRow}>
            <View style={styles.hotspotInfo}>
              <Ionicons name="location" size={16} color="#6b7280" />
              <View style={styles.hotspotDetails}>
                <Text style={styles.hotspotArea}>{hotspot.area}</Text>
                <Text style={styles.hotspotReports}>{hotspot.reports} reports this month</Text>
              </View>
            </View>
            <View 
              style={[
                styles.severityBadge, 
                { backgroundColor: getSeverityColor(hotspot.severity) }
              ]}
            >
              <Text style={styles.severityText}>{hotspot.severity}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Summary Stats */}
      <View style={styles.summaryContainer}>
        <View style={[styles.summaryCard, { backgroundColor: '#f0fdf4' }]}>
          <Ionicons name="flag" size={32} color="#10b981" />
          <Text style={styles.summaryLabel}>Monthly Target</Text>
          <Text style={[styles.summaryValue, { color: '#10b981' }]}>90%</Text>
          <Text style={styles.summarySubtext}>Segregation Rate</Text>
        </View>
        
        <View style={[styles.summaryCard, { backgroundColor: '#eff6ff' }]}>
          <Ionicons name="people" size={32} color="#3b82f6" />
          <Text style={styles.summaryLabel}>Engaged Citizens</Text>
          <Text style={[styles.summaryValue, { color: '#3b82f6' }]}>297</Text>
          <Text style={styles.summarySubtext}>Out of 323 total</Text>
        </View>
        
        <View style={[styles.summaryCard, { backgroundColor: '#fff7ed' }]}>
          <Ionicons name="time" size={32} color="#f59e0b" />
          <Text style={styles.summaryLabel}>Avg Response Time</Text>
          <Text style={[styles.summaryValue, { color: '#f59e0b' }]}>4.2h</Text>
          <Text style={styles.summarySubtext}>For urgent reports</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  metricsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: -20,
    marginBottom: 20,
  },
  metricCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    width: '48%',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
    marginBottom: 5,
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  sectionCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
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
  dataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  colorIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  dataLabel: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  dataValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  trainingRow: {
    marginBottom: 15,
  },
  trainingCategory: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  trainingStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  trainingText: {
    fontSize: 12,
    color: '#666',
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
    marginLeft: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10b981',
    borderRadius: 3,
  },
  hotspotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  hotspotInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  hotspotDetails: {
    marginLeft: 10,
  },
  hotspotArea: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  hotspotReports: {
    fontSize: 12,
    color: '#666',
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '600',
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  summarySubtext: {
    fontSize: 10,
    color: '#666',
  },
});

export default AnalyticsDashboard;