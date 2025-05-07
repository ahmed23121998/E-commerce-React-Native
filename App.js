import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import BottomTabNavigator from './navigation/BottomTabNavigator';
import ProductDetailsScreen from './screens/ProductDetailsScreen';
import SearchScreen from './screens/SearchScreen';
import { FavoritesProvider } from './context/FavoritesContext';
import { CartProvider } from './context/CartContext';
import SplashScreen from './screens/SplashScreen';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <FavoritesProvider>
      <CartProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Stack.Navigator
            initialRouteName="Splash"
            screenOptions={{
              headerStyle: {
                backgroundColor: '#FFFFFF',
                elevation: 0,
                shadowOpacity: 0,
              },
              headerTitleStyle: {
                fontWeight: '600',
              },
              headerShown: false
            }}
          >
            <Stack.Screen 
              name="Splash" 
              component={SplashScreen}
              options={{
                headerShown: false
              }}
            />
            <Stack.Screen 
              name="Home" 
              component={BottomTabNavigator}
              options={{
                headerShown: false
              }}
            />
            <Stack.Screen 
              name="ProductDetails" 
              component={ProductDetailsScreen}
              options={({ route }) => ({ 
                title: route.params?.product?.name || 'Product Details',
                headerTitleStyle: {
                  fontSize: 18,
                  fontWeight: '600',
                }
              })}
            />
            <Stack.Screen 
              name="Search" 
              component={SearchScreen}
              options={{
                title: 'Search Products',
                headerTitleStyle: {
                  fontSize: 18,
                  fontWeight: '600',
                }
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </FavoritesProvider>
  );
};

export default App;
