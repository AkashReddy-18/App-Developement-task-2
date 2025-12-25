import React from 'react';
import { View, TextInput, StyleSheet, SafeAreaView, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="gray" style={styles.icon} />
        <TextInput 
          placeholder="Search for articles, topics..." 
          style={styles.input}
          placeholderTextColor="gray"
        />
      </View>
      <View style={styles.placeholderBody}>
        <Text style={styles.placeholderText}>Search results will appear here</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f2f5',
    margin: 20,
    paddingHorizontal: 15,
    borderRadius: 12,
    height: 50,
  },
  icon: { marginRight: 10 },
  input: { flex: 1, fontSize: 16, color: 'black' },
  placeholderBody: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  placeholderText: { color: '#ccc', fontSize: 16 }
});