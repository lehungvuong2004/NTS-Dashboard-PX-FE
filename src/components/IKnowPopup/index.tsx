import { useState } from "react";
import { Icon } from "@iconify/react";

export default function IKnowPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const handleOpenWithNewTab = () => {
    window.open("https://iknow.vnptai.io/genai", "_blank");
  }
  return (
    <>
      <div className="group fixed bottom-12 right-6 z-200">
        <button
          type="button"
          // onClick={() => setIsOpen(true)}
          onClick={handleOpenWithNewTab}
          className="p-2 bg-white/80 hover:bg-gray-200/80 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 hover:duration-75 cursor-pointer animate-[bounce_1s_ease-in-out_infinite]"
          aria-label="Mở popup"
        >
          <img src="https://storage-smartbot.vnpt.vn/iknow-demo/uploads/images/system/2025-09/icon.png" alt="icon" className="w-10" />
        </button>
        <div className="absolute bottom-full right-0 mb-2 px-3 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
          IKNOW
          <div className="absolute top-full right-4 -mt-1 border-4 border-transparent border-t-gray-900" />
        </div>
      </div>
      {isOpen && (
        <div className="fixed inset-0 z-300 flex items-center justify-center bg-black/50 p-4">
          <div className="relative flex h-[90vh] w-[90vw] flex-col rounded-xl bg-white shadow-xl">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
              aria-label="Đóng"
            >
              <Icon icon="mdi:close" width="1.25rem" height="1.25rem" />
            </button>
            <iframe src="https://iknow.vnptai.io/genai" title="Popup content" className="h-[90vh] w-[90vw] rounded-xl border-0" />
          </div>
        </div>
      )}
    </>
  );
}
