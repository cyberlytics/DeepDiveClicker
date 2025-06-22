const LoadingScreen = () => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #1e3a8a, #1e40af, #3b82f6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '24px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ 
          fontSize: '64px', 
          marginBottom: '20px',
          animation: 'float 3s ease-in-out infinite'
        }}>
          🐟
        </div>
        <div style={{ marginBottom: '12px' }}>Deep Dive Clicker</div>
        <div style={{ 
          fontSize: '16px', 
          opacity: 0.8,
          animation: 'pulse 2s infinite'
        }}>
          Loading ocean depths...
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;