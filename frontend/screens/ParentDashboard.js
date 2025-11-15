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
import { parentAPI } from '../services/api';

export default function ParentDashboard({ navigation, onLogout }) {
  const [status, setStatus] = useState(null);
  const [remarks, setRemarks] = useState([]);
  const [performance, setPerformance] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [statusRes, remarksRes, performanceRes, alertsRes] = await Promise.all([
        parentAPI.getStatus(),
        parentAPI.getRemarks(),
        parentAPI.getPerformanceSummary(),
        parentAPI.getAcademicAlerts(),
      ]);
      setStatus(statusRes.data);
      setRemarks(remarksRes.data);
      setPerformance(performanceRes.data);
      setAlerts(alertsRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert('Error', 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Parent Dashboard</Text>
        <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Status Summary */}
      {status && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Status Summary</Text>
          <View style={styles.statusCard}>
            <Text style={styles.statusText}>
              Children: {status.children_count}
            </Text>
            <Text style={styles.statusText}>
              Unread Alerts: {status.unread_alerts_count}
            </Text>
          </View>
        </View>
      )}

      {/* Performance Summary */}
      {performance && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Performance Summary</Text>
          <View style={styles.performanceCard}>
            <Text style={styles.performanceTitle}>Overall Average</Text>
            <Text style={styles.performanceScore}>
              {performance.overall_average.toFixed(1)}%
            </Text>
            <Text style={styles.performanceSubtext}>
              Based on {performance.total_records} records
            </Text>
          </View>

          {performance.subject_statistics && performance.subject_statistics.length > 0 && (
            <View style={styles.subjectsContainer}>
              <Text style={styles.subjectsTitle}>Subject Statistics</Text>
              {performance.subject_statistics.map((stat, index) => (
                <View key={index} style={styles.subjectCard}>
                  <Text style={styles.subjectName}>{stat.subject}</Text>
                  <Text style={styles.subjectScore}>
                    {stat.avg_percentage.toFixed(1)}%
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>
      )}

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

      {/* Teacher Remarks */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Teacher Remarks</Text>
        {remarks.length === 0 ? (
          <Text style={styles.emptyText}>No remarks available</Text>
        ) : (
          remarks.map((remark) => (
            <View key={remark.id} style={styles.remarkCard}>
              <Text style={styles.remarkHeader}>
                {remark.teacher_name} - {remark.student_name}
              </Text>
              <Text style={styles.remarkText}>{remark.remark}</Text>
              <Text style={styles.remarkDate}>
                {new Date(remark.created_at).toLocaleDateString()}
              </Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  statusCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statusText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
  performanceCard: {
    backgroundColor: '#e3f2fd',
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  performanceTitle: {
    fontSize: 18,
    color: '#1976d2',
    marginBottom: 10,
  },
  performanceScore: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 5,
  },
  performanceSubtext: {
    fontSize: 14,
    color: '#666',
  },
  subjectsContainer: {
    marginTop: 15,
  },
  subjectsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subjectCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  subjectName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  subjectScore: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2196F3',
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
  remarkCard: {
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
  remarkHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  remarkText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 20,
  },
  remarkDate: {
    fontSize: 12,
    color: '#999',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
  },
});


