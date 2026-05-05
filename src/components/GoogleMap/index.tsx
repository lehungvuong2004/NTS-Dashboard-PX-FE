export default function GoogleMap({ src }: { src: string }) {
  return <iframe
    src={src}
    className="block w-full h-full border-0"
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade">
  </iframe>;
}
