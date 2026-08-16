import { useState } from 'react';
import CameraCapture from '../components/CameraCapture';
import { uploadLabelImage } from '../services/scanService';

function Scan() {
  const [preview, setPreview] = useState(null);
  const [rawText, setRawText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleImageSelected = async (file) => {
    setPreview(URL.createObjectURL(file));
    setLoading(true);
    setRawText('');

    try {
      const result = await uploadLabelImage(file);
      setRawText(result.rawText);
    } catch (err) {
      alert(err.response?.data?.message || 'Scan failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Scan a Label (English-only test)</h2>
      <CameraCapture onImageSelected={handleImageSelected} />

      {preview && <img src={preview} alt="preview" style={{ maxWidth: '300px' }} />}
      {loading && <p>Reading label...</p>}

      {rawText && (
        <div>
          <h3>Extracted Text:</h3>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{rawText}</pre>
        </div>
      )}
    </div>
  );
}

export default Scan;