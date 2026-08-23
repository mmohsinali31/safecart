function AlertCard({ scan }) {
  const colorMap = {
    safe: '#2e7d32',
    caution: '#e65100',
    unsafe: '#c62828',
  };
  const color = colorMap[scan.overallVerdict] || '#555';

  return (
    <div
      style={{
        border: `3px solid ${color}`,
        borderRadius: '8px',
        padding: '1.5rem',
        marginBottom: '1.5rem',
      }}
    >
      <h2 style={{ color, margin: 0 }}>{scan.overallVerdict?.toUpperCase()}</h2>
      <p>Confidence: {scan.confidence}</p>
      {scan.notes && <p style={{ fontStyle: 'italic' }}>{scan.notes}</p>}
    </div>
  );
}

export default AlertCard;