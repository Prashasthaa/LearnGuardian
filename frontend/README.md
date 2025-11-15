# LearnGuardian Frontend

React Native (Expo) mobile application for LearnGuardian.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Update API URL in `services/api.js`:
```javascript
// For physical device, use your computer's IP address
const API_BASE_URL = 'http://YOUR_IP:8000/api';

// For Android emulator:
// const API_BASE_URL = 'http://10.0.2.2:8000/api';

// For iOS simulator:
// const API_BASE_URL = 'http://localhost:8000/api';
```

3. Start Expo:
```bash
npm start
```

4. Scan QR code with Expo Go app or press:
   - `a` for Android emulator
   - `i` for iOS simulator

## Features

- Role-based authentication (Student/Teacher/Parent)
- Study timer with notification blocking
- Activity logging
- Academic performance tracking
- Real-time alerts for academic drops

## Screens

- **Login**: Authentication screen
- **StudentDashboard**: Study timer, activities, exercises
- **TeacherDashboard**: Student monitoring, alerts, trends
- **ParentDashboard**: Performance summary, remarks, alerts
- **AcademicDetails**: Detailed academic records


