import AlertDialog from '@/components/AlertDialog';
import ConfirmDialog from '@/components/ConfirmDialog';
import Toast from '@/components/Toast';
import { useUIStore } from '@/store/useUIStore';

export function UIProvider() {
  const { alert, confirm, toast, closeAll } = useUIStore();

  return (
    <>
      <AlertDialog
        open={alert.open}
        message={alert.message}
        onClose={closeAll}
      />
      <ConfirmDialog
        open={confirm.open}
        message={confirm.message}
        onConfirm={() => {
          confirm.onConfirm?.();
          closeAll();
        }}
        onCancel={closeAll}
      />
      <Toast
        open={toast.open}
        message={toast.message}
        type={toast.type}
        onClose={closeAll}
      />
    </>
  );
}
