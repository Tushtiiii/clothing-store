import { useState } from 'react';
import { PageHeading } from '../../components/common/StoreComponents';

const PROFILE_KEY = 'aaranya-studio-profile';
const defaultProfile = { storeName: 'Aaranya Studio', contactName: '', email: '', phone: '', description: 'Thoughtful Indian occasionwear, made to be part of your story.', instagram: '' };

function readProfile() {
  try {
    const saved = localStorage.getItem(PROFILE_KEY);
    return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile;
  } catch (error) {
    console.error('Unable to read the studio profile.', error);
    return defaultProfile;
  }
}

export default function MerchantProfile() {
  const [profile, setProfile] = useState(readProfile);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const update = (key) => (event) => { setProfile((current) => ({ ...current, [key]: event.target.value })); setSaved(false); setError(''); };
  const submit = (event) => {
    event.preventDefault();
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      setSaved(true);
      setError('');
    } catch (error) {
      console.error('Unable to save the studio profile.', error);
      setSaved(false);
      setError('Your profile could not be saved in this browser.');
    }
  };

  return (
    <div className="merchant-page">
      <PageHeading eyebrow="THE PEOPLE BEHIND THE PIECES" title="Studio profile" description="Let your customers get to know the hands and heart behind your collection." />
      <form className="merchant-panel profile-form" onSubmit={submit}>
        <div className="profile-header"><div className="profile-avatar">A</div><div><h2>{profile.storeName}</h2><p>Your studio storefront details</p></div></div>
        <div className="form-section-heading"><p className="eyebrow">STUDIO DETAILS</p><p>These details are saved on this browser for this demo.</p></div>
        <div className="form-grid"><label className="field"><span>Studio name</span><input value={profile.storeName} onChange={update('storeName')} required /></label><label className="field"><span>Contact person</span><input value={profile.contactName} onChange={update('contactName')} /></label><label className="field"><span>Studio email</span><input type="email" value={profile.email} onChange={update('email')} /></label><label className="field"><span>Phone number</span><input type="tel" value={profile.phone} onChange={update('phone')} /></label><label className="field field-full"><span>About the studio</span><textarea rows="4" value={profile.description} onChange={update('description')} /></label><label className="field field-full"><span>Instagram handle</span><input value={profile.instagram} onChange={update('instagram')} placeholder="@yourstudio" /></label></div>
        <div className="profile-actions">{saved && <span className="inline-success" role="status">Studio details saved.</span>}{error && <span className="form-error" role="alert">{error}</span>}<button className="button button-dark" type="submit">Save studio profile</button></div>
      </form>
    </div>
  );
}
