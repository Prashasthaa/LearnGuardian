import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function AcademicDetails({ route }) {
  const { trends, title } = route.params || {};

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title || 'Academic Details'}</Text>
      </View>

      <View style={styles.section}>
        {!trends || trends.length === 0 ? (
          <Text style={styles.emptyText}>No academic records found</Text>
        ) : (
          trends.map((record) => (
            <View key={record.id} style={styles.recordCard}>
              <View style={styles.recordHeader}>
                <Text style={styles.recordSubject}>{record.subject}</Text>
                <Text style={styles.recordPercentage}>
                  {record.percentage.toFixed(1)}%
                </Text>
              </View>
              <Text style={styles.recordScore}>
                {record.score} / {record.max_score}
              </Text>
              <Text style={styles.recordDate}>
                {new Date(record.date).toLocaleDateString()}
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
  header: {
    padding: 20,
    backgroundColor: '#2196F3',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  section: {
    padding: 20,
  },
  recordCard: {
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
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  recordSubject: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  recordPercentage: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  recordScore: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  recordDate: {
    fontSize: 12,
    color: '#999',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
  },
});


