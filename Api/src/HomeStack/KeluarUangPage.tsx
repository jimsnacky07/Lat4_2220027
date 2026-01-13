import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from 'react-native';
import { Appbar, FAB, List } from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ipAddress } from '../../IpPublic';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function KeluarUangPage({ navigation }: { navigation: any }) {
    const [kasKeluar, setKasKeluar] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchKasKeluar = async () => {
        const token = await AsyncStorage.getItem('userToken');
        try {
            const response = await fetch(`${ipAddress}/kas-keluar/data`, {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = await response.json();
            if (response.ok) {
                setKasKeluar(data.data);
            } else {
                console.log('Failed to fetch data');
            }
        } catch (error) {
            console.error('Error fetching data', error);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            fetchKasKeluar();
        }, []),
    );

    const formatTanggal = (tanggal: any) => {
        if (!tanggal) return '-';
        const date = new Date(tanggal);
        if (isNaN(date.getTime())) return '-';
        return new Intl.DateTimeFormat('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        }).format(date);
    };

    const renderItem = ({ item }: { item: any }) => (
        <TouchableOpacity
            onPress={() =>
                navigation.navigate('DetailUangKeluar', {
                    notransaksi: item.notrans_2220027,
                })
            }
        >
            <List.Item
                title={`No.Ref: ${item.notrans_2220027}`}
                description={
                    <View>
                        <Text style={styles.dateText}>
                            Tanggal: {formatTanggal(item.tanggal_2220027)}
                        </Text>
                        <Text style={styles.keteranganText}>
                            Keterangan: {item.keterangan_2220027}
                        </Text>
                    </View>
                }
                right={() => (
                    <Text style={styles.amountText}>
                        Rp {(item.jumlahuang_2220027 ?? 0).toLocaleString()}
                    </Text>
                )}
                style={styles.listItem}
            />
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Appbar.Header>
                <Appbar.Action
                    icon={({ size, color }: any) => <Ionicons name="arrow-back" size={size} color={color} />}
                    onPress={() => navigation.goBack()}
                />
                <Appbar.Content title="Data Kas Keluar" />
                <Appbar.Action
                    icon={({ size, color }: any) => <Ionicons name="home" size={size} color={color} /> as any}
                    onPress={() => navigation.replace('HomePage')}
                />
            </Appbar.Header>

            {loading ? (
                <Text style={styles.loadingText}>Loading...</Text>
            ) : (
                <FlatList
                    data={kasKeluar}
                    keyExtractor={(item, index) =>
                        `kas-keluar-${item.notrans_2220027 ?? 'item'}-${index}`
                    }
                    renderItem={renderItem}
                    contentContainerStyle={styles.flatListContentContainer}
                />
            )}

            <FAB
                icon={({ size, color }: any) => <Ionicons name="add" size={size} color={color} /> as any}
                style={styles.fab}
                onPress={() => navigation.navigate('TambahUangKeluar')}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#2575FC',
    },
    loadingText: {
        fontSize: 18,
        textAlign: 'center',
        marginTop: 20,
        color: 'white',
    },
    listItem: {
        backgroundColor: '#ffffff',
        marginBottom: 10,
        borderRadius: 8,
        padding: 10,
        elevation: 2,
        marginHorizontal: 10,
        marginTop: 10,
    },
    amountText: {
        fontWeight: 'bold',
        color: '#E53935',
        fontSize: 16,
        textAlign: 'right',
    },
    dateText: {
        fontSize: 13,
        color: '#333333',
        fontWeight: 'bold',
    },
    keteranganText: {
        fontSize: 12,
        color: '#888888',
        marginTop: 5,
    },
    fab: {
        backgroundColor: '#FFA729',
        position: 'absolute',
        right: 16,
        bottom: 16,
    },
    flatListContentContainer: {
        paddingBottom: 100,
    },
});
