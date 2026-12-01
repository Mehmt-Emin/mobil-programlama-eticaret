import React, { useEffect, useState } from 'react';
import {
  View, Text, Image, ScrollView, Pressable, ActivityIndicator, StyleSheet
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSepet } from '../../context/SepetContext';

export default function UrunDetay() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { sepeteEkle } = useSepet();
  const [urun, setUrun] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');
  const [eklendi, setEklendi] = useState(false);

  useEffect(() => {
    let aktif = true;
    async function getir() {
      try {
        setYukleniyor(true);
        setHata('');
        setUrun(null);
        const cevap = await fetch(`https://dummyjson.com/products/${id}`);
        if (!cevap.ok) throw new Error('Ürün bulunamadı.');
        const veri = await cevap.json();
        if (aktif) setUrun(veri);
      } catch (error) {
        if (aktif) setHata(error.message || 'Ürün yüklenemedi.');
      } finally {
        if (aktif) setYukleniyor(false);
      }
    }
    if (id) getir();
    return () => { aktif = false; };
  }, [id]);

  const indirimliFiyat = urun
    ? urun.price * (1 - (urun.discountPercentage || 0) / 100)
    : 0;

  function sepeteEkleVeGit() {
    sepeteEkle(urun);
    setEklendi(true);
    router.push('/sepet');
  }

  return (
    <>
      <Stack.Screen options={{ title: urun ? urun.title : 'Ürün Detayı' }} />
      <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
        {yukleniyor ? (
          <View style={styles.orta}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text style={styles.yukleme}>Ürün bilgileri getiriliyor...</Text>
          </View>
        ) : hata ? (
          <View style={styles.orta}><Text style={styles.hata}>{hata}</Text></View>
        ) : urun ? (
          <ScrollView contentContainerStyle={styles.icerik}>
            <View style={styles.resimKutu}>
              <Image source={{ uri: urun.thumbnail }} style={styles.resim} resizeMode="contain" />
              {urun.discountPercentage > 0 ? (
                <View style={styles.indirimRozeti}><Text style={styles.indirimYazi}>%{Number(urun.discountPercentage).toFixed(0)} İNDİRİM</Text></View>
              ) : null}
            </View>
            <Text style={styles.kategori}>{urun.category}</Text>
            <Text style={styles.baslik}>{urun.title}</Text>
            <Text style={styles.puan}>★ {Number(urun.rating || 0).toFixed(1)}  ·  Stok: {urun.stock}</Text>
            <View style={styles.fiyatKutu}>
              <Text style={styles.fiyat}>${indirimliFiyat.toFixed(2)}</Text>
              {urun.discountPercentage > 0 ? <Text style={styles.eskiFiyat}>${urun.price.toFixed(2)}</Text> : null}
              {urun.discountPercentage > 0 ? <Text style={styles.indirimOrani}>%{Number(urun.discountPercentage).toFixed(1)} indirim</Text> : null}
            </View>
            <Text style={styles.aciklamaBaslik}>Ürün açıklaması</Text>
            <Text style={styles.aciklama}>{urun.description}</Text>
            <View style={styles.bilgiSatiri}>
              <Text style={styles.bilgiEtiket}>Marka</Text>
              <Text style={styles.bilgiDeger}>{urun.brand || 'Belirtilmemiş'}</Text>
            </View>
            <View style={styles.bilgiSatiri}>
              <Text style={styles.bilgiEtiket}>Kategori</Text>
              <Text style={styles.bilgiDeger}>{urun.category}</Text>
            </View>
            <Pressable style={styles.buton} onPress={sepeteEkleVeGit}>
              <Text style={styles.butonYazi}>🛒  Sepete Ekle</Text>
            </Pressable>
          </ScrollView>
        ) : null}
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fb' },
  icerik: { padding: 18, paddingBottom: 35 },
  resimKutu: { backgroundColor: '#fff', borderRadius: 18, height: 260, alignItems: 'center', justifyContent: 'center', marginBottom: 18, borderWidth: 1, borderColor: '#e7ebf3' },
  resim: { width: '90%', height: '90%' },
  indirimRozeti: { position: 'absolute', top: 14, left: 14, backgroundColor: '#dc2626', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 },
  indirimYazi: { color: '#fff', fontWeight: '800', fontSize: 11 },
  kategori: { color: '#64748b', textTransform: 'uppercase', fontSize: 11, fontWeight: '700', marginBottom: 6 },
  baslik: { color: '#172554', fontSize: 23, fontWeight: '800', marginBottom: 8 },
  puan: { color: '#64748b', fontSize: 13, marginBottom: 16 },
  fiyatKutu: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 9, backgroundColor: '#fff', borderRadius: 14, padding: 15, marginBottom: 22 },
  fiyat: { color: '#2563eb', fontSize: 25, fontWeight: '900' },
  eskiFiyat: { color: '#94a3b8', textDecorationLine: 'line-through', fontSize: 15 },
  indirimOrani: { color: '#16a34a', fontWeight: '700', fontSize: 12 },
  aciklamaBaslik: { color: '#172554', fontSize: 17, fontWeight: '800', marginBottom: 8 },
  aciklama: { color: '#475569', fontSize: 14, lineHeight: 23, marginBottom: 18 },
  bilgiSatiri: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  bilgiEtiket: { color: '#64748b', fontSize: 13 },
  bilgiDeger: { color: '#172554', fontSize: 13, fontWeight: '700', maxWidth: '60%', textAlign: 'right' },
  buton: { backgroundColor: '#2563eb', borderRadius: 13, padding: 16, alignItems: 'center', marginTop: 24 },
  butonYazi: { color: '#fff', fontSize: 16, fontWeight: '800' },
  orta: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  yukleme: { color: '#64748b', marginTop: 12 },
  hata: { color: '#dc2626', fontSize: 16 },
});
