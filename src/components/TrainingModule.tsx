import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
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

type TrainingModuleNavigationProp = StackNavigationProp<RootStackParamList>;

interface TrainingModuleProps {
  onBack?: () => void;
  onComplete?: () => void;
}

const TrainingModule = ({ onBack, onComplete }: TrainingModuleProps) => {
  const navigation = useNavigation<TrainingModuleNavigationProp>();
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };

  const handleComplete = () => {
    if (onComplete) {
      onComplete();
    } else {
      Alert.alert('Congratulations!', 'Training completed successfully!', [
        {
          text: 'OK',
          onPress: () => handleBack(),
        },
      ]);
    }
  };

  const trainingSteps = [
    {
      id: 1,
      title: 'Introduction to Waste Segregation',
      content: 'Learn the basics of waste segregation and its importance for the environment.',
      icon: 'leaf',
      color: '#4CAF50',
    },
    {
      id: 2,
      title: 'Wet Waste Management',
      content: 'Understand how to properly handle organic waste like food scraps and garden waste.',
      icon: 'water',
      color: '#2196F3',
    },
    {
      id: 3,
      title: 'Dry Waste Management',
      content: 'Learn about recyclable materials like paper, plastic, metal, and glass.',
      icon: 'recycle',
      color: '#FF9800',
    },
    {
      id: 4,
      title: 'Hazardous Waste',
      content: 'Identify and properly dispose of hazardous materials safely.',
      icon: 'warning',
      color: '#F44336',
    },
  ];

  const handleStepComplete = (stepId: number) => {
    if (!completedSteps.includes(stepId)) {
      setCompletedSteps([...completedSteps, stepId]);
    }
  };

  const handleNext = () => {
    if (currentStep < trainingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isAllStepsCompleted = completedSteps.length === trainingSteps.length;

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#2E7D32', '#4CAF50']} style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Training Module</Text>
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            {currentStep + 1} of {trainingSteps.length}
          </Text>
        </View>
      </LinearGradient>
      
      <ScrollView style={styles.content}>
        <View style={styles.stepContainer}>
          <View style={styles.stepHeader}>
            <View style={[styles.stepIcon, { backgroundColor: trainingSteps[currentStep].color }]}>
              <Ionicons 
                name={trainingSteps[currentStep].icon as any} 
                size={30} 
                color="white" 
              />
            </View>
            <Text style={styles.stepTitle}>{trainingSteps[currentStep].title}</Text>
          </View>
          
          <Text style={styles.stepContent}>{trainingSteps[currentStep].content}</Text>
          
          <TouchableOpacity 
            style={[styles.completeButton, { backgroundColor: trainingSteps[currentStep].color }]}
            onPress={() => handleStepComplete(trainingSteps[currentStep].id)}
          >
            <Text style={styles.completeButtonText}>
              {completedSteps.includes(trainingSteps[currentStep].id) ? 'Completed ✓' : 'Mark as Complete'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.navigationButtons}>
          <TouchableOpacity 
            style={[styles.navButton, currentStep === 0 && styles.disabledButton]}
            onPress={handlePrevious}
            disabled={currentStep === 0}
          >
            <Text style={[styles.navButtonText, currentStep === 0 && styles.disabledText]}>
                    Previous
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.navButton, styles.nextButton]}
            onPress={handleNext}
          >
            <Text style={styles.navButtonText}>
              {currentStep === trainingSteps.length - 1 ? 'Finish Training' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.progressBar}>
          {trainingSteps.map((_, index) => (
            <View 
              key={index}
              style={[
                styles.progressDot,
                index <= currentStep && styles.completedDot,
                completedSteps.includes(trainingSteps[index].id) && styles.fullyCompletedDot
              ]}
            />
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
  progressContainer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  progressText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  stepContainer: {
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
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  stepIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  stepContent: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 20,
  },
  completeButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
  },
  completeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  navButton: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
    marginHorizontal: 5,
    backgroundColor: '#2E7D32',
  },
  nextButton: {
    backgroundColor: '#4CAF50',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  navButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  disabledText: {
    color: '#999',
  },
  progressBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ddd',
    marginHorizontal: 5,
  },
  completedDot: {
    backgroundColor: '#4CAF50',
  },
  fullyCompletedDot: {
    backgroundColor: '#2E7D32',
  },
});

export default TrainingModule;