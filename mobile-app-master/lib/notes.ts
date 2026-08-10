import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Note = {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

const KEY = 'notes';

export async function getNotes(): Promise<Note[]> {
  try {
    let data: string | null = null;

    if (Platform.OS === 'web') {
      data = window.localStorage.getItem(KEY);
    } else {
      data = await AsyncStorage.getItem(KEY);
    }

    console.log('GET NOTES RAW:', data);

    if (!data) {
      return [];
    }

    const notes = JSON.parse(data);

    if (!Array.isArray(notes)) {
      return [];
    }

    return notes as Note[];
  } catch (error) {
    console.error('GET NOTES ERROR:', error);
    return [];
  }
}

export async function getNote(
  id: number | string
): Promise<Note | null> {
  try {
    const notes = await getNotes();
    const numericId = Number(id);

    return (
      notes.find((note) => note.id === numericId) ?? null
    );
  } catch (error) {
    console.error('GET NOTE ERROR:', error);
    return null;
  }
}

export async function addNote(
  title: string,
  content: string
): Promise<Note> {
  const notes = await getNotes();

  const now = new Date().toISOString();

  const newNote: Note = {
    id: Date.now(),
    title,
    content,
    createdAt: now,
    updatedAt: now,
  };

  const updatedNotes = [newNote, ...notes];

  const data = JSON.stringify(updatedNotes);

  if (Platform.OS === 'web') {
    window.localStorage.setItem(KEY, data);
  } else {
    await AsyncStorage.setItem(KEY, data);
  }

  console.log('NOTE SAVED:', newNote);

  return newNote;
}

export async function updateNote(
  id: number | string,
  title: string,
  content: string
): Promise<void> {
  const notes = await getNotes();
  const numericId = Number(id);

  const updatedNotes = notes.map((note) => {
    if (note.id === numericId) {
      return {
        ...note,
        title,
        content,
        updatedAt: new Date().toISOString(),
      };
    }

    return note;
  });

  const data = JSON.stringify(updatedNotes);

  if (Platform.OS === 'web') {
    window.localStorage.setItem(KEY, data);
  } else {
    await AsyncStorage.setItem(KEY, data);
  }

  console.log('NOTE UPDATED:', numericId);
}

export async function deleteNote(
  id: number | string
): Promise<void> {
  const notes = await getNotes();
  const numericId = Number(id);

  const updatedNotes = notes.filter(
    (note) => note.id !== numericId
  );

  const data = JSON.stringify(updatedNotes);

  if (Platform.OS === 'web') {
    window.localStorage.setItem(KEY, data);
  } else {
    await AsyncStorage.setItem(KEY, data);
  }

  console.log('NOTE DELETED:', numericId);
}