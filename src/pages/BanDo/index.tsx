import { useBanDo } from "./useHook";

export default function BanDo() {
  const { data } = useBanDo();
  return data && data.mid && <div className="w-full h-full">
    <iframe
      src={`https://www.google.com/maps/d/embed?mid=${data.mid}`}
      width="100%"
      className="h-[calc(100vh-5.4rem)] md:h-[calc(100vh-9rem)]"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade">
    </iframe>
  </div>;
}