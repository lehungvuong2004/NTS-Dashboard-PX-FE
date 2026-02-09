import color from "tailwindcss/colors";

const defaultBarColor = color.gray[500];
const defaultValueColor = color.gray[50];
const defaultBackgroundColor = 'transparent';

export default function ProgressBarNumber({ value, max, color, valueColor, backgroundColor, height }: {
    value: number,
    max: number,
    color: string,
    valueColor?: string | null,
    backgroundColor?: string | null,
    height?: number | null
  }) {
  const maxValue = max > 0 ? max : value > 0 ? value : 1;
  const valuePercent = maxValue > 0 ? (value / maxValue) * 100 : 0;
  return (
    <div className={`rounded-full overflow-hidden ${height ? `h-${height}` : 'h-2'}`} style={{ backgroundColor: backgroundColor ?? defaultBackgroundColor }}>
      <div className="h-full rounded-full flex items-center justify-end text-sm pr-2" style={{ width: `${valuePercent}%`, backgroundColor: color ?? defaultBarColor, color: valueColor ?? defaultValueColor }}>
        {valueColor && value}
      </div>
    </div>
  );
}