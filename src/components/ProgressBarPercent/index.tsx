import color from "tailwindcss/colors";

const defaultBarColor = color.gray[500];
const defaultValueColor = color.gray[50];
const defaultBackgroundColor = color.gray[200];

export default function ProgressBarPercent({ value, color, valueColor, backgroundColor, height }: {
  value: number,
  color: string,
  valueColor?: string | null,
  backgroundColor?: string | null,
  height?: number | null }) {
  return (
    <div className={`w-full rounded-full overflow-hidden ${height ? `h-${height}` : 'h-2'}`} style={{ backgroundColor: backgroundColor ?? defaultBackgroundColor }}>
    <div className="h-full rounded-full flex items-center justify-end text-sm pr-2" style={{ width: `${value}%`, backgroundColor: color ?? defaultBarColor, color: valueColor ?? defaultValueColor }}>
      {valueColor && value + '%'}
    </div>
    </div>
  );
}