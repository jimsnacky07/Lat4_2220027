import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ToastAndroid,
  ActivityIndicator,
} from 'react-native';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { Avatar, Button } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import { ipAddress, IpSaja } from '../../IpPublic';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function FormGantiFoto({ navigation }: { navigation: any }) {
  const [loadingButton, setLoadingButton] = useState(false);
  const [pic, setPic] = useState<string | null>(null);
  const [uriImage, setUriImage] = useState<string | undefined>();
  const [typeImage, setTypeImage] = useState<string | undefined>();
  const [fileNameImage, setFileNameImage] = useState<string | undefined>();
  const [user, setUser] = useState<any>(null);

  const fetchUserProfile = useCallback(async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const response = await fetch(`${ipAddress}/data-pengguna`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setUser(data.user);
      }
    } catch (error) {
      console.error('Error fetching user profile', error);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchUserProfile();
    }, [fetchUserProfile]),
  );

  const setToastPesan = (pesan: string) => {
    ToastAndroid.showWithGravity(pesan, ToastAndroid.SHORT, ToastAndroid.CENTER);
  };

  const ambilDariKamera = async () => {
    try {
      const result = await launchCamera({
        mediaType: 'photo',
        includeBase64: false,
        maxWidth: 1024,
        maxHeight: 1024,
        quality: 0.8,
      });
      if (result.didCancel) {
        setToastPesan('Gambar batal dipilih');
      } else if (result.errorCode === 'permission') {
        setToastPesan('Tidak ada izin');
      } else if (result.errorCode === 'others') {
        setToastPesan(result.errorMessage || 'Terjadi kesalahan');
      } else if (result.assets && result.assets[0].fileSize && result.assets[0].fileSize > 5242880) {
        setToastPesan('Ukuran gambar terlalu besar');
      } else if (result.assets && result.assets[0]) {
        setPic(result.assets[0].uri || null);
        setUriImage(result.assets[0].uri);
        setTypeImage(result.assets[0].type);
        setFileNameImage(result.assets[0].fileName);
      }
      console.log(result);
    } catch (error) {
      setToastPesan('Terjadi kesalahan saat mengambil gambar');
    }
  };

  const pilihDariGaleri = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        includeBase64: false,
        maxWidth: 1024,
        maxHeight: 1024,
        quality: 0.8,
      });
      if (result.didCancel) {
        setToastPesan('Gambar batal dipilih');
      } else if (result.errorCode === 'permission') {
        setToastPesan('Tidak ada izin');
      } else if (result.errorCode === 'others') {
        setToastPesan(result.errorMessage || 'Terjadi kesalahan');
      } else if (result.assets && result.assets[0].fileSize && result.assets[0].fileSize > 5242880) {
        setToastPesan('Ukuran gambar terlalu besar');
      } else if (result.assets && result.assets[0]) {
        setPic(result.assets[0].uri || null);
        setUriImage(result.assets[0].uri);
        setTypeImage(result.assets[0].type);
        setFileNameImage(result.assets[0].fileName);
      }
    } catch (error) {
      setToastPesan('Terjadi kesalahan saat memilih gambar');
    }
  };

  const uploadImageToApi = async () => {
    if (pic == null || pic == '') {
      setToastPesan('Pilih gambar terlebih dahulu');
    } else {
      setLoadingButton(true);
      const formData = new FormData();
      formData.append('photo2220027', {
        uri: uriImage,
        type: typeImage,
        name: fileNameImage || 'photo.jpg',
      });
      try {
        const token = await AsyncStorage.getItem('userToken');
        const response = await fetch(`${ipAddress}/update-photo`, {
          method: 'POST',
          body: formData,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const res = await response.json();
        setToastPesan(`${res.message}`);
        navigation.goBack();
      } catch (error) {
        setToastPesan('Gagal mengupload gambar');
      } finally {
        setLoadingButton(false);
        setPic(null);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ganti Foto Profil</Text>
      <Avatar
        rounded
        size="xlarge"
        source={
          uriImage
            ? { uri: uriImage }
            : user?.photo2220027
              ? { uri: IpSaja + user.photo2220027 }
              : require('../../assets/img/logo.png')
        }
        containerStyle={styles.avatar}
      />
      <TouchableOpacity style={styles.button} onPress={() => pilihDariGaleri()}>
        <Icon name="image-outline" size={24} color="white" />
        <Text style={styles.buttonText}>Pilih dari Galeri</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => ambilDariKamera()}>
        <Icon name="camera-outline" size={24} color="white" />
        <Text style={styles.buttonText}>Ambil Foto</Text>
      </TouchableOpacity>
      <Button
        title={
          loadingButton ? (
            <ActivityIndicator size="small" color="#FFA729" />
          ) : (
            'Upload Image'
          )
        }
        onPress={uploadImageToApi}
        buttonStyle={{
          backgroundColor: '#FFA729',
          borderRadius: 10,
        }}
        titleStyle={{
          fontSize: 15,
          fontWeight: 'bold',
          color: '#FFFFFF',
          paddingLeft: 5,
        }}
        disabled={loadingButton ? true : false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#2575FC',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#FFFFFF',
  },
  avatar: {
    marginBottom: 30,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#FFA729',
    padding: 15,
    marginVertical: 10,
    borderRadius: 10,
    width: '80%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    marginLeft: 10,
  },
});
