import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile, saveProfile } from '../services/profileService';

function ProfileSetup() {
  const [allergies, setAllergies] = useState('');
  const [diabetic, setDiabetic] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getProfile().then((profile) => {
      setAllergies((profile.allergies || []).join(', '));
      setDiabetic(profile.diabetic || false);
      setLoading(false);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allergyList = allergies.split(',').map((a) => a.trim()).filter(Boolean);
    await saveProfile({ allergies: allergyList, diabetic, otherConditions: [] });
    navigate('/dashboard');
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <form onSubmit={handleSubmit}>
      <h2>Medical Profile</h2>
      <label>
        Allergies (comma-separated):
        <input value={allergies} onChange={(e) => setAllergies(e.target.value)} />
      </label>
      <br />
      <label>
        <input type="checkbox" checked={diabetic} onChange={(e) => setDiabetic(e.target.checked)} />
        Diabetic
      </label>
      <br />
      <button type="submit">Save</button>
    </form>
  );
}

export default ProfileSetup;