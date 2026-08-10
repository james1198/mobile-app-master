import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  deleteNote,
  getNotes,
  Note,
} from '@/lib/notes';

export default function NotesScreen() {
  const router = useRouter();

  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  const loadNotes = async () => {
    try {
      setLoading(true);

      const savedNotes = await getNotes();

      console.log('LOADED NOTES:', savedNotes);

      setNotes(savedNotes);
    } catch (error) {
      console.error('LOAD NOTES FAILED:', error);

      Alert.alert(
        'Error',
        'Unable to load your notes.'
      );
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, [])
  );

  const deleteTheNote = async (note: Note) => {
    try {
      console.log('DELETING NOTE:', note.id);

      await deleteNote(note.id);

      const remainingNotes = await getNotes();

      setNotes(remainingNotes);

      console.log('NOTE DELETED SUCCESSFULLY');
    } catch (error) {
      console.error('DELETE FAILED:', error);

      Alert.alert(
        'Delete Failed',
        'The note could not be deleted.'
      );
    }
  };

  const handleDelete = (note: Note) => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm(
        `Delete "${note.title}"?`
      );

      if (confirmed) {
        deleteTheNote(note);
      }

      return;
    }

    Alert.alert(
      'Delete Note',
      `Are you sure you want to delete "${note.title}"?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTheNote(note),
        },
      ]
    );
  };

  const handleEdit = (note: Note) => {
    router.push({
      pathname: '/edit-note',
      params: {
        id: note.id.toString(),
      },
    });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#2563eb"
        />

        <Text style={styles.loadingText}>
          Loading notes...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>
            Notes
          </Text>

          <Text style={styles.subtitle}>
            {notes.length}{' '}
            {notes.length === 1 ? 'note' : 'notes'} saved
          </Text>
        </View>

        <Pressable
          style={styles.addButton}
          onPress={() => router.push('/add-note')}
        >
          <Text style={styles.addButtonText}>
            + Add Note
          </Text>
        </Pressable>
      </View>

      {/* EMPTY STATE */}

      {notes.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>
            No notes yet
          </Text>

          <Text style={styles.emptyText}>
            Create your first note to get started.
          </Text>

          <Pressable
            style={styles.primaryButton}
            onPress={() => router.push('/add-note')}
          >
            <Text style={styles.primaryButtonText}>
              Add First Note
            </Text>
          </Pressable>
        </View>
      ) : (
        /* NOTE LIST */

        <FlatList
          data={notes}
          keyExtractor={(item) =>
            item.id.toString()
          }
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={true}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* NOTE INFORMATION */}

              <View style={styles.cardInfo}>
                <Text style={styles.noteTitle}>
                  {item.title}
                </Text>

                <Text
                  style={styles.noteContent}
                  numberOfLines={4}
                >
                  {item.content}
                </Text>

                <Text style={styles.date}>
                  Last updated:{' '}
                  {new Date(
                    item.updatedAt
                  ).toLocaleDateString()}
                </Text>
              </View>

              {/* BUTTONS */}

              <View style={styles.buttons}>
                <Pressable
                  style={styles.editButton}
                  onPress={() =>
                    handleEdit(item)
                  }
                >
                  <Text style={styles.buttonText}>
                    Edit
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.deleteButton}
                  onPress={() =>
                    handleDelete(item)
                  }
                >
                  <Text style={styles.buttonText}>
                    Delete
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    padding: 20,
    paddingTop: 60,
  },

  center: {
    flex: 1,
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#ffffff',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  subtitle: {
    fontSize: 16,
    marginTop: 4,
    color: '#d1d5db',
  },

  addButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },

  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  list: {
    paddingBottom: 30,
  },

  card: {
    backgroundColor: '#1f2937',
    borderWidth: 1,
    borderColor: '#4b5563',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  cardInfo: {
    flex: 1,
    marginRight: 15,
  },

  noteTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },

  noteContent: {
    fontSize: 15,
    lineHeight: 22,
    color: '#e5e7eb',
    marginBottom: 10,
  },

  date: {
    fontSize: 13,
    color: '#9ca3af',
  },

  buttons: {
    gap: 8,
  },

  editButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 8,
    alignItems: 'center',
  },

  deleteButton: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 16,
    color: '#d1d5db',
    textAlign: 'center',
    marginBottom: 20,
  },

  primaryButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },

  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});