import { useState } from 'react';
import CameraCapture from '../components/CameraCapture';
import { uploadLabelImage } from '../services/scanService';

function Scan() {
  const [preview, setPreview] = useState(null);
  const [rawText, setRawText] = useState('');
  const [parsedIngredients, setParsedIngredients] = useState([]);
  const [verdict, setVerdict] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageSelected = async (file) => {
    setPreview(URL.createObjectURL(file));
    setLoading(true);
    setRawText('');
    setParsedIngredients([]);
    setVerdict(null);

    try {
      const result = await uploadLabelImage(file);
      setRawText(result.rawText);
      setParsedIngredients(result.parsedIngredients);
      setVerdict(result.verdict);
    } catch (err) {
      alert(err.response?.data?.message || 'Scan failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Scan a Label</h2>
      <CameraCapture onImageSelected={handleImageSelected} />

      {preview && <img src={preview} alt="preview" style={{ maxWidth: '300px' }} />}
      {loading && <p>Reading label and checking against your profile...</p>}

      {verdict && (
        <div
          style={{
            border: '2px solid',
            borderColor:
              verdict.overallVerdict === 'safe'
                ? 'green'
                : verdict.overallVerdict === 'unsafe'
                ? 'red'
                : 'orange',
            padding: '1rem',
            marginTop: '1rem',
          }}
        >
          <h3>Verdict: {verdict.overallVerdict.toUpperCase()}</h3>
          <p>Confidence: {verdict.confidence}</p>
          <ul>
            {verdict.ingredients.map((item, idx) => (
              <li key={idx}>
                <strong>{item.name}</strong> — {item.status}: {item.reason}
              </li>
            ))}
          </ul>
          {verdict.notes && <p><em>{verdict.notes}</em></p>}
        </div>
      )}

      {parsedIngredients.length > 0 && (
        <div>
          <h3>Ingredients Found:</h3>
          <ul>
            {parsedIngredients.map((item, idx) => (
              <li key={idx}>
                {item.raw}
                {item.allergens.length > 0 && (
                  <span style={{ color: 'red' }}>
                    {' '}— ⚠️ {item.allergens.map((a) => a.category).join(', ')}
                  </span>
                )}
                {item.diabeticRisk && <span style={{ color: 'orange' }}> — ⚠️ high sugar</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      {rawText && (
        <div>
          <h3>Raw Extracted Text:</h3>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{rawText}</pre>
        </div>
      )}
    </div>
  );
}

export default Scan;