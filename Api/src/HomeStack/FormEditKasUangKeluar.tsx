import { Alert, StyleSheet, View } from 'react-native';
import React, { useState, useEffect } from 'react';
import { Appbar, Button, Snackbar, TextInput } from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ipAddress } from '../../IpPublic';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FormEditKasUangKeluar({ navigation, route }: { navigation: any; route: any }) {
    const { notransaksi } = route.params;
    const [tgl, setTgl] = useState('');
    const [saveTgl, setSaveTgl] = useState('');
    const [jmluang, setJmluang] = useState('');
    const [ket, setKet] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [showDatePicker, setShowDatePicker] = useState(false);

    const getDetailData = async () => {
        const token = await AsyncStorage.getItem('userToken');
        try {
            const response = await fetch(`${ipAddress}/kas-keluar/detail/${notransaksi}`, {
                method: 'GET',
                headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
            });
            const res = await response.json();
            if (response.ok) {
                const detail = Array.isArray(res.data || res.msg) ? (res.data || res.msg)[0] : (res.data || res.msg);
                setKet(detail.keterangan_2220027);
                setJmluang(formatRupiah((detail.jumlahuang_2220027 || 0).toString()));
                setSaveTgl(detail.tanggal_2220027);
                setTgl(new Date(detail.tanggal_2220027).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }));
            }
        } catch (error) {
            Alert.alert('Error', `An error occurred: ${error}`);
        }
    };

    useEffect(() => { getDetailData(); }, []);

    const formatRupiah = (angka: any) => {
        let numberString = angka.replace(/[^\d]/g, '');
        let formatted = numberString.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        return 'Rp ' + formatted;
    };

    const handleUpdate = async () => {
        const userToken = await AsyncStorage.getItem('userToken');
        try {
            setLoading(true);
            const response = await fetch(`${ipAddress}/kas-keluar/update/${notransaksi}`, {
                method: 'PUT',
                headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: `Bearer ${userToken}` },
                body: JSON.stringify({
                    tgl: saveTgl,
                    jmluang: parseFloat(jmluang.replace(/[^\d]/g, '')),
                    ket,
                }),
            });
            if (response.status === 200 || response.status === 201) {
                setIsSuccess(true);
                setTimeout(() => { navigation.navigate('KeluarUang'); }, 1500);
            } else {
                const data = await response.json();
                setErrorMessage(data.message || 'Terjadi kesalahan');
            }
        } catch (error: any) {
            setErrorMessage('Error: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDateConfirm = (event: any, selectedDate?: Date) => {
        const currentDate = selectedDate || new Date();
        setTgl(currentDate.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }));
        setSaveTgl(currentDate.toISOString().split('T')[0]);
        setShowDatePicker(false);
    };

    return (
        <View style={styles.container}>
            <Appbar.Header>
                <Appbar.Action
                    icon={({ size, color }: any) => <Ionicons name="arrow-back" size={size} color={color} />}
                    onPress={() => navigation.goBack()}
                />
                <Appbar.Content title="Edit Kas Keluar" />
                <Appbar.Action icon={({ size, color }: any) => <Ionicons name="home" size={size} color={color} /> as any} onPress={() => navigation.replace('HomePage')} />
            </Appbar.Header>
            <View style={styles.formContainer}>
                <Button mode="outlined" onPress={() => setShowDatePicker(true)} style={styles.input}>
                    {tgl ? tgl : 'Pilih Tanggal'}
                </Button>
                {showDatePicker && (
                    <DateTimePicker value={new Date()} mode="date" display="default" onChange={handleDateConfirm} />
                )}
                <TextInput label="Jumlah Uang" value={jmluang} onChangeText={t => setJmluang(formatRupiah(t))} keyboardType="numeric" style={styles.input} />
                <TextInput label="Keterangan" value={ket} onChangeText={setKet} style={[styles.input, styles.inputMultiline]} multiline />
                <Button mode="contained" onPress={handleUpdate} style={styles.button} disabled={loading}>
                    {loading ? 'Tunggu Ya...' : 'Update'}
                </Button>
            </View>
            <Snackbar visible={!!errorMessage} onDismiss={() => setErrorMessage('')}>{errorMessage}</Snackbar>
            <Snackbar visible={isSuccess} onDismiss={() => setIsSuccess(false)}>Data berhasil diubah!</Snackbar>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#2575FC' },
    formContainer: { padding: 20 },
    input: { marginBottom: 10, backgroundColor: '#FFF' },
    inputMultiline: { height: 100 },
    button: { marginTop: 10, backgroundColor: '#FFA729' },
});
