import React from 'react';

interface EmptyStateProps {
  icon?: React.ReactNode;
  message: string;
  onAdd?: () => void;
  addLabel?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  message,
  onAdd,
  addLabel = '+ Add',
}) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '64px 24px',
      gap: '16px',
      color: '#888',
      textAlign: 'center',
    }}
  >
    {icon && <div style={{ opacity: 0.3, marginBottom: 8 }}>{icon}</div>}
    <p style={{ margin: 0, fontSize: 14 }}>{message}</p>
    {onAdd && (
      <button className="btn-primary" onClick={onAdd} style={{ marginTop: 8 }}>
        {addLabel}
      </button>
    )}
  </div>
);

export default EmptyState;
