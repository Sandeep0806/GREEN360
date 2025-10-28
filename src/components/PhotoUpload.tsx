import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import * as ImagePicker from 'expo-image-picker';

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

type PhotoUploadNavigationProp = StackNavigationProp<RootStackParamList>;

interface PhotoUploadProps {
  onBack?: () => void;
  onPhotoVerified?: (points: number) => void;
  userId?: string;
}

const PhotoUpload = ({ onBack, onPhotoVerified, userId }: PhotoUploadProps) => {
  const navigation = useNavigation<PhotoUploadNavigationProp>();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };

  const handleTakePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'Camera permission is required to take photos.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      analyzeImage(result.assets[0]);
    }
  };

  const handleSelectFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'Media library permission is required to select photos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      analyzeImage(result.assets[0]);
    }
  };

  const analyzeImage = async (asset: any) => {
    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append('file', {
        uri: asset.uri,
        type: 'image/jpeg',
        name: 'waste.jpg',
      } as any);

      const response = await fetch('http://192.168.29.100:8001/classify-waste', {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const result = await response.json();

      setIsAnalyzing(false);

      if (result.success) {
        const points = result.points;
        const message = result.is_correct
          ? `Great job! Your waste is properly segregated as ${result.classification}. You earned ${points} points!`
          : `Your waste segregation could be improved. Classified as ${result.classification}. You earned ${points} points.`;

        // Update points on backend if userId provided
        if (userId) {
          try {
            await fetch(`http://192.168.29.100:8001/user/${userId}/points`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ points }),
            });
          } catch (error) {
            console.error('Failed to update points:', error);
          }
        }

        Alert.alert(
          'Analysis Complete!',
          message,
          [
            {
              text: 'OK',
              onPress: () => {
                if (onPhotoVerified) {
                  onPhotoVerified(points);
                }
                handleBack();
              },
            },
          ]
        );
      } else {
        Alert.alert('Analysis Failed', result.message || 'Unable to analyze the image.');
      }
    } catch (error) {
      setIsAnalyzing(false);
      Alert.alert('Error', 'Failed to connect to analysis server. Please try again.');
      console.error('Analysis error:', error);
    }
  };

  const wasteTypes = [
    { name: 'Wet Waste', icon: 'leaf', color: '#4CAF50', examples: 'Food scraps, vegetable peels' },
    { name: 'Dry Waste', icon: 'recycle', color: '#2196F3', examples: 'Paper, plastic, metal' },
    { name: 'Hazardous', icon: 'warning', color: '#F44336', examples: 'Batteries, chemicals' },
    { name: 'E-Waste', icon: 'phone-portrait', color: '#FF9800', examples: 'Electronics, cables' },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#2E7D32', '#4CAF50']} style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Upload Waste Photo</Text>
      </LinearGradient>
      
      <ScrollView style={styles.content}>
        <View style={styles.uploadSection}>
          <Text style={styles.sectionTitle}>Upload Your Waste Photo</Text>
          <Text style={styles.sectionSubtitle}>
            Take a photo of your segregated waste to earn points and get AI feedback
          </Text>
          
          <View style={styles.uploadButtons}>
            <TouchableOpacity style={styles.uploadButton} onPress={handleTakePhoto}>
              <Ionicons name="camera" size={30} color="white" />
              <Text style={styles.uploadButtonText}>Take Photo</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.uploadButton} onPress={handleSelectFromGallery}>
              <Ionicons name="images" size={30} color="white" />
              <Text style={styles.uploadButtonText}>From Gallery</Text>
            </TouchableOpacity>
          </View>
          
          {selectedImage && (
            <View style={styles.imageContainer}>
              <Image source={{ uri: selectedImage }} style={styles.selectedImage} />
              <Text style={styles.imageText}>Photo Selected</Text>
            </View>
          )}
          
          {isAnalyzing && (
            <View style={styles.analyzingContainer}>
              <Ionicons name="refresh" size={30} color="#2E7D32" />
              <Text style={styles.analyzingText}>AI is analyzing your waste...</Text>
            </View>
          )}
        </View>

        <View style={styles.wasteTypesSection}>
          <Text style={styles.sectionTitle}>Waste Categories</Text>
          {wasteTypes.map((type, index) => (
            <View key={index} style={styles.wasteTypeCard}>
              <View style={[styles.wasteTypeIcon, { backgroundColor: type.color }]}>
                <Ionicons name={type.icon as any} size={24} color="white" />
              </View>
              <View style={styles.wasteTypeInfo}>
                <Text style={styles.wasteTypeName}>{type.name}</Text>
                <Text style={styles.wasteTypeExamples}>{type.examples}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>Tips for Better Photos</Text>
          <View style={styles.tipItem}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.tipText}>Ensure good lighting</Text>
          </View>
          <View style={styles.tipItem}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.tipText}>Keep waste clearly separated</Text>
          </View>
          <View style={styles.tipItem}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.tipText}>Take photo from above</Text>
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
  uploadSection: {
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    lineHeight: 22,
  },
  uploadButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  uploadButton: {
    flex: 1,
    backgroundColor: '#2E7D32',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  uploadButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 5,
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  selectedImage: {
    width: 200,
    height: 150,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  imageText: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
  },
  analyzingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    padding: 15,
    backgroundColor: '#E8F5E8',
    borderRadius: 10,
  },
  analyzingText: {
    fontSize: 16,
    color: '#2E7D32',
    marginLeft: 10,
    fontWeight: '600',
  },
  wasteTypesSection: {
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
  wasteTypeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  wasteTypeIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  wasteTypeInfo: {
    flex: 1,
  },
  wasteTypeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  wasteTypeExamples: {
    fontSize: 14,
    color: '#666',
  },
  tipsSection: {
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
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  tipText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 10,
  },
});

export default PhotoUpload;