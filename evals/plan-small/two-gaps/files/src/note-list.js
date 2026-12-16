export function noteList(notes) {
  return notes.map(note => `${note.title} (edited ${note.editedAt})`);
}
