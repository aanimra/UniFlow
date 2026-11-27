import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';
import { Badge } from './Badge/Badge';
import { Button } from './Button/Button';
import { ButtonLink } from './Button/ButtonLink';
import { Card } from './Card/Card';
import { Input } from './Input/Input';
import { Select } from './Select/Select';
import './overview-story.css';

function UIShowcase() {
  const [title, setTitle] = useState('Підготувати практичну роботу');
  const [priority, setPriority] = useState('medium');
  const [saved, setSaved] = useState(false);

  return (
    <MemoryRouter>
      <main className="storybook-overview">
        <header className="storybook-overview__header">
          <p>КОМПОНЕНТНА БІБЛІОТЕКА</p>
          <h1>UI-kit UniFlow</h1>
          <span>
            Це демонстраційна форма на основі спільних компонентів.
            Дані тут не записуються у навчальний план.
          </span>
        </header>

        <div className="storybook-overview__grid">
          <Card title="Нове завдання" headingLevel={2} description="Приклад збирання форми з UI-kit">
            <form
              className="storybook-overview__form"
              onSubmit={(event) => {
                event.preventDefault();
                setSaved(true);
              }}
            >
              <Input
                label="Назва завдання"
                value={title}
                required
                onChange={(event) => { setTitle(event.target.value); setSaved(false); }}
              />
              <Select
                label="Пріоритет"
                value={priority}
                onChange={(event) => { setPriority(event.target.value); setSaved(false); }}
                options={[
                  { value: 'high', label: 'Високий' },
                  { value: 'medium', label: 'Середній' },
                  { value: 'low', label: 'Низький' },
                ]}
              />
              <div className="storybook-overview__actions">
                <Button type="submit">Зберегти</Button>
                <Button variant="secondary" type="reset" onClick={() => { setTitle(''); setPriority('medium'); setSaved(false); }}>
                  Очистити
                </Button>
              </div>
              {saved && <p role="status">Приклад заповнений успішно.</p>}
            </form>
          </Card>

          <Card title="Перегляд завдання" headingLevel={2} description="Повторне використання кнопок, карток та статусів">
            <div className="storybook-overview__details">
              <h3>{title || 'Завдання без назви'}</h3>
              <Badge variant={priority === 'high' ? 'danger' : priority === 'medium' ? 'warning' : 'neutral'}>
                {priority === 'high' ? 'Високий' : priority === 'medium' ? 'Середній' : 'Низький'} пріоритет
              </Badge>
              <p>Для навігації використовується ButtonLink, для дії у формі Button. Вигляд обох визначається спільними стилями.</p>
              <div className="storybook-overview__actions">
                <ButtonLink to="/focus" size="sm">Почати фокус</ButtonLink>
                <Button variant="outline" size="sm" onClick={() => setSaved(false)}>Редагувати</Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </MemoryRouter>
  );
}

const meta = {
  title: 'UniFlow/Огляд UI-kit',
  component: UIShowcase,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof UIShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FormComposition: Story = {};
