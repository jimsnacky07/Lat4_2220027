// src/screens/ArtikelScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  ActivityIndicator,
  Linking,
  RefreshControl,
} from 'react-native';
import { Card, Button } from 'react-native-elements';

import Ionicons from 'react-native-vector-icons/Ionicons';

export default function ArtikelScreen() {
  const [newsData, setNewsData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  useEffect(() => {
    fetchTopHeadlines();
  }, []);

  const fetchTopHeadlines = async () => {
    setLoading(true);
    const apiKey = '11565eff00a64c9a81451e1eecf23f47'; // ✅ API Key kamu
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=${apiKey}`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      if (data && data.articles) {
        setNewsData(data.articles);
      } else {
        setNewsData([]);
      }
    } catch (error) {
      console.error('Error fetching news:', error);
      setNewsData([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchTopHeadlines();
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#2596be"
          style={styles.loadingIndicator}
        />
      ) : newsData.length > 0 ? (
        newsData.map((row, index) => (
          <Card key={index} containerStyle={styles.card}>
            <Card.Title>{row.title}</Card.Title>
            <Card.Divider />
            {row.urlToImage ? (
              <Card.Image
                source={{ uri: row.urlToImage }}
                style={styles.image}
              />
            ) : null}

            <Text style={styles.description}>
              {row.description ?? 'Tidak ada deskripsi untuk berita ini.'}
            </Text>

            <Button
              title="Baca Selengkapnya"
              buttonStyle={styles.button}
              icon={
                <Ionicons
                  name="caret-forward"
                  size={18}
                  color="#fff"
                  style={styles.iconStyle}
                />
              }
              onPress={() => Linking.openURL(row.url)}
            />
          </Card>
        ))
      ) : (
        <View style={styles.noNews}>
          <Text>Tidak ada berita saat ini.</Text>
          <Button
            title="Coba Lagi"
            onPress={fetchTopHeadlines}
            buttonStyle={styles.retryButton}
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  card: {
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  image: {
    resizeMode: 'cover',
    borderRadius: 10,
  },
  description: {
    fontSize: 14,
    color: '#333',
    marginVertical: 10,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#2596be',
    borderRadius: 25,
    paddingVertical: 10,
  },
  retryButton: {
    backgroundColor: '#2596be',
    borderRadius: 25,
    marginTop: 10,
    paddingVertical: 10,
  },
  noNews: {
    marginTop: 40,
    alignItems: 'center',
  },
  loadingIndicator: {
    marginTop: 40,
  },
  iconStyle: {
    marginRight: 6,
  },
});
