import React from 'react';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';

let container;
let root;

beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
});

afterEach(() => {
    act(() => root.unmount());
    container.remove();
});

function renderHome() {
    act(() => {
        root.render(
            <MemoryRouter
                future={{
                    v7_startTransition: true,
                    v7_relativeSplatPath: true,
                }}
            >
                <Toaster />
                <Home />
            </MemoryRouter>
        );
    });
}

test('shows the CodeRoom room-entry form', () => {
    renderHome();

    expect(container.textContent).toMatch(/paste invitation room id/i);
    expect(container.querySelector('[placeholder="ROOM ID"]')).not.toBeNull();
    expect(container.querySelector('[placeholder="USERNAME"]')).not.toBeNull();
    expect(container.querySelector('button.joinBtn')).not.toBeNull();
});

test('creates a room ID when the new-room action is selected', () => {
    renderHome();

    const newRoom = container.querySelector('.createNewBtn');
    act(() => {
        newRoom.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    const roomInput = container.querySelector('[placeholder="ROOM ID"]');
    expect(roomInput.value).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
    );
});

test('shows an error when joining without a room ID or username', async () => {
    renderHome();

    await act(async () => {
        container.querySelector('button.joinBtn').dispatchEvent(
            new MouseEvent('click', { bubbles: true })
        );
        await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(container.textContent).toMatch(/room id & username is required/i);
});
