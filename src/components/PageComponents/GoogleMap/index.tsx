export default function GoogleMap({ mid }: { mid: string }) {
  return <iframe
    src={`https://www.google.com/maps/d/embed?mid=${mid}`}
    className="block w-full h-full border-0"
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade">
  </iframe>;
}