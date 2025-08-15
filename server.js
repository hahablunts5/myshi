const express = require('express');
const { RestClient } = require('@signalwire/node');
const app = express();
app.use(express.json());

// SignalWire Credentials
const SIGNALWIRE_SPACE_URL = 'lorida.signalwire.com';
const SIGNALWIRE_PROJECT_ID = '93db5763-f58e-440b-9802-b669b162ae34';
const SIGNALWIRE_API_TOKEN = 'PT86d8191ac26224c5e1120dba7020e71800e22ba36699aa6f';

// Initialize SignalWire Client
const client = new RestClient(SIGNALWIRE_PROJECT_ID, SIGNALWIRE_API_TOKEN, { signalwireSpaceUrl: SIGNALWIRE_SPACE_URL });

// API Endpoint to Bridge Calls
app.post('/api/bridge-call', async (req, res) => {
  const { from, to, display, voice, record } = req.body;

  try {
    // Initiate Call via SignalWire
    const call = await client.calls.create({
      from: display || from, // Use display number or fallback to "from" number
      to: to,
      url: `https://your-server.com/call-handler`, // URL for call handling (see step 3)
      record: record || false, // Optional: Record the call
    });

    res.status(200).json({ success: true, callSid: call.sid });
  } catch (error) {
    console.error('Call failed:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
