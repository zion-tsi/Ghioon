// src/pages/SettingsPage.jsx
import React, { useState } from 'react';

const SettingPage = () => {
  const [username, setUsername] = useState();
  const [email, setEmail] = useState();
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl">
      <h2 className="text-2xl font-semibold mb-6 text-blue-700">Account Settings</h2>

      {/* Profile Info */}
      <div className="mb-4">
        <label className="block text-gray-600">Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 border rounded mt-1"
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-600">Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded mt-1"
        />
      </div>

      {/* Change Password */}
      <div className="mb-4">
        <label className="block text-gray-600">New Password</label>
        <input
          type="password"
          placeholder="••••••••"
          className="w-full p-2 border rounded mt-1"
        />
      </div>

      {/* Dark Mode Toggle */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-gray-600">Enable Dark Mode</span>
        <label className="inline-flex relative items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:bg-blue-600 transition-all"></div>
          <span className="ml-2 text-sm text-gray-500">{darkMode ? 'On' : 'Off'}</span>
        </label>
      </div>

      {/* Save Button */}
      <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
        Save Changes
      </button>
    </div>
  );
};

export default SettingPage;
