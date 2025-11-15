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
import { teacherAPI } from '../services/api';

export default function TeacherDashboard({ navigation, onLogout }) {
  const [students, setStudents] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentActivities, setStudentActivities] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStudents();
    loadAlerts();
  }, []);

  const loadStudents = async () => {
    try {
      const response = await teacherAPI.getStudents();
      setStudents(response.data);
    } catch (error) {
      console.error('Error loading students:', error);
      Alert.alert('Error', 'Failed to load students');
    }
  };

  const loadAlerts = async () => {
    try {
      const response = await teacherAPI.getAcademicAlerts();
      setAlerts(response.data);
    } catch (error) {
      console.error('Error loading alerts:', error);
    }
  };

  const loadStudentActivities = async (studentId) => {
    setLoading(true);
    try {
      const response = await teacherAPI.getStudentActivities(studentId);
      setStudentActivities(response.data);
      setSelectedStudent(studentId);
    } catch (error) {
      Alert.alert('Error', 'Failed to load student activities');
    } finally {
      setLoading(false);
    }
  };

  const viewAcademicTrends = async (studentId) => {
    try {
      const response = await teacherAPI.getStudentAcademicTrends(studentId);
      navigation.navigate('AcademicDetails', {
        studentId,
        trends: response.data,
        title: 'Academic Trends',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to load academic trends');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Teacher Dashboard</Text>
        <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Academic Alerts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Academic Alerts</Text>
        {alerts.length === 0 ? (
          <Text style={styles.emptyText}>No alerts</Text>
        ) : (
          alerts.map((alert) => (
            <View key={alert.id} style={styles.alertCard}>
              <Text style={styles.alertTitle}>
                {alert.student_name} - {alert.subject}
              </Text>
              <Text style={styles.alertText}>
                Score dropped from {alert.previous_score.toFixed(1)}% to{' '}
                {alert.current_score.toFixed(1)}%
              </Text>
              <Text style={styles.alertDate}>
                {new Date(alert.created_at).toLocaleDateString()}
              </Text>
            </View>
          ))
        )}
      </View>

      {/* Students List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Assigned Students</Text>
        {students.length === 0 ? (
          <Text style={styles.emptyText}>No students assigned</Text>
        ) : (
          students.map((student) => (
            <View key={student.id} style={styles.studentCard}>
              <Text style={styles.studentName}>
                {student.first_name} {student.last_name} ({student.username})
              </Text>
              <View style={styles.studentActions}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => loadStudentActivities(student.id)}
                >
                  <Text style={styles.actionButtonText}>View Activities</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionButton, styles.trendsButton]}
                  onPress={() => viewAcademicTrends(student.id)}
                >
                  <Text style={styles.actionButtonText}>Academic Trends</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </View>

      {/* Student Activities */}
      {selectedStudent && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Student Activities</Text>
          {loading ? (
            <ActivityIndicator size="large" color="#2196F3" />
          ) : studentActivities.length === 0 ? (
            <Text style={styles.emptyText}>No activities found</Text>
          ) : (
            studentActivities.map((activity) => (
              <View key={activity.id} style={styles.activityCard}>
                <Text style={styles.activityType}>{activity.activity_type}</Text>
                <Text style={styles.activityDesc}>{activity.description}</Text>
                <Text style={styles.activityDate}>
                  {new Date(activity.date).toLocaleDateString()}
                </Text>
              </View>
            ))
          )}
        </View>
      )}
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
  alertCard: {
    backgroundColor: '#ffebee',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#f44336',
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#c62828',
    marginBottom: 5,
  },
  alertText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  alertDate: {
    fontSize: 12,
    color: '#999',
  },
  studentCard: {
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
  studentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  studentActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  trendsButton: {
    backgroundColor: '#4CAF50',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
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
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  activityDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  activityDate: {
    fontSize: 12,
    color: '#999',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
  },
});


