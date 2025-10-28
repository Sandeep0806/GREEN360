import React from 'react';
import {
  View,
  Text,
  StyleSheet,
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
};

type SplashScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Splash'>;

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
  onGetStarted?: () => void;
}

const SplashScreen = ({ onGetStarted }: SplashScreenProps) => {
  const navigation = useNavigation<SplashScreenNavigationProp>();

  const handleGetStarted = () => {
    console.log('Get Started clicked!');
    if (onGetStarted) {
      onGetStarted();
    } else {
      console.log('Navigating to Login...');
      navigation.navigate('Login');
    }
  };

  return (
    <LinearGradient
      colors={['#2E7D32', '#4CAF50', '#81C784']}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#2E7D32" />
      
      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Ionicons name="leaf" size={80} color="white" />
        </View>
        
        {/* App Name */}
        <Text style={styles.appName}>Green360</Text>
        
        {/* Tagline */}
        <Text style={styles.tagline}>Waste Management for All</Text>
        
        {/* Description */}
        <Text style={styles.description}>
          Join the green revolution! Learn, segregate, and earn rewards for sustainable waste management.
        </Text>
        
        {/* Get Started Button */}
        <TouchableOpacity style={styles.getStartedButton} onPress={handleGetStarted}>
          <Text style={styles.getStartedText}>Get Started</Text>
          <Ionicons name="arrow-forward" size={20} color="white" style={styles.arrowIcon} />
        </TouchableOpacity>
      </View>
      
      {/* Bottom decoration */}
      <View style={styles.bottomDecoration}>
        <Ionicons name="refresh" size={24} color="rgba(255,255,255,0.3)" />
        <Ionicons name="leaf" size={20} color="rgba(255,255,255,0.3)" />
        <Ionicons name="globe" size={24} color="rgba(255,255,255,0.3)" />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 30,
    textAlign: 'center',
    fontWeight: '500',
  },
  description: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 50,
  },
  getStartedButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  getStartedText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 10,
  },
  arrowIcon: {
    marginLeft: 5,
  },
  bottomDecoration: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: width,
    paddingBottom: 50,
    paddingHorizontal: 40,
  },
});

export default SplashScreen;