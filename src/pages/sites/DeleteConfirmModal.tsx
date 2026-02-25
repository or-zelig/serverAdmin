import { Modal } from '../../components/Modal';
import { Button } from '../../components/Button';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  siteName: string;
}

export function DeleteConfirmModal({ isOpen, onClose, onConfirm, siteName }: DeleteConfirmModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Site"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            Delete
          </Button>
        </>
      }
    >
      <p>Are you sure you want to delete the site <strong>{siteName}</strong>? This action cannot be undone.</p>
    </Modal>
  );
}
