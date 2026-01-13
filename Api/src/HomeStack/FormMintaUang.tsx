import React, { useState } from 'react';
import { View, StyleSheet, Alert, Text } from 'react-native';
import { Appbar, TextInput, Button, Snackbar, ActivityIndicator } from 'react-native-paper';
import { ipAddress } from '../../IpPublic';
import AsyncStorage from '@react-native-async-storage/async-storage';
import QRCode from 'react-native-qrcode-svg';

export default function FormMintaUang({ navigation }: any) {
    const [loading, setLoading] = useState(false);
    const [errorJmlUang, setErrorJmlUang] = useState('');
    const [jmlUang, setJmlUang] = useState('');
    const [noReferensi, setNoReferensi] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [pesanSukses, setPesanSukses] = useState('');

    const handleMintaUang = async () => {
        const data = {
            jmluang: jmlUang.replace('Rp ', '').replace(/\./g, ''),
        };
        const userToken = await AsyncStorage.getItem('userToken');
        setLoading(true);
        try {
            const response = await fetch(`${ipAddress}/minta-uang/save`, {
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
                    setErrorJmlUang(result.errors.jmluang || '');
                }
            } else {
                setErrorJmlUang('');
                if (result.status === false) {
                    Alert.alert('Gagal', result.pesan);
                } else {
                    setNoReferensi(result.data.noref);
                    setIsSuccess(true);
                    setPesanSukses(result.pesan);
                }
            }
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (input: string) => {
        const cleanedInput = input.replace(/[^\d]/g, '');
        setJmlUang(formatRupiah(cleanedInput));
    };

    const formatRupiah = (angka: string) => {
        let numberString = angka.replace(/[^\d]/g, '');
        let formatted = numberString.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return 'Rp ' + formatted;
    }

    return (
        <View style={styles.constainer}>
            <Appbar.Header>
                <Appbar.BackAction onPress={() => navigation.goBack()} />
                <Appbar.Content titleStyle={{ fontSize: 18 }} title="Form Minta Uang" />
                <Appbar.Action
                    icon="home"
                    onPress={() => navigation.replace('HomePage')}
                />
            </Appbar.Header>
            <View style={styles.formContainer}>
                <TextInput
                    label="Jumlah Uang"
                    value={jmlUang}
                    onChangeText={handleChange}
                    keyboardType="numeric"
                    style={styles.inputText}
                    right={<TextInput.Icon icon="cash" />}
                    error={!!errorJmlUang}
                    disabled={noReferensi !== ''}
                />
                {errorJmlUang ? (
                    <Text style={styles.errorText}>{errorJmlUang}</Text>
                ) : null}
                {noReferensi ? (
                    <View
                        style={styles.qrContainer}
                    >
                        <Text style={{ marginBottom: 10 }}>Silahkan Scan Qr Berikut:</Text>
                        <View style={{ alignItems: 'center' }}>
                            <QRCode
                                value={noReferensi}
                                size={200}
                                color="black"
                                backgroundColor="white"
                                logo={require('../../assets/img/logo.png')}
                                logoSize={30}
                                logoBackgroundColor="transparent"
                            />
                        </View>
                    </View>
                ) : (
                    <Button
                        mode="elevated"
                        onPress={handleMintaUang}
                        style={[styles.button, { backgroundColor: loading ? 'gray' : '#6a11cb' }]}
                        labelStyle={{ fontSize: 18, color: 'white' }}
                        disabled={loading}
                    >
                        {loading ? 'Sedang Generate Qr Code' : 'Minta'}
                    </Button>
                )}
            </View>
            {isSuccess && (
                <Snackbar
                    visible={true}
                    onDismiss={() => {
                        setIsSuccess(false);
                    }}
                    duration={2000}
                >
                    {pesanSukses}
                </Snackbar>
            )}
            {/* Loading overlay */}
            {loading && (
                <View style={styles.overlay}>
                    <ActivityIndicator size="large" color="#fff" />
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    constainer: {
        flex: 1,
    },
    formContainer: {
        flex: 1,
        padding: 10,
    },
    inputText: {
        backgroundColor: '#fff',
        marginTop: 10,
        elevation: 3,
    },
    errorText: {
        color: 'red',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    qrContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    button: {
        marginTop: 20,
    }
})