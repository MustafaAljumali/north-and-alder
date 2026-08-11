import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory server logs/stores for quotes & bookings if database envs are unconfigured
  const serverQuotesStore: any[] = [];
  const serverBookingsStore: any[] = [];

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'NORTH & ALDER API',
      timestamp: new Date().toISOString(),
      supabaseConfigured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
      resendConfigured: Boolean(process.env.RESEND_API_KEY)
    });
  });

  app.post('/api/quote', (req, res) => {
    const quote = req.body;
    if (!quote.fullName || !quote.email || !quote.phone) {
      return res.status(400).json({ error: 'Missing required fields: fullName, email, or phone' });
    }
    const id = 'quote_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
    const record = { ...quote, id, timestamp: new Date().toISOString() };
    serverQuotesStore.push(record);

    console.log('[API] New Quote Request Received:', record.fullName, record.email, record.serviceTypes);

    res.status(200).json({
      success: true,
      id,
      message: 'Quote request submitted successfully. A NORTH & ALDER project director will reach out within 24 business hours.',
      data: record
    });
  });

  app.post('/api/booking', (req, res) => {
    const booking = req.body;
    if (!booking.fullName || !booking.email || !booking.bookingDate || !booking.bookingTime) {
      return res.status(400).json({ error: 'Missing required booking parameters' });
    }
    const id = 'book_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
    const record = { ...booking, id, timestamp: new Date().toISOString() };
    serverBookingsStore.push(record);

    console.log('[API] New Consultation Booked:', record.fullName, record.bookingDate, record.bookingTime);

    res.status(200).json({
      success: true,
      id,
      message: 'Consultation successfully scheduled. Confirmation notice dispatched.',
      data: record
    });
  });

  app.post('/api/contact', (req, res) => {
    const contact = req.body;
    if (!contact.name || !contact.email || !contact.message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    console.log('[API] Contact message received:', contact.name, contact.email);
    res.status(200).json({
      success: true,
      message: 'Thank you for reaching out to NORTH & ALDER. Our concierge team has received your message.'
    });
  });

  // Vite development middleware or production static serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[NORTH & ALDER] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
