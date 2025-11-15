import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Login from './screens/Login';
import StudentDashboard from './screens/StudentDashboard';
import TeacherDashboard from './screens/TeacherDashboard';
import ParentDashboard from './screens/ParentDashboard';
import AcademicDetails from './screens/AcademicDetails';
import { api } from './services/api';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const role = await AsyncStorage.getItem('userRole');
      if (token && role) {
        api.defaults.headers.common['Authorization'] = `Token ${token}`;
        setIsAuthenticated(true);
        setUserRole(role);
      }
    } catch (error) {
      console.error('Auth check error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (token, role) => {
    AsyncStorage.setItem('token', token);
    AsyncStorage.setItem('userRole', role);
    api.defaults.headers.common['Authorization'] = `Token ${token}`;
    setIsAuthenticated(true);
    setUserRole(role);
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('userRole');
    delete api.defaults.headers.common['Authorization'];
    setIsAuthenticated(false);
    setUserRole(null);
  };

  if (loading) {
    return null; // You can add a loading screen here
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Login">
            {(props) => <Login {...props} onLogin={handleLogin} />}
          </Stack.Screen>
        ) : userRole === 'student' ? (
          <>
            <Stack.Screen name="StudentDashboard">
              {(props) => <StudentDashboard {...props} onLogout={handleLogout} />}
            </Stack.Screen>
            <Stack.Screen name="AcademicDetails" component={AcademicDetails} />
          </>
        ) : userRole === 'teacher' ? (
          <>
            <Stack.Screen name="TeacherDashboard">
              {(props) => <TeacherDashboard {...props} onLogout={handleLogout} />}
            </Stack.Screen>
            <Stack.Screen name="AcademicDetails" component={AcademicDetails} />
          </>
        ) : userRole === 'parent' ? (
          <>
            <Stack.Screen name="ParentDashboard">
              {(props) => <ParentDashboard {...props} onLogout={handleLogout} />}
            </Stack.Screen>
            <Stack.Screen name="AcademicDetails" component={AcademicDetails} />
          </>
        ) : null}
      </Stack.Navigator>
    </NavigationContainer>
  );
}


