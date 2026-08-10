import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { getNote, updateNote } from '@/lib/notes';

export default function EditNoteScreen() {
  const router = useRouter();

  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadNote();
  }, []);

  async function loadNote() {
    try {
      if (!id) {
        Alert.alert(
          'Error',
          'No note was selected.'
        );

        router.back();
        return;
      }

      const note = await getNote(String(id));

      if (!note) {
        Alert.alert(
          'Error',
          'That note could not be found.'
        );

        router.back();
        return;
      }

      setTitle(note.title);
      setContent(note.content);

    } catch (error) {
      console.error(
        'LOAD NOTE ERROR:',
        error
      );

      Alert.alert(
        'Error',
        'Unable to load the note.'
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    if (!title.trim()) {
      Alert.alert(
        'Missing Title',
        'Please enter a title.'
      );
      return;
    }

    if (!content.trim()) {
      Alert.alert(
        'Missing Content',
        'Please enter some note content.'
      );
      return;
    }

    try {
      setSaving(true);

      await updateNote(
        String(id),
        title,
        content
      );

      Alert.alert(
        'Note Updated!',
        'Your note was successfully updated.',
        [
          {
            text: 'OK',
            onPress: () => {
              router.back();
            },
          },
        ]
      );

    } catch (error) {
      console.error(
        'UPDATE NOTE ERROR:',
        error
      );

      Alert.alert(
        'Error',
        'Unable to update the note.'
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#4169e1"
        />

        <Text style={styles.loadingText}>
          Loading note...
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >

        <Text style={styles.title}>
          Edit Note
        </Text>

        <Text style={styles.subtitle}>
          Update your note below.
        </Text>

        <Text style={styles.label}>
          Title
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Note title"
          placeholderTextColor="#888888"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>
          Content
        </Text>

        <TextInput
          style={[
            styles.input,
            styles.textArea,
          ]}
          placeholder="Write your note..."
          placeholderTextColor="#888888"
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        <Pressable
          style={[
            styles.saveButton,
            saving && styles.disabledButton,
          ]}
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={styles.saveButtonText}>
            {saving
              ? 'Saving...'
              : 'Save Changes'}
          </Text>
        </Pressable>

        <Pressable
          style={styles.cancelButton}
          onPress={() => router.back()}
          disabled={saving}
        >
          <Text style={styles.cancelButtonText}>
            Cancel
          </Text>
        </Pressable>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111111',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111111',
  },

  loadingText: {
    marginTop: 12,
    color: '#ffffff',
    fontSize: 16,
  },

  content: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: '#aaaaaa',
    marginBottom: 30,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
    marginTop: 16,
  },

  input: {
    backgroundColor: '#1d1d1d',
    borderWidth: 1,
    borderColor: '#555555',
    borderRadius: 9,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#ffffff',
  },

  textArea: {
    minHeight: 180,
  },

  saveButton: {
    backgroundColor: '#4169e1',
    paddingVertical: 14,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 30,
  },

  disabledButton: {
    opacity: 0.6,
  },

  saveButtonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },

  cancelButton: {
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },

  cancelButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});