import { useRef, useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

interface TaskEntry {
  label: string;
  completed: boolean;
}

export default function TodoListWithSearch() {
  const [items, setItems] = useState<TaskEntry[]>([]);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const queryInputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    const value = draft.trim();
    if (!value) return;
    setItems((prev) => [...prev, { label: value, completed: false }]);
    setDraft('');
  };

  const complete = (index: number) => {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, completed: true } : item))
    );
  };

  const remove = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const resetQuery = () => {
    setQuery('');
    queryInputRef.current?.focus();
  };

  const visibleItems = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 4 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Мои задачи</Typography>

      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <TextField
          label="Новая задача"
          size="small"
          fullWidth
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <Button variant="contained" onClick={handleAdd}>Добавить</Button>
      </Stack>

      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <TextField
          label="Поиск"
          size="small"
          fullWidth
          inputRef={queryInputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button variant="outlined" onClick={resetQuery}>✕</Button>
      </Stack>

      <List>
        {visibleItems.map((item) => {
          const originalIndex = items.indexOf(item);
          return (
            <ListItem
              key={originalIndex}
              sx={{ textDecoration: item.completed ? 'line-through' : 'none' }}
              secondaryAction={
                <Stack direction="row" spacing={0.5}>
                  <IconButton size="small" onClick={() => complete(originalIndex)} disabled={item.completed}>
                    ✓
                  </IconButton>
                  <IconButton size="small" color="error" onClick={() => remove(originalIndex)}>
                    🗑
                  </IconButton>
                </Stack>
              }
            >
              <ListItemText primary={item.label} />
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}
