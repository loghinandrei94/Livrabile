import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function FoodAIScreen() {
  const [poza, setPoza] = useState(null);

  const faPoza = async () => {
    let res = await ImagePicker.launchCameraAsync({ quality: 0.5 });
    if (!res.canceled) setPoza(res.assets[0].uri);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.desc}>Fă o poză mâncării pentru analiză:</Text>
      {poza && <Image source={{ uri: poza }} style={styles.img} />}
      <TouchableOpacity style={styles.btn} onPress={faPoza}>
        <Text style={styles.btnTxt}>Deschide Camera</Text>
      </TouchableOpacity>
      {poza && <Text style={styles.ai}>AI: Această masă arată echilibrat!</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', alignItems: 'center', padding: 20 },
  desc: { color: '#fff', marginBottom: 20, fontSize: 16 },
  img: { width: 250, height: 250, borderRadius: 15, marginBottom: 20 },
  btn: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 10 },
  btnTxt: { color: '#fff', fontWeight: 'bold' },
  ai: { color: '#4CAF50', marginTop: 20, fontStyle: 'italic' }
});