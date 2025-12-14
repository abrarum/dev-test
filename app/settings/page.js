'use client';

import { useState, useEffect } from 'react';
import styles from '../../styles/Settings.module.css';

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
  
  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        setSettings(data);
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
  
  
  const handleSave = () => {
    const newSettings = { theme, notifications, emailUpdates, language, autoRefresh, itemsPerPage };
    fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSettings),
    })
      .then(res => res.json())
      .then(() => {
        setSaveMessage('Settings saved successfully!');
        setTimeout(() => setSaveMessage(''), 3000);
      })
      .catch(err => setSaveMessage('Error saving settings: ' + err.message));
  };

  const handleReset = () => {
    if (!settings) return;
    setTheme(settings.theme);
    setNotifications(settings.notifications);
    setEmailUpdates(settings.emailUpdates);
    setLanguage(settings.language);
    setAutoRefresh(settings.autoRefresh);
    setItemsPerPage(settings.itemsPerPage);
  };

  if (loading) return <div className={styles.loading}>Loading settings...</div>;
  if (error) return (
    <div className={styles.errorContainer}>
      <div className={styles.errorBox}>
        <h2 className={styles.errorTitle}>Error!</h2>
        <p className={styles.errorMessage}>{error}</p>
      </div>
    </div>
  );

  return (
    <div className={styles.container}>
      <div className={styles.innerContainer}>
        <h1 className={styles.pageTitle}>Settings</h1>
        <p className={styles.pageDescription}>Manage your application preferences</p>

        {saveMessage && (
          <div className={`${styles.saveMessage} ${saveMessage.includes('Error') ? styles.saveMessageError : styles.saveMessageSuccess}`}>
            {saveMessage}
          </div>
        )}

        <div className={styles.settingsCard}>

          <div className={styles.settingItem}>
            <label className={styles.settingLabel}>Theme</label>
            <select value={theme} onChange={e => setTheme(e.target.value)} className={styles.selectInput}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto</option>
            </select>
          </div>

          <div className={styles.settingItem}>
            <label className={styles.checkboxLabel}>
              <input type="checkbox" checked={notifications} onChange={e => setNotifications(e.target.checked)} className={styles.checkboxInput}/>
              <div className={styles.checkboxText}>
                <span className={styles.checkboxTitle}>Enable Notifications</span>
                <span className={styles.checkboxDescription}>Receive push notifications for important updates</span>
              </div>
            </label>
          </div>

          <div className={styles.settingItem}>
            <label className={styles.checkboxLabel}>
              <input type="checkbox" checked={emailUpdates} onChange={e => setEmailUpdates(e.target.checked)} className={styles.checkboxInput}/>
              <div className={styles.checkboxText}>
                <span className={styles.checkboxTitle}>Email Updates</span>
                <span className={styles.checkboxDescription}>Receive weekly email updates about new content</span>
              </div>
            </label>
          </div>

          <div className={styles.settingItem}>
            <label className={styles.settingLabel}>Language</label>
            <select value={language} onChange={e => setLanguage(e.target.value)} className={styles.selectInput}>
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="ja">Japanese</option>
            </select>
          </div>

          <div className={styles.settingItem}>
            <label className={styles.checkboxLabel}>
              <input type="checkbox" checked={autoRefresh} onChange={e => setAutoRefresh(e.target.checked)} className={styles.checkboxInput}/>
              <div className={styles.checkboxText}>
                <span className={styles.checkboxTitle}>Auto Refresh</span>
                <span className={styles.checkboxDescription}>Automatically refresh data every 30 seconds</span>
              </div>
            </label>
          </div>

          <div className={styles.settingItem}>
            <label className={styles.settingLabel}>Items Per Page</label>
            <select value={itemsPerPage} onChange={e => setItemsPerPage(Number(e.target.value))} className={styles.selectInput}>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>

          <div className={styles.buttonGroup}>
            <button onClick={handleSave} className={styles.saveButton}>Save Settings</button>
            <button onClick={handleReset} className={styles.resetButton}>Reset</button>
          </div>

        </div>

        <div className={styles.noteBox}>
          <strong>Note:</strong>
          <span className={styles.noteText}>Settings are not persisted and will reset when you refresh the page.</span>
        </div>

      </div>
    </div>
  );
}
