import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addBoard, deleteBoard } from '../features/boards/boardsSlice';
import './BoardList.css';

const BACKGROUNDS = [
  'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
  'linear-gradient(135deg, #0d1b2a 0%, #1b263b 50%, #415a77 100%)',
  'linear-gradient(135deg, #1a0533 0%, #2d1b69 50%, #11998e 100%)',
  'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
  'linear-gradient(135deg, #200122 0%, #6f0000 100%)',
  'linear-gradient(135deg, #093028 0%, #237a57 100%)',
  'linear-gradient(135deg, #1a1a2e 0%, #e96c75 100%)',
  'linear-gradient(135deg, #16213e 0%, #f7971e 100%)',
];

function BoardList({ onSelectBoard }) {
  const dispatch = useDispatch();
  const boards = useSelector((state) => state.boards.items);

  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [selectedBg, setSelectedBg] = useState(BACKGROUNDS[0]);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    dispatch(addBoard({ title: newTitle.trim(), background: selectedBg }));
    setNewTitle('');
    setSelectedBg(BACKGROUNDS[0]);
    setShowCreate(false);
  };

  return (
    <div className="board-list-page">
      {/* Header */}
      <div className="board-list-header fade-in">
        <div className="board-list-header-content">
          <div className="board-list-title-area">
            <h1 className="board-list-heading">
              <span className="gradient-text">My Workspace</span>
            </h1>
            <p className="board-list-subtext">
              {boards.length === 0
                ? 'Create your first board to get started'
                : `${boards.length} board${boards.length !== 1 ? 's' : ''} · Keep things organized`}
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreate(true)}
            id="create-board-btn"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New Board
          </button>
        </div>
      </div>

      {/* Board Grid */}
      <div className="board-list-container">
        {boards.length === 0 && !showCreate && (
          <div className="board-list-empty fade-in">
            <div className="empty-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="9" height="14" rx="2" fill="rgba(79,142,247,0.2)" stroke="rgba(79,142,247,0.4)" strokeWidth="1.5"/>
                <rect x="13" y="2" width="9" height="9" rx="2" fill="rgba(167,139,250,0.2)" stroke="rgba(167,139,250,0.4)" strokeWidth="1.5"/>
                <rect x="13" y="13" width="9" height="9" rx="2" fill="rgba(34,211,238,0.2)" stroke="rgba(34,211,238,0.4)" strokeWidth="1.5"/>
              </svg>
            </div>
            <h3>No boards yet</h3>
            <p>Create your first board to start organizing your work</p>
            <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
              Create a board
            </button>
          </div>
        )}

        <div className="board-grid">
          {boards.map((board, i) => (
            <BoardCard
              key={board.id}
              board={board}
              index={i}
              onSelect={() => onSelectBoard(board.id)}
              onDelete={(e) => {
                e.stopPropagation();
                if (window.confirm(`Delete board "${board.title}"?`)) {
                  dispatch(deleteBoard(board.id));
                }
              }}
            />
          ))}

          {/* Create Board Card */}
          {showCreate ? (
            <CreateBoardForm
              newTitle={newTitle}
              setNewTitle={setNewTitle}
              selectedBg={selectedBg}
              setSelectedBg={setSelectedBg}
              backgrounds={BACKGROUNDS}
              onSubmit={handleCreate}
              onCancel={() => { setShowCreate(false); setNewTitle(''); }}
            />
          ) : (
            <button className="board-card-create" onClick={() => setShowCreate(true)}>
              <span className="board-card-create-icon">+</span>
              <span>Create new board</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function BoardCard({ board, index, onSelect, onDelete }) {
  const totalCards = board.lists.reduce((acc, l) => acc + l.cardIds.length, 0);

  return (
    <div
      className="board-card fade-in"
      style={{ animationDelay: `${index * 60}ms`, background: board.background }}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect()}
      id={`board-card-${board.id}`}
    >
      <div className="board-card-overlay">
        <div className="board-card-top">
          <h3 className="board-card-title">{board.title}</h3>
          <button
            className="board-card-delete"
            onClick={onDelete}
            title="Delete board"
            id={`delete-board-${board.id}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
            </svg>
          </button>
        </div>
        <div className="board-card-meta">
          <span className="board-card-stat">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
            </svg>
            {board.lists.length} lists
          </span>
          <span className="board-card-stat">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="5" width="20" height="14" rx="2"/>
              <line x1="2" y1="10" x2="22" y2="10"/>
            </svg>
            {totalCards} cards
          </span>
        </div>
      </div>
    </div>
  );
}

function CreateBoardForm({ newTitle, setNewTitle, selectedBg, setSelectedBg, backgrounds, onSubmit, onCancel }) {
  return (
    <div className="board-card-form-wrap scale-in" style={{ background: selectedBg }}>
      <div className="board-card-form-overlay">
        <form onSubmit={onSubmit} className="board-card-form">
          <input
            className="board-card-form-input"
            type="text"
            placeholder="Board title..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            autoFocus
            maxLength={50}
            id="new-board-title-input"
          />
          <div className="board-card-form-bgs">
            {backgrounds.map((bg, i) => (
              <button
                key={i}
                type="button"
                className={`bg-swatch ${selectedBg === bg ? 'selected' : ''}`}
                style={{ background: bg }}
                onClick={() => setSelectedBg(bg)}
                title={`Background ${i + 1}`}
              />
            ))}
          </div>
          <div className="board-card-form-actions">
            <button type="submit" className="btn btn-primary" disabled={!newTitle.trim()} id="submit-new-board-btn">
              Create
            </button>
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BoardList;
