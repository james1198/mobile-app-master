import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type ApiObject = {
  id: string;
  name: string;
  data?: {
    color?: string;
    price?: number;
  };
};

export default function OnlineScreen() {
  const [objects, setObjects] = useState<ApiObject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadObjects();
  }, []);

  async function loadObjects() {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        'https://api.restful-api.dev/objects'
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data: ApiObject[] = await response.json();

      setObjects(data);
    } catch (error) {
      console.error('API error:', error);
      setError('Unable to load online objects.');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />

        <Text style={styles.loadingText}>
          Loading online objects...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>
          {error}
        </Text>

        <Pressable
          style={styles.retryButton}
          onPress={loadObjects}
        >
          <Text style={styles.retryText}>
            Try Again
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Online Objects
      </Text>

      <Text style={styles.subtitle}>
        {objects.length} objects loaded from the API
      </Text>

      <FlatList
        data={objects}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>
              {item.name}
            </Text>

            <Text style={styles.detail}>
              Color: {item.data?.color ?? 'N/A'}
            </Text>

            <Text style={styles.detail}>
              Price: {item.data?.price != null
                ? `$${item.data.price}`
                : 'N/A'}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#111111',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#111111',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 16,
    color: '#aaaaaa',
    marginBottom: 20,
  },

  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#ffffff',
  },

  error: {
    color: '#ff6b6b',
    fontSize: 17,
    textAlign: 'center',
    marginBottom: 20,
  },

  retryButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },

  retryText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  list: {
    paddingBottom: 30,
  },

  card: {
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#444444',
    borderRadius: 12,
    backgroundColor: '#1c1c1c',
  },

  name: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },

  detail: {
    fontSize: 16,
    color: '#dddddd',
    marginTop: 4,
  },
});