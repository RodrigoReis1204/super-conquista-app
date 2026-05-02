import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../components/CartContext';
import { categories, products } from '../../data/products';

export default function CatalogScreen() {
  const [activeCat, setActiveCat] = useState('todos');
  const [search, setSearch] = useState('');
  const { addToCart } = useCart();

  const filtered = products.filter(p => {
    const matchCat = activeCat === 'todos' || p.cat === activeCat;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Produtos</Text>
        <Text style={styles.sub}>Super Conquista</Text>
      </View>

      <View style={styles.searchBox}>
        <Text style={{ fontSize: 16 }}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar produto..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor="#999"
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catsScroll} contentContainerStyle={{ paddingHorizontal: 12, gap: 8 }}>
        {categories.map(c => (
          <TouchableOpacity key={c.key} style={[styles.chip, activeCat === c.key && styles.chipActive]} onPress={() => setActiveCat(c.key)}>
            <Text style={[styles.chipText, activeCat === c.key && styles.chipTextActive]}>{c.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.grid}>
        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Text style={{ fontSize: 48 }}>🔍</Text>
            <Text style={styles.emptyText}>Nenhum produto encontrado</Text>
          </View>
        )}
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
  header: { backgroundColor: '#1a7a3c', padding: 16, paddingTop: 50 },
  title: { color: '#fff', fontSize: 22, fontWeight: '600' },
  sub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', margin: 12, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 0.5, borderColor: '#ddd', gap: 8 },
  searchInput: { flex: 1, fontSize: 14, color: '#222' },
  catsScroll: { maxHeight: 48, marginBottom: 8 },
  chip: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7, borderWidth: 0.5, borderColor: '#ddd' },
  chipActive: { backgroundColor: '#1a7a3c', borderColor: '#1a7a3c' },
  chipText: { fontSize: 12, color: '#666' },
  chipTextActive: { color: '#fff' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: 8, gap: 8, paddingBottom: 80 },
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
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40, width: '100%' },
  emptyText: { fontSize: 14, color: '#999', marginTop: 8 },
});