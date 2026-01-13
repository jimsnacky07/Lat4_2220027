import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import {
    Appbar,
    TextInput,
    Button,
    Snackbar,
    Text,
    ActivityIndicator,
} from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ipAddress } from '../../IpPublic';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FormKirimUang({ navigation }: { navigation: any }) {
    const [jmluang, setJmluang] = useState('');
    const [emailPenerima, setEmailPenerima] = useState('');
    const [errorEmail, setErrorEmail] = useState('');
    const [errorJmluang, setErrorJmluang] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const [pesanSukses, setpesanSukses] = useState('');

    const handleChange = (input: any) => {
        const cleanedInput = input.replace(/[^\d]/g, '');
        setJmluang(formatRupiah(cleanedInput));
    };

    const formatRupiah = (angka: any) => {
        let numberString = angka.replace(/[^\d]/g, '');
        let formatted = numberString.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        return 'Rp ' + formatted;
    };

    const handleKirimUang = async () => {
        setLoading(true);
        const data = {
            email_penerima: emailPenerima,
            jmluang: jmluang.replace('Rp ', '').replace(/\./g, ''),
        };
        const userToken = await AsyncStorage.getItem('userToken');

        try {
            const response = await fetch(`${ipAddress}/kirim-uang/save`, {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userToken}`,
                },
                body: JSON.stringify(data),
            });
            const result = await response.json();

            if (!response.ok) {
                if (result.errors) {
                    setErrorEmail(result.errors.email_penerima || '');
                    setErrorJmluang(result.errors.jmluang || '');
                } else {
                    // Handle case where server returns error status code but no validation errors (e.g. 500 or 401)
                    Alert.alert('Gagal', result.pesan || result.message || 'Terjadi kesalahan pada server');
                }
            } else {
                setErrorEmail('');
                setErrorJmluang('');
                if (result.status === false) {
                    Alert.alert('Gagal', result.pesan);
                } else {
                    setIsSuccess(true);
                    setpesanSukses(result.pesan);
                }
            }
        } catch (error) {
            console.error('Error:', error);
            Alert.alert('Error', 'Gagal terhubung ke server. Periksa koneksi internet Anda.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Appbar.Header>
                <Appbar.Action
                    icon={({ size, color }: any) => <Ionicons name="arrow-back" size={size} color={color} />}
                    onPress={() => navigation.goBack()}
                />
                <Appbar.Content titleStyle={{ fontSize: 18 }} title="Kirim Uang" />
                <Appbar.Action
                    icon={({ size, color }: any) => <Ionicons name="home" size={size} color={color} /> as any}
                    onPress={() => navigation.replace('HomePage')}
                />
            </Appbar.Header>
            <View style={styles.formContainer}>
                <TextInput
                    label="Email Penerima"
                    right={<TextInput.Icon icon={() => <Ionicons name="mail" size={24} color="#666" />} />}
                    keyboardType="email-address"
                    error={!!errorEmail}
                    style={styles.inputText}
                    value={emailPenerima}
                    onChangeText={setEmailPenerima}
                />
                {errorEmail ? <Text style={styles.errorText}>{errorEmail}</Text> : null}

                <TextInput
                    label="Jumlah Uang"
                    value={jmluang}
                    onChangeText={handleChange}
                    keyboardType="numeric"
                    style={styles.inputText}
                    right={<TextInput.Icon icon={() => <Ionicons name="cash" size={24} color="#666" />} />}
                    error={!!errorJmluang}
                />
                {errorJmluang ? (
                    <Text style={styles.errorText}>{errorJmluang}</Text>
                ) : null}

                <Button
                    icon={loading ? (() => <ActivityIndicator color="white" animating={true} />) : (({ size, color }: any) => <Ionicons name="send" size={size} color={color} /> as any)}
                    mode="elevated"
                    onPress={handleKirimUang}
                    style={{
                        marginTop: 20,
                        backgroundColor: loading ? 'gray' : '#FFA927', // Kode warna disesuaikan dari source
                    }}
                    labelStyle={{ fontSize: 18, color: 'white' }}
                    disabled={loading}
                >
                    {loading ? 'Mengirim...' : 'Kirim'}
                </Button>
            </View>

            {isSuccess && (
                <Snackbar
                    visible={true}
                    onDismiss={() => {
                        setIsSuccess(false);
                        navigation.replace('HomePage');
                    }}
                    duration={1500}
                >
                    {pesanSukses}
                </Snackbar>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#2575FC',
    },
    formContainer: {
        flex: 1,
        padding: 16,
    },
    inputText: {
        backgroundColor: 'white',
        marginTop: 10,
        elevation: 3,
    },
    errorText: {
        color: 'red',
    },
});