import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import {
  moveCard,
  moveList,
  updateBoardTitle,
} from '../features/boards/boardsSlice';
import ListColumn from './ListColumn';
import AddListForm from './AddListForm';
import CardModal from './CardModal';
import './BoardView.css';

function BoardView({ board }) {
  const dispatch = useDispatch();
  const [modalCardId, setModalCardId] = useState(null);
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleValue, setTitleValue] = useState(board.title);

  // Sync titleValue when board changes
  React.useEffect(() => {
    setTitleValue(board.title);
  }, [board.title]);

  const handleDragEnd = (result) => {
    const { source, destination, type } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    if (type === 'LIST') {
      dispatch(moveList({
        boardId: board.id,
        sourceIndex: source.index,
        destIndex: destination.index,
      }));
      return;
    }

    dispatch(moveCard({
      boardId: board.id,
      sourceListId: source.droppableId,
      destListId: destination.droppableId,
      sourceIndex: source.index,
      destIndex: destination.index,
    }));
  };


  const handleTitleSave = () => {
    if (titleValue.trim()) {
      dispatch(updateBoardTitle({ boardId: board.id, title: titleValue.trim() }));
    } else {
      setTitleValue(board.title);
    }
    setEditingTitle(false);
  };

  return (
    <div
      className="board-view"
      style={{ background: board.background }}
    >
      {/* Board Overlay */}
      <div className="board-overlay">
        {/* Board Header */}
        <div className="board-header glass">
          <div className="board-header-left">
            {editingTitle ? (
              <input
                className="board-title-input"
                value={titleValue}
                onChange={(e) => setTitleValue(e.target.value)}
                onBlur={handleTitleSave}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleTitleSave();
                  if (e.key === 'Escape') { setTitleValue(board.title); setEditingTitle(false); }
                }}
                autoFocus
                maxLength={60}
                id="board-title-edit-input"
              />
            ) : (
              <h2
                className="board-title"
                onClick={() => setEditingTitle(true)}
                title="Click to rename"
                id="board-title-display"
              >
                {board.title}
                <span className="board-title-edit-hint">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                </span>
              </h2>
            )}
          </div>
          <div className="board-header-stats">
            <span className="board-stat">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
              </svg>
              {board.lists.length} lists
            </span>
            <span className="board-stat">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
              </svg>
              {board.lists.reduce((a, l) => a + l.cardIds.length, 0)} cards
            </span>
          </div>
        </div>

        {/* Lists Area */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="all-lists" type="LIST" direction="horizontal">
            {(provided) => (
              <div
                className="board-lists-container"
                ref={provided.innerRef}
                {...provided.droppableProps}
              >
                {board.lists.map((list, index) => (
                  <ListColumn
                    key={list.id}
                    list={list}
                    index={index}
                    boardId={board.id}
                    onCardClick={setModalCardId}
                  />
                ))}
                {provided.placeholder}
                <AddListForm boardId={board.id} />
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>

      {/* Card Modal */}
      {modalCardId && (
        <CardModal
          cardId={modalCardId}
          boardId={board.id}
          listTitle={
            board.lists.find((l) => l.cardIds.includes(modalCardId))?.title || ''
          }
          onClose={() => setModalCardId(null)}
        />
      )}
    </div>
  );
}

export default BoardView;
