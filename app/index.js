import React, { useCallback, useEffect, useState } from 'react';
import {
  View, Text, FlatList, ActivityIndicator, Pressable, StyleSheet,
  TextInput, RefreshControl
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import UrunKarti from '../components/UrunKarti';
import { useSepet } from '../context/SepetContext';

export default function AnaSayfa() {
  const router = useRouter();
  const { toplamAdet } = useSepet();
  const [urunler, setUrunler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [yenileniyor, setYenileniyor] = useState(false);
  const [hata, setHata] = useState('');
  const [arama, setArama] = useState('');

  const urunleriGetir = useCallback(async (aramaMetni = '') => {
    try {
      setHata('');
      setYukleniyor(true);
      const url = aramaMetni.trim()
        ? `https://dummyjson.com/products/search?q=${encodeURIComponent(aramaMetni.trim())}&limit=20`
        : 'https://dummyjson.com/products?limit=20';
      const cevap = await fetch(url);
      if (!cevap.ok) throw new Error('Ürünler alınamadı. Lütfen tekrar deneyin.');
      const veri = await cevap.json();
      setUrunler(Array.isArray(veri.products) ? veri.products : []);
    } catch (error) {
      setHata(error.message || 'Bağlantı kurulamadı.');
    } finally {
      setYukleniyor(false);
      setYenileniyor(false);
    }
  }, []);

  useEffect(() => { urunleriGetir(); }, [urunleriGetir]);

  const yenile = () => {
    setYenileniyor(true);
    urunleriGetir(arama);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <View style={styles.ustAlan}>
        <View style={styles.baslikSatiri}>
          <View>
            <Text style={styles.miniBaslik}>HOŞ GELDİNİZ</Text>
            <Text style={styles.baslik}>Keşfet ve alışverişe başla</Text>
          </View>
          <Pressable style={styles.sepetButon} onPress={() => router.push('/sepet')}>
            <Text style={styles.sepetIkon}>🛒</Text>
            <Text style={styles.sepetYazi}>Sepet ({toplamAdet})</Text>
          </Pressable>
        </View>
        <View style={styles.aramaAlani}>
          <Text style={styles.aramaIkon}>⌕</Text>
          <TextInput
            value={arama}
            onChangeText={setArama}
            onSubmitEditing={() => urunleriGetir(arama)}
            placeholder="Ürün ara (ör. phone)"
            placeholderTextColor="#94a3b8"
            style={styles.aramaInput}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
          <Pressable style={styles.araButon} onPress={() => urunleriGetir(arama)}>
            <Text style={styles.araButonYazi}>Ara</Text>
          </Pressable>
        </View>
        <View style={styles.listeBaslikSatiri}>
          <Text style={styles.listeBaslik}>{arama.trim() ? 'Arama sonuçları' : 'Popüler ürünler'}</Text>
          <Text style={styles.urunSayisi}>{urunler.length} ürün</Text>
        </View>
      </View>

      {yukleniyor ? (
        <View style={styles.orta}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.yuklemeYazi}>Ürünler yükleniyor...</Text>
        </View>
      ) : hata ? (
        <View style={styles.orta}>
          <Text style={styles.hata}>{hata}</Text>
          <Pressable style={styles.tekrarButon} onPress={() => urunleriGetir(arama)}>
            <Text style={styles.tekrarYazi}>Tekrar dene</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={urunler}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <UrunKarti urun={item} onPress={() => router.push(`/urun/${item.id}`)} />
          )}
          contentContainerStyle={styles.liste}
          ListEmptyComponent={<Text style={styles.bosYazi}>Aramanızla eşleşen ürün bulunamadı.</Text>}
          refreshControl={<RefreshControl refreshing={yenileniyor} onRefresh={yenile} />}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fb' },
  ustAlan: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8, backgroundColor: '#f5f7fb' },
  baslikSatiri: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  miniBaslik: { color: '#64748b', fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 5 },
  baslik: { color: '#172554', fontSize: 19, fontWeight: '800', maxWidth: 205 },
  sepetButon: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2563eb', paddingHorizontal: 12, paddingVertical: 11, borderRadius: 12 },
  sepetIkon: { fontSize: 15, marginRight: 6 },
  sepetYazi: { color: '#fff', fontWeight: '700', fontSize: 12 },
  aramaAlani: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 13, paddingLeft: 12, paddingRight: 5, height: 48 },
  aramaIkon: { color: '#64748b', fontSize: 24, marginRight: 7 },
  aramaInput: { flex: 1, color: '#172554', fontSize: 14, paddingVertical: 8 },
  araButon: { backgroundColor: '#172554', borderRadius: 9, paddingHorizontal: 15, paddingVertical: 9 },
  araButonYazi: { color: '#fff', fontWeight: '700', fontSize: 12 },
  listeBaslikSatiri: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 10 },
  listeBaslik: { color: '#172554', fontSize: 17, fontWeight: '800' },
  urunSayisi: { color: '#64748b', fontSize: 12 },
  liste: { paddingHorizontal: 16, paddingBottom: 24 },
  orta: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  yuklemeYazi: { color: '#64748b', marginTop: 12 },
  hata: { color: '#dc2626', textAlign: 'center', marginBottom: 14 },
  tekrarButon: { backgroundColor: '#2563eb', paddingHorizontal: 18, paddingVertical: 11, borderRadius: 10 },
  tekrarYazi: { color: '#fff', fontWeight: '700' },
  bosYazi: { textAlign: 'center', color: '#64748b', marginTop: 40 },
});
