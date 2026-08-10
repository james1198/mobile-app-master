import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { addNote } from '@/lib/notes';

export default function AddNoteScreen() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) {
      setMessage('Please enter a title.');
      return;
    }

    if (!content.trim()) {
      setMessage('Please enter some note content.');
      return;
    }

    try {
      setSaving(true);
      setMessage('Saving note...');

      await addNote(
        title.trim(),
        content.trim()
      );

      setMessage('Note saved successfully!');

      setTimeout(() => {
        router.back();
      }, 700);
    } catch (error) {
      console.error('Failed to save note:', error);
      setMessage('Failed to save note.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Add Note
      </Text>

      <Text style={styles.subtitle}>
        Create a new note.
      </Text>

      <View style={styles.form}>

        <Text style={styles.label}>
          Title
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Example: Homework"
          placeholderTextColor="#888888"
          value={title}
          onChangeText={setTitle}
          autoCorrect={false}
        />

        <Text style={styles.label}>
          Content
        </Text>

        <TextInput
          style={styles.contentInput}
          placeholder="Write your note here..."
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
            {saving ? 'Saving...' : 'Save Note'}
          </Text>
        </Pressable>

        {message !== '' && (
          <View style={styles.messageBox}>
            <Text style={styles.messageText}>
              {message}
            </Text>
          </View>
        )}

        <Pressable
          style={styles.cancelButton}
          onPress={() => router.back()}
          disabled={saving}
        >
          <Text style={styles.cancelButtonText}>
            Cancel
          </Text>
        </Pressable>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    opacity: 0.6,
    marginBottom: 30,
  },

  form: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 16,
  },

  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },

  contentInput: {
    width: '100%',
    minHeight: 180,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingTop: 14,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },

  saveButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 15,
    borderRadius: 8,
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

  messageBox: {
    marginTop: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: '#2563eb',
    borderRadius: 8,
    backgroundColor: '#eef4ff',
  },

  messageText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },

  cancelButton: {
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },

  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});