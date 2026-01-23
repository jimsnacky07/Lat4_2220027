import { StyleSheet, Text, View, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import { ipAddress } from '../IpPublic';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    ActivityIndicator,
    Appbar,
    Button,
    Snackbar,
    TextInput,
} from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function FormValidasiScanQR({ route, navigation }: any) {
    const { noReferensi, data } = route.params;
    const [resultData, setResultData] = useState<any>(data || null);
    const [resultJumlahUang, setResultJumlahUang] = useState(data ? data.jumlahuang_2220027.toString() : '');
    const [loading, setLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [pesan, setPesan] = useState('');
    const formatRupiah = (angka: string) => {
        let numberString = angka.replace(/[^\d]/g, '');
        let formatted = numberString.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        return 'Rp ' + formatted;
    };
    const ambilData = async () => {
        const token = await AsyncStorage.getItem('userToken');
        try {
            const response = await fetch(
                `${ipAddress}/minta-uang/detail/${noReferensi}`,
                {
                    method: 'GET',
                    headers: {
                        Accept: 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                },
            );
            const res = await response.json();
            if (res.status === true) {
                const data = res.data || res.result;
                setResultData(data);
                setResultJumlahUang(data.jumlahuang_2220027.toString());
                console.log(data);
            } else {
                Alert.alert('Error', res.pesan);
            }
        } catch (error) {
            Alert.alert('Error', `An error occurred: ${error}`);
        }
    };
    useEffect(() => {
        if (!data) {
            ambilData();
        }
    }, [data]);
    const prosesPermintaan = async () => {
        setLoading(true);
        Alert.alert('Konfirmasi', 'Proses Permintaan Uang ini ?', [
            {
                text: 'Batal',
                style: 'cancel',
                onPress: async () => {
                    setLoading(false);
                },
            },
            {
                text: 'Ya, Kirim',
                style: 'destructive',
                onPress: async () => {
                    const userToken = await AsyncStorage.getItem('userToken');
                    try {
                        const response = await fetch(
                            `${ipAddress}/minta-uang/proses-permintaan/${noReferensi}`,
                            {
                                method: 'PUT',
                                headers: {
                                    Accept: 'application/json',
                                    'Content-Type': 'application/json',
                                    Authorization: `Bearer ${userToken}`,
                                },
                                body: JSON.stringify({
                                    jmluang: resultJumlahUang,
                                }),
                            },
                        );
                        const res = await response.json();
                        console.log('Response from server:', res); // LOG FULL RESPONSE

                        if (res.status === true) {
                            setIsSuccess(true);
                            setPesan(res.pesan);
                        } else {
                            const errorMessage = res.pesan || res.message || res.error || 'Terjadi kesalahan pada server';
                            Alert.alert('Gagal', errorMessage);
                            console.log('Error message:', errorMessage);
                        }
                    } catch (error) {
                        Alert.alert('Error', `An error occurred: ${error}`);
                    } finally {
                        setLoading(false);
                    }
                },
            },
        ]);
    }
    return (
        <View style={styles.container}>
            <Appbar.Header>
                <Appbar.Action
                    icon={({ size, color }: any) => <Ionicons name="arrow-back" size={size} color={color} />}
                    onPress={() => navigation.goBack()}
                />
                <Appbar.Content titleStyle={{ fontSize: 18 }} title="Permintaan Uang"
                />
                <Appbar.Action
                    icon={({ size, color }: any) => <Ionicons name="home" size={size} color={color} />}
                    onPress={() => navigation.replace('MainApp')}
                />
            </Appbar.Header>
            <View style={styles.formContainer}>
                <TextInput
                    label="Permintaan Uang"
                    value={
                        resultData ? formatRupiah(resultData.jumlahuang_2220027.toString()) :
                            '0'
                    }
                    style={styles.inputText}
                    right={<TextInput.Icon icon={({ size, color }: any) => <Ionicons name="cash" size={size} color={color} />} />}
                    textColor="#330bb7"
                    disabled={true}
                />
                <TextInput
                    label="Nama User Yang Minta"
                    value={resultData ? resultData.dari_namauser : '-'}
                    style={styles.inputText}
                    right={<TextInput.Icon icon={({ size, color }: any) => <Ionicons name="person" size={size} color={color} />} />}
                    textColor="#330bb7"
                    disabled={true}
                />
                <Button
                    icon={({ size, color }: any) => <Ionicons name="checkmark-done-circle" size={size} color={color} />}
                    mode="contained"
                    onPress={prosesPermintaan}
                    style={{ marginTop: 30 }}
                >
                    Proses Permintaan
                </Button>
            </View>
            {loading && (
                <View style={styles.overlay}>
                    <ActivityIndicator size="large" color="#fff" />
                </View>
            )}
            {isSuccess && (
                <Snackbar
                    visible={true}
                    onDismiss={() => {
                        setIsSuccess(false);
                        navigation.replace('MainApp');
                    }}
                    duration={2500}
                >
                    {pesan}
                </Snackbar>
            )}
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    formContainer: {
        flex: 1,
        padding: 16,
    },
    inputText: {
        backgroundColor: 'white',
        marginTop: 10,
        elevation: 3,
        fontWeight: 'bold',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
});