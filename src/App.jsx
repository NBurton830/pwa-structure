import React, { useEffect } from 'react';
import { subscribeToPush } from './push-notifications';

// Replace with your actual generated Public VAPID Key
const PUBLIC_VAPID_KEY = 'BKjYmMMwl33fNonSNOEqB6Dmk51asAxqwe-5omJ3Rfdos6C0owQtMJXjrXPJRbZlVP-7DkfTDUR_XBqdzVY-YEU';

function App() {
  useEffect(() => {
    subscribeToPush(PUBLIC_VAPID_KEY);
  }, []);

  return (
    <div className="App">
      <h1>Hello React PWA</h1>
    </div>
  );
}

export default App;