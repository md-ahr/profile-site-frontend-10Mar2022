import { test } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

test('should render login page', async () => {
    render(<App />);
    screen.getByText(/login/i);
});
