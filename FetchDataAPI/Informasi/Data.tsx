import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Avatar, Card } from 'react-native-elements';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { createTables, getInformasi, hapusInformasi } from '../Database';

export default function Data({ navigation }) {
  const [informasi, setInformasi] = useState([]);
  const [filteredInformasi, setFilteredInformasi] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const openModal = item => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedItem(null);
  };
  useEffect(() => {
    createTables(); // pastikan tabel dibuat dulu
    fetchData();
  }, []);

  // Refresh data setiap kali screen mendapat focus (misalnya setelah kembali dari form)
  useFocusEffect(
    React.useCallback(() => {
      fetchData();
    }, []),
  );

  useEffect(() => {
    // Filter data berdasarkan judul saat searchQuery berubah
    if (searchQuery.trim() === '') {
      setFilteredInformasi(informasi);
    } else {
      const filtered = informasi.filter(item =>
        item.judul_2220027.toLowerCase().includes(searchQuery.toLowerCase()),
      );
      setFilteredInformasi(filtered);
    }
  }, [searchQuery, informasi]);

  const fetchData = async () => {
    try {
      const data = await getInformasi();
      setInformasi(data);
      setFilteredInformasi(data);
    } catch (error) {
      console.error('Error mengambil data informasi:', error);
    }
  };
  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };
  const renderItem = ({ item }) => (
    <View
      style={{
        flexDirection: 'row',
        marginHorizontal: 10,
        marginVertical: 5,
        backgroundColor: 'white',
        borderRadius: 5,
        elevation: 5,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Avatar
        source={
          item.gambar_2220027
            ? { uri: item.gambar_2220027 }
            : require('../../assets/images/blackhole.jpg')
        }
        rounded
        size="large"
      />
      <View
        style={{
          flex: 1,
          marginLeft: 10,
          justifyContent: 'center',
        }}
      >
        <Text style={styles.title}>{item.judul_2220027}</Text>
        <Text style={styles.subtitle}>{item.tanggal_2220027}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {item.deskripsi_2220027}
        </Text>
      </View>
      <TouchableOpacity onPress={() => openModal(item)}>
        <Ionicons name="arrow-forward" size={28} color="#2596be" />
      </TouchableOpacity>
    </View>
  );
  const handleEdit = item => {
    // Navigasi ke halaman edit yang terdaftar di stack: FormEditInformasi
    navigation.navigate('FormEditInformasi', { id: item.id });
  };

  const handleDelete = async item => {
    Alert.alert('Konfirmasi', 'Apakah anda yakin ingin menghapus data ini?', [
      {
        text: 'Batal',
        style: 'cancel',
      },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          try {
            await hapusInformasi(item.id);
            Alert.alert('Sukses', 'Data berhasil dihapus!');
            closeModal();
            await fetchData();
          } catch (error) {
            Alert.alert('Gagal', 'Terjadi kesalahan saat menghapus data.');
            console.error(error);
          }
          closeModal();
          await fetchData(); // Refresh data after delete
        },
      },
    ]);
  };
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari berdasarkan judul..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <Ionicons
          name="search"
          size={20}
          color="#666"
          style={styles.searchIcon}
        />
      </View>
      <FlatList
        data={filteredInformasi}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={{ marginTop: 20 }}>
            <Text style={{ textAlign: 'center', color: '#999' }}>
              Data tidak ditemukan
            </Text>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('FormAddInformasi')}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
      {showModal && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={showModal}
          onRequestClose={closeModal}
        >
          <View style={styles.modalBackground}>
            <View style={styles.modalContainer}>
              <ScrollView showsVerticalScrollIndicator={false}>
                {/* Isi konten modal */}
                <Card>
                  <Card.Title style={styles.modalTitle}>
                    {selectedItem?.judul_2220027}
                  </Card.Title>
                  <Card.Divider />
                  {selectedItem?.gambar_2220027 && (
                    <Card.Image
                      source={{ uri: selectedItem.gambar_2220027 }}
                      style={styles.imagePreview}
                    />
                  )}
                  <Text style={styles.modalDate}>
                    {selectedItem?.tanggal_2220027}
                  </Text>
                  <Text style={styles.modalDesc}>
                    {selectedItem?.deskripsi_2220027}
                  </Text>
                </Card>
              </ScrollView>
              {/* Tombol close */}
              <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
                <Ionicons name="close" size={14} color="#fff" />
              </TouchableOpacity>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  marginTop: 20,
                }}
              >
                <TouchableOpacity
                  style={styles.btnEdit}
                  onPress={() => {
                    if (selectedItem?.id) {
                      navigation.navigate('FormEditInformasi', {
                        id: selectedItem.id,
                      });
                      setShowModal(false);
                    }
                  }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <Ionicons name="create" size={20} color="#fff" />
                    <Text style={styles.btnText}>Edit</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.btnHapus}
                  onPress={() => handleDelete(selectedItem)}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <Ionicons name="trash" size={20} color="#fff" />
                    <Text style={styles.btnText}>Hapus</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    margin: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
    padding: 5,
  },
  searchIcon: {
    padding: 10,
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '90%',
    maxHeight: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignSelf: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },
  modalDate: {
    fontSize: 14,
    color: '#888',
    marginBottom: 10,
  },
  modalDesc: {
    fontSize: 16,
    marginBottom: 10,
  },
  modalImage: {
    alignSelf: 'center',
    marginBottom: 10,
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },
  closeButton: {
    position: 'absolute',
    top: -10,
    right: -10,
    backgroundColor: 'rgba(254, 0, 0, 0.97)',
    borderRadius: 20,
    padding: 10,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  btnEdit: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#542dc1',
    padding: 10,
    borderRadius: 5,
  },
  btnHapus: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f30404',
    padding: 10,
    borderRadius: 5,
  },
  btnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  container: {
    flex: 1,
    backgroundColor: '#f7f9fc',
  },
  title: {
    fontWeight: 'bold',
    color: '#000',
    fontSize: 16,
  },
  subtitle: {
    color: '#666',
    fontSize: 14,
    marginBottom: 4,
  },
  desc: {
    color: '#555',
    fontSize: 13,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#2596be',
    borderRadius: 30,
    padding: 15,
    elevation: 5,
  },
});
