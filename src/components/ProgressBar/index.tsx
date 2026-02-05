import color from "tailwindcss/colors";

const defaultBackgroundColor = color.gray[200];

export default function ProgressBar({ value, color, backgroundColor, height }: { value: number, color: string, backgroundColor?: string | undefined | null, height?: number | undefined | null }) {
  return (
    <div className={`rounded-full overflow-hidden ${height ? `h-${height}` : 'h-2'}`} style={{ backgroundColor: backgroundColor ?? defaultBackgroundColor }}>
      <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
    </div>
  );
}