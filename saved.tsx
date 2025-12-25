import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SavedScreen() {
  return (
    <View style={styles.container}>
      <Ionicons name="bookmark-outline" size={80} color="#eee" />
      <Text style={styles.title}>No Saved Articles</Text>
      <Text style={styles.subtitle}>Articles you save will show up here for offline reading.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: 'white',
    padding: 40 
  },
  title: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    marginTop: 20, 
    color: '#333' 
  },
  subtitle: { 
    fontSize: 14, 
    color: 'gray', 
    textAlign: 'center', 
    marginTop: 10,
    lineHeight: 20
  }
});