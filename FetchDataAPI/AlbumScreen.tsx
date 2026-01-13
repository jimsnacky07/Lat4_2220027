// src/screens/AlbumScreen.tsx
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  Image,
  Dimensions,
  TouchableOpacity,
  Modal,
  Text,
} from 'react-native';

const { width } = Dimensions.get('window');
const numColumns = 3;
const imageSize = width / numColumns - 12;

const IMAGES = [
  'https://picsum.photos/600/400?random=1',
  'https://picsum.photos/600/400?random=2',
  'https://picsum.photos/600/400?random=3',
  'https://picsum.photos/600/400?random=4',
  'https://picsum.photos/600/400?random=5',
  'https://picsum.photos/600/400?random=6',
  'https://picsum.photos/600/400?random=7',
  'https://picsum.photos/600/400?random=8',
  'https://picsum.photos/600/400?random=9',
];

export default function AlbumScreen() {
  const [visible, setVisible] = useState(false);
  const [currentImage, setCurrentImage] = useState<string | null>(null);

  const openImage = (uri: string) => {
    setCurrentImage(uri);
    setVisible(true);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={IMAGES}
        keyExtractor={(item, idx) => item + idx}
        numColumns={numColumns}
        contentContainerStyle={{ padding: 8 }}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => openImage(item)} activeOpacity={0.8}>
            <Image source={{ uri: item }} style={styles.image} />
          </TouchableOpacity>
        )}
      />

      <Modal visible={visible} transparent animationType="fade">
        <View style={styles.modalBackground}>
          <TouchableOpacity
            style={styles.modalCloseArea}
            onPress={() => setVisible(false)}
          />
          <View style={styles.modalContent}>
            {currentImage ? (
              <Image
                source={{ uri: currentImage }}
                style={styles.modalImage}
                resizeMode="contain"
              />
            ) : (
              <Text>No image</Text>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: {
    width: imageSize,
    height: imageSize,
    margin: 6,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContent: { justifyContent: 'center', alignItems: 'center' },
  modalImage: { width: '90%', height: '90%' },
});
