import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { Button } from 'react-native-elements';
import Ionicons from 'react-native-vector-icons/Ionicons';
// import DateTimePicker from '@react-native-community/datetimepicker';
import { launchImageLibrary } from 'react-native-image-picker';
import { getContactById, editContact } from '../Database';
export default function FormEditContact({ navigation, route }) {
  const { id } = route.params;
  const [namalengkap, setNamalengkap] = useState('');
  const [nohp, setNohp] = useState('');
  const [email, setEmail] = useState('');
  const [alamat, setAlamat] = useState('');
  const [fotoprofile, setFotoprofile] = useState('');
  // const [showDatePicker, setShowDatePicker] = useState(false);
  // Ambil data berdasarkan id saat halaman di tampilkan
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getContactById(id);
        if (data) {
          setNamalengkap(data.namalengkap_2220027 || '');
          setNohp(data.nohp_2220027 || '');
          setEmail(data.email_2220027 || '');
          setAlamat(data.alamat_2220027 || '');
          setFotoprofile(data.fotoprofile_2220027 || '');
        } else {
          Alert.alert('Error', 'Data tidak ditemukan');
          navigation.goBack();
        }
      } catch (error) {
        console.error('Error mengambil data contactperson:', error);
        Alert.alert('Error', 'Gagal mengambil data: ' + error.message);
        navigation.goBack();
      }
    };
    fetchData();
  }, [id]);
  // Koding dibawah ini hampir sama dengan perintah pada form tambah
  const chooseImage = () => {
    const options = {
      mediaType: 'photo',
      maxWidth: 800,
      maxHeight: 600,
    };
    launchImageLibrary(options, response => {
      if (response.didCancel) {
        console.log('User canceled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else {
        const uri = response.assets?.[0]?.uri;
        setFotoprofile(uri); // Set gambar yang dipilih
      }
    });
  };
  // perintah untuk mengupdate data contact
  const updateDataContact = async () => {
    if (!namalengkap || !nohp) {
      Alert.alert('Peringatan', 'Nama dan No HP wajib diisi!');
      return;
    }
    try {
      await editContact(id, namalengkap, nohp, email, alamat, fotoprofile);
      Alert.alert('Berhasil', 'Data berhasil diperbarui');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Gagal', 'Tidak bisa memperbarui data');
    }
  };
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nama Lengkap"
        value={namalengkap}
        onChangeText={setNamalengkap}
      />
      <TextInput
        style={styles.input}
        placeholder="No HP"
        value={nohp}
        onChangeText={setNohp}
        keyboardType="phone-pad"
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Alamat"
        multiline
        value={alamat}
        onChangeText={setAlamat}
      />
      <TouchableOpacity style={styles.imagePickerButton} onPress={chooseImage}>
        {!fotoprofile ? (
          <>
            <Ionicons name="image" size={30} color="#000" />
            <Text style={styles.imageText}>Pilih Gambar</Text>
          </>
        ) : (
          <>
            <Image source={{ uri: fotoprofile }} style={styles.imagePreview} />
            <Text style={styles.imageText}>Gambar Terpilih</Text>
          </>
        )}
      </TouchableOpacity>
      <Button
        title="Update Contact"
        onPress={updateDataContact}
        icon={<Ionicons name="checkmark-circle" size={20} color="#fff" />}
        buttonStyle={{ backgroundColor: '#1abc02' }}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    marginTop: 20,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingLeft: 10,
    marginBottom: 15,
    backgroundColor: '#FFF',
  },
  datePickerButton: {
    height: 50,
    borderColor: '#ccc',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderRadius: 5,
    justifyContent: 'center',
    paddingLeft: 10,
    marginBottom: 15,
  },
  dateText: {
    fontSize: 16,
    color: '#000',
  },
  imagePickerButton: {
    height: 150,
    backgroundColor: '#FFF',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 10,
    flexDirection: 'column',
    gap: 10,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#000',
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginBottom: 10,
  },
  imageText: {
    color: '#000',
    fontSize: 16,
  },
});
