# Green360 - Waste Management App

A comprehensive cross-platform mobile and web application for sustainable waste management, built with React Native and Expo.

## 🌱 Features

### Citizen Features
- **Splash Screen** - Welcome screen with app branding
- **Authentication** - Role-based login/register system
- **Training Modules** - Interactive waste segregation training with quizzes
- **Waste Photo Upload** - AI-powered waste type detection and feedback
- **Community Reporting** - Geo-tagged illegal dumping reports
- **Points & Leaderboard** - Gamified reward system
- **Shop Utilities** - Purchase compost kits, dustbins, and PPE

### Admin Features (ULB/Green Champion)
- **Admin Dashboard** - Comprehensive waste management overview
- **Map View** - Real-time ward monitoring with compliance indicators
- **Analytics** - Detailed reports and performance metrics
- **Report Management** - Handle citizen complaints and violations

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Python 3.8+ (for backend)
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd ../backend
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Start the backend server:
   ```bash
   python main.py
   ```
   The API will be available at `http://localhost:8000`

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Green360
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   # For web
   npm run web
   
   # For Android
   npm run android
   
   # For iOS (macOS only)
   npm run ios
   ```

## 📱 Platform Support

- **Android** - Native Android app
- **iOS** - Native iOS app  
- **Web** - Progressive Web App (PWA)

## 🏗️ Project Structure

```
Green360/
├── src/
│   ├── components/          # Reusable UI components
│   ├── navigation/          # Navigation configuration
│   ├── screens/            # App screens
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Utility functions
├── assets/                 # Images, icons, and other assets
├── App.tsx                 # Main app component
└── package.json           # Dependencies and scripts
```

## 🎯 Key Screens

### Citizen Flow
1. **Splash Screen** - App introduction
2. **Login/Register** - User authentication
3. **Dashboard** - Main feature hub
4. **Training** - Educational modules
5. **Waste Upload** - Photo verification
6. **Report Waste** - Community reporting
7. **Leaderboard** - Points and rankings
8. **Shop** - Utility purchases

### Admin Flow
1. **Admin Dashboard** - Overview and metrics
2. **Map View** - Geographic monitoring
3. **Analytics** - Performance insights

## 🛠️ Technologies Used

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and tools
- **TypeScript** - Type-safe JavaScript
- **React Navigation** - Navigation library
- **Expo Camera** - Camera functionality
- **Expo Location** - GPS and location services
- **React Native Maps** - Map integration
- **Expo Linear Gradient** - Gradient backgrounds
- **Expo Image Picker** - Image selection
- **FastAPI** - Python backend framework
- **Uvicorn** - ASGI server for FastAPI

## 📊 Features Overview

### Training System
- Interactive modules on waste segregation
- Quiz-based assessments
- Progress tracking
- Certification system

### AI Waste Detection
- Photo-based waste type identification
- Real-time feedback
- Segregation validation
- Confidence scoring

### Gamification
- Points system for activities
- Leaderboards (neighborhood & ward level)
- Reward redemption
- Achievement badges

### Community Features
- Geo-tagged reporting
- Real-time complaint tracking
- Status updates
- Resolution tracking

### Admin Tools
- Real-time compliance monitoring
- Geographic visualization
- Performance analytics
- Report management

## 🔧 Configuration

### Environment Setup
1. Install Expo CLI globally:
   ```bash
   npm install -g @expo/cli
   ```

2. Install Expo Go app on your mobile device

3. Start the development server and scan the QR code

### Permissions
The app requires the following permissions:
- **Camera** - For waste photo capture
- **Location** - For geo-tagged reports
- **Storage** - For image saving

## 🚀 Deployment

### Web Deployment
```bash
npm run build:web
```

### Mobile Deployment
```bash
# Build for Android
expo build:android

# Build for iOS
expo build:ios
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- Real-time notifications
- Offline mode support
- Advanced AI models
- Integration with waste collection systems
- Multi-language support
- Voice commands
- AR waste identification

---

**Green360** - Making waste management sustainable, one step at a time! 🌱






