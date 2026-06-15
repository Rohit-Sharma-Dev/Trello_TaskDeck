import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const BOARD_BACKGROUNDS = [
  'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
  'linear-gradient(135deg, #0d1b2a 0%, #1b263b 50%, #415a77 100%)',
  'linear-gradient(135deg, #1a0533 0%, #2d1b69 50%, #11998e 100%)',
  'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
  'linear-gradient(135deg, #200122 0%, #6f0000 100%)',
  'linear-gradient(135deg, #093028 0%, #237a57 100%)',
];

const initialState = {
  items: [
    {
      id: 'board-default-1',
      title: 'My First Project',
      background: BOARD_BACKGROUNDS[0],
      createdAt: new Date().toISOString(),
      lists: [
        {
          id: 'list-1',
          title: '📋 To Do',
          cardIds: ['card-1', 'card-2', 'card-3'],
        },
        {
          id: 'list-2',
          title: '⚙️ In Progress',
          cardIds: ['card-4'],
        },
        {
          id: 'list-3',
          title: '✅ Done',
          cardIds: ['card-5'],
        },
      ],
    },
  ],
  backgrounds: BOARD_BACKGROUNDS,
};

const boardsSlice = createSlice({
  name: 'boards',
  initialState,
  reducers: {
    // Board CRUD
    addBoard: (state, action) => {
      const { title, background } = action.payload;
      state.items.push({
        id: uuidv4(),
        title,
        background: background || BOARD_BACKGROUNDS[0],
        createdAt: new Date().toISOString(),
        lists: [],
      });
    },
    updateBoardTitle: (state, action) => {
      const { boardId, title } = action.payload;
      const board = state.items.find((b) => b.id === boardId);
      if (board) board.title = title;
    },
    deleteBoard: (state, action) => {
      state.items = state.items.filter((b) => b.id !== action.payload);
    },
    updateBoardBackground: (state, action) => {
      const { boardId, background } = action.payload;
      const board = state.items.find((b) => b.id === boardId);
      if (board) board.background = background;
    },

    // List CRUD
    addList: (state, action) => {
      const { boardId, title } = action.payload;
      const board = state.items.find((b) => b.id === boardId);
      if (board) {
        board.lists.push({
          id: uuidv4(),
          title,
          cardIds: [],
        });
      }
    },
    updateListTitle: (state, action) => {
      const { boardId, listId, title } = action.payload;
      const board = state.items.find((b) => b.id === boardId);
      if (board) {
        const list = board.lists.find((l) => l.id === listId);
        if (list) list.title = title;
      }
    },
    deleteList: (state, action) => {
      const { boardId, listId } = action.payload;
      const board = state.items.find((b) => b.id === boardId);
      if (board) {
        board.lists = board.lists.filter((l) => l.id !== listId);
      }
    },

    // Card ID management in lists
    addCardToList: (state, action) => {
      const { boardId, listId, cardId } = action.payload;
      const board = state.items.find((b) => b.id === boardId);
      if (board) {
        const list = board.lists.find((l) => l.id === listId);
        if (list) list.cardIds.push(cardId);
      }
    },
    removeCardFromList: (state, action) => {
      const { boardId, listId, cardId } = action.payload;
      const board = state.items.find((b) => b.id === boardId);
      if (board) {
        const list = board.lists.find((l) => l.id === listId);
        if (list) {
          list.cardIds = list.cardIds.filter((id) => id !== cardId);
        }
      }
    },
    // Remove a card from whichever list contains it (no listId needed)
    removeCardFromBoard: (state, action) => {
      const { boardId, cardId } = action.payload;
      const board = state.items.find((b) => b.id === boardId);
      if (board) {
        board.lists.forEach((list) => {
          list.cardIds = list.cardIds.filter((id) => id !== cardId);
        });
      }
    },

    // Drag and Drop
    moveCard: (state, action) => {
      const { boardId, sourceListId, destListId, sourceIndex, destIndex } = action.payload;
      const board = state.items.find((b) => b.id === boardId);
      if (!board) return;

      const sourceList = board.lists.find((l) => l.id === sourceListId);
      const destList = board.lists.find((l) => l.id === destListId);
      if (!sourceList || !destList) return;

      const [removed] = sourceList.cardIds.splice(sourceIndex, 1);
      destList.cardIds.splice(destIndex, 0, removed);
    },

    moveList: (state, action) => {
      const { boardId, sourceIndex, destIndex } = action.payload;
      const board = state.items.find((b) => b.id === boardId);
      if (!board) return;

      const [removed] = board.lists.splice(sourceIndex, 1);
      board.lists.splice(destIndex, 0, removed);
    },
  },
});

export const {
  addBoard,
  updateBoardTitle,
  deleteBoard,
  updateBoardBackground,
  addList,
  updateListTitle,
  deleteList,
  addCardToList,
  removeCardFromList,
  removeCardFromBoard,
  moveCard,
  moveList,
} = boardsSlice.actions;

export default boardsSlice.reducer;
