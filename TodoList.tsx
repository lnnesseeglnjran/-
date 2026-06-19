import { useState } from 'react';

interface TaskRowProps {
  label: string;
  completed: boolean;
  onComplete: () => void;
  onRemove: () => void;
}

function TaskRow({ label, completed, onComplete, onRemove }: TaskRowProps) {
  return (
    <li style={{ textDecoration: completed ? 'line-through' : 'none' }}>
      {label}
      <button onClick={onComplete} disabled={completed} style={{ marginLeft: 8 }}>
        ✓ Готово
      </button>
      <button onClick={onRemove} style={{ marginLeft: 4 }}>
        🗑 Убрать
      </button>
    </li>
  );
}

export default function TodoList() {
  const [tasks, setTasks] = useState<{ label: string; completed: boolean }[]>([]);
  const [draft, setDraft] = useState('');

  const handleAdd = () => {
    const value = draft.trim();
    if (!value) return;
    setTasks((prev) => [...prev, { label: value, completed: false }]);
    setDraft('');
  };

  const complete = (index: number) => {
    setTasks((prev) =>
      prev.map((task, i) => (i === index ? { ...task, completed: true } : task))
    );
  };

  const remove = (index: number) => {
    setTasks((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h2>Мои задачи</h2>
      <div>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Новая задача..."
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button onClick={handleAdd}>Добавить</button>
      </div>
      <ul>
        {tasks.map((task, index) => (
          <TaskRow
            key={index}
            label={task.label}
            completed={task.completed}
            onComplete={() => complete(index)}
            onRemove={() => remove(index)}
          />
        ))}
      </ul>
    </div>
  );
}
