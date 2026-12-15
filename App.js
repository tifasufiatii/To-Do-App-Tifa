import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KUNCI = 'daftar-tugas';
const FILTER = {
  SEMUA: 'Semua',
  BELUM_SELESAI: 'Belum Selesai',
  SELESAI: 'Selesai',
};

export default function App() {
  const [teks, setTeks] = useState('');
  const [tugas, setTugas] = useState([]);
  const [siap, setSiap] = useState(false);
  const [filterAktif, setFilterAktif] = useState(FILTER.SEMUA);
  const [tugasDiedit, setTugasDiedit] = useState(null);
  const [judulEdit, setJudulEdit] = useState('');

  useEffect(() => {
    async function muat() {
      try {
        const data = await AsyncStorage.getItem(KUNCI);
        if (data) setTugas(JSON.parse(data));
      } catch (e) {
        console.log('Gagal memuat data', e);
      }
      setSiap(true);
    }
    muat();
  }, []);

  useEffect(() => {
    if (!siap) return;
    AsyncStorage.setItem(KUNCI, JSON.stringify(tugas)).catch((e) =>
      console.log('Gagal menyimpan data', e)
    );
  }, [tugas, siap]);

  function tambah() {
    const bersih = teks.trim();
    if (bersih === '') return;
    const baru = { id: Date.now().toString(), judul: bersih, selesai: false };
    setTugas((daftarSaatIni) => [baru, ...daftarSaatIni]);
    setTeks('');
  }

  function centang(id) {
    setTugas((daftarSaatIni) =>
      daftarSaatIni.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t))
    );
  }

  function hapus(id) {
    Alert.alert('Hapus Tugas?', 'Apakah kamu yakin ingin menghapus tugas ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => setTugas((daftarSaatIni) => daftarSaatIni.filter((t) => t.id !== id)),
      },
    ]);
  }

  function bukaEdit(tugasItem) {
    setTugasDiedit(tugasItem);
    setJudulEdit(tugasItem.judul);
  }

  function simpanEdit() {
    const judulBaru = judulEdit.trim();
    if (!judulBaru) {
      Alert.alert('Judul belum diisi', 'Judul tugas tidak boleh kosong.');
      return;
    }

    setTugas((daftarSaatIni) =>
      daftarSaatIni.map((t) =>
        t.id === tugasDiedit.id ? { ...t, judul: judulBaru } : t
      )
    );
    setTugasDiedit(null);
    setJudulEdit('');
  }

  function hapusSelesai() {
    const jumlahSelesai = tugas.filter((t) => t.selesai).length;
    if (jumlahSelesai === 0) {
      Alert.alert('Belum ada tugas selesai', 'Belum ada tugas yang dapat dihapus.');
      return;
    }

    Alert.alert('Hapus yang Selesai?', 'Semua tugas yang sudah selesai akan dihapus.', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => setTugas((daftarSaatIni) => daftarSaatIni.filter((t) => !t.selesai)),
      },
    ]);
  }

  const sisa = tugas.filter((t) => !t.selesai).length;
  const tugasTersaring = tugas.filter((t) => {
    if (filterAktif === FILTER.BELUM_SELESAI) return !t.selesai;
    if (filterAktif === FILTER.SELESAI) return t.selesai;
    return true;
  });
  const pilihanFilter = Object.values(FILTER);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.dekorasi}>❄️　🎄　⭐</Text>
        <Text style={styles.judul}>Daftar Tugas</Text>
        <Text style={styles.subjudul}>Christmas to-do list 🎁</Text>
        <Text style={styles.info}>{sisa} tugas belum selesai</Text>
      </View>

      <View style={styles.baris}>
        <TextInput
          style={styles.input}
          value={teks}
          onChangeText={setTeks}
          placeholder="Tulis tugas baru..."
          placeholderTextColor="#9B9180"
          onSubmitEditing={tambah}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.tombolTambah} onPress={tambah}>
          <Text style={styles.teksTambah}>＋ Tambah</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.barisFilter}>
        {pilihanFilter.map((filter) => {
          const aktif = filterAktif === filter;
          return (
            <TouchableOpacity
              key={filter}
              style={[styles.tombolFilter, aktif && styles.tombolFilterAktif]}
              onPress={() => setFilterAktif(filter)}
              accessibilityRole="button"
              accessibilityState={{ selected: aktif }}
            >
              <Text style={[styles.teksFilter, aktif && styles.teksFilterAktif]}>{filter}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.barisAksi}>
        <Text style={styles.labelDaftar}>Daftar kecil yang berarti ✨</Text>
        <TouchableOpacity onPress={hapusSelesai} style={styles.tombolHapusSelesai}>
          <Text style={styles.teksHapusSelesai}>Hapus yang Selesai</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tugasTersaring}
        keyExtractor={(item) => item.id}
        contentContainerStyle={tugasTersaring.length === 0 && styles.listKosong}
        ListEmptyComponent={
          <Text style={styles.kosong}>
            {tugas.length === 0 ? 'Belum ada tugas. Tambahkan yang pertama 🎅🏻' : 'Tidak ada tugas di filter ini ❄️'}
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <TouchableOpacity
              style={styles.itemTeks}
              onPress={() => centang(item.id)}
              onLongPress={() => bukaEdit(item)}
              delayLongPress={350}
              accessibilityRole="button"
              accessibilityLabel={`${item.judul}, ${item.selesai ? 'selesai' : 'belum selesai'}. Tekan untuk mengubah status, tekan lama untuk mengedit.`}
            >
              <View style={[styles.centang, item.selesai && styles.centangSelesai]}>
                {item.selesai && <Text style={styles.tandaCentang}>✓</Text>}
              </View>
              <View style={styles.teksItemWrap}>
                <Text style={[styles.judulItem, item.selesai && styles.selesai]}>{item.judul}</Text>
                <Text style={styles.petunjukEdit}>Tekan lama untuk mengedit</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => hapus(item.id)}
              style={styles.tombolHapus}
              accessibilityRole="button"
              accessibilityLabel={`Hapus ${item.judul}`}
            >
              <Text style={styles.hapus}>Hapus</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Modal
        visible={Boolean(tugasDiedit)}
        transparent
        animationType="fade"
        onRequestClose={() => setTugasDiedit(null)}
      >
        <View style={styles.lapisanModal}>
          <View style={styles.kartuModal}>
            <Text style={styles.judulModal}>Edit Tugas ✏️</Text>
            <Text style={styles.labelModal}>Perbarui judul tugasmu</Text>
            <TextInput
              style={styles.inputEdit}
              value={judulEdit}
              onChangeText={setJudulEdit}
              placeholder="Judul tugas"
              placeholderTextColor="#9B9180"
              autoFocus
              selectTextOnFocus
              returnKeyType="done"
              onSubmitEditing={simpanEdit}
            />
            <View style={styles.aksiModal}>
              <TouchableOpacity
                style={[styles.tombolModal, styles.tombolBatal]}
                onPress={() => {
                  setTugasDiedit(null);
                  setJudulEdit('');
                }}
              >
                <Text style={styles.teksBatal}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tombolModal, styles.tombolSimpan]}
                onPress={simpanEdit}
              >
                <Text style={styles.teksSimpan}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF8', paddingHorizontal: 20, paddingTop: 58 },
  header: { alignItems: 'center', marginBottom: 22 },
  dekorasi: { fontSize: 22, marginBottom: 5 },
  judul: { fontSize: 30, fontWeight: '800', color: '#C62828', letterSpacing: 0.2 },
  subjudul: { color: '#246B45', fontSize: 14, fontWeight: '600', marginTop: 3 },
  info: {
    fontSize: 13,
    color: '#786C5D',
    marginTop: 10,
    backgroundColor: '#F5EEDC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    overflow: 'hidden',
  },
  baris: { flexDirection: 'row', gap: 9, marginBottom: 14 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E8DDC6',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 15,
    color: '#3F493F',
  },
  tombolTambah: {
    backgroundColor: '#246B45',
    borderRadius: 14,
    paddingHorizontal: 15,
    justifyContent: 'center',
    shadowColor: '#246B45',
    shadowOpacity: 0.16,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  teksTambah: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  barisFilter: { flexDirection: 'row', gap: 7, marginBottom: 17 },
  tombolFilter: {
    flex: 1,
    minHeight: 39,
    paddingHorizontal: 5,
    borderRadius: 12,
    backgroundColor: '#F5EEDC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tombolFilterAktif: { backgroundColor: '#246B45' },
  teksFilter: { color: '#665C4E', fontSize: 12, fontWeight: '600' },
  teksFilterAktif: { color: '#FFFFFF' },
  barisAksi: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },
  labelDaftar: { color: '#246B45', fontSize: 14, fontWeight: '700', flexShrink: 1 },
  tombolHapusSelesai: { paddingVertical: 7, paddingLeft: 8 },
  teksHapusSelesai: { color: '#C62828', fontSize: 12, fontWeight: '700' },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F1EBDD',
    shadowColor: '#6E604D',
    shadowOpacity: 0.07,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  itemTeks: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  centang: {
    width: 23,
    height: 23,
    borderWidth: 1.5,
    borderColor: '#B7CBB8',
    borderRadius: 8,
    marginRight: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centangSelesai: { backgroundColor: '#246B45', borderColor: '#246B45' },
  tandaCentang: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
  teksItemWrap: { flex: 1 },
  judulItem: { fontSize: 15, color: '#37443A', fontWeight: '600' },
  selesai: { textDecorationLine: 'line-through', color: '#A5A69F' },
  petunjukEdit: { color: '#B0A692', fontSize: 10, marginTop: 4 },
  tombolHapus: { paddingVertical: 7, paddingLeft: 10 },
  hapus: { color: '#C62828', fontWeight: '700', fontSize: 12 },
  listKosong: { flexGrow: 1 },
  kosong: { color: '#8C8272', textAlign: 'center', marginTop: 34, fontSize: 14 },
  lapisanModal: {
    flex: 1,
    backgroundColor: 'rgba(35, 45, 37, 0.42)',
    justifyContent: 'center',
    padding: 24,
  },
  kartuModal: {
    backgroundColor: '#FFFDF8',
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E5B85C',
  },
  judulModal: { color: '#C62828', fontSize: 21, fontWeight: '800' },
  labelModal: { color: '#786C5D', fontSize: 13, marginTop: 6, marginBottom: 14 },
  inputEdit: {
    borderWidth: 1,
    borderColor: '#E8DDC6',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    color: '#37443A',
    paddingHorizontal: 13,
    paddingVertical: 12,
    fontSize: 15,
  },
  aksiModal: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 18 },
  tombolModal: { borderRadius: 11, paddingHorizontal: 17, paddingVertical: 11 },
  tombolBatal: { backgroundColor: '#F5EEDC' },
  tombolSimpan: { backgroundColor: '#246B45' },
  teksBatal: { color: '#665C4E', fontWeight: '700' },
  teksSimpan: { color: '#FFFFFF', fontWeight: '700' },
});
