import React, { useState } from 'react';

export default function SettingsForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSave = () => {
    console.log('Saved', { email, password });
    alert('Settings saved!');
  };

  return (
    <div>
      <h2>User Settings</h2>
      <div>
        <label>Email</label>
        <input 
          type="text" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />
      </div>
      <div>
        <label>Password</label>
        <input 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
        />
      </div>
      <button onClick={handleSave}>Save</button>
    </div>
  );
}
