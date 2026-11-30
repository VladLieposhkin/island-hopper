import { useEffect, useRef } from 'react';
import { formatStopCount } from '../lib/trip';

interface ResetConfirmationProps {
  stopCount: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ResetConfirmation({ stopCount, onConfirm, onCancel }: ResetConfirmationProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  // Start on the safe choice so an accidental Enter does not wipe the trip.
  useEffect(() => {
    cancelRef.current?.focus();
  }, []);

  return (
    <div
      className="confirm"
      role="alertdialog"
      aria-labelledby="reset-title"
      aria-describedby="reset-description"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onCancel();
        }
      }}
    >
      <p id="reset-title" className="confirm__title">
        Reset your trip?
      </p>
      <p id="reset-description">This removes all {formatStopCount(stopCount)} from My Trip.</p>
      <div className="confirm__actions">
        <button type="button" className="button button--danger" onClick={onConfirm}>
          Yes, reset trip
        </button>
        <button ref={cancelRef} type="button" className="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
