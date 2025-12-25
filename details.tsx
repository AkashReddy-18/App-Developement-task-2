import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function Details() {
  const item = useLocalSearchParams();

  // Fix: Ensure uri is a string to satisfy TypeScript
  const imageUri = Array.isArray(item.urlToImage) ? item.urlToImage[0] : item.urlToImage;

  return (
    <ScrollView style={styles.container}>
      {imageUri && (
        <Image 
          source={{ uri: imageUri }} 
          style={styles.fullImage} 
        />
      )}
      
      <View style={styles.contentContainer}>
        <Text style={styles.source}>
          {item.source} • {item.publishedAt}
        </Text>
        
        <Text style={styles.title}>{item.title}</Text>
        
        <Text style={styles.author}>By {item.author}</Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.description}>
          {item.content || "No content available for this article."}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: 'white' 
  },
  fullImage: { 
    width: '100%', 
    height: 300,
    resizeMode: 'cover'
  },
  contentContainer: { 
    padding: 20 
  },
  source: { 
    color: '#2196F3', 
    fontWeight: 'bold', 
    fontSize: 14,
    marginBottom: 5
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    lineHeight: 32,
    marginBottom: 10
  },
  author: { 
    fontSize: 14, 
    color: 'gray',
    fontStyle: 'italic'
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 20
  },
  description: { 
    fontSize: 16, 
    lineHeight: 26, 
    color: '#333' 
  }
});