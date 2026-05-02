import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../components/CartContext';
import { products } from '../../data/products';

const promos = products.filter(p => p.promo);

const oldPrices = { 1: 5.99, 5: 5.49, 9: 9.99 };
const colors = { 1: '#f5a623', 5: '#1a7a3c', 9: '#e74c3c' };

export default function PromosScreen() {
  const { addToCart } = useCart();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Promoções</Text>
        <Text style={styles.sub}>Ofertas da semana</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {promos.map(p => {
          const oldPrice = oldPrices[p.id] || p.price * 1.3;
          const discount = Math.round((1 - p.price / oldPrice) * 100);
          const color = colors[p.id] || '#1a7a3c';

          return (
            <View key={p.id} style={styles.card}>
              <View style={[styles.cardTop, { backgroundColor: color }]}>
                <View>
                  <Text style={styles.cardName}>{p.name}</Text>
                  <Text style={styles.cardCat}>{p.cat} · {p.unit}</Text>
                </View>
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>-{discount}%</Text>
                </View>
              </View>

              <View style={styles.cardBody}>
                <Text style={{ fontSize: 48, textAlign: 'center', marginBottom: 8 }}>{p.icon}</Text>
                <View style={styles.prices}>
                  <Text style={styles.oldPrice}>R$ {oldPrice.toFixed(2).replace('.', ',')}</Text>
                  <Text style={styles.newPrice}>R$ {p.price.toFixed(2).replace('.', ',')}</Text>
                </View>
              </View>

              <TouchableOpacity
                style={[styles.addBtn, { backgroundColor: color }]}
                onPress={() => addToCart(p)}
              >
                <Text style={styles.addBtnText}>Adicionar ao carrinho</Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#1a7a3c', padding: 16, paddingTop: 50 },
  title: { color: '#fff', fontSize: 22, fontWeight: '600' },
  sub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },
  list: { padding: 12, gap: 12, paddingBottom: 80 },
  card: { backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden', borderWidth: 0.5, borderColor: '#eee' },
  cardTop: { padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardName: { color: '#fff', fontSize: 16, fontWeight: '600' },
  cardCat: { color: 'rgba(255,255,255,0.85)', fontSize: 12, marginTop: 2 },
  discountBadge: { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  discountText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  cardBody: { padding: 16, alignItems: 'center' },
  prices: { flexDirection: 'row', alignItems: 'baseline', gap: 10 },
  oldPrice: { fontSize: 14, color: '#999', textDecorationLine: 'line-through' },
  newPrice: { fontSize: 24, fontWeight: '700', color: '#222' },
  addBtn: { margin: 12, marginTop: 0, borderRadius: 10, padding: 13, alignItems: 'center' },
  addBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});