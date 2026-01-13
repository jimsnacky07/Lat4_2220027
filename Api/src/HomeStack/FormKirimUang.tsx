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
    const [jmlUang, setJmlUang] = useState('');
    const [emailPenerima, setEmailPenerima] = useState('');
    const [errorEmail, setErrorEmail] = useState('');
    const [errorJmlUang, setErrorJmlUang] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const [pesanSukses, setPesanSukses] = useState('');

    const handleChange = (input: string) => {
        const cleanedInput = input.replace(/[^\d]/g, '');
        setJmlUang(formatRupiah(cleanedInput));
    };

    const formatRupiah = (angka: string) => {
        let numberString = angka.replace(/[^\d]/g, '');
        let formatted = numberString.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        return 'Rp ' + formatted;
    };

    const handleKirimUang = async () => {
        setLoading(true);
        const data = {
            email_penerima: emailPenerima.trim(),
            jmluang: jmlUang.replace('Rp ', '').replace(/\./g, ''),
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
                    setErrorJmlUang(result.errors.jmluang || '');
                } else {
                    Alert.alert('Gagal', result.pesan || result.message || 'Terjadi kesalahan pada server');
                }
            } else {
                setErrorEmail('');
                setErrorJmlUang('');
                if (result.status === false) {
                    Alert.alert('Gagal', result.pesan);
                } else {
                    setIsSuccess(true);
                    setPesanSukses(result.pesan);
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
                    icon={({ size, color }: any) => <Ionicons name="home" size={size} color={color} />}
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
                    autoCapitalize="none"
                />
                {errorEmail ? <Text style={styles.errorText}>{errorEmail}</Text> : null}

                <TextInput
                    label="Jumlah Uang"
                    value={jmlUang}
                    onChangeText={handleChange}
                    keyboardType="numeric"
                    style={styles.inputText}
                    right={<TextInput.Icon icon={() => <Ionicons name="cash" size={24} color="#666" />} />}
                    error={!!errorJmlUang}
                />
                {errorJmlUang ? (
                    <Text style={styles.errorText}>{errorJmlUang}</Text>
                ) : null}

                <Button
                    icon={loading ? (() => <ActivityIndicator color="white" animating={true} />) : (({ size, color }: any) => <Ionicons name="send" size={size} color={color} />)}
                    mode="elevated"
                    onPress={handleKirimUang}
                    style={{
                        marginTop: 20,
                        backgroundColor: loading ? 'gray' : '#FFA726',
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