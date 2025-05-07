import React, { useState, useEffect } from 'react';
import { StyleSheet, View, TouchableOpacity, Text, ImageBackground } from 'react-native';
import axios from 'axios';

const API_URL = 'https://itireact-native-day3.vercel.app/';

const SplashScreen = ({ navigation }) => {
  const [welcomeImage, setWelcomeImage] = useState(null);

  useEffect(() => {
    fetchWelcomeImage();
  }, []);

  const fetchWelcomeImage = async () => {
    try {
      const response = await axios.get(API_URL);
      setWelcomeImage(response.data.welcomeImages[0]);
    } catch (error) {
      console.error('Error fetching welcome image:', error);
    }
  };

  if (!welcomeImage) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ImageBackground
      source={{ uri: welcomeImage }}
      style={styles.container}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Welcome to GemStore!</Text>
        <Text style={styles.subtitle}>The home for a fashionista</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.replace('Home')}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
    padding: 30,
    paddingBottom: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 30,
    opacity: 0.8,
  },
  button: {
    backgroundColor: 'transparent',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default SplashScreen;
