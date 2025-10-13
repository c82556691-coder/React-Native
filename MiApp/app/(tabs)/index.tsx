import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { products, categories } from '../../data/products';
import { useCart, Product } from '../../contexts/CartContext';
import { Colors, Spacing, BorderRadius, FontSizes, Shadows } from '../../constants/theme';
import Toast from 'react-native-toast-message';
import ProductCard from '../../components/ProductCard';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function ProductsScreen() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchText, setSearchText] = useState('');
  const { addToCart, getTotalItems } = useCart();
  const router = useRouter();

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    Toast.show({
      type: 'success',
      text1: '🛒 Producto agregado',
      text2: `${product.name} se agregó al carrito`,
      position: 'bottom',
      visibilityTime: 2000,
      topOffset: 60,
    });
  };

  const renderProduct = ({ item, index }: { item: Product; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 100)}>
      <ProductCard
        product={item}
        onAddToCart={handleAddToCart}
      />
    </Animated.View>
  );

  const renderCategory = (category: string, index: number) => (
    <Animated.View key={category} entering={FadeInUp.delay(index * 50)}>
      <TouchableOpacity
        style={[
          styles.categoryButton,
          selectedCategory === category && styles.categoryButtonActive
        ]}
        onPress={() => setSelectedCategory(category)}
        activeOpacity={0.7}
      >
        {selectedCategory === category ? (
          <LinearGradient
            colors={[Colors.primary, Colors.primaryDark]}
            style={styles.categoryGradient}
          >
            <Text style={styles.categoryTextActive}>{category}</Text>
          </LinearGradient>
        ) : (
          <Text style={styles.categoryText}>{category}</Text>
        )}
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      
      {/* Header con gradiente */}
      <LinearGradient
        colors={[Colors.primary, Colors.primaryDark]}
        style={styles.header}
      >
        <Animated.View entering={FadeInDown} style={styles.headerContent}>
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>Tienda Virtual</Text>
            <TouchableOpacity
              style={styles.cartButton}
              onPress={() => router.push('/cart')}
              activeOpacity={0.8}
            >
              <BlurView intensity={20} style={styles.cartBlur}>
                <Text style={styles.cartButtonText}>
                  🛒 {getTotalItems()}
                </Text>
              </BlurView>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.headerSubtitle}>
            Descubre productos increíbles
          </Text>
        </Animated.View>
      </LinearGradient>

      {/* Buscador mejorado */}
      <View style={styles.searchContainer}>
        <Input
          placeholder="Buscar productos..."
          value={searchText}
          onChangeText={setSearchText}
          leftIcon={<Text style={styles.searchIcon}>🔍</Text>}
          containerStyle={styles.searchInputContainer}
        />
      </View>

      {/* Categorías con animación */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((category, index) => renderCategory(category, index))}
      </ScrollView>

      {/* Lista de productos mejorada */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.productsList}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: Spacing.sm }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  
  // Header mejorado
  header: {
    paddingTop: 50,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  headerContent: {
    gap: Spacing.sm,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FontSizes.xxxl,
    fontWeight: '800',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: FontSizes.md,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  
  // Botón de carrito mejorado
  cartButton: {
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  cartBlur: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  cartButtonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: FontSizes.sm,
  },
  
  // Búsqueda mejorada
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    marginTop: -Spacing.lg,
    marginBottom: Spacing.md,
    zIndex: 1,
  },
  searchInputContainer: {
    marginBottom: 0,
    ...Shadows.medium,
  },
  searchIcon: {
    fontSize: FontSizes.lg,
  },
  
  // Categorías mejoradas
  categoriesContainer: {
    marginBottom: Spacing.md,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  categoryButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  categoryButtonActive: {
    borderColor: 'transparent',
  },
  categoryGradient: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  categoryText: {
    color: Colors.textSecondary,
    fontWeight: '600',
    fontSize: FontSizes.sm,
  },
  categoryTextActive: {
    color: 'white',
    fontWeight: '700',
    fontSize: FontSizes.sm,
  },
  
  // Lista de productos
  productsList: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  row: {
    justifyContent: 'space-between',
  },
});
