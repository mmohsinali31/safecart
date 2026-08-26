function CameraCapture({ onImageSelected }) {
  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onImageSelected(file);
    }
  };

  return (
    <div>
      <label htmlFor="camera-input">Take a photo of the label</label>
      <input
        id="camera-input"
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleChange}
      />
    </div>
  );
}

export default CameraCapture;