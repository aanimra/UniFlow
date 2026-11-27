import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import type { ToastMessage } from '../../../context/ToastContextDefinition';
import { Toast } from './Toast';

interface ToastExampleProps {
  message: ToastMessage;
}

function ToastExample({ message }: ToastExampleProps) {
  const [visible, setVisible] = useState(true);
  const [restored, setRestored] = useState(false);

  const exampleMessage: ToastMessage = {
    ...message,
    action: message.action
      ? {
          label: message.action.label,
          onClick: () => setRestored(true),
        }
      : undefined,
  };

  return (
    <div style={{ padding: 32 }}>
      <p style={{ marginTop: 0, color: 'var(--color-text-secondary)' }}>
        Перевір сповіщення, закрий його або скористайся дією.
      </p>
      <Button variant="outline" onClick={() => { setVisible(true); setRestored(false); }}>
        Показати ще раз
      </Button>
      {restored && <p role="status">Завдання відновлено</p>}
      {visible && (
        <Toast message={exampleMessage} onClose={() => setVisible(false)} />
      )}
    </div>
  );
}

const meta = {
  title: 'UniFlow/UI Kit/Toast',
  component: Toast,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    message: { type: 'success', title: 'Завдання створено' },
    onClose: () => {},
  },
  render: ({ message }) => <ToastExample message={message} />,
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    message: {
      type: 'success',
      title: 'Завдання створено',
      description: 'Нове завдання додано до списку.',
    },
  },
};

export const Error: Story = {
  args: {
    message: {
      type: 'error',
      title: 'Не вдалося зберегти',
      description: 'Перевір дані у формі та спробуй ще раз.',
    },
  },
};

export const Info: Story = {
  args: {
    message: {
      type: 'info',
      title: 'Зміни збережено',
    },
  },
};

export const WithUndo: Story = {
  args: {
    message: {
      type: 'success',
      title: 'Завдання видалено',
      description: 'Дію можна скасувати протягом 10 секунд.',
      action: { label: 'Відновити', onClick: () => {} },
    },
  },
};
