import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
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
  ULBDashboard: undefined;
  WasteWorkerDashboard: undefined;
};

type LoginRegisterNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

type UserRole = "citizen" | "waste-worker" | "ulb-officer";

interface LoginRegisterProps {
  onLogin?: (userRole: UserRole, userData: any) => void;
}

const LoginRegister = ({ onLogin }: LoginRegisterProps) => {
  const navigation = useNavigation<LoginRegisterNavigationProp>();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    location: "",
    role: "citizen" as UserRole
  });

  const handleSubmit = async () => {
    try {
      const endpoint = isLogin ? '/login' : '/register';
      const payload = {
        mobile: formData.mobile,
        role: formData.role,
        ...(isLogin ? {} : { name: formData.name, location: formData.location })
      };

      const response = await fetch(`http://192.168.29.100:8001${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        const userData = result.user;

        if (onLogin) {
          onLogin(formData.role, userData);
        } else {
          // Navigate to appropriate dashboard based on user role
          let targetRoute = 'Dashboard'; // Default to citizen dashboard

          if (formData.role === 'ulb-officer') {
            targetRoute = 'ULBDashboard';
          } else if (formData.role === 'waste-worker') {
            targetRoute = 'WasteWorkerDashboard';
          }

          navigation.navigate(targetRoute as any);
        }
      } else {
        Alert.alert('Error', result.detail || 'Authentication failed');
      }
    } catch (error) {
      console.error('Auth error:', error);
      Alert.alert('Error', 'Failed to connect to server. Please try again.');
    }
  };

  const roleIcons = {
    citizen: 'person',
    "waste-worker": 'people',
    "ulb-officer": 'shield'
  };

  const roleLabels = {
    citizen: "Citizen",
    "waste-worker": "Waste Worker",
    "ulb-officer": "ULB Officer/Green Champion"
  };

  const roles = Object.entries(roleLabels) as [UserRole, string][];

  const renderRoleSelector = () => (
    <View style={styles.roleContainer}>
      <Text style={styles.label}>Login as</Text>
      <View style={styles.roleButtons}>
        {roles.map(([key, label]) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.roleButton,
              formData.role === key && styles.selectedRoleButton,
            ]}
            onPress={() => setFormData({...formData, role: key})}
          >
            <Ionicons
              name={roleIcons[key] as any}
              size={20}
              color={formData.role === key ? '#2E7D32' : '#666'}
            />
            <Text
              style={[
                styles.roleButtonText,
                formData.role === key && styles.selectedRoleButtonText,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderLoginForm = () => (
    <View style={styles.formContainer}>
      <View style={styles.inputContainer}>
        <Ionicons name="call" size={20} color="#666" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Mobile Number"
          value={formData.mobile}
          onChangeText={(text) => setFormData({...formData, mobile: text})}
          keyboardType="phone-pad"
          maxLength={10}
        />
      </View>

      {renderRoleSelector()}

      <TouchableOpacity 
        style={styles.submitButton} 
        onPress={() => {
          console.log('Login button clicked!');
          handleSubmit();
        }}
        activeOpacity={0.8}
      >
        <Text style={styles.submitButtonText}>Login</Text>
      </TouchableOpacity>
      
      {/* Test Navigation Button */}
      <TouchableOpacity 
        style={[styles.submitButton, { backgroundColor: '#FF6B6B', marginTop: 10 }]} 
        onPress={() => {
          console.log('TEST NAVIGATION BUTTON CLICKED!');
          let targetRoute = 'Dashboard';
          if (formData.role === 'ulb-officer') {
            targetRoute = 'ULBDashboard';
          } else if (formData.role === 'waste-worker') {
            targetRoute = 'WasteWorkerDashboard';
          }
          try {
            navigation.navigate(targetRoute as any);
            console.log('TEST NAVIGATION SUCCESS!');
          } catch (error) {
            console.error('TEST NAVIGATION ERROR:', error);
          }
        }}
        activeOpacity={0.8}
      >
        <Text style={styles.submitButtonText}>TEST NAVIGATE TO {formData.role.toUpperCase()} DASHBOARD</Text>
      </TouchableOpacity>
    </View>
  );

  const renderRegisterForm = () => (
    <View style={styles.formContainer}>
      <View style={styles.inputContainer}>
        <Ionicons name="person" size={20} color="#666" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={formData.name}
          onChangeText={(text) => setFormData({...formData, name: text})}
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="call" size={20} color="#666" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Mobile Number"
          value={formData.mobile}
          onChangeText={(text) => setFormData({...formData, mobile: text})}
          keyboardType="phone-pad"
          maxLength={10}
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="location" size={20} color="#666" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="City, State"
          value={formData.location}
          onChangeText={(text) => setFormData({...formData, location: text})}
        />
      </View>

      {renderRoleSelector()}

      <TouchableOpacity 
        style={styles.submitButton} 
        onPress={() => {
          console.log('Register button clicked!');
          handleSubmit();
        }}
        activeOpacity={0.8}
      >
        <Text style={styles.submitButtonText}>Create Account</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <LinearGradient
      colors={['#f0fdf4', '#dcfce7']}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Welcome to Green360</Text>
            </View>

            <View style={styles.cardContent}>
              {/* Tab Selector */}
              <View style={styles.tabContainer}>
                <TouchableOpacity
                  style={[styles.tab, isLogin && styles.activeTab]}
                  onPress={() => setIsLogin(true)}
                >
                  <Text style={[styles.tabText, isLogin && styles.activeTabText]}>
                    Login
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.tab, !isLogin && styles.activeTab]}
                  onPress={() => setIsLogin(false)}
                >
                  <Text style={[styles.tabText, !isLogin && styles.activeTabText]}>
                    Register
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Form Content */}
              <View style={styles.formContent}>
                {isLogin ? renderLoginForm() : renderRegisterForm()}
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  cardHeader: {
    padding: 30,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  cardContent: {
    padding: 30,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 4,
    marginBottom: 30,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#2E7D32',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: 'white',
  },
  formContent: {
    marginTop: 10,
  },
  formContainer: {
    gap: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingHorizontal: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: '#333',
  },
  roleContainer: {
    marginVertical: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  roleButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  roleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f5f5f5',
  },
  selectedRoleButton: {
    backgroundColor: '#E8F5E8',
    borderColor: '#2E7D32',
  },
  roleButtonText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
  },
  selectedRoleButtonText: {
    color: '#2E7D32',
    fontWeight: '600',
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

export default LoginRegister;