import React, { useState, useEffect } from 'react';
import { StyleSheet, Alert, View, Text, ActivityIndicator } from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCodeScanner,
} from 'react-native-vision-camera';
import { useIsFocused } from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ipAddress } from '../IpPublic';
export default function ScanQrScreen({ navigation }: any) {
  const device = useCameraDevice('back');
  const isFocused = useIsFocused();
  const [isScanning, setIsScanning] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  useEffect(() => {
    let timeout: any;
    if (isFocused) {
      timeout = setTimeout(() => {
        setIsCameraActive(true);
        setIsScanning(true);
        isProcessing.current = false;
      }, 500);
    } else {
      setIsCameraActive(false);
      setIsScanning(false);
    }
    return () => clearTimeout(timeout);
  }, [isFocused]);
  const isProcessing = React.useRef(false);

  const fetchDataDetail = async (dataQR: any) => {
    if (isProcessing.current) return;
    isProcessing.current = true;
    setIsScanning(false);

    try {
      const token = await AsyncStorage.getItem('userToken');
      const response = await fetch(`${ipAddress}/minta-uang/detail/${dataQR}`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      const res = await response.json();
      if (res.status === true) {
        const result = res.data || res.result;
        navigation.navigate('FormValidasiScanQR', {
          noReferensi: result?.noref || result?.noref_2220027,
          data: result,
        });
      } else {
        Alert.alert('Pesan', res.pesan || 'Data tidak ditemukan', [
          {
            text: 'Coba Lagi',
            onPress: () => {
              setIsScanning(true);
              isProcessing.current = false;
            }
          },
        ]);
      }
    } catch (error) {
      Alert.alert('Error', 'Koneksi bermasalah', [
        {
          text: 'Coba Lagi',
          onPress: () => {
            setIsScanning(true);
            isProcessing.current = false;
          }
        },
      ]);
    } finally {
      // Just in case navigation doesn't happen or logic falls through
      if (isScanning) {
        isProcessing.current = false;
      }
    }
  };
  const codeScanner = useCodeScanner({
    codeTypes: ['qr', 'ean-13', 'code-128'],
    onCodeScanned: (codes: any) => {
      if (isScanning && codes.length > 0 && codes[0].value) {
        fetchDataDetail(codes[0].value);
      }
    },
  });
  const translateY = useSharedValue(0);
  useEffect(() => {
    translateY.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.linear }),
      -1,
      true,
    );
  }, []);
  const animatedStyle = useAnimatedStyle(() => ({
    top: `${translateY.value * 100}%`,
  }));
  if (device == null)
    return (
      <View style={styles.container}>
        <Text>Kamera tidak ditemukan</Text>
      </View>
    );
  return (
    <View style={styles.container}>
      {isFocused && (
        <Camera
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={isCameraActive}
          codeScanner={isScanning ? codeScanner : undefined}
          enableZoomGesture={true}
        />
      )}
      <View style={styles.overlay}>
        <View style={styles.scanZone}>
          <Animated.View style={[styles.scanLine, animatedStyle]} />
        </View>
        {!isScanning && (
          <View style={{ marginTop: 20, alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#00ff00" />
            <Text style={{ color: 'white', marginTop: 10 }}>
              Memproses data...
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanZone: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: '#00ff00',
    overflow: 'hidden',
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#00ff00',
  },
});