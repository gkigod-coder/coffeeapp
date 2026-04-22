import React, { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const categories = ['Espresso', 'Latte', 'Tea', 'Dessert'];

const featuredItems = [
  { name: 'Caramel Cloud Latte', detail: 'Silky espresso, caramel cream, and cold foam.', price: '₱5.90' },
  { name: 'Butter Croissant Set', detail: 'Fresh-baked pastry with your favorite hot drink.', price: '₱7.40' },
];

export default function HomeScreen() {
  const [searchText, setSearchText] = useState('');

  const handleReserve = () => {
    Alert.alert('Table Reserved', 'Your coffee corner is ready for today at 4:30 PM.');
  };

  const handleOrder = () => {
    Alert.alert('Order Started', 'We saved your favorites so you can order faster.');
  };

  const handleContact = () => {
    Alert.alert('Contact Us', 'Call us at +62 812-3456-7890 for catering and bulk orders.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#5c0f1d" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerCard}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Open Daily 7 AM - 9 PM</Text>
          </View>
          <Text style={styles.shopName}>Cozy Chen's Cafe</Text>
          <Text style={styles.shopTagline}>
            Handcrafted coffee, warm pastries, and a calm space for your best conversations.
          </Text>

          <TextInput
            placeholder="Search drinks or desserts"
            placeholderTextColor="#9d6d78"
            value={searchText}
            onChangeText={setSearchText}
            style={styles.searchInput}
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.primaryButton} activeOpacity={0.85} onPress={handleOrder}>
              <Text style={styles.primaryButtonText}>Order Now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.85} onPress={handleReserve}>
              <Text style={styles.secondaryButtonText}>Reserve Seat</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Promo</Text>
          <View style={styles.promoCard}>
            <View style={styles.promoTopRow}>
              <Text style={styles.promoLabel}>This Week</Text>
              <Text style={styles.promoDiscount}>20% OFF</Text>
            </View>
            <Text style={styles.promoTitle}>Buy 1 Signature Latte, Get 1 Pastry Half Price</Text>
            <Text style={styles.promoDescription}>
              Perfect for morning meetings, study sessions, or a slow afternoon break.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Menu Categories</Text>
          <View style={styles.categoryRow}>
            {categories.map((category) => (
              <View key={category} style={styles.categoryChip}>
                <Text style={styles.categoryText}>{category}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Picks</Text>
          {featuredItems.map((item) => (
            <View key={item.name} style={styles.menuCard}>
              <View style={styles.menuTextWrap}>
                <Text style={styles.menuName}>{item.name}</Text>
                <Text style={styles.menuDetail}>{item.detail}</Text>
              </View>
              <Text style={styles.menuPrice}>{item.price}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          <View style={styles.contactCard}>
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>Address</Text>
              <Text style={styles.contactValue}>Jl. Sunset Brew No. 18, Central City</Text>
            </View>
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>Phone</Text>
              <Text style={styles.contactValue}>+62 812-3456-7890</Text>
            </View>
            <View style={styles.contactRow}>
              <Text style={styles.contactLabel}>Instagram</Text>
              <Text style={styles.contactValue}>@gretchensweetsips</Text>
            </View>

            <TouchableOpacity style={styles.contactButton} activeOpacity={0.85} onPress={handleContact}>
              <Text style={styles.contactButtonText}>Contact Shop</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#5c0f1d',
  },
  content: {
    padding: 20,
    paddingBottom: 36,
    gap: 20,
  },
  headerCard: {
    backgroundColor: '#fff5f4',
    borderRadius: 28,
    padding: 22,
    shadowColor: '#24040a',
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 6,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#8f1d33',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 16,
  },
  badgeText: {
    color: '#fff7f5',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  shopName: {
    color: '#4f0f1d',
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 38,
  },
  shopTagline: {
    color: '#7a4450',
    fontSize: 15,
    lineHeight: 24,
    marginTop: 10,
    marginBottom: 18,
  },
  searchInput: {
    backgroundColor: '#ffe6ea',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#4f0f1d',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f0bcc7',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#b51f3b',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff8f6',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#f9d9df',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ecb6c1',
  },
  secondaryButtonText: {
    color: '#8f1d33',
    fontSize: 15,
    fontWeight: '700',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#fff5f4',
  },
  promoCard: {
    backgroundColor: '#7a1027',
    borderRadius: 24,
    padding: 20,
  },
  promoTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  promoLabel: {
    color: '#ffd7df',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  promoDiscount: {
    color: '#fff4f6',
    fontSize: 14,
    fontWeight: '800',
  },
  promoTitle: {
    color: '#fff8f7',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 30,
    marginBottom: 10,
  },
  promoDescription: {
    color: '#f6cfd7',
    fontSize: 15,
    lineHeight: 23,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryChip: {
    backgroundColor: '#fff0f2',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#efc0c9',
  },
  categoryText: {
    color: '#8f1d33',
    fontSize: 14,
    fontWeight: '700',
  },
  menuCard: {
    backgroundColor: '#fff5f4',
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
    borderWidth: 1,
    borderColor: '#f1cbd1',
  },
  menuTextWrap: {
    flex: 1,
    gap: 6,
  },
  menuName: {
    color: '#4f0f1d',
    fontSize: 17,
    fontWeight: '700',
  },
  menuDetail: {
    color: '#8b5b66',
    fontSize: 14,
    lineHeight: 21,
  },
  menuPrice: {
    color: '#b51f3b',
    fontSize: 18,
    fontWeight: '800',
  },
  contactCard: {
    backgroundColor: '#fff5f4',
    borderRadius: 24,
    padding: 20,
    gap: 14,
  },
  contactRow: {
    gap: 4,
  },
  contactLabel: {
    color: '#b51f3b',
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  contactValue: {
    color: '#4f0f1d',
    fontSize: 15,
    lineHeight: 22,
  },
  contactButton: {
    marginTop: 6,
    backgroundColor: '#4f0f1d',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  contactButtonText: {
    color: '#fff8f6',
    fontSize: 15,
    fontWeight: '700',
  },
});
