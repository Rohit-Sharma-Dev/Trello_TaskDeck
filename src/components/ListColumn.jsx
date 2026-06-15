import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Draggable, Droppable } from '@hello-pangea/dnd';
import {
  deleteList,
  updateListTitle,
  addCardToList,
} from '../features/boards/boardsSlice';
import { addCard } from '../features/cards/cardsSlice';
import CardItem from './CardItem';
import './ListColumn.css';

function ListColumn({ list, index, boardId, onCardClick }) {
  const dispatch = useDispatch();
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleValue, setTitleValue] = useState(list.title);
  const [addingCard, setAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);
  const cards = useSelector((state) => state.cards.entities);

  React.useEffect(() => {
    setTitleValue(list.title);
  }, [list.title]);

  // Close menu on outside click
  React.useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleTitleSave = () => {
    if (titleValue.trim()) {
      dispatch(updateListTitle({ boardId, listId: list.id, title: titleValue.trim() }));
    } else {
      setTitleValue(list.title);
    }
    setEditingTitle(false);
  };

  const handleAddCard = (e) => {
    e.preventDefault();
    if (!newCardTitle.trim()) return;
    const action = dispatch(addCard({ title: newCardTitle.trim() }));
    const cardId = action.payload?.id;
    if (cardId) {
      dispatch(addCardToList({ boardId, listId: list.id, cardId }));
    }
    setNewCardTitle('');
  };

  const handleDeleteList = () => {
    if (window.confirm(`Delete list "${list.title}" and all its cards?`)) {
      dispatch(deleteList({ boardId, listId: list.id }));
    }
    setShowMenu(false);
  };

  return (
    <Draggable draggableId={list.id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`list-column glass ${snapshot.isDragging ? 'is-dragging' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          id={`list-column-${list.id}`}
        >
          {/* List Header */}
          <div className="list-header" {...provided.dragHandleProps}>
            {editingTitle ? (
              <input
                className="list-title-input"
                value={titleValue}
                onChange={(e) => setTitleValue(e.target.value)}
                onBlur={handleTitleSave}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleTitleSave();
                  if (e.key === 'Escape') { setTitleValue(list.title); setEditingTitle(false); }
                }}
                autoFocus
                maxLength={50}
              />
            ) : (
              <div className="list-title-wrap">
                <h3
                  className="list-title"
                  onClick={() => setEditingTitle(true)}
                  title="Click to rename"
                >
                  {list.title}
                </h3>
                <span className="list-count">{list.cardIds.length}</span>
              </div>
            )}

            <div className="list-header-actions" ref={menuRef}>
              <button
                className="btn-icon"
                onClick={() => setShowMenu(!showMenu)}
                title="List options"
                id={`list-menu-${list.id}`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>
                </svg>
              </button>
              {showMenu && (
                <div className="list-menu scale-in">
                  <button className="list-menu-item" onClick={() => { setEditingTitle(true); setShowMenu(false); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                    Rename list
                  </button>
                  <button className="list-menu-item" onClick={() => { setAddingCard(true); setShowMenu(false); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                    Add a card
                  </button>
                  <div className="list-menu-divider"/>
                  <button className="list-menu-item danger" onClick={handleDeleteList} id={`delete-list-${list.id}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                    </svg>
                    Delete this list
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Cards Drop Area */}
          <Droppable droppableId={list.id} type="CARD">
            {(dropProvided, dropSnapshot) => (
              <div
                className={`list-cards ${dropSnapshot.isDraggingOver ? 'drag-over' : ''}`}
                ref={dropProvided.innerRef}
                {...dropProvided.droppableProps}
              >
                {list.cardIds.map((cardId, cardIndex) => {
                  const card = cards[cardId];
                  if (!card) return null;
                  return (
                    <CardItem
                      key={cardId}
                      card={card}
                      index={cardIndex}
                      onClick={() => onCardClick(cardId)}
                    />
                  );
                })}
                {dropProvided.placeholder}
              </div>
            )}
          </Droppable>

          {/* Add Card Form / Button */}
          {addingCard ? (
            <form className="add-card-form" onSubmit={handleAddCard} id={`add-card-form-${list.id}`}>
              <textarea
                className="input add-card-textarea"
                placeholder="Card title..."
                value={newCardTitle}
                onChange={(e) => setNewCardTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleAddCard(e);
                  }
                  if (e.key === 'Escape') {
                    setAddingCard(false);
                    setNewCardTitle('');
                  }
                }}
                autoFocus
                rows={2}
                maxLength={200}
              />
              <div className="add-card-actions">
                <button type="submit" className="btn btn-primary" disabled={!newCardTitle.trim()} id={`submit-card-${list.id}`}>
                  Add Card
                </button>
                <button
                  type="button"
                  className="btn-icon"
                  onClick={() => { setAddingCard(false); setNewCardTitle(''); }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            </form>
          ) : (
            <button
              className="add-card-btn"
              onClick={() => setAddingCard(true)}
              id={`add-card-btn-${list.id}`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add a card
            </button>
          )}
        </div>
      )}
    </Draggable>
  );
}

export default ListColumn;
