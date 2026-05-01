import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function FoodAIScreen() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert("Permisiune necesară", "Avem nevoie de acces la cameră!");
      return;
    }

    let pickerResult = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!pickerResult.canceled) {
      setImage(pickerResult.assets[0].uri);
      simulateAI();
    }
  };

  const simulateAI = () => {
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      setLoading(false);
      setResult({
        status: "Analiză Completă",
        calories: "Aprox. 420 kcal",
        sfat: "Conține proteine și vitamine. Este o alegere echilibrată!"
      });
    }, 2500);
  };

  // AICI era greșeala: return-ul trebuie să fie OBLIGATORIU în interiorul funcției
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🤖 Asistent Nutriție AI</Text>
      
      <View style={styles.photoArea}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <Text style={styles.placeholderText}>Fă o poză mâncării pentru analiză</Text>
        )}
      </View>

      <TouchableOpacity style={styles.button} onPress={takePhoto}>
        <Text style={styles.buttonText}>SCANEAZĂ MÂNCAREA</Text>
      </TouchableOpacity>

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={styles.loadingText}>Robotul procesează...</Text>
        </View>
      )}

      {result && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>✅ {result.status}</Text>
          <Text style={styles.resultData}>Energie: {result.calories}</Text>
          <Text style={styles.resultSfat}>{result.sfat}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', alignItems: 'center', padding: 20 },
  title: { fontSize: 22, color: '#4CAF50', fontWeight: 'bold', marginBottom: 20, marginTop: 10 },
  photoArea: { width: '100%', height: 300, backgroundColor: '#1E1E1E', borderRadius: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#333', overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
  placeholderText: { color: '#666', textAlign: 'center', padding: 40 },
  button: { backgroundColor: '#4CAF50', width: '100%', padding: 18, borderRadius: 12, marginTop: 25, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  loadingContainer: { marginTop: 20, alignItems: 'center' },
  loadingText: { color: '#4CAF50', marginTop: 10 },
  resultCard: { backgroundColor: '#1E1E1E', width: '100%', padding: 20, borderRadius: 15, marginTop: 20, borderLeftWidth: 6, borderLeftColor: '#4CAF50' },
  resultTitle: { color: '#fff', fontWeight: 'bold', fontSize: 18, marginBottom: 8 },
  resultData: { color: '#4CAF50', fontSize: 16, marginBottom: 5 },
  resultSfat: { color: '#bbb', fontStyle: 'italic', lineHeight: 22 }
});