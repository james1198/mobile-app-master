import AsyncStorage from '@react-native-async-storage/async-storage';

export type Note = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

const NOTES_KEY = 'notes_manager';

export async function getNotes(): Promise<Note[]> {
  try {
    const data = await AsyncStorage.getItem(NOTES_KEY);

    if (!data) {
      return [];
    }

    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to load notes:', error);
    return [];
  }
}

export async function addNote(
  title: string,
  content: string
): Promise<Note> {
  const notes = await getNotes();

  const now = new Date().toISOString();

  const newNote: Note = {
    id: Date.now().toString(),
    title,
    content,
    createdAt: now,
    updatedAt: now,
  };

  const updatedNotes = [newNote, ...notes];

  await AsyncStorage.setItem(
    NOTES_KEY,
    JSON.stringify(updatedNotes)
  );

  return newNote;
}

export async function updateNote(
  id: string,
  title: string,
  content: string
): Promise<void> {
  const notes = await getNotes();

  const updatedNotes = notes.map((note) => {
    if (note.id !== id) {
      return note;
    }

    return {
      ...note,
      title,
      content,
      updatedAt: new Date().toISOString(),
    };
  });

  await AsyncStorage.setItem(
    NOTES_KEY,
    JSON.stringify(updatedNotes)
  );
}

export async function deleteNote(
  id: string
): Promise<void> {
  const notes = await getNotes();

  const updatedNotes = notes.filter(
    (note) => note.id !== id
  );

  await AsyncStorage.setItem(
    NOTES_KEY,
    JSON.stringify(updatedNotes)
  );
}