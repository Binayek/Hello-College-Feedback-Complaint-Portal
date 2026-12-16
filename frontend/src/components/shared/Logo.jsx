export default function Logo({ width = 220, showTagline = false, inverse = false }) {
  const collegeColor = inverse ? '#FFFFFF' : '#0F172A';
  const helloColor = inverse ? '#DFC0A6' : '#A9744F';

  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={width} viewBox="0 0 250 56" role="img" aria-label="Hello College">
      <text x="0" y="38" style={{ fontFamily: 'Inter, sans-serif', fontSize: 28, letterSpacing: -1.1 }}>
        <tspan style={{ fontWeight: 800, fill: helloColor }}>Hello</tspan>
        <tspan style={{ fontWeight: 500, fill: collegeColor }}> College</tspan>
      </text>
    </svg>
  );
}