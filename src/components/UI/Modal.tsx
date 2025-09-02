import { type FC, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import  Input from './Input';
import { type Session } from '../../Utilities/types';
import { useSessionsContext } from '../../Store/sessions-context';
import { seedGenerator } from '../../Utilities/SeedGenerator';
type ModalProps = {
  onClose: () => void;
  isOpen: boolean;
  session: Session;
};

const Modal: FC<ModalProps> = ({ onClose, isOpen, session }) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const seed = seedGenerator();
  const { bookSession } = useSessionsContext();

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    if (isOpen) {
      // showModal() makes the dialog modal and enables ::backdrop
      if (typeof dlg.showModal === 'function' && !dlg.open) {
        dlg.showModal();
      } else {
        // fallback: set open attr (non-modal) if showModal not available
        dlg.setAttribute('open', '');
      }
    } else {
      if (dlg.open) dlg.close();
    }

    // optional cleanup: ensure closed on unmount
    return () => {
      if (dlg?.open) dlg.close();
    };
  }, [isOpen]);

  // close when clicking the backdrop (target === dialog element)
  const handleClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) onClose();
  };

  // handle ESC / cancel
  const handleCancel = (e: React.FormEvent<HTMLDialogElement>) => {
    e.preventDefault(); // prevent default closing if you want to control it
    onClose();
  };

  return createPortal(
    <dialog
      className="modal"
      id="session-modal"
      ref={dialogRef}
      onClick={handleClick}
      onCancel={handleCancel}
    >
      <h2>Book Session</h2>
      <Input id={`${seed}-name`} label={'Your Name'} />
      <Input id={`${seed}-email`} label={'Your Email'} />
      <p className="actions">
        <button
        className='button button--text-only'
          onClick={() => {
            dialogRef.current?.close();
            onClose();
          }}
        >
          Cancel
        </button>
        <button
        className='button'
          onClick={() => {
                console.log('[Modal] booking session', session.id, session); 
            bookSession(session);
            dialogRef.current?.close();
            onClose();
          }}
        >
          Book Session
        </button>
      </p>
    </dialog>,
    document.getElementById('modal-root')!
  );
};

export default Modal;