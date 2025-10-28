import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Alert,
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

type GamesNavigationProp = StackNavigationProp<RootStackParamList, 'Games'>;

const { width } = Dimensions.get('window');

interface Game {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
  difficulty: "Easy" | "Medium" | "Hard";
  type: "sorting" | "quiz" | "memory" | "scenario";
  gradient: readonly [string, string];
}

interface GamesModuleProps {
  onBack?: () => void;
  onPointsEarned?: (points: number) => void;
}

const games: Game[] = [
  {
    id: "waste-sorting",
    title: "Waste Sorting Challenge",
    description: "Drag and drop waste items into the correct bins",
    icon: "albums",
    points: 30,
    difficulty: "Easy",
    type: "sorting",
    gradient: ['#4ECDC4', '#7EDDD6'] as const,
  },
  {
    id: "eco-quiz",
    title: "Eco Knowledge Quiz",
    description: "Test your knowledge about waste management",
    icon: "help-circle",
    points: 25,
    difficulty: "Medium",
    type: "quiz",
    gradient: ['#45B7D1', '#6BC5D8'] as const,
  },
  {
    id: "memory-match",
    title: "Green Memory Match",
    description: "Match waste items with their recycling bins",
    icon: "grid",
    points: 20,
    difficulty: "Easy",
    type: "memory",
    gradient: ['#96CEB4', '#A8D5BA'] as const,
  },
  {
    id: "eco-scenarios",
    title: "Eco Decision Maker",
    description: "Make the right choices in environmental scenarios",
    icon: "bulb",
    points: 35,
    difficulty: "Hard",
    type: "scenario",
    gradient: ['#FECA57', '#FED976'] as const,
  }
];

