import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const ARTICLES = [
  { id: '1', title: 'Future of AI at IITG', source: 'Coding Club', author: 'Thomas', publishedAt: '1 day ago', urlToImage: 'https://picsum.photos/id/1/400/300', content: 'Full details about AI development...' },
  { id: '2', title: 'React Native vs Flutter', source: 'Tech Daily', author: 'Sarah', publishedAt: '3 hours ago', urlToImage: 'https://picsum.photos/id/2/400/300', content: 'A deep dive into cross-platform tools...' }
];

export default function HomeScreen() {
  const router = useRouter();
  const [selectedCat, setSelectedCat] = useState("Technology");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>NewsApp</Text>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <Ionicons name="person-circle" size={35} color="#2196F3" />
        </TouchableOpacity>
      </View>

      <View style={{ height: 60 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 15 }}>
          {["Technology", "Sports", "Politics"].map(cat => (
            <TouchableOpacity 
              key={cat} 
              style={[styles.catBtn, selectedCat === cat && styles.activeBtn]}
              onPress={() => setSelectedCat(cat)}
            >
              <Text style={{ color: selectedCat === cat ? 'white' : 'black' }}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={ARTICLES}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => router.push({ pathname: '/details', params: item })}>
            <Image source={{ uri: item.urlToImage }} style={styles.thumb} />
            <View style={{ flex: 1, padding: 10 }}>
              <Text style={styles.sourceText}>{item.source} • {item.publishedAt}</Text>
              <Text style={styles.articleTitle}>{item.title}</Text>
              <Text style={styles.authorText}>By {item.author}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white', paddingTop: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center' },
  logo: { fontSize: 24, fontWeight: 'bold' },
  catBtn: { padding: 10, backgroundColor: '#eee', borderRadius: 20, marginRight: 10, height: 40 },
  activeBtn: { backgroundColor: '#2196F3' },
  card: { flexDirection: 'row', margin: 15, borderBottomWidth: 1, borderColor: '#eee', paddingBottom: 10 },
  thumb: { width: 100, height: 100, borderRadius: 10 },
  articleTitle: { fontSize: 16, fontWeight: 'bold' },
  sourceText: { fontSize: 12, color: '#2196F3' },
  authorText: { fontSize: 12, color: 'gray' },
});