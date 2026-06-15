import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { useSelector } from 'react-redux';
import { selectLabelColors } from '../features/cards/cardsSlice';
import './CardItem.css';

function CardItem({ card, index, onClick }) {
  const labelColors = useSelector(selectLabelColors);
  const doneItems = card.checklist?.filter((i) => i.done).length || 0;
  const totalItems = card.checklist?.length || 0;
  const progress = totalItems > 0 ? (doneItems / totalItems) * 100 : 0;
  const isOverdue = card.dueDate && new Date(card.dueDate) < new Date();

  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`card-item ${snapshot.isDragging ? 'is-dragging' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={onClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onClick()}
          id={`card-${card.id}`}
        >
          {/* Labels Row */}
          {card.labels && card.labels.length > 0 && (
            <div className="card-labels">
              {card.labels.map((label) => (
                <span
                  key={label}
                  className="card-label"
                  style={{ backgroundColor: labelColors[label]?.bg }}
                  title={labelColors[label]?.name}
                />
              ))}
            </div>
          )}

          {/* Card Title */}
          <p className="card-title">{card.title}</p>

          {/* Card Footer */}
          <div className="card-footer">
            {/* Due Date */}
            {card.dueDate && (
              <span className={`card-due ${isOverdue ? 'overdue' : ''}`}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                {new Date(card.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            )}

            {/* Checklist progress */}
            {totalItems > 0 && (
              <span className={`card-checklist ${doneItems === totalItems ? 'complete' : ''}`}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 11 12 14 22 4"/>
                  <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
                </svg>
                {doneItems}/{totalItems}
              </span>
            )}

            {/* Description indicator */}
            {card.description && (
              <span className="card-has-desc" title="Has description">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="17" y1="10" x2="3" y2="10"/>
                  <line x1="21" y1="6" x2="3" y2="6"/>
                  <line x1="21" y1="14" x2="3" y2="14"/>
                  <line x1="17" y1="18" x2="3" y2="18"/>
                </svg>
              </span>
            )}
          </div>

          {/* Progress bar for checklist */}
          {totalItems > 0 && (
            <div className="card-progress-bar">
              <div className="card-progress-fill" style={{ width: `${progress}%` }} />
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
}

export default CardItem;
