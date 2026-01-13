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
import { simpanContact } from '../Database';

export default function FormTambahContact({ navigation }) {
  const [namalengkap, setNamalengkap] = useState('');
  const [nohp, setNohp] = useState('');
  const [email, setEmail] = useState('');
  const [alamat, setAlamat] = useState('');
  const [fotoprofile, setFotoprofile] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const showDatepicker = () => {
    setShowDatePicker(true);
  };
  const handleDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || new Date();
    setShowDatePicker(Platform.OS === 'ios' ? true : false);
    // We don't need tanggal field for contact, but we keep the date picker implementation for consistency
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
        const uri = response.assets?.[0]?.uri;
        console.log(uri);
        setFotoprofile(uri);
      }
    });
  };
  const simpanDataContact = async () => {
    if (!namalengkap || !nohp) {
      Alert.alert('Peringatan', 'Nama dan No HP wajib diisi!');
      return;
    }
    try {
      await simpanContact(namalengkap, nohp, email, alamat, fotoprofile);
      navigation.goBack();
    } catch (error) {
      console.error('Error menambah contactperson:', error);
      Alert.alert('Gagal', 'Tidak bisa menambahkan data');
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nama Lengkap</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan nama lengkap"
        value={namalengkap}
        onChangeText={setNamalengkap}
      />

      <Text style={styles.label}>No HP</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan nomor HP"
        value={nohp}
        onChangeText={setNohp}
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <Text style={styles.label}>Alamat</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Masukkan alamat lengkap"
        multiline
        value={alamat}
        onChangeText={setAlamat}
      />

      <Text style={styles.label}>Foto Profil</Text>
      <TouchableOpacity style={styles.imagePickerButton} onPress={chooseImage}>
        {!fotoprofile ? (
          <>
            <Ionicons name="image" size={30} color="#000" />
            <Text style={styles.imageText}>Tap untuk memilih gambar</Text>
          </>
        ) : (
          <>
            <Image source={{ uri: fotoprofile }} style={styles.imagePreview} />
            <Text style={styles.imageText}>Tap untuk mengubah gambar</Text>
          </>
        )}
      </TouchableOpacity>

      <Button
        title="Simpan Contact"
        onPress={simpanDataContact}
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
