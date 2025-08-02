// src/components/Header.js
import { useSelector } from 'react-redux';

function Header() {
  const voltage = useSelector((state) => state.battery.voltage);

  return (
    <div
      style={{
        position: 'fixed',
        top: '0.5rem',
        right: '1rem',
        background: voltage > 11.5 ? '#e0ffe0' : '#ffe0e0',
        padding: '0.5rem 1rem',
        borderRadius: '8px',
        zIndex: 1300, // AppBar보다 위
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        fontWeight: 'bold',
        fontSize: '1rem',
      }}
    >
      🔋{' '}
      {typeof voltage === 'number'
        ? `${voltage.toFixed(1)} V`
        : '로딩 중...'}
    </div>
  );
}

export default Header;
