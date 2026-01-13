import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Appbar, Card, Avatar, IconButton } from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFocusEffect } from '@react-navigation/native';
import { ipAddress } from '../../IpPublic';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface KasDetailData {
    notrans_2220027?: string;
    tanggal_2220027?: string;
    jumlahuang_2220027?: number;
    keterangan_2220027?: string;
}

export default function DetailKasUangKeluar({ navigation, route }: { navigation: any; route: any }) {
    const { notransaksi } = route.params;
    const [dataDetail, setDataDetail] = useState<KasDetailData | null>(null);

    const getDetailData = async () => {
        const token = await AsyncStorage.getItem('userToken');
        try {
            const response = await fetch(
                `${ipAddress}/kas-keluar/detail/${notransaksi}`,
                {
                    method: 'GET',
                    headers: {
                        Accept: 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                },
            );

            const res = await response.json();
            if (response.ok) {
                const rawData = res.data || res.msg;
                const detail = Array.isArray(rawData) ? rawData[0] : rawData;
                setDataDetail(detail);
            } else {
                Alert.alert('Gagal', res.message || 'Gagal mengambil data detail');
            }
        } catch (error) {
            Alert.alert('Error', `Terjadi kesalahan: ${error}`);
        }
    };

    const formatTanggal = (date: any) => {
        if (!date) return '-';
        try {
            return new Date(date).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            });
        } catch (e) {
            return '-';
        }
    };

    const hapusDataKasKeluar = async () => {
        Alert.alert('Konfirmasi', 'Apakah Anda yakin ingin menghapus data ini ? ', [
            { text: 'Batal', style: 'cancel' },
            {
                text: 'Hapus',
                style: 'destructive',
                onPress: async () => {
                    const token = await AsyncStorage.getItem('userToken');
                    try {
                        const response = await fetch(
                            `${ipAddress}/kas-keluar/delete/${notransaksi}`,
                            {
                                method: 'DELETE',
                                headers: {
                                    Accept: 'application/json',
                                    Authorization: `Bearer ${token}`,
                                },
                            },
                        );
                        if (response.ok) {
                            Alert.alert('Berhasil', 'Data berhasil dihapus');
                            navigation.goBack();
                        } else {
                            Alert.alert('Gagal', 'Gagal menghapus data');
                        }
                    } catch (error) {
                        Alert.alert('Error', `An error occurred: ${error}`);
                    }
                },
            },
        ]);
    };

    const editKasUangKeluar = () => {
        navigation.navigate('EditUangKeluar', { notransaksi: notransaksi });
    };

    useFocusEffect(
        React.useCallback(() => {
            getDetailData();
        }, []),
    );

    return (
        <View style={styles.container}>
            <Appbar.Header>
                <Appbar.Action
                    icon={({ size, color }: any) => <Ionicons name="arrow-back" size={size} color={color} />}
                    onPress={() => navigation.goBack()}
                />
                <Appbar.Content title="Detail Kas Keluar" />
                <Appbar.Action
                    icon={({ size, color }: any) => <Ionicons name="home" size={size} color={color} /> as any}
                    onPress={() => navigation.replace('HomePage')}
                />
            </Appbar.Header>

            <View style={styles.cardContainer}>
                <Card style={styles.card}>
                    <Card.Title
                        title={<Text style={styles.boldText}>No. Ref: {dataDetail?.notrans_2220027 ?? '-'}</Text>}
                        left={props => <Avatar.Icon {...props} icon={({ size, color }: any) => <Ionicons name="card" size={size} color={color} />} style={{ backgroundColor: '#ffa729' }} />}
                    />
                    <Card.Content>
                        <View style={styles.detailContainer}>
                            <Text style={styles.grayText}>Tanggal : {formatTanggal(dataDetail?.tanggal_2220027)}</Text>
                            <Text style={styles.redText}>Jumlah : Rp {(dataDetail?.jumlahuang_2220027 ?? 0).toLocaleString()}</Text>
                            <Text style={styles.normalText}>Keterangan : {dataDetail?.keterangan_2220027 ?? '-'}</Text>
                        </View>
                    </Card.Content>
                    <Card.Actions>
                        <IconButton icon={({ size }: any) => <Ionicons name="trash" size={size} color="#fff" />} style={styles.deleteButton} onPress={hapusDataKasKeluar} />
                        <IconButton icon={({ size }: any) => <Ionicons name="pencil" size={size} color="#fff" />} style={styles.editButton} onPress={editKasUangKeluar} />
                    </Card.Actions>
                </Card>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#2575FC' },
    cardContainer: { padding: 20 },
    card: { backgroundColor: '#fff', borderRadius: 10, elevation: 5 },
    boldText: { fontWeight: 'bold' },
    grayText: { color: '#555' },
    redText: { color: '#E53935', fontWeight: 'bold', marginVertical: 4 },
    normalText: { color: '#333', marginTop: 2 },
    detailContainer: { marginTop: -10, marginBottom: 10, paddingLeft: 10 },
    deleteButton: { backgroundColor: '#E53935' },
    editButton: { backgroundColor: '#FFA729' },
});
