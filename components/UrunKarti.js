import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function UrunKarti({ urun, onPress }) {
  const indirimliFiyat = urun.discountPercentage
    ? urun.price * (1 - urun.discountPercentage / 100)
    : urun.price;

  return (
    <Pressable style={({ pressed }) => [styles.kart, pressed && styles.basili]} onPress={onPress}>
      <Image source={{ uri: urun.thumbnail }} style={styles.resim} resizeMode="contain" />
      <View style={styles.bilgiler}>
        <Text style={styles.kategori}>{urun.category}</Text>
        <Text style={styles.baslik} numberOfLines={2}>{urun.title}</Text>
        <View style={styles.fiyatSatiri}>
          <Text style={styles.fiyat}>${indirimliFiyat.toFixed(2)}</Text>
          {urun.discountPercentage > 0 ? (
            <Text style={styles.eskiFiyat}>${urun.price.toFixed(2)}</Text>
          ) : null}
        </View>
        <Text style={styles.puan}>★ {Number(urun.rating || 0).toFixed(1)}  ·  Detay için dokun</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#e7ebf3', alignItems: 'center' },
  basili: { opacity: 0.8 },
  resim: { width: 104, height: 104, marginRight: 12, backgroundColor: '#f8fafc', borderRadius: 12 },
  bilgiler: { flex: 1 },
  kategori: { color: '#64748b', fontSize: 11, textTransform: 'uppercase', marginBottom: 4 },
  baslik: { color: '#172554', fontSize: 15, fontWeight: '700', marginBottom: 8 },
  fiyatSatiri: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  fiyat: { color: '#2563eb', fontSize: 18, fontWeight: '800' },
  eskiFiyat: { color: '#94a3b8', fontSize: 13, textDecorationLine: 'line-through' },
  puan: { color: '#64748b', fontSize: 12, marginTop: 7 },
});
