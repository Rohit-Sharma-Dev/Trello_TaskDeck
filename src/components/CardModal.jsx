import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  updateCard,
  deleteCard,
  toggleLabel,
  addChecklistItem,
  toggleChecklistItem,
  deleteChecklistItem,
  setDueDate,
  selectCard,
  selectLabelColors,
} from '../features/cards/cardsSlice';
import { removeCardFromBoard } from '../features/boards/boardsSlice';
import './CardModal.css';

function CardModal({ cardId, boardId, listTitle, onClose }) {
  const dispatch = useDispatch();
  const card = useSelector((state) => selectCard(state, cardId));
  const labelColors = useSelector(selectLabelColors);

  const [editingTitle, setEditingTitle] = useState(false);
  const [titleValue, setTitleValue] = useState(card?.title || '');
  const [editingDesc, setEditingDesc] = useState(false);
  const [descValue, setDescValue] = useState(card?.description || '');
  const [newCheckItem, setNewCheckItem] = useState('');
  const [addingCheckItem, setAddingCheckItem] = useState(false);
  const [activeSection, setActiveSection] = useState('details');
  const overlayRef = useRef(null);

  useEffect(() => {
    if (card) {
      setTitleValue(card.title);
      setDescValue(card.description || '');
    }
  }, [card]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!card) return null;

  const handleTitleSave = () => {
    if (titleValue.trim()) {
      dispatch(updateCard({ id: cardId, title: titleValue.trim() }));
    } else {
      setTitleValue(card.title);
    }
    setEditingTitle(false);
  };

  const handleDescSave = () => {
    dispatch(updateCard({ id: cardId, description: descValue }));
    setEditingDesc(false);
  };

  const handleLabelToggle = (label) => {
    dispatch(toggleLabel({ cardId, label }));
  };

  const handleAddCheckItem = (e) => {
    e.preventDefault();
    if (!newCheckItem.trim()) return;
    dispatch(addChecklistItem({ cardId, text: newCheckItem.trim() }));
    setNewCheckItem('');
  };

  const handleDelete = () => {
    if (window.confirm('Delete this card?')) {
      dispatch(removeCardFromBoard({ boardId, cardId }));
      dispatch(deleteCard(cardId));
      onClose();
    }
  };

  const doneItems = card.checklist?.filter((i) => i.done).length || 0;
  const totalItems = card.checklist?.length || 0;
  const progress = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

  return (
    <div
      className="overlay"
      ref={overlayRef}
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      <div className="card-modal glass scale-in">
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-header-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
            </svg>
          </div>
          <div className="modal-header-content">
            {editingTitle ? (
              <textarea
                className="modal-title-input"
                value={titleValue}
                onChange={(e) => setTitleValue(e.target.value)}
                onBlur={handleTitleSave}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleTitleSave(); }
                  if (e.key === 'Escape') { setTitleValue(card.title); setEditingTitle(false); }
                }}
                autoFocus
                rows={2}
                maxLength={200}
              />
            ) : (
              <h2
                className="modal-title"
                onClick={() => setEditingTitle(true)}
                title="Click to edit"
                id="modal-card-title"
              >
                {card.title}
              </h2>
            )}
            <p className="modal-list-name">
              In list: <span>{listTitle}</span>
            </p>
          </div>
          <button className="modal-close btn-icon" onClick={onClose} title="Close" id="close-modal-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {/* Left: Main Content */}
          <div className="modal-main">
            {/* Labels */}
            {card.labels && card.labels.length > 0 && (
              <div className="modal-section">
                <div className="modal-labels-display">
                  {card.labels.map((label) => (
                    <span
                      key={label}
                      className="modal-label-chip"
                      style={{ backgroundColor: labelColors[label]?.bg, boxShadow: `0 0 10px ${labelColors[label]?.bg}40` }}
                    >
                      {labelColors[label]?.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="modal-section">
              <div className="modal-section-header">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/>
                  <line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/>
                </svg>
                <h3>Description</h3>
              </div>
              {editingDesc ? (
                <div>
                  <textarea
                    className="input"
                    value={descValue}
                    onChange={(e) => setDescValue(e.target.value)}
                    placeholder="Add a more detailed description..."
                    rows={5}
                    autoFocus
                    id="card-desc-input"
                  />
                  <div className="modal-desc-actions">
                    <button className="btn btn-primary" onClick={handleDescSave} id="save-desc-btn">Save</button>
                    <button className="btn btn-ghost" onClick={() => { setDescValue(card.description || ''); setEditingDesc(false); }}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div
                  className={`modal-desc-display ${!card.description ? 'empty' : ''}`}
                  onClick={() => setEditingDesc(true)}
                  title="Click to edit"
                  id="card-desc-display"
                >
                  {card.description || 'Add a more detailed description...'}
                </div>
              )}
            </div>

            {/* Checklist */}
            <div className="modal-section">
              <div className="modal-section-header">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 11 12 14 22 4"/>
                  <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
                </svg>
                <h3>Checklist</h3>
                {totalItems > 0 && (
                  <span className="checklist-progress-label">{progress}%</span>
                )}
              </div>

              {totalItems > 0 && (
                <div className="checklist-progress">
                  <div
                    className="checklist-progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              <div className="checklist-items">
                {card.checklist?.map((item) => (
                  <div key={item.id} className="checklist-item">
                    <button
                      className={`checklist-checkbox ${item.done ? 'done' : ''}`}
                      onClick={() => dispatch(toggleChecklistItem({ cardId, itemId: item.id }))}
                      id={`check-${item.id}`}
                    >
                      {item.done && (
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      )}
                    </button>
                    <span className={`checklist-text ${item.done ? 'done' : ''}`}>
                      {item.text}
                    </span>
                    <button
                      className="btn-icon checklist-delete"
                      onClick={() => dispatch(deleteChecklistItem({ cardId, itemId: item.id }))}
                      title="Delete item"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>

              {addingCheckItem ? (
                <form onSubmit={handleAddCheckItem} className="add-check-form">
                  <input
                    className="input"
                    type="text"
                    placeholder="Add an item..."
                    value={newCheckItem}
                    onChange={(e) => setNewCheckItem(e.target.value)}
                    onKeyDown={(e) => e.key === 'Escape' && setAddingCheckItem(false)}
                    autoFocus
                    maxLength={200}
                    id="new-check-item-input"
                  />
                  <div className="add-check-actions">
                    <button type="submit" className="btn btn-primary" disabled={!newCheckItem.trim()}>Add</button>
                    <button type="button" className="btn btn-ghost" onClick={() => { setAddingCheckItem(false); setNewCheckItem(''); }}>Cancel</button>
                  </div>
                </form>
              ) : (
                <button
                  className="btn btn-ghost add-check-btn"
                  onClick={() => setAddingCheckItem(true)}
                  id="add-check-item-btn"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  Add an item
                </button>
              )}
            </div>
          </div>

          {/* Right: Sidebar */}
          <div className="modal-sidebar">
            {/* Due Date */}
            <div className="sidebar-section">
              <h4 className="sidebar-section-title">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                Due Date
              </h4>
              <input
                type="date"
                className="input sidebar-date-input"
                value={card.dueDate || ''}
                onChange={(e) => dispatch(setDueDate({ cardId, dueDate: e.target.value || null }))}
                id="due-date-input"
              />
              {card.dueDate && (
                <button
                  className="btn btn-ghost sidebar-clear-btn"
                  onClick={() => dispatch(setDueDate({ cardId, dueDate: null }))}
                >
                  Clear date
                </button>
              )}
            </div>

            {/* Labels */}
            <div className="sidebar-section">
              <h4 className="sidebar-section-title">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/>
                  <line x1="7" y1="7" x2="7.01" y2="7"/>
                </svg>
                Labels
              </h4>
              <div className="label-grid">
                {Object.entries(labelColors).map(([key, val]) => (
                  <button
                    key={key}
                    className={`label-option ${card.labels?.includes(key) ? 'selected' : ''}`}
                    style={{
                      backgroundColor: card.labels?.includes(key) ? val.bg : val.light,
                      borderColor: card.labels?.includes(key) ? val.bg : 'transparent',
                    }}
                    onClick={() => handleLabelToggle(key)}
                    title={val.name}
                    id={`label-${key}`}
                  >
                    {card.labels?.includes(key) && (
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                    <span>{val.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Danger Zone */}
            <div className="sidebar-section">
              <button
                className="btn btn-danger sidebar-delete-btn"
                onClick={handleDelete}
                id="delete-card-btn"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                  <path d="M10 11v6M14 11v6"/>
                  <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                </svg>
                Delete Card
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardModal;
