import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

function renderAt(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

beforeEach(() => {
  localStorage.clear();
});

test('shows an empty list on first visit', () => {
  renderAt('/');
  expect(screen.getByRole('heading', { name: /my task list/i })).toBeInTheDocument();
  expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument();
});

test('adds a task and shows it in the list', async () => {
  renderAt('/addTask');
  userEvent.type(screen.getByLabelText(/description/i), 'Buy milk');
  userEvent.click(screen.getByRole('button', { name: /add task/i }));

  const item = (await screen.findByText('Buy milk', { selector: 'strong' })).closest('.list-group-item');
  expect(item).toHaveTextContent(/status: incomplete/i);
  expect(JSON.parse(localStorage.getItem('tasks'))).toHaveLength(1);
});

test('does not save a task with only spaces', () => {
  renderAt('/addTask');
  userEvent.type(screen.getByLabelText(/description/i), '   ');
  userEvent.click(screen.getByRole('button', { name: /add task/i }));

  expect(localStorage.getItem('tasks')).toBeNull();
});

test('toggles and deletes a saved task', async () => {
  localStorage.setItem(
    'tasks',
    JSON.stringify([{ description: 'Write report', completed: false, time: 'today' }])
  );
  renderAt('/');

  userEvent.click(screen.getByRole('button', { name: /mark as complete/i }));
  await waitFor(() =>
    expect(screen.getByText('Write report').closest('.list-group-item')).toHaveTextContent(/status: complete/i)
  );
  expect(JSON.parse(localStorage.getItem('tasks'))[0].completed).toBe(true);

  userEvent.click(screen.getByRole('button', { name: /delete/i }));
  await waitFor(() => expect(screen.queryByText('Write report')).not.toBeInTheDocument());
  expect(JSON.parse(localStorage.getItem('tasks'))).toHaveLength(0);
});

test('shows a not-found page for unknown addresses', () => {
  renderAt('/nowhere');
  expect(screen.getByText(/page not found/i)).toBeInTheDocument();
});
