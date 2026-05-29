import { Icon } from "@iconify/react";

interface GeneratedPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  password: string;
}

export default function GeneratedPasswordModal({
  isOpen,
  onClose,
  password,
}: GeneratedPasswordModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col transition-all animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-xl font-bold text-[#1a2b5e] uppercase">Mật khẩu được tạo</h3>
          <button onClick={onClose} className="cursor-pointer text-gray-400 hover:text-gray-600">
            <Icon icon="material-symbols:close-rounded" width="1.5rem" />
          </button>
        </div>
        <div className="px-6 py-6 flex flex-col gap-3">
          <p className="text-gray-500 text-sm italic">Mật khẩu chỉ hiển thị một lần. Vui lòng sao chép và lưu lại.</p>
          <div className="flex items-center w-full border border-gray-200 rounded-lg overflow-hidden">
            <input type="text" readOnly value={password} className="w-full px-4 py-2.5 outline-none bg-white text-sm font-medium" />
            <button
              className="p-3 bg-[#F4F6F8] hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer border-l border-gray-200"
              onClick={() => navigator.clipboard.writeText(password)}
              title="Sao chép mật khẩu"
            >
              <Icon icon="mdi:content-copy" width="1.5rem" />
            </button>
          </div>
        </div>
        <div className="flex justify-end px-6 py-4 border-t border-t-gray-100 bg-white rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-8 py-2 bg-[#1488DB] hover:bg-blue-600 text-white rounded-xl font-medium transition-all active:scale-95 cursor-pointer shadow-md"
          >
            Lưu
          </button>
        </div>
      </div>
    </div>
  );
}
