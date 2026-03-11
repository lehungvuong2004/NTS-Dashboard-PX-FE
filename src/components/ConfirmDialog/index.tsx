import { useConfirmationSelector, useConfirmationActions } from "../../features/generral/generralHooks";

export default function ConfirmDialog() {
  const confirmation = useConfirmationSelector();
  const { hideConfirm } = useConfirmationActions();

  if (!confirmation) return null;

  const { title, description, onConfirm } = confirmation;

  const handleCancel = () => {
    hideConfirm();
  };

  const handleConfirm = () => {
    onConfirm?.();
    hideConfirm();
  };

  return (
    <div className="fixed inset-0 z-1000 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        <div className="px-6 pt-5 pb-4">
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          {description && <p className="mt-2 text-sm text-gray-600">{description}</p>}
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100">
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            Huỷ
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="rounded-md bg-blue-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-950"
          >
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  );
}