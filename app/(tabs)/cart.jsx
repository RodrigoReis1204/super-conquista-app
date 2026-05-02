import { Alert, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../components/CartContext';

export default function CartScreen() {
  const { cart, addToCart, removeFromCart, clearCart, totalItems, totalPrice } = useCart();
  const items = Object.values(cart);

  const handleWhatsApp = () => {
    if (items.length === 0) {
      Alert.alert('Carrinho vazio', 'Adicione produtos antes de fazer o pedido.');
      return;
    }
    const itemsList = items.map(i => `• ${i.name} x${i.qty} = R$ ${(i.price * i.qty).toFixed(2).replace('.', ',')}`).join('\n');
    const msg = `Olá! Gostaria de fazer um pedido:\n\n${itemsList}\n\nTotal: R$ ${totalPrice.toFixed(2).replace('.', ',')}`;
    Linking.openURL(`https://wa.me/5562999999999?text=${encodeURIComponent(msg)}`);
  };

  if (items.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Meu Carrinho</Text>
        </View>
        <View style={styles.empty}>
          <Text style={{ fontSize: 64, marginBottom: 16 }}>🛒</Text>
          <Text style={styles.emptyTitle}>Carrinho vazio</Text>
          <Text style={styles.emptySub}>Adicione produtos para fazer seu pedido</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meu Carrinho</Text>
        <TouchableOpacity onPress={() => Alert.alert('Limpar carrinho', 'Deseja remover todos os itens?', [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Limpar', style: 'destructive', onPress: clearCart }
        ])}>
          <Text style={styles.clearBtn}>Limpar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {items.map(item => (
          <View key={item.id} style={styles.card}>
            <Text style={{ fontSize: 36, width: 50, textAlign: 'center' }}>{item.icon}</Text>
            <View style={styles.cardInfo}>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardPrice}>R$ {item.price.toFixed(2).replace('.', ',')} / {item.unit}</Text>
              <View style={styles.qtyRow}>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => removeFromCart(item.id)}>
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qtyNum}>{item.qty}</Text>
                <TouchableOpacity style={styles.qtyBtn} onPress={() => addToCart(item)}>
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.itemTotal}>
              R$ {(item.price * item.qty).toFixed(2).replace('.', ',')}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total ({totalItems} itens)</Text>
          <Text style={styles.totalVal}>R$ {totalPrice.toFixed(2).replace('.', ',')}</Text>
        </View>
        <TouchableOpacity style={styles.whatsappBtn} onPress={handleWhatsApp}>
          <Text style={{ fontSize: 20 }}>💬</Text>
          <Text style={styles.whatsappText}>Pedir pelo WhatsApp</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#1a7a3c', padding: 16, paddingTop: 50, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: '#fff', fontSize: 22, fontWeight: '600' },
  clearBtn: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: '#222', marginBottom: 8 },
  emptySub: { fontSize: 14, color: '#999', textAlign: 'center' },
  list: { padding: 12, gap: 10, paddingBottom: 160 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 0.5, borderColor: '#eee' },
  cardInfo: { flex: 1 },
  cardName: { fontSize: 14, fontWeight: '600', color: '#222' },
  cardPrice: { fontSize: 12, color: '#999', marginTop: 2 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 },
  qtyBtn: { backgroundColor: '#f0f0f0', borderRadius: 12, width: 26, height: 26, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { fontSize: 16, fontWeight: '600', color: '#333' },
  qtyNum: { fontSize: 15, fontWeight: '600', minWidth: 20, textAlign: 'center', color: '#222' },
  itemTotal: { fontSize: 14, fontWeight: '700', color: '#1a7a3c' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#fff', padding: 16, paddingBottom: 32, borderTopWidth: 0.5, borderTopColor: '#eee' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  totalLabel: { fontSize: 14, color: '#666' },
  totalVal: { fontSize: 20, fontWeight: '700', color: '#222' },
  whatsappBtn: { backgroundColor: '#25d366', borderRadius: 12, padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  whatsappText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});