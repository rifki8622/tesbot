export default async function handler(req, res) {
  // Hanya izinkan metode POST (biar gak sembarang orang akses lewat browser)
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { nama, pesan } = req.body; // Mengambil data yang dikirim dari web

  const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_ADMIN_ID;
  const TELEGRAM_URL = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

  const teksNotif = `🔔 *Notifikasi Baru!*\n\n*Nama:* ${nama}\n*Pesan:* ${pesan}`;

  try {
    // Kirim data ke Telegram API
    const response = await fetch(TELEGRAM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: teksNotif,
        parse_mode: 'Markdown'
      })
    });

    if (response.ok) {
      return res.status(200).json({ success: true, message: 'Notif terkirim ke admin!' });
    } else {
      return res.status(500).json({ error: 'Gagal mengirim ke Telegram' });
    }
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}