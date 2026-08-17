import { useState } from 'react';
import CameraCapture from '../components/CameraCapture';
import { uploadLabelImage } from '../services/scanService';

function Scan() {
  const [preview, setPreview] = useState(null);
  const [rawText, setRawText] = useState('');
  const [parsedIngredients, setParsedIngredients] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleImageSelected = async (file) => {
    setPreview(URL.createObjectURL(file));
    setLoading(true);
    setRawText('');
    setParsedIngredients([]);

    try {
      const result = await uploadLabelImage(file);
      setRawText(result.rawText);
      setParsedIngredients(result.parsedIngredients);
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
      {loading && <p>Reading label...</p>}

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