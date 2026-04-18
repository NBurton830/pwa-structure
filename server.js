import express from 'express';
import webpush from 'web-push';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

// Use your generated VAPID keys here. 
// The Public Key MUST match the one in your App.jsx.
const publicVapidKey = 'BKjYmMMwl33fNonSNOEqB6Dmk51asAxqwe-5omJ3Rfdos6C0owQtMJXjrXPJRbZlVP-7DkfTDUR_XBqdzVY-YEU';
const privateVapidKey = 'xSgiNkI884WqFxLfYCYbm2sqon6kBnckBFGiE1l7xvQ';

webpush.setVapidDetails(
  'mailto:admin@example.com',
  publicVapidKey,
  privateVapidKey
);

let subscriptions = []; // For this boilerplate, we use an in-memory array. Use a database for production.

// Endpoint to save the user's push subscription
app.post('/api/save-subscription', (req, res) => {
  const subscription = req.body;
  subscriptions.push(subscription);
  res.status(201).json({ status: 'Success', message: 'Subscription saved.' });
});

// Endpoint to manually trigger a notification to all subscribers
app.post('/api/send-notification', (req, res) => {
  const payload = JSON.stringify({ title: 'New Update!', body: 'Check out the latest features in our PWA.' });

  Promise.all(subscriptions.map(sub => webpush.sendNotification(sub, payload).catch(err => console.error(err))))
    .then(() => res.status(200).json({ message: 'Notifications sent.' }));
});

const port = 5000;
app.listen(port, () => console.log(`Server started on port ${port}`));