import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';

const { width } = Dimensions.get('window');

const ProductDetailsScreen = ({ route }) => {
  const { product } = route.params;
  const navigation = useNavigation();
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedImage, setSelectedImage] = useState(product.images[0]);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.thumbnail,
      color: selectedColor,
    });
    navigation.navigate('Cart');
  };

  const renderColorOption = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.colorOption,
        { backgroundColor: item },
        selectedColor === item && styles.selectedColor,
      ]}
      onPress={() => setSelectedColor(item)}
    />
  );

  const renderImageThumbnail = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.imageThumbnail,
        selectedImage === item && styles.selectedThumbnail,
      ]}
      onPress={() => setSelectedImage(item)}
    >
      <Image source={{ uri: item }} style={styles.thumbnailImage} />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: selectedImage }} style={styles.image} />
      
      <FlatList
        horizontal
        data={product.images}
        renderItem={renderImageThumbnail}
        keyExtractor={(item) => item}
        style={styles.thumbnailList}
        showsHorizontalScrollIndicator={false}
      />
      
      <View style={styles.detailsContainer}>
        <Text style={styles.name}>{product.title}</Text>
        <Text style={styles.price}>{product.price}</Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.sectionTitle}>Colors</Text>
        <FlatList
          horizontal
          data={product.colors}
          renderItem={renderColorOption}
          keyExtractor={(item) => item}
          style={styles.colorList}
          showsHorizontalScrollIndicator={false}
        />
        
        <View style={styles.divider} />
        
        <Text style={styles.description}>{product.description}</Text>
        
        <TouchableOpacity 
          style={styles.addToCartButton}
          onPress={handleAddToCart}
        >
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  image: {
    width: width,
    height: width,
    resizeMode: 'cover',
  },
  thumbnailList: {
    padding: 10,
  },
  imageThumbnail: {
    width: 60,
    height: 60,
    marginHorizontal: 5,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  selectedThumbnail: {
    borderColor: '#000',
    borderWidth: 2,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    borderRadius: 4,
  },
  detailsContainer: {
    padding: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  price: {
    fontSize: 20,
    color: '#666',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  colorList: {
    marginBottom: 10,
  },
  colorOption: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  selectedColor: {
    borderWidth: 2,
    borderColor: '#000',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 20,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 20,
  },
  addToCartButton: {
    backgroundColor: '#000',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  addToCartText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default ProductDetailsScreen;
