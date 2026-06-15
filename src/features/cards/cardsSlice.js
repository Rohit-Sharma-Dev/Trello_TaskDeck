import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const LABEL_COLORS = {
  red: { bg: '#ef4444', light: 'rgba(239,68,68,0.2)', name: 'Red' },
  orange: { bg: '#f97316', light: 'rgba(249,115,22,0.2)', name: 'Orange' },
  yellow: { bg: '#eab308', light: 'rgba(234,179,8,0.2)', name: 'Yellow' },
  green: { bg: '#22c55e', light: 'rgba(34,197,94,0.2)', name: 'Green' },
  blue: { bg: '#3b82f6', light: 'rgba(59,130,246,0.2)', name: 'Blue' },
  purple: { bg: '#a855f7', light: 'rgba(168,85,247,0.2)', name: 'Purple' },
  pink: { bg: '#ec4899', light: 'rgba(236,72,153,0.2)', name: 'Pink' },
  cyan: { bg: '#06b6d4', light: 'rgba(6,182,212,0.2)', name: 'Cyan' },
};

const initialState = {
  entities: {
    'card-1': {
      id: 'card-1',
      title: 'Design the new landing page',
      description: 'Create wireframes and high-fidelity mockups for the redesigned landing page.',
      labels: ['purple', 'blue'],
      dueDate: null,
      checklist: [
        { id: uuidv4(), text: 'Create wireframes', done: true },
        { id: uuidv4(), text: 'Design mockups', done: false },
        { id: uuidv4(), text: 'Get approval', done: false },
      ],
      createdAt: new Date().toISOString(),
      cover: null,
    },
    'card-2': {
      id: 'card-2',
      title: 'Set up CI/CD pipeline',
      description: 'Configure GitHub Actions for automated testing and deployment.',
      labels: ['green'],
      dueDate: null,
      checklist: [],
      createdAt: new Date().toISOString(),
      cover: null,
    },
    'card-3': {
      id: 'card-3',
      title: 'Write unit tests',
      description: '',
      labels: ['yellow'],
      dueDate: null,
      checklist: [
        { id: uuidv4(), text: 'Auth module tests', done: false },
        { id: uuidv4(), text: 'API endpoint tests', done: false },
      ],
      createdAt: new Date().toISOString(),
      cover: null,
    },
    'card-4': {
      id: 'card-4',
      title: 'Implement user authentication',
      description: 'JWT-based auth with refresh tokens.',
      labels: ['red', 'orange'],
      dueDate: null,
      checklist: [
        { id: uuidv4(), text: 'Login endpoint', done: true },
        { id: uuidv4(), text: 'JWT middleware', done: true },
        { id: uuidv4(), text: 'Refresh token logic', done: false },
      ],
      createdAt: new Date().toISOString(),
      cover: null,
    },
    'card-5': {
      id: 'card-5',
      title: 'Project setup & scaffolding',
      description: 'Initial project setup with Vite + React + Redux.',
      labels: ['cyan'],
      dueDate: null,
      checklist: [
        { id: uuidv4(), text: 'Create repo', done: true },
        { id: uuidv4(), text: 'Install dependencies', done: true },
        { id: uuidv4(), text: 'Setup ESLint', done: true },
      ],
      createdAt: new Date().toISOString(),
      cover: null,
    },
  },
  labelColors: LABEL_COLORS,
};

const cardsSlice = createSlice({
  name: 'cards',
  initialState,
  reducers: {
    addCard: {
      prepare(payload) {
        const id = uuidv4();
        return { payload: { ...payload, id } };
      },
      reducer(state, action) {
        const { id, title } = action.payload;
        state.entities[id] = {
          id,
          title,
          description: '',
          labels: [],
          dueDate: null,
          checklist: [],
          createdAt: new Date().toISOString(),
          cover: null,
        };
      },
    },
    updateCard: (state, action) => {
      const { id, ...changes } = action.payload;
      if (state.entities[id]) {
        state.entities[id] = { ...state.entities[id], ...changes };
      }
    },
    deleteCard: (state, action) => {
      delete state.entities[action.payload];
    },
    toggleLabel: (state, action) => {
      const { cardId, label } = action.payload;
      const card = state.entities[cardId];
      if (card) {
        if (card.labels.includes(label)) {
          card.labels = card.labels.filter((l) => l !== label);
        } else {
          card.labels.push(label);
        }
      }
    },
    addChecklistItem: (state, action) => {
      const { cardId, text } = action.payload;
      const card = state.entities[cardId];
      if (card) {
        card.checklist.push({ id: uuidv4(), text, done: false });
      }
    },
    toggleChecklistItem: (state, action) => {
      const { cardId, itemId } = action.payload;
      const card = state.entities[cardId];
      if (card) {
        const item = card.checklist.find((i) => i.id === itemId);
        if (item) item.done = !item.done;
      }
    },
    deleteChecklistItem: (state, action) => {
      const { cardId, itemId } = action.payload;
      const card = state.entities[cardId];
      if (card) {
        card.checklist = card.checklist.filter((i) => i.id !== itemId);
      }
    },
    setDueDate: (state, action) => {
      const { cardId, dueDate } = action.payload;
      const card = state.entities[cardId];
      if (card) card.dueDate = dueDate;
    },
  },
});

export const {
  addCard,
  updateCard,
  deleteCard,
  toggleLabel,
  addChecklistItem,
  toggleChecklistItem,
  deleteChecklistItem,
  setDueDate,
} = cardsSlice.actions;

export const selectCard = (state, cardId) => state.cards.entities[cardId];
export const selectLabelColors = (state) => state.cards.labelColors;

export default cardsSlice.reducer;
