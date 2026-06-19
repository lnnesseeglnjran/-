import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Alert, Box, Button, CircularProgress, Stack, Typography } from '@mui/material';

const httpClient = axios.create({
  baseURL: 'https://api.weatherapi.com/v1',
  timeout: 8000,
});

const API_KEY = 'YOUR_WEATHERAPI_KEY'; // вставьте ключ с weatherapi.com
const city = 'Moscow';

async function loadWeather() {
  const { data } = await httpClient.get('/current.json', {
    params: { key: API_KEY, q: city, lang: 'ru' },
  });
  return data;
}

export default function WeatherWidget() {
  const queryClient = useQueryClient();

  const weatherQuery = useQuery({
    queryKey: ['weather', city],
    queryFn: loadWeather,
  });

  const pingMutation = useMutation({
    mutationFn: () => axios.post('https://jsonplaceholder.typicode.com/posts', {}),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['weather'] }),
  });

  if (weatherQuery.isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (weatherQuery.isError) {
    const err = weatherQuery.error;
    const message = axios.isAxiosError(err)
      ? err.response
        ? `Ошибка сервера: ${err.response.status}`
        : 'Нет подключения к интернету'
      : 'Неизвестная ошибка';
    return <Alert severity="error">{message}</Alert>;
  }

  const weather = weatherQuery.data;

  return (
    <Box sx={{ maxWidth: 360, mx: 'auto', mt: 4, p: 3, borderRadius: 3, boxShadow: 3, textAlign: 'center' }}>
      <Typography variant="h5" sx={{ mb: 1 }}>
        {weather.location.name}, {weather.location.country}
      </Typography>
      <Typography variant="h3" sx={{ mb: 1 }}>
        {weather.current.temp_c}°C
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {weather.current.condition.text}
      </Typography>

      <Stack direction="row" spacing={1} sx={{ justifyContent: 'center' }}>
        <Button variant="contained" onClick={() => pingMutation.mutate()} disabled={pingMutation.isPending}>
          {pingMutation.isPending ? 'Отправка...' : 'POST-запрос'}
        </Button>
      </Stack>

      {pingMutation.isSuccess && (
        <Alert severity="success" sx={{ mt: 2 }}>
          Запрос выполнен! Данные обновляются…
        </Alert>
      )}
    </Box>
  );
}
