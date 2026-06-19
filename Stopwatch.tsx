import { useEffect, useRef, useState } from 'react';
import { Box, Button, List, ListItem, ListItemText, Typography } from '@mui/material';

function toClock(ms: number): string {
  const min = Math.floor(ms / 60000);
  const sec = Math.floor((ms % 60000) / 1000);
  const cs = Math.floor((ms % 1000) / 10);
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [active, setActive] = useState(false);
  const [splits, setSplits] = useState<number[]>([]);
  const [rate, setRate] = useState(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastTickRef = useRef<number>(Date.now());

  useEffect(() => {
    if (!active) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    lastTickRef.current = Date.now();
    timerRef.current = setInterval(() => {
      const now = Date.now();
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;
      setTime((prev) => prev + delta * rate);
    }, 10);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [active, rate]);

  const handleReset = () => {
    setActive(false);
    setTime(0);
    setSplits([]);
    setRate(1);
  };

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4, textAlign: 'center' }}>
      <Typography variant="h4" sx={{ fontFamily: 'monospace', mb: 2 }}>
        {toClock(time)}
      </Typography>
      <Typography variant="body2" sx={{ mb: 1 }}>Скорость: ×{rate}</Typography>

      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', mb: 2 }}>
        <Button variant="contained" color="success" onClick={() => setActive(true)} disabled={active}>Старт</Button>
        <Button variant="contained" color="warning" onClick={() => setActive(false)} disabled={!active}>Стоп</Button>
        <Button variant="contained" color="error" onClick={handleReset}>Сброс</Button>
        <Button variant="outlined" onClick={() => setSplits((prev) => [...prev, time])} disabled={!active}>Круг</Button>
      </Box>

      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', mb: 2 }}>
        <Button variant="outlined" onClick={() => setRate((r) => (r > 0.5 ? r / 2 : r))} disabled={rate <= 0.5}>÷2</Button>
        <Button variant="outlined" onClick={() => setRate((r) => (r < 2 ? r * 2 : r))} disabled={rate >= 2}>×2</Button>
      </Box>

      {splits.length > 0 && (
        <Box sx={{ textAlign: 'left' }}>
          <Typography variant="h6">Круги:</Typography>
          <List dense>
            {splits.map((split, i) => (
              <ListItem key={i} disablePadding>
                <ListItemText primary={`Круг ${i + 1}: ${toClock(split)}`} />
              </ListItem>
            ))}
          </List>
        </Box>
      )}
    </Box>
  );
}
