import { configureStore } from '@reduxjs/toolkit';
import boardsReducer from '../features/boards/boardsSlice';
import cardsReducer from '../features/cards/cardsSlice';

// Load state from localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem('trello-clone-state');
    if (!serializedState) return undefined;
    return JSON.parse(serializedState);
  } catch {
    return undefined;
  }
};

// Save state to localStorage
const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('trello-clone-state', serializedState);
  } catch {
    // ignore
  }
};

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    boards: boardsReducer,
    cards: cardsReducer,
  },
  preloadedState,
});

// Subscribe to store changes and persist to localStorage
store.subscribe(() => {
  saveState(store.getState());
});

export default store;
