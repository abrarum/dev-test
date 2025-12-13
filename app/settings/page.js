'use client';

import { useState, useEffect } from 'react';

export default function SettingsPage() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState('dark');
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(false);
  const [language, setLanguage] = useState('en');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [saveMessage, setSaveMessage] = useState('');
  const [settingsData, setSettingsData] = useState(null);
  
  // Fetch settings on mount
  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        setSettings(data);
        // Set individual state values - messy state management!
        setTheme(data.theme);
        setNotifications(data.notifications);
        setEmailUpdates(data.emailUpdates);
        setLanguage(data.language);
        setAutoRefresh(data.autoRefresh);
        setItemsPerPage(data.itemsPerPage);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);
  
  // Fetch settings AGAIN - redundant!
  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        setSettingsData(data);
      });
  }, []);
  
  // Fetch settings on every render - very inefficient!
  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        console.log('Settings fetched again:', data);
      });
  });
  
  // Messy save handler - doesn't actually persist changes!
  const handleSave = () => {
    const newSettings = {
      theme: theme,
      notifications: notifications,
      emailUpdates: emailUpdates,
      language: language,
      autoRefresh: autoRefresh,
      itemsPerPage: itemsPerPage
    };
    
    fetch('/api/settings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newSettings)
    })
    .then(res => res.json())
    .then(data => {
      setSaveMessage('Settings saved successfully!');
      // Message disappears after 3 seconds
      setTimeout(() => {
        setSaveMessage('');
      }, 3000);
    })
    .catch(err => {
      setSaveMessage('Error saving settings: ' + err.message);
    });
  };
  
  // Individual handlers for each setting - could be refactored into one
  const handleThemeChange = (e) => {
    setTheme(e.target.value);
  };
  
  const handleNotificationsChange = (e) => {
    setNotifications(e.target.checked);
  };
  
  const handleEmailUpdatesChange = (e) => {
    setEmailUpdates(e.target.checked);
  };
  
  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
  };
  
  const handleAutoRefreshChange = (e) => {
    setAutoRefresh(e.target.checked);
  };
  
  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
  };

  if (loading) {
    return (
      <div style={{padding: '40px', textAlign: 'center'}}>
        <div style={{fontSize: '20px', color: '#666'}}>Loading settings...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{padding: '40px'}}>
        <div style={{backgroundColor: '#fee', padding: '20px', borderRadius: '8px'}}>
          <h2 style={{color: '#c00', marginTop: 0}}>Error!</h2>
          <p style={{color: '#800'}}>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{padding: '20px'}}>
      <div style={{maxWidth: '800px', margin: '0 auto'}}>
        <h1 style={{color: '#333', fontSize: '32px', marginBottom: '10px'}}>Settings</h1>
        <p style={{color: '#666', marginBottom: '30px', fontSize: '16px'}}>
          Manage your application preferences
        </p>
        
        {saveMessage && (
          <div style={{
            backgroundColor: saveMessage.includes('Error') ? '#fee' : '#efe',
            border: saveMessage.includes('Error') ? '1px solid #fcc' : '1px solid #cfc',
            padding: '12px 15px',
            borderRadius: '6px',
            marginBottom: '20px',
            color: saveMessage.includes('Error') ? '#c00' : '#0a0'
          }}>
            {saveMessage}
          </div>
        )}
        
        <div style={{backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '8px', padding: '30px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)'}}>
          {/* Theme Setting */}
          <div style={{marginBottom: '25px', paddingBottom: '25px', borderBottom: '1px solid #eee'}}>
            <label style={{display: 'block', marginBottom: '8px', color: '#333', fontSize: '16px', fontWeight: '500'}}>
              Theme
            </label>
            <select 
              value={theme}
              onChange={handleThemeChange}
              style={{
                width: '100%',
                padding: '10px',
                fontSize: '14px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                backgroundColor: 'white'
              }}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto</option>
            </select>
          </div>
          
          {/* Notifications Setting */}
          <div style={{marginBottom: '25px', paddingBottom: '25px', borderBottom: '1px solid #eee'}}>
            <label style={{display: 'flex', alignItems: 'center', cursor: 'pointer'}}>
              <input 
                type="checkbox"
                checked={notifications}
                onChange={handleNotificationsChange}
                style={{marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer'}}
              />
              <div>
                <div style={{color: '#333', fontSize: '16px', fontWeight: '500'}}>Enable Notifications</div>
                <div style={{color: '#666', fontSize: '13px', marginTop: '3px'}}>
                  Receive push notifications for important updates
                </div>
              </div>
            </label>
          </div>
          
          {/* Email Updates Setting */}
          <div style={{marginBottom: '25px', paddingBottom: '25px', borderBottom: '1px solid #eee'}}>
            <label style={{display: 'flex', alignItems: 'center', cursor: 'pointer'}}>
              <input 
                type="checkbox"
                checked={emailUpdates}
                onChange={handleEmailUpdatesChange}
                style={{marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer'}}
              />
              <div>
                <div style={{color: '#333', fontSize: '16px', fontWeight: '500'}}>Email Updates</div>
                <div style={{color: '#666', fontSize: '13px', marginTop: '3px'}}>
                  Receive weekly email updates about new content
                </div>
              </div>
            </label>
          </div>
          
          {/* Language Setting */}
          <div style={{marginBottom: '25px', paddingBottom: '25px', borderBottom: '1px solid #eee'}}>
            <label style={{display: 'block', marginBottom: '8px', color: '#333', fontSize: '16px', fontWeight: '500'}}>
              Language
            </label>
            <select 
              value={language}
              onChange={handleLanguageChange}
              style={{
                width: '100%',
                padding: '10px',
                fontSize: '14px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                backgroundColor: 'white'
              }}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="ja">Japanese</option>
            </select>
          </div>
          
          {/* Auto Refresh Setting */}
          <div style={{marginBottom: '25px', paddingBottom: '25px', borderBottom: '1px solid #eee'}}>
            <label style={{display: 'flex', alignItems: 'center', cursor: 'pointer'}}>
              <input 
                type="checkbox"
                checked={autoRefresh}
                onChange={handleAutoRefreshChange}
                style={{marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer'}}
              />
              <div>
                <div style={{color: '#333', fontSize: '16px', fontWeight: '500'}}>Auto Refresh</div>
                <div style={{color: '#666', fontSize: '13px', marginTop: '3px'}}>
                  Automatically refresh data every 30 seconds
                </div>
              </div>
            </label>
          </div>
          
          {/* Items Per Page Setting */}
          <div style={{marginBottom: '30px'}}>
            <label style={{display: 'block', marginBottom: '8px', color: '#333', fontSize: '16px', fontWeight: '500'}}>
              Items Per Page
            </label>
            <select 
              value={itemsPerPage}
              onChange={handleItemsPerPageChange}
              style={{
                width: '100%',
                padding: '10px',
                fontSize: '14px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                backgroundColor: 'white'
              }}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
          
          {/* Save Button */}
          <div style={{display: 'flex', gap: '10px'}}>
            <button 
              onClick={handleSave}
              style={{
                backgroundColor: '#0070f3',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                fontSize: '16px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0051cc'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0070f3'}
            >
              Save Settings
            </button>
            <button 
              onClick={() => {
                // Reset to original settings - but this doesn't work properly!
                setTheme(settings.theme);
                setNotifications(settings.notifications);
                setEmailUpdates(settings.emailUpdates);
                setLanguage(settings.language);
                setAutoRefresh(settings.autoRefresh);
                setItemsPerPage(settings.itemsPerPage);
              }}
              style={{
                backgroundColor: '#fff',
                color: '#666',
                border: '1px solid #ccc',
                padding: '12px 24px',
                fontSize: '16px',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Reset
            </button>
          </div>
        </div>
        
        {/* Warning about persistence */}
        <div style={{marginTop: '20px', padding: '15px', backgroundColor: '#fff3cd', border: '1px solid #ffc107', borderRadius: '6px'}}>
          <strong style={{color: '#856404'}}>Note:</strong>
          <span style={{color: '#856404', marginLeft: '8px'}}>
            Settings are not persisted and will reset when you refresh the page.
          </span>
        </div>
      </div>
    </div>
  );
}
