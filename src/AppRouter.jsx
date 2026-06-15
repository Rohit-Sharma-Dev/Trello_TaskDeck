import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import BoardList from './components/BoardList';
import BoardView from './components/BoardView';
import Navbar from './components/Navbar';

function AppRouter() {
  const [activeBoardId, setActiveBoardId] = useState(null);
  const boards = useSelector((state) => state.boards.items);

  const activeBoard = boards.find((b) => b.id === activeBoardId);

  return (
    <div className="app-root">
      <Navbar
        activeBoard={activeBoard}
        onGoHome={() => setActiveBoardId(null)}
      />
      {activeBoardId && activeBoard ? (
        <BoardView
          board={activeBoard}
          onGoHome={() => setActiveBoardId(null)}
        />
      ) : (
        <BoardList onSelectBoard={setActiveBoardId} />
      )}
    </div>
  );
}

export default AppRouter;
