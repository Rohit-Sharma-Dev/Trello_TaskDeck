import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addList } from '../features/boards/boardsSlice';
import './AddListForm.css';

function AddListForm({ boardId }) {
  const dispatch = useDispatch();
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch(addList({ boardId, title: title.trim() }));
    setTitle('');
    // Keep open for multiple additions
  };

  if (!isAdding) {
    return (
      <button
        className="add-list-btn"
        onClick={() => setIsAdding(true)}
        id="add-list-btn"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        Add another list
      </button>
    );
  }

  return (
    <div className="add-list-form-wrap glass scale-in">
      <form onSubmit={handleSubmit} className="add-list-form">
        <input
          className="input"
          type="text"
          placeholder="Enter list title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setIsAdding(false);
              setTitle('');
            }
          }}
          autoFocus
          maxLength={50}
          id="add-list-input"
        />
        <div className="add-list-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!title.trim()}
            id="submit-list-btn"
          >
            Add List
          </button>
          <button
            type="button"
            className="btn-icon"
            onClick={() => { setIsAdding(false); setTitle(''); }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddListForm;
