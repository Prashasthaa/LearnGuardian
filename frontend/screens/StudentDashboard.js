import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import * as Notifications from 'expo-notifications';
import { studentAPI } from '../services/api';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: false,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function StudentDashboard({ navigation, onLogout }) {
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [activities, setActivities] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTodayActivities();
    loadExercises();
    let interval = null;
    if (sessionActive && sessionStartTime) {
      interval = setInterval(() => {
        const now = new Date();
        const start = new Date(sessionStartTime);
        setElapsedTime(Math.floor((now - start) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [sessionActive, sessionStartTime]);

  const loadTodayActivities = async () => {
    try {
      const response = await studentAPI.getTodayActivities();
      setActivities(response.data);
    } catch (error) {
      console.error('Error loading activities:', error);
    }
  };

  const loadExercises = async () => {
    try {
      const response = await studentAPI.getExerciseSuggestions();
      setExercises(response.data);
    } catch (error) {
      console.error('Error loading exercises:', error);
    }
  };

  const startSession = async () => {
    setLoading(true);
    try {
      await studentAPI.startSession();
      setSessionActive(true);
      setSessionStartTime(new Date().toISOString());
      // Block notifications during study
      await Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: false,
          shouldPlaySound: false,
          shouldSetBadge: false,
        }),
      });
      Alert.alert('Study Session Started', 'Notifications are now blocked.');
    } catch (error) {
      Alert.alert('Error', 'Failed to start session');
    } finally {
      setLoading(false);
    }
  };

  const endSession = async () => {
    setLoading(true);
    try {
      await studentAPI.endSession();
      setSessionActive(false);
      setSessionStartTime(null);
      setElapsedTime(0);
      // Re-enable notifications
      await Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: true,
        }),
      });
      Alert.alert('Study Session Ended', 'Notifications are now enabled.');
    } catch (error) {
      Alert.alert('Error', 'Failed to end session');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Student Dashboard</Text>
        <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Study Timer Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Study Timer</Text>
        <View style={styles.timerContainer}>
          <Text style={styles.timerText}>
            {sessionActive ? formatTime(elapsedTime) : '00:00:00'}
          </Text>
          {!sessionActive ? (
            <TouchableOpacity
              style={[styles.button, styles.startButton]}
              onPress={startSession}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Start Study Session</Text>
              )}
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.button, styles.stopButton]}
              onPress={endSession}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>End Study Session</Text>
              )}
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Today's Activities */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Activities</Text>
        {activities.length === 0 ? (
          <Text style={styles.emptyText}>No activities recorded today</Text>
        ) : (
          activities.map((activity) => (
            <View key={activity.id} style={styles.activityCard}>
              <Text style={styles.activityType}>{activity.activity_type}</Text>
              <Text style={styles.activityDesc}>{activity.description}</Text>
              <Text style={styles.activityDuration}>
                Duration: {activity.duration_minutes} minutes
              </Text>
            </View>
          ))
        )}
      </View>

      {/* Focus Exercises */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Focus Exercises</Text>
        {exercises.map((exercise) => (
          <View key={exercise.id} style={styles.exerciseCard}>
            <Text style={styles.exerciseTitle}>{exercise.title}</Text>
            <Text style={styles.exerciseDesc}>{exercise.description}</Text>
            <Text style={styles.exerciseDuration}>Duration: {exercise.duration}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#2196F3',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  logoutButton: {
    padding: 8,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
  },
  section: {
    padding: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  timerContainer: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 20,
  },
  button: {
    padding: 15,
    borderRadius: 8,
    minWidth: 200,
    alignItems: 'center',
  },
  startButton: {
    backgroundColor: '#4CAF50',
  },
  stopButton: {
    backgroundColor: '#f44336',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  activityCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  activityType: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  activityDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  activityDuration: {
    fontSize: 12,
    color: '#999',
  },
  exerciseCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  exerciseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 5,
  },
  exerciseDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  exerciseDuration: {
    fontSize: 12,
    color: '#999',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
  },
});


