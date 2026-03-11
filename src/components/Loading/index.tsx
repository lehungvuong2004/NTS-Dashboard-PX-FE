import { useLoadingSelector } from "../../features/generral/generralHooks";
import { Icon } from '@iconify/react';

/**
 * - ⚠️ JUST ALLOW TO USE FOR LAYOUT
 * - ‼️ DO NOT USE FOR NORMAL COMPONENT
 */
export default function Loading() {
  const isLoading = useLoadingSelector();
  return isLoading && <div className=" fixed inset-0 z-1000 flex items-center justify-center bg-black/5 backdrop-brightness-50">
    <Icon className="text-gray-700" icon="eos-icons:bubble-loading" width="3rem" height="3rem" />
  </div>
}