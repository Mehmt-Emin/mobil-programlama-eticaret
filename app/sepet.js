import React from 'react';
import {
  View, Text, FlatList, Image, Pressable, StyleSheet
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useSepet } from '../context/SepetContext';

export default function SepetSayfasi() {
  const router = useRouter();
  const { sepet, urunSil, adetArtir, adetAzalt, toplamTutar, toplamAdet } = useSepet();

  function urunSatiri({ item }) {
    return (
      <View style={styles.kart}>
        <Image source={{ uri: item.thumbnail }} style={styles.resim} resizeMode="contain" />
        <View style={styles.bilgiler}>
          <Text style={styles.urunAdi} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.fiyat}>${item.price.toFixed(2)}</Text>
          <View style={styles.adetAlani}>
            <Pressable style={styles.adetButon} onPress={() => adetAzalt(item.id)}><Text style={styles.adetButonYazi}>−</Text></Pressable>
            <Text style={styles.adet}>{item.adet}</Text>
            <Pressable style={styles.adetButon} onPress={() => adetArtir(item.id)}><Text style={styles.adetButonYazi}>+</Text></Pressable>
          </View>
          <Pressable onPress={() => urunSil(item.id)}><Text style={styles.sil}>Ürünü sepetten sil</Text></Pressable>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      {sepet.length === 0 ? (
        <View style={styles.bosSepet}>
          <Text style={styles.bosIkon}>🛒</Text>
          <Text style={styles.bosBaslik}>Sepetin şu an boş</Text>
          <Text style={styles.bosYazi}>Beğendiğin ürünleri ekleyerek alışverişe başlayabilirsin.</Text>
          <Pressable style={styles.buton} onPress={() => router.replace('/')}>
            <Text style={styles.butonYazi}>Alışverişe dön</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <View style={styles.ustAlan}>
            <Text style={styles.baslik}>Sepetim</Text>
            <Text style={styles.altBaslik}>{toplamAdet} adet ürün sepetinde</Text>
          </View>
          <FlatList
            data={sepet}
            keyExtractor={(item) => String(item.id)}
            renderItem={urunSatiri}
            contentContainerStyle={styles.liste}
          />
          <View style={styles.altAlan}>
            <View style={styles.toplamSatiri}>
              <Text style={styles.toplamEtiket}>Genel toplam</Text>
              <Text style={styles.toplam}>${toplamTutar.toFixed(2)}</Text>
            </View>
            <Pressable style={styles.buton} onPress={() => router.replace('/')}>
              <Text style={styles.butonYazi}>Alışverişe devam et</Text>
            </Pressable>
            <Text style={styles.not}>Bu uygulama eğitim amaçlıdır. Gerçek ödeme alınmaz.</Text>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fb' },
  ustAlan: { padding: 18, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e7ebf3' },
  baslik: { color: '#172554', fontSize: 23, fontWeight: '800' },
  altBaslik: { color: '#64748b', marginTop: 4, fontSize: 13 },
  liste: { padding: 14, paddingBottom: 20 },
  kart: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 15, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#e7ebf3' },
  resim: { width: 96, height: 104, marginRight: 12, backgroundColor: '#f8fafc', borderRadius: 10 },
  bilgiler: { flex: 1, justifyContent: 'center' },
  urunAdi: { color: '#172554', fontWeight: '700', fontSize: 14, marginBottom: 6 },
  fiyat: { color: '#2563eb', fontSize: 16, fontWeight: '800', marginBottom: 8 },
  adetAlani: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  adetButon: { width: 30, height: 30, borderRadius: 8, backgroundColor: '#eaf0ff', alignItems: 'center', justifyContent: 'center' },
  adetButonYazi: { color: '#1d4ed8', fontSize: 20, fontWeight: '700', lineHeight: 23 },
  adet: { color: '#172554', fontSize: 15, fontWeight: '700', marginHorizontal: 14 },
  sil: { color: '#dc2626', fontSize: 12, fontWeight: '700' },
  altAlan: { padding: 18, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e2e8f0' },
  toplamSatiri: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  toplamEtiket: { color: '#64748b', fontSize: 14 },
  toplam: { color: '#172554', fontSize: 24, fontWeight: '900' },
  buton: { backgroundColor: '#2563eb', padding: 15, borderRadius: 12, alignItems: 'center' },
  butonYazi: { color: '#fff', fontSize: 15, fontWeight: '800' },
  not: { color: '#94a3b8', textAlign: 'center', fontSize: 10, marginTop: 10 },
  bosSepet: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 },
  bosIkon: { fontSize: 52, marginBottom: 15 },
  bosBaslik: { color: '#172554', fontSize: 21, fontWeight: '800', marginBottom: 8 },
  bosYazi: { color: '#64748b', textAlign: 'center', lineHeight: 21, marginBottom: 22 },
});