const GamesModule = ({ onBack, onPointsEarned }: GamesModuleProps) => {
  const navigation = useNavigation<GamesNavigationProp>();
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // Sample game data
  const wasteItems = [
    { name: "Plastic Bottle", type: "recyclable", emoji: "🍶" },
    { name: "Apple Core", type: "organic", emoji: "🍎" },
    { name: "Old Battery", type: "hazardous", emoji: "🔋" },
    { name: "Newspaper", type: "recyclable", emoji: "📰" },
    { name: "Banana Peel", type: "organic", emoji: "🍌" },
    { name: "Broken Glass", type: "hazardous", emoji: "🥃" },
  ];

  const bins = [
    { type: "recyclable", name: "Recyclable", color: "#4CAF50", emoji: "♻️" },
    { type: "organic", name: "Organic", color: "#8BC34A", emoji: "🌱" },
    { type: "hazardous", name: "Hazardous", color: "#F44336", emoji: "⚠️" }
  ];

  const quizQuestions = [
    {
      question: "How long does it take for a plastic bottle to decompose?",
      options: ["1 year", "10 years", "100 years", "450+ years"],
      correct: 3
    },
    {
      question: "What percentage of plastic is actually recycled globally?",
      options: ["Less than 10%", "About 25%", "Around 50%", "Over 75%"],
      correct: 0
    },
    {
      question: "Which of these should NOT go in organic waste?",
      options: ["Vegetable peels", "Meat bones", "Paper napkins", "Fruit rinds"],
      correct: 1
    },
    {
      question: "What is the best way to reduce waste?",
      options: ["Recycle more", "Buy biodegradable products", "Reduce consumption", "Use paper bags"],
      correct: 2
    },
    {
      question: "E-waste should be disposed of at:",
      options: ["Regular trash", "Recycling centers", "Specialized e-waste facilities", "Compost bins"],
      correct: 2
    }
  ];

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };

  const handleGameSelect = (game: Game) => {
    setSelectedGame(game);
    setScore(0);
    setCurrentQuestion(0);
    
    // Start the game immediately without intermediate screen
    startGame(game);
  };

  const handleGameComplete = (earnedPoints: number) => {
    setScore(earnedPoints);
    if (onPointsEarned) {
      onPointsEarned(earnedPoints);
    }
    
    Alert.alert(
      "Game Complete! 🎉",
      `Congratulations! You earned ${earnedPoints} points!`,
      [
        { text: "Play Again", onPress: () => selectedGame && startGame(selectedGame) },
        { text: "Back to Games", onPress: () => setSelectedGame(null) }
      ]
    );
  };

  const playWasteSortingGame = (round = 1, totalScore = 0) => {
    if (round > 3) {
      handleGameComplete(totalScore);
      return;
    }
    
    const randomItem = wasteItems[Math.floor(Math.random() * wasteItems.length)];
    
    Alert.alert(
      `Waste Sorting Challenge - Round ${round}/3`,
      `Where should you put: ${randomItem.emoji} ${randomItem.name}?`,
      bins.map(bin => ({
        text: `${bin.emoji} ${bin.name}`,
        onPress: () => {
          const isCorrect = bin.type === randomItem.type;
          const roundPoints = isCorrect ? 10 : 0;
          const newScore = totalScore + roundPoints;
          
          Alert.alert(
            isCorrect ? "Correct! ✅" : "Incorrect ❌",
            isCorrect 
              ? `Great job! ${randomItem.name} goes in the ${bin.name} bin. (+${roundPoints} points)`
              : `Oops! ${randomItem.name} should go in the ${bins.find(b => b.type === randomItem.type)?.name} bin.`,
            [{ 
              text: round < 3 ? "Next Round" : "Finish", 
              onPress: () => playWasteSortingGame(round + 1, newScore)
            }]
          );
        }
      }))
    );
  };

  const playQuizGame = () => {
    const question = quizQuestions[currentQuestion];
    
    Alert.alert(
      `Quiz Question ${currentQuestion + 1}/5`,
      question.question,
      question.options.map((option, index) => ({
        text: option,
        onPress: () => {
          const isCorrect = index === question.correct;
          const points = isCorrect ? 5 : 0;
          
          Alert.alert(
            isCorrect ? "Correct! ✅" : "Incorrect ❌",
            isCorrect ? "Well done!" : `The correct answer was: ${question.options[question.correct]}`,
            [{ 
              text: "Continue", 
              onPress: () => {
                if (currentQuestion < 4) {
                  setCurrentQuestion(prev => prev + 1);
                  setScore(prev => prev + points);
                  setTimeout(() => playQuizGame(), 500);
                } else {
                  const finalScore = score + points;
                  handleGameComplete(finalScore);
                }
              }
            }]
          );
        }
      }))
    );
  };

  const playMemoryGame = (round = 1, totalScore = 0) => {
    if (round > 4) {
      handleGameComplete(totalScore);
      return;
    }
    
    const memoryPairs = [
      { item: "🍶 Plastic Bottle", bin: "♻️ Recyclable" },
      { item: "🍌 Banana Peel", bin: "🌱 Organic" },
      { item: "🔋 Battery", bin: "⚠️ Hazardous" },
      { item: "📰 Newspaper", bin: "♻️ Recyclable" }
    ];
    
    const currentPair = memoryPairs[round - 1];
    
    Alert.alert(
      `Memory Match - Round ${round}/4`,
      `Match this item: ${currentPair.item}\n\nWhich bin does it belong to?`,
      [
        { text: "♻️ Recyclable", onPress: () => checkMemoryAnswer("♻️ Recyclable", currentPair.bin, round, totalScore) },
        { text: "🌱 Organic", onPress: () => checkMemoryAnswer("🌱 Organic", currentPair.bin, round, totalScore) },
        { text: "⚠️ Hazardous", onPress: () => checkMemoryAnswer("⚠️ Hazardous", currentPair.bin, round, totalScore) }
      ]
    );
  };
  
  const checkMemoryAnswer = (selected: string, correct: string, round: number, totalScore: number) => {
    const isCorrect = selected === correct;
    const roundPoints = isCorrect ? 5 : 0;
    const newScore = totalScore + roundPoints;
    
    Alert.alert(
      isCorrect ? "Correct! ✅" : "Incorrect ❌",
      isCorrect ? `Perfect match! (+${roundPoints} points)` : `The correct answer was: ${correct}`,
      [{ 
        text: round < 4 ? "Next Round" : "Finish", 
        onPress: () => playMemoryGame(round + 1, newScore)
      }]
    );
  };

  const playScenarioGame = () => {
    Alert.alert(
      "Eco Decision Maker",
      "You find old electronics that no longer work. How should you dispose of them?",
      [
        { 
          text: "Regular garbage", 
          onPress: () => {
            Alert.alert("Wrong! ❌", "E-waste contains toxic materials.", [
              { text: "Try Again", onPress: () => handleGameComplete(5) }
            ]);
          }
        },
        { 
          text: "E-waste center", 
          onPress: () => {
            Alert.alert("Perfect! ✅", "E-waste needs specialized handling.", [
              { text: "Continue", onPress: () => handleGameComplete(selectedGame!.points) }
            ]);
          }
        },
        { 
          text: "Donate broken items", 
          onPress: () => {
            Alert.alert("Not ideal ⚠️", "Broken electronics can't be used.", [
              { text: "Try Again", onPress: () => handleGameComplete(10) }
            ]);
          }
        }
      ]
    );
  };

  const startGame = (game: Game) => {
    switch (game.type) {
      case "sorting":
        playWasteSortingGame();
        break;
      case "quiz":
        playQuizGame();
        break;
      case "memory":
        playMemoryGame();
        break;
      case "scenario":
        playScenarioGame();
        break;
      default:
        Alert.alert("Coming Soon", "This game is under development!");
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "#4CAF50";
      case "Medium": return "#FF9800";
      case "Hard": return "#F44336";
      default: return "#666";
    }
  };



  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2E7D32" />
      
      {/* Header */}
      <LinearGradient colors={['#2E7D32', '#4CAF50']} style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Educational Games</Text>
          <View style={styles.headerRight}>
            <Ionicons name="game-controller" size={24} color="white" />
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Games Grid */}
        <View style={styles.gamesContainer}>
          <Text style={styles.sectionTitle}>Choose Your Challenge</Text>
          <Text style={styles.sectionSubtitle}>Learn while having fun! 🎮</Text>
          
          <View style={styles.gamesGrid}>
            {games.map((game) => (
              <TouchableOpacity
                key={game.id}
                style={styles.gameCard}
                onPress={() => handleGameSelect(game)}
              >
                <LinearGradient
                  colors={game.gradient}
                  style={styles.gameCardGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.gameCardContent}>
                    <View style={styles.gameCardHeader}>
                      <Ionicons name={game.icon as any} size={32} color="white" />
                      <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(game.difficulty) }]}>
                        <Text style={styles.difficultyText}>{game.difficulty}</Text>
                      </View>
                    </View>
                    
                    <Text style={styles.gameTitle}>{game.title}</Text>
                    <Text style={styles.gameDescription}>{game.description}</Text>
                    
                    <View style={styles.gameFooter}>
                      <View style={styles.pointsContainer}>
                        <Ionicons name="star" size={16} color="#FFD700" />
                        <Text style={styles.pointsLabel}>{game.points} points</Text>
                      </View>
                      <Ionicons name="chevron-forward" size={20} color="white" />
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Game Stats */}
        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>Your Gaming Stats</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Ionicons name="trophy" size={24} color="#FFD700" />
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Games Played</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="star" size={24} color="#4CAF50" />
              <Text style={styles.statValue}>340</Text>
              <Text style={styles.statLabel}>Points Earned</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="ribbon" size={24} color="#E91E63" />
              <Text style={styles.statValue}>85%</Text>
              <Text style={styles.statLabel}>Success Rate</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="medal" size={24} color="#FF9800" />
              <Text style={styles.statValue}>3</Text>
              <Text style={styles.statLabel}>Achievements</Text>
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
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 10,
  },
  headerRight: {
    padding: 5,
  },
  pointsBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  pointsText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  gamesContainer: {
    marginTop: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  gamesGrid: {
    gap: 15,
  },
  gameCard: {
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
    marginBottom: 15,
  },
  gameCardGradient: {
    padding: 20,
  },
  gameCardContent: {
    gap: 12,
  },
  gameCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  gameTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  gameDescription: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 20,
  },
  gameFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  pointsLabel: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },

  statsContainer: {
    marginBottom: 30,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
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
});

export default GamesModule;