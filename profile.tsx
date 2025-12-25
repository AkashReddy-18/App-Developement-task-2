import { View, Text, Image } from 'react-native';

export default function Profile() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}>
      <Image source={{ uri: 'https://picsum.photos/200' }} style={{ width: 100, height: 100, borderRadius: 50 }} />
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginTop: 10 }}>Your Name</Text>
      <Text style={{ color: 'gray' }}>Welcome to your News Profile!</Text>
    </View>
  );
}