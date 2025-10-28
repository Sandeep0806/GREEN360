import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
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

type ReportWasteNavigationProp = StackNavigationProp<RootStackParamList>;

interface ReportWasteProps {
  onBack?: () => void;
  onReportSubmitted?: () => void;
}

const ReportWaste = ({ onBack, onReportSubmitted }: ReportWasteProps) => {
  const navigation = useNavigation<ReportWasteNavigationProp>();
  const [reportData, setReportData] = useState({
    type: '',
    description: '',
    location: '',
    severity: 'medium',
  });

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };

  const handleSubmit = () => {
    if (!reportData.type || !reportData.description || !reportData.location) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    Alert.alert(
      'Report Submitted!',
      'Your waste report has been submitted successfully. You earned 20 points!',
      [
        {
          text: 'OK',
          onPress: () => {
            if (onReportSubmitted) {
              onReportSubmitted();
            } else {
              handleBack();
            }
          },
        },
      ]
    );
  };

  const wasteTypes = [
    { id: 'illegal_dumping', name: 'Illegal Dumping', icon: 'warning', color: '#F44336' },
    { id: 'overflowing_bins', name: 'Overflowing Bins', icon: 'trash', color: '#FF9800' },
    { id: 'mixed_waste', name: 'Mixed Waste', icon: 'refresh', color: '#2196F3' },
    { id: 'hazardous_waste', name: 'Hazardous Waste', icon: 'skull', color: '#9C27B0' },
    { id: 'other', name: 'Other', icon: 'ellipsis-horizontal', color: '#666' },
  ];

  const severityLevels = [
    { id: 'low', name: 'Low', color: '#4CAF50' },
    { id: 'medium', name: 'Medium', color: '#FF9800' },
    { id: 'high', name: 'High', color: '#F44336' },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#2E7D32', '#4CAF50']} style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Report Waste Issue</Text>
      </LinearGradient>
      
      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What type of waste issue?</Text>
          <View style={styles.optionsContainer}>
            {wasteTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.optionCard,
                  reportData.type === type.id && styles.selectedOption,
                ]}
                onPress={() => setReportData({ ...reportData, type: type.id })}
              >
                <View style={[styles.optionIcon, { backgroundColor: type.color }]}>
                  <Ionicons name={type.icon as any} size={24} color="white" />
                </View>
                <Text style={styles.optionText}>{type.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Severity Level</Text>
          <View style={styles.severityContainer}>
            {severityLevels.map((level) => (
              <TouchableOpacity
                key={level.id}
                style={[
                  styles.severityButton,
                  { backgroundColor: level.color },
                  reportData.severity === level.id && styles.selectedSeverity,
                ]}
                onPress={() => setReportData({ ...reportData, severity: level.id })}
              >
                <Text style={styles.severityText}>{level.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter location or address"
            value={reportData.location}
            onChangeText={(text) => setReportData({ ...reportData, location: text })}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Describe the waste issue in detail"
            value={reportData.description}
            onChangeText={(text) => setReportData({ ...reportData, description: text })}
            multiline
            numberOfLines={4}
          />
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit Report</Text>
        </TouchableOpacity>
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
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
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
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  optionCard: {
    width: '48%',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedOption: {
    borderColor: '#2E7D32',
    backgroundColor: '#E8F5E8',
  },
  optionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  severityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  severityButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  selectedSeverity: {
    borderWidth: 3,
    borderColor: '#2E7D32',
  },
  severityText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: 'white',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default ReportWaste;