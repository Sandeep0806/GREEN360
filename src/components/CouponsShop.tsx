import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

interface CouponsShopProps {
  user?: any;
  onBack?: () => void;
  onPointsSpent?: (points: number) => void;
}

const CouponsShop = ({ user, onBack, onPointsSpent }: CouponsShopProps) => {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };

  const handlePurchase = (item: any) => {
    if (user && user.points < item.cost) {
      Alert.alert('Insufficient Points', 'You don\'t have enough points to purchase this item.');
      return;
    }

    Alert.alert(
      'Purchase Confirmed!',
      `You've successfully purchased ${item.name} for ${item.cost} points!`,
      [
        {
          text: 'OK',
          onPress: () => {
            if (onPointsSpent) {
              onPointsSpent(item.cost);
            }
          },
        },
      ]
    );
  };

  const categories = [
    { id: 'all', name: 'All', icon: 'grid' },
    { id: 'compost', name: 'Compost', icon: 'leaf' },
    { id: 'bins', name: 'Bins', icon: 'trash' },
    { id: 'ppe', name: 'PPE', icon: 'shield' },
  ];

  const shopItems = [
    { id: 1, name: 'Compost Kit', description: 'Complete home composting setup', cost: 100, category: 'compost', icon: 'leaf', color: '#4CAF50' },
    { id: 2, name: 'Segregation Bins Set', description: '3-bin waste segregation system', cost: 150, category: 'bins', icon: 'trash', color: '#2196F3' },
    { id: 3, name: 'Safety Gloves', description: 'Heavy-duty waste handling gloves', cost: 50, category: 'ppe', icon: 'hand', color: '#FF9800' },
    { id: 4, name: 'Compost Accelerator', description: 'Natural composting accelerator', cost: 75, category: 'compost', icon: 'speedometer', color: '#4CAF50' },
    { id: 5, name: 'Waste Bags', description: 'Biodegradable waste collection bags', cost: 30, category: 'bins', icon: 'bag', color: '#2196F3' },
    { id: 6, name: 'Safety Mask', description: 'N95 dust protection mask', cost: 40, category: 'ppe', icon: 'medical', color: '#FF9800' },
  ];

  const filteredItems = selectedCategory === 'all' 
    ? shopItems 
    : shopItems.filter(item => item.category === selectedCategory);

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#2E7D32', '#4CAF50']} style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Coupons Shop</Text>
        {user && (
          <View style={styles.pointsContainer}>
            <Ionicons name="star" size={20} color="white" />
            <Text style={styles.pointsText}>{user.points || 0} pts</Text>
          </View>
        )}
      </LinearGradient>
      
      <ScrollView style={styles.content}>
        {/* Categories */}
        <View style={styles.categoriesContainer}>
                {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.selectedCategory,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Ionicons 
                name={category.icon as any} 
                size={20} 
                color={selectedCategory === category.id ? '#2E7D32' : '#666'} 
              />
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.selectedCategoryText,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Shop Items */}
        <View style={styles.itemsContainer}>
          {filteredItems.map((item) => (
            <View key={item.id} style={styles.itemCard}>
              <View style={styles.itemHeader}>
                <View style={[styles.itemIcon, { backgroundColor: item.color }]}>
                  <Ionicons name={item.icon as any} size={24} color="white" />
                </View>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemDescription}>{item.description}</Text>
                </View>
                <View style={styles.itemCost}>
                  <Text style={styles.costText}>{item.cost} pts</Text>
                </View>
              </View>
              <TouchableOpacity 
                style={[
                  styles.purchaseButton,
                  user && user.points < item.cost && styles.disabledButton
                ]}
                onPress={() => handlePurchase(item)}
                disabled={user && user.points < item.cost}
              >
                <Text style={[
                  styles.purchaseButtonText,
                  user && user.points < item.cost && styles.disabledButtonText
                ]}>
                  {user && user.points < item.cost ? 'Insufficient Points' : 'Purchase'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Points Guide */}
        <View style={styles.guideContainer}>
          <Text style={styles.guideTitle}>How to Earn Points</Text>
          <View style={styles.guideItem}>
            <Ionicons name="camera" size={20} color="#4CAF50" />
            <Text style={styles.guideText}>Upload waste photos: 10-50 points</Text>
          </View>
          <View style={styles.guideItem}>
            <Ionicons name="school" size={20} color="#2196F3" />
            <Text style={styles.guideText}>Complete training: 50 points</Text>
          </View>
          <View style={styles.guideItem}>
            <Ionicons name="location" size={20} color="#FF9800" />
            <Text style={styles.guideText}>Report waste issues: 20 points</Text>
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
    flex: 1,
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  pointsText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 5,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  categoriesContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  selectedCategory: {
    backgroundColor: '#E8F5E8',
  },
  categoryText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 5,
    fontWeight: '600',
  },
  selectedCategoryText: {
    color: '#2E7D32',
  },
  itemsContainer: {
    marginBottom: 20,
  },
  itemCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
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
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  itemIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  itemDescription: {
    fontSize: 14,
    color: '#666',
  },
  itemCost: {
    alignItems: 'flex-end',
  },
  costText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  purchaseButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  purchaseButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  disabledButtonText: {
    color: '#999',
  },
  guideContainer: {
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
  guideTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  guideItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  guideText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 10,
  },
});

export default CouponsShop;