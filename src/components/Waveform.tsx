type WaveformProps = {
  bars?: number;
  className?: string;
};

function heightAt(index: number, count: number) {
  const t = count <= 1 ? 0 : index / (count - 1);
  const envelope = Math.sin(Math.PI * t);
  const ripple = 0.42 + 0.58 * Math.abs(Math.sin(index * 0.71) * Math.cos(index * 0.37));
  return 8 + envelope * ripple * 84;
}

function colorAt(height: number) {
  if (height > 62) return "#ff5d3a";
  if (height > 40) return "#f0b429";
  if (height > 24) return "#3dce8a";
  return "#5b93ff";
}

export function Waveform({ bars = 56, className = "" }: WaveformProps) {
  const width = bars * 8;
  const heights = Array.from({ length: bars }, (_, index) => heightAt(index, bars));

  return (
    <svg
      viewBox={`0 0 ${width} 100`}
      className={className}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      {heights.map((height, index) => (
        <rect
          key={index}
          x={index * 8 + 1}
          y={96 - height}
          width={4}
          height={height}
          rx={1}
          fill={colorAt(height)}
        />
      ))}
    </svg>
  );
}
