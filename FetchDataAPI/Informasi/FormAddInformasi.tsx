import React, { useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button } from 'react-native-elements';
import { launchImageLibrary } from 'react-native-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { simpanInformasi } from '../Database';

export default function FormTambahInformasi({ navigation }) {
  const [judul, setJudul] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [tanggal, setTanggal] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [gambar, setGambar] = useState('');
  const showDatepicker = () => {
    setShowDatePicker(true);
  };
  const handleDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || tanggal;
    setShowDatePicker(Platform.OS === 'ios' ? true : false);
    setTanggal(currentDate);
  };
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
        const uri = response.assets[0].uri;
        console.log(uri);
        setGambar(uri);
      }
    });
  };
  const simpanDataInformasi = async () => {
    if (!judul || !deskripsi || !gambar) {
      Alert.alert('Peringatan', 'Semua field harus diisi!');
      return;
    }
    try {
      await simpanInformasi(judul, deskripsi, gambar, tanggal.toISOString());
      navigation.goBack();
    } catch (error) {
      console.error('Error menambah informasi:', error);
      Alert.alert('Gagal', 'Tidak bisa menambahkan data');
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Judul Informasi</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan judul informasi"
        value={judul}
        onChangeText={setJudul}
      />

      <Text style={styles.label}>Deskripsi</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Masukkan deskripsi lengkap"
        multiline
        value={deskripsi}
        onChangeText={setDeskripsi}
      />

      <Text style={styles.label}>Tanggal</Text>
      <TouchableOpacity
        style={styles.datePickerButton}
        onPress={showDatepicker}
      >
        <Text style={styles.dateText}>
          {tanggal.toLocaleDateString() || 'Pilih Tanggal'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.label}>Gambar</Text>
      <TouchableOpacity style={styles.imagePickerButton} onPress={chooseImage}>
        {!gambar ? (
          <>
            <Ionicons name="image" size={30} color="#000" />
            <Text style={styles.imageText}>Tap untuk memilih gambar</Text>
          </>
        ) : (
          <>
            <Image source={{ uri: gambar }} style={styles.imagePreview} />
            <Text style={styles.imageText}>Tap untuk mengubah gambar</Text>
          </>
        )}
      </TouchableOpacity>

      <Button
        title="Simpan Informasi"
        onPress={simpanDataInformasi}
        icon={<Ionicons name="save-outline" size={20} color="#fff" />}
        buttonStyle={styles.submitButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    backgroundColor: '#FFF',
    fontSize: 16,
  },
  datePickerButton: {
    height: 50,
    borderColor: '#ddd',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderRadius: 8,
    justifyContent: 'center',
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  dateText: {
    fontSize: 16,
    color: '#333',
  },
  imagePickerButton: {
    height: 150,
    backgroundColor: '#FFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 10,
    flexDirection: 'column',
    gap: 10,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#ddd',
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginBottom: 10,
  },
  imageText: {
    color: '#666',
    fontSize: 16,
  },
  submitButton: {
    backgroundColor: '#2596be',
    borderRadius: 8,
    padding: 12,
  },
});
