import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, TextInput, Button, Snackbar } from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ipAddress } from '../../IpPublic';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FormTambahUangMasuk({ navigation }: { navigation: any }) {
  const [tgl, setTgl] = useState('');
  const [savedTgl, setSavedTgl] = useState('');
  const [jmluang, setJmlUang] = useState('');
  const [ket, setKet] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const setEmpty = () => {
    setTgl('');
    setSavedTgl('');
    setJmlUang('');
    setKet('');
  };

  const formatRupiah = (angka: any) => {
    let number = angka.replace(/[^\d]/g, '');
    return 'Rp ' + number.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const handleChange = (input: any) => {
    setJmlUang(formatRupiah(input));
  };

  const handleSubmit = async () => {
    const userToken = await AsyncStorage.getItem('userToken');
    try {
      setLoading(true);
      const response = await fetch(`${ipAddress}/kas-masuk/save`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
        body: JSON.stringify({
          tgl: savedTgl,
          jmluang: parseInt(jmluang.replace(/[^\d]/g, ''), 10),
          ket,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setIsSuccess(true);
        setErrorMessage('');
        setTimeout(() => {
          navigation.navigate('MasukUang');
        }, 1500);
      } else {
        setErrorMessage(data.message || 'Terjadi kesalahan');
      }
    } catch (error) {
      setErrorMessage('Terjadi kesalahan jaringan');
    } finally {
      setLoading(false);
    }
  };

  const handleDateConfirm = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || new Date();
    setTgl(currentDate.toLocaleDateString('id-ID'));
    setSavedTgl(currentDate.toISOString().split('T')[0]);
    setShowDatePicker(false);
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Action
          icon={({ size, color }: any) => <Ionicons name="arrow-back" size={size} color={color} />}
          onPress={() => navigation.goBack()}
        />
        <Appbar.Content title="Tambah Kas Masuk" />
        <Appbar.Action icon={({ size, color }: any) => <Ionicons name="home" size={size} color={color} /> as any} onPress={() => navigation.replace('HomePage')} />
      </Appbar.Header>

      <View style={styles.formContainer}>
        <Button
          mode="outlined"
          onPress={() => setShowDatePicker(true)}
          style={styles.input}
        >
          {tgl || 'Pilih Tanggal'}
        </Button>

        {showDatePicker && (
          <DateTimePicker
            value={new Date()}
            mode="date"
            display="default"
            onChange={handleDateConfirm}
            style={styles.date}
          />
        )}

        <TextInput
          label="Jumlah Uang"
          value={jmluang}
          onChangeText={handleChange}
          keyboardType="numeric"
          style={styles.input}
        />

        <TextInput
          label="Keterangan"
          value={ket}
          onChangeText={setKet}
          style={[styles.input, styles.inputMultiline]}
          multiline
        />

        <Button
          mode="contained"
          onPress={handleSubmit}
          style={styles.button}
          loading={loading}
        >
          Simpan
        </Button>
      </View>

      <Snackbar visible={!!errorMessage} onDismiss={() => setErrorMessage('')}>
        {errorMessage}
      </Snackbar>

      <Snackbar visible={isSuccess} onDismiss={() => setIsSuccess(false)}>
        Data berhasil disimpan
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  formContainer: {
    padding: 20,
  },
  input: {
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  inputMultiline: {
    height: 100,
  },
  button: {
    marginTop: 10,
    backgroundColor: '#FFA729',
  },
  date: {
    backgroundColor: '#FFA729',
  },
});
