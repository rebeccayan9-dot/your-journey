import { useEffect, useState } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';

const W = 402;
const H = 874;

// Fit the phone to whatever window it's shown in (side pane, laptop, phone).
function useFit() {
  const calc = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const compact = vw < W + 40; // on a real phone: go edge to edge
    const pad = compact ? 0 : 24;
    const scale = Math.min(1, (vw - pad * 2) / W, (vh - pad * 2) / H);
    return { scale, compact };
  };
  const [fit, setFit] = useState(calc);
  useEffect(() => {
    const on = () => setFit(calc());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return fit;
}

export default function App() {
  const { scale, compact } = useFit();
  return (
    <div className="flex items-center justify-center w-full h-full overflow-hidden" style={{ background: compact ? '#F7F2EA' : 'radial-gradient(ellipse at 50% 30%, #F7F2EA 0%, #E6DCCD 100%)' }}>
      <div style={{ width: W * scale, height: H * scale }} className="relative shrink-0">
        <div
          className="phone absolute left-0 top-0 overflow-hidden bg-paper"
          style={{
            width: W,
            height: H,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            borderRadius: compact ? 0 : 44,
            boxShadow: compact ? 'none' : '0 40px 80px -20px rgba(70,45,20,0.28), 0 0 0 1px rgba(70,45,20,0.06)',
          }}
        >
          <RouterProvider router={router} />
        </div>
      </div>
    </div>
  );
}
