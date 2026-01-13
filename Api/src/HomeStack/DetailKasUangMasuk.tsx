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

export default function DetailKasUangMasuk({ navigation, route }: { navigation: any; route: any }) {
  const { notransaksi } = route.params;
  const [dataDetail, setDataDetail] = useState<KasDetailData | null>(null);

  const getDetailData = async () => {
    const token = await AsyncStorage.getItem('userToken');
    try {
      const response = await fetch(
        `${ipAddress}/kas-masuk/detail/${notransaksi}`,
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
        // Handle if response data is in 'data' or 'msg' and if it's an array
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

  const hapusDataKasMasuk = async () => {
    Alert.alert('Konfirmasi', 'Apakah Anda yakin ingin menghapus data ini ? ', [
      {
        text: 'Batal',
        style: 'cancel',
      },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          const token = await AsyncStorage.getItem('userToken');
          try {
            const response = await fetch(
              `${ipAddress}/kas-masuk/delete/${notransaksi}`,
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

  const editKasUangMasuk = () => {
    navigation.navigate('EditUangMasuk', { notransaksi: notransaksi });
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
        <Appbar.Content title="Detail Kas Masuk" />
        <Appbar.Action icon={({ size, color }: any) => <Ionicons name="home" size={size} color={color} /> as any} onPress={() => navigation.replace('HomePage')} />
      </Appbar.Header>

      <View style={styles.cardContainer}>
        <Card style={styles.card}>
          <Card.Title
            title={
              <Text style={styles.boldText}>
                No. Ref: {dataDetail?.notrans_2220027 ?? '-'}
              </Text>
            }
            left={props => <Avatar.Icon {...props} icon={({ size, color }: any) => <Ionicons name="cash" size={size} color={color} /> as any} style={{ backgroundColor: '#FFA729' }} />}
          />

          <Card.Content>
            <View style={styles.detailContainer}>
              <Text style={styles.grayText}>
                Tanggal : {formatTanggal(dataDetail?.tanggal_2220027)}
              </Text>
              <Text style={styles.greenText}>
                Jumlah : Rp{' '}
                {(dataDetail?.jumlahuang_2220027 ?? 0).toLocaleString()}
              </Text>
              <Text style={styles.normalText}>
                Keterangan : {dataDetail?.keterangan_2220027 ?? '-'}
              </Text>
            </View>
          </Card.Content>

          <Card.Actions>
            <IconButton
              icon={({ size }: any) => <Ionicons name="trash" size={size} color="#fff" /> as any}
              style={styles.deleteButton}

              onPress={hapusDataKasMasuk}
            />
            <IconButton
              icon={({ size }: any) => <Ionicons name="pencil" size={size} color="#fff" /> as any}
              style={styles.editButton}
              onPress={editKasUangMasuk}
            />
          </Card.Actions>
        </Card>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2575FC',
  },
  cardContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 5,
  },
  boldText: {
    fontWeight: 'bold',
  },
  grayText: {
    color: '#555',
  },
  greenText: {
    color: '#04A032',
    fontWeight: 'bold',
    marginVertical: 4,
  },
  normalText: {
    color: '#333',
    marginTop: 2,
  },
  detailContainer: {
    marginTop: -10,
    marginBottom: 10,
    paddingLeft: 10,
  },
  deleteButton: {
    backgroundColor: '#E53935',
  },
  editButton: {
    backgroundColor: '#FFA729',
  },
});
