import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../components/CartContext';
import { categories, products } from '../../data/products';

export default function HomeScreen() {
  const [activeCat, setActiveCat] = useState('todos');
  const { addToCart, totalItems } = useCart();
  const router = useRouter();

  const filtered = activeCat === 'todos' ? products : products.filter(p => p.cat === activeCat);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>Super Conquista</Text>
          <Text style={styles.logoSub}>Setor Leste Universitário</Text>
        </View>
        <TouchableOpacity style={styles.cartBtn} onPress={() => router.push('/cart')}>
          <Text style={{ fontSize: 20 }}>🛒</Text>
          {totalItems > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{totalItems}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.banner}>
        <View>
          <View style={styles.bannerTag}><Text style={styles.bannerTagText}>Promoção da semana</Text></View>
          <Text style={styles.bannerTitle}>Até 30% OFF{'\n'}em hortifrúti</Text>
          <Text style={styles.bannerSub}>Válido até domingo</Text>
        </View>
        <Text style={{ fontSize: 48 }}>🥦</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catsScroll} contentContainerStyle={{ paddingHorizontal: 12, gap: 8 }}>
        {categories.map(c => (
          <TouchableOpacity key={c.key} style={[styles.chip, activeCat === c.key && styles.chipActive]} onPress={() => setActiveCat(c.key)}>
            <Text style={[styles.chipText, activeCat === c.key && styles.chipTextActive]}>{c.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.grid}>
        {filtered.map(p => (
          <TouchableOpacity key={p.id} style={styles.card} onPress={() => addToCart(p)}>
            <View style={styles.cardImg}><Text style={{ fontSize: 44 }}>{p.icon}</Text></View>
            <View style={styles.cardInfo}>
              {p.promo && <View style={styles.promoBadge}><Text style={styles.promoBadgeText}>PROMO</Text></View>}
              <Text style={styles.cardName}>{p.name}</Text>
              <Text style={styles.cardUnit}>{p.unit}</Text>
              <View style={styles.cardBottom}>
                <Text style={styles.cardPrice}>R$ {p.price.toFixed(2).replace('.', ',')}</Text>
                <View style={styles.addBtn}><Text style={{ color: '#fff', fontSize: 20 }}>+</Text></View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#1a7a3c', padding: 16, paddingTop: 50, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  logo: { color: '#fff', fontSize: 22, fontWeight: '600' },
  logoSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },
  cartBtn: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: -4, right: -4, backgroundColor: '#f5a623', borderRadius: 8, width: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  banner: { backgroundColor: '#f5a623', margin: 12, borderRadius: 14, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bannerTag: { backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2, alignSelf: 'flex-start', marginBottom: 6 },
  bannerTagText: { color: '#fff', fontSize: 10, fontWeight: '600' },
  bannerTitle: { color: '#fff', fontSize: 18, fontWeight: '700', lineHeight: 24 },
  bannerSub: { color: 'rgba(255,255,255,0.85)', fontSize: 12, marginTop: 4 },
  catsScroll: { maxHeight: 48, marginVertical: 8 },
  chip: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7, borderWidth: 0.5, borderColor: '#ddd' },
  chipActive: { backgroundColor: '#1a7a3c', borderColor: '#1a7a3c' },
  chipText: { fontSize: 12, color: '#666' },
  chipTextActive: { color: '#fff' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: 8, gap: 8 },
  card: { backgroundColor: '#fff', borderRadius: 12, width: '47%', overflow: 'hidden', borderWidth: 0.5, borderColor: '#eee' },
  cardImg: { backgroundColor: '#f9f9f9', alignItems: 'center', justifyContent: 'center', aspectRatio: 1 },
  cardInfo: { padding: 10 },
  promoBadge: { backgroundColor: '#e74c3c', borderRadius: 4, alignSelf: 'flex-start', paddingHorizontal: 6, paddingVertical: 2, marginBottom: 4 },
  promoBadgeText: { color: '#fff', fontSize: 9, fontWeight: '700' },
  cardName: { fontSize: 12, fontWeight: '600', color: '#222' },
  cardUnit: { fontSize: 11, color: '#999', marginTop: 2 },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  cardPrice: { fontSize: 15, fontWeight: '700', color: '#1a7a3c' },
  addBtn: { backgroundColor: '#1a7a3c', borderRadius: 13, width: 26, height: 26, alignItems: 'center', justifyContent: 'center' },
});