import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Image,
  SafeAreaView,
  TextInput,
  Animated,
  ImageBackground,
} from 'react-native';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons, MaterialCommunityIcons, Ionicons, Feather } from '@expo/vector-icons';

const API_URL = 'https://itireact-native-day3.vercel.app/';

const categories = [
  { id: '1', name: 'All', icon: 'home', family: 'MaterialIcons' },
  { id: '2', name: 'Fashion', icon: 'tshirt-crew', family: 'MaterialCommunityIcons' },
  { id: '3', name: 'Electronics', icon: 'devices', family: 'MaterialIcons' },
  { id: '4', name: 'Groceries', icon: 'shopping-cart', family: 'MaterialIcons' },
];

const HomeScreen = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [coverImage, setCoverImage] = useState(null);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('1');
  const { favoritesCount } = useFavorites();
  const { cartCount } = useCart();
  const navigation = useNavigation();
  const searchAnimation = new Animated.Value(0);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredProducts([]);
      return;
    }

    const filtered = products.filter(product =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [searchQuery, products]);

  useEffect(() => {
    Animated.timing(searchAnimation, {
      toValue: showSearch ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [showSearch]);

  const fetchData = async () => {
    try {
      const response = await axios.get(API_URL);
      setProducts(response.data.products);
      setCoverImage(response.data.coverImages[1]);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
    if (showSearch) {
      setSearchQuery('');
    }
  };

  const toggleShowAll = () => {
    setShowAllProducts(!showAllProducts);
  };

  const searchHeight = searchAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 50],
  });

  const renderHeader = () => (
    <>
      <View style={styles.header}>
        {showSearch && (
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search products..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
          </View>
        )}

        <View style={styles.categoriesContainer}>
          <FlatList
            horizontal
            data={categories}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.categoryItem,
                  selectedCategory === item.id && styles.selectedCategory,
                ]}
                onPress={() => setSelectedCategory(item.id)}
              >
                <View style={[
                  styles.categoryIcon,
                  selectedCategory === item.id && styles.selectedCategoryIcon
                ]}>
                  {item.family === 'MaterialIcons' && (
                    <MaterialIcons 
                      name={item.icon} 
                      size={24} 
                      color={selectedCategory === item.id ? "#fff" : "#666"} 
                    />
                  )}
                  {item.family === 'MaterialCommunityIcons' && (
                    <MaterialCommunityIcons 
                      name={item.icon} 
                      size={24} 
                      color={selectedCategory === item.id ? "#fff" : "#666"} 
                    />
                  )}
                </View>
                <Text style={[
                  styles.categoryText,
                  selectedCategory === item.id && styles.selectedCategoryText
                ]}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.categoriesList}
          />
        </View>
        
        {(!showSearch || !searchQuery) && coverImage && (
          <View style={styles.bannerContainer}>
            <ImageBackground
              source={{ uri: coverImage }}
              style={styles.bannerImage}
              imageStyle={styles.bannerImageStyle}
            >
              <View style={styles.bannerOverlay}>
                <Text style={styles.bannerTitle}>Summer Collection</Text>
                <Text style={styles.bannerSubtitle}>Up to 50% off</Text>
                <TouchableOpacity style={styles.shopNowButton}>
                  <Text style={styles.shopNowText}>Shop Now</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>
        )}
      </View>

      {(!showSearch || !searchQuery) && (
        <>
          <View style={styles.featuredSection}>
            <View style={styles.featuredHeader}>
              <Text style={styles.sectionTitle}>Featured Products</Text>
              <TouchableOpacity onPress={toggleShowAll}>
                <Text style={styles.showAllText}>
                  {showAllProducts ? 'Show Less' : 'Show All'}
                </Text>
              </TouchableOpacity>
            </View>

            <FlatList
              horizontal
              data={products.slice(0, 5)}
              renderItem={({ item }) => (
                <ProductCard
                  product={{
                    ...item,
                    name: item.title,
                    image: item.thumbnail,
                    price: item.price,
                  }}
                  horizontal
                />
              )}
              keyExtractor={(item) => item.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredList}
            />
          </View>

          {showAllProducts && (
            <View style={styles.allProductsSection}>
              <Text style={styles.sectionTitle}>All Products</Text>
            </View>
          )}
        </>
      )}
    </>
  );

  const renderProduct = ({ item }) => {
    if (showSearch && searchQuery) {
      return (
        <ProductCard
          product={{
            ...item,
            name: item.title,
            image: item.thumbnail,
            price: item.price,
          }}
        />
      );
    }
    
    if (!showAllProducts) return null;
    
    return (
      <ProductCard
        product={{
          ...item,
          name: item.title,
          image: item.thumbnail,
          price: item.price,
        }}
      />
    );
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={showSearch && searchQuery ? filteredProducts : products}
        renderItem={renderProduct}
        ListHeaderComponent={renderHeader}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.productList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          showSearch && searchQuery ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No results found</Text>
              <Text style={styles.emptySubtext}>Try a different search term</Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: 16,
  },
  searchContainer: {
    overflow: 'hidden',
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  bannerContainer: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
  },
  bannerImageStyle: {
    borderRadius: 12,
  },
  bannerOverlay: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 20,
    justifyContent: 'center',
    height: '100%',
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: {width: -1, height: 1},
    textShadowRadius: 10,
  },
  bannerSubtitle: {
    color: '#FFFFFF',
    fontSize: 18,
    marginBottom: 16,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: {width: -1, height: 1},
    textShadowRadius: 10,
  },
  shopNowButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  shopNowText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
  },
  featuredSection: {
    paddingHorizontal: 16,
  },
  featuredHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  showAllText: {
    color: '#666',
    fontSize: 14,
  },
  featuredList: {
    paddingRight: 16,
  },
  allProductsSection: {
    padding: 16,
    paddingTop: 24,
  },
  productList: {
    padding: 8,
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  categoriesContainer: {
    marginBottom: 20,
  },
  categoriesList: {
    paddingHorizontal: 16,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 24,
  },
  categoryIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  selectedCategoryIcon: {
    backgroundColor: '#000',
  },
  selectedCategory: {
    opacity: 1,
  },
  categoryText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  selectedCategoryText: {
    color: '#000',
    fontWeight: '600',
  },
});

export default HomeScreen;
