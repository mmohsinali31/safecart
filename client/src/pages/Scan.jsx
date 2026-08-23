import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CameraCapture from '../components/CameraCapture';
import { uploadLabelImage } from '../services/scanService';

function Scan() {
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleImageSelected = async (file) => {
    setPreview(URL.createObjectURL(file));
    setLoading(true);

    try {
      const result = await uploadLabelImage(file);
      navigate(`/results/${result.scanId}`, { state: { scan: result.verdict } });
    } catch (err) {
      alert(err.response?.data?.message || 'Scan failed');
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Scan a Label</h2>
      <CameraCapture onImageSelected={handleImageSelected} />
      {preview && <img src={preview} alt="preview" style={{ maxWidth: '300px' }} />}
      {loading && <p>Analyzing label...</p>}
    </div>
  );
}

export default Scan;