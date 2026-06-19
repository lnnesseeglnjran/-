import { useState } from 'react';

export default function useCounter(initialValue: number = 0) {
  const [value, setValue] = useState(initialValue);

  return {
    count: value,
    increment: () => setValue((v) => v + 1),
    decrement: () => setValue((v) => v - 1),
    reset: () => setValue(initialValue),
  };
}
