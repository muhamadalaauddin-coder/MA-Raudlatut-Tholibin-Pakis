import express from 'express';
import http from 'http';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction = process.env.NODE_ENV === 'production';
const PORT = parseInt(process.env.PORT || '3000', 10);

const DATA_DIR = path.resolve(__dirname, 'data');
const BACKUPS_DIR = path.resolve(DATA_DIR, 'backups');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const DB_FILE = path.resolve(DATA_DIR, 'database.json');

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(BACKUPS_DIR)) fs.mkdirSync(BACKUPS_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Helper to load or initialize DB
function getDatabase() {
  if (fs.existsSync(DB_FILE)) {
    try {
      const content = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(content);
    } catch (e) {
      console.error('Error reading database.json:', e);
    }
  }
  return null;
}

function saveDatabase(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (e) {
    console.error('Error writing database.json:', e);
    return false;
  }
}

async function startServer() {
  const app = express();

  // Allow larger payloads for photo base64 uploads and backups
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));

  // Serve persistent uploaded files
  app.use('/data/uploads', express.static(UPLOADS_DIR));

  // --- API ROUTES ---

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', serverTime: new Date().toISOString() });
  });

  // Get full database
  app.get('/api/db', (req, res) => {
    const db = getDatabase();
    if (!db) {
      return res.status(404).json({ error: 'Database not initialized yet on server' });
    }
    res.json(db);
  });

  // Save / Update full database
  app.post('/api/save', (req, res) => {
    const newData = req.body;
    if (!newData || !newData.profile) {
      return res.status(400).json({ error: 'Invalid database payload' });
    }

    // Optional: write a quick snapshot backup every 10 saves
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupPath = path.resolve(BACKUPS_DIR, `snapshot_${timestamp}.json`);
      fs.writeFileSync(backupPath, JSON.stringify(newData, null, 2), 'utf-8');
      
      // Keep only last 10 snapshots to save disk
      const files = fs.readdirSync(BACKUPS_DIR)
        .filter(f => f.startsWith('snapshot_'))
        .sort()
        .reverse();
      if (files.length > 10) {
        for (let i = 10; i < files.length; i++) {
          try { fs.unlinkSync(path.resolve(BACKUPS_DIR, files[i])); } catch (e) {}
        }
      }
    } catch (err) {
      console.warn('Could not create snapshot backup:', err);
    }

    const ok = saveDatabase(newData);
    if (ok) {
      res.json({ success: true, message: 'Data berhasil disimpan secara permanen' });
    } else {
      res.status(500).json({ error: 'Gagal menulis database ke server disk' });
    }
  });

  // Auth: Login with username & password
  app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    const db = getDatabase();
    
    // Default credentials check
    const isDefaultAdmin = username === 'admin' && password === 'marobin2026';
    
    // Check if user exists in custom adminUsers
    let matchedUser = null;
    if (db && Array.isArray(db.adminUsers)) {
      matchedUser = db.adminUsers.find(
        (u: any) => u.username.toLowerCase() === (username || '').toLowerCase() && (u.passwordHash === password || (isDefaultAdmin && u.username === 'admin'))
      );
    }

    if (isDefaultAdmin || matchedUser) {
      const userObj = matchedUser || {
        username: 'admin',
        name: 'Administrator Utama MA Robin',
        role: 'Super Admin'
      };

      // Add audit log
      if (db) {
        if (!Array.isArray(db.auditLogs)) db.auditLogs = [];
        db.auditLogs.unshift({
          id: 'log-' + Date.now(),
          timestamp: new Date().toLocaleString('id-ID'),
          action: 'Login Admin',
          module: 'Autentikasi',
          performedBy: username,
          details: `Pengguna ${username} berhasil masuk ke dashboard admin.`
        });
        saveDatabase(db);
      }

      res.json({
        success: true,
        token: 'token_' + Buffer.from(username + ':' + Date.now()).toString('base64'),
        user: userObj
      });
    } else {
      res.status(401).json({
        success: false,
        error: 'Username atau password salah. Silakan periksa kembali!'
      });
    }
  });

  // Upload image (base64 or binary data)
  app.post('/api/upload', (req, res) => {
    try {
      const { fileName, base64Data, category } = req.body;
      if (!base64Data) {
        return res.status(400).json({ error: 'Tidak ada data file yang dikirim' });
      }

      const matches = base64Data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      let buffer: Buffer;
      let ext = 'jpg';

      if (matches && matches.length === 3) {
        const mime = matches[1];
        if (mime.includes('png')) ext = 'png';
        else if (mime.includes('webp')) ext = 'webp';
        else if (mime.includes('svg')) ext = 'svg';
        else if (mime.includes('pdf')) ext = 'pdf';
        buffer = Buffer.from(matches[2], 'base64');
      } else {
        buffer = Buffer.from(base64Data, 'base64');
      }

      const safeName = (fileName ? fileName.replace(/[^a-zA-Z0-9_-]/g, '_') : 'upload') + '_' + Date.now() + '.' + ext;
      const targetPath = path.resolve(UPLOADS_DIR, safeName);
      fs.writeFileSync(targetPath, buffer);

      const fileUrl = `/data/uploads/${safeName}`;

      // Also register in gallery or media library if requested
      const db = getDatabase();
      if (db && category && Array.isArray(db.gallery)) {
        db.gallery.unshift({
          id: 'gal-' + Date.now(),
          title: fileName || 'Unggahan Baru',
          category: category,
          imageUrl: fileUrl,
          caption: 'Diunggah melalui media uploader madrasah',
          date: new Date().toISOString().split('T')[0],
          order: 1
        });
        saveDatabase(db);
      }

      res.json({
        success: true,
        url: fileUrl,
        fileName: safeName
      });
    } catch (err: any) {
      console.error('Upload error:', err);
      res.status(500).json({ error: 'Gagal mengunggah file: ' + err.message });
    }
  });

  // PMBM Registration submission
  app.post('/api/pmbm/apply', (req, res) => {
    try {
      const applicantData = req.body;
      if (!applicantData.fullName || !applicantData.parentPhone) {
        return res.status(400).json({ error: 'Nama lengkap dan nomor HP wali wajib diisi' });
      }

      const db = getDatabase();
      if (!db) {
        return res.status(500).json({ error: 'Database belum siap' });
      }

      if (!Array.isArray(db.applicants)) db.applicants = [];

      const regNum = `PMBM-${new Date().getFullYear()}-${String(db.applicants.length + 1).padStart(3, '0')}`;
      const newApplicant = {
        ...applicantData,
        id: 'app-' + Date.now(),
        registrationNumber: regNum,
        status: 'registered',
        registrationDate: new Date().toISOString().split('T')[0]
      };

      db.applicants.unshift(newApplicant);

      // Audit log
      if (!Array.isArray(db.auditLogs)) db.auditLogs = [];
      db.auditLogs.unshift({
        id: 'log-' + Date.now(),
        timestamp: new Date().toLocaleString('id-ID'),
        action: 'Pendaftaran PMBM Baru',
        module: 'PMBM',
        performedBy: 'Calon Santri',
        details: `Pendaftaran baru atas nama ${applicantData.fullName} (${regNum}) berhasil diterima.`
      });

      saveDatabase(db);

      res.json({
        success: true,
        registrationNumber: regNum,
        applicant: newApplicant,
        message: 'Alhamdulillah, formulir pendaftaran berhasil dikirim. Panitia PMBM akan segera memproses berkas Anda.'
      });
    } catch (err: any) {
      res.status(500).json({ error: 'Terjadi kesalahan sistem pendaftaran: ' + err.message });
    }
  });

  // Export full JSON backup
  app.get('/api/backup', (req, res) => {
    const db = getDatabase();
    if (!db) return res.status(404).send('Database belum tersedia');
    
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename=backup_ma_raudlatut_tholibin_${Date.now()}.json`);
    res.send(JSON.stringify(db, null, 2));
  });

  // Restore JSON backup
  app.post('/api/restore', (req, res) => {
    const backupData = req.body;
    if (!backupData || !backupData.profile || !backupData.facilities) {
      return res.status(400).json({ error: 'Format berkas backup tidak valid' });
    }

    const ok = saveDatabase(backupData);
    if (ok) {
      res.json({ success: true, message: 'Database madrasah berhasil dipulihkan dari cadangan' });
    } else {
      res.status(500).json({ error: 'Gagal menyimpan database pemulihan' });
    }
  });

  const httpServer = http.createServer(app);

  // --- VITE MIDDLEWARE OR STATIC SERVING ---
  if (!isProduction) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: {
          server: httpServer,
          clientPort: 443,
        },
        hmr: {
          server: httpServer,
          clientPort: 443,
        },
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`MA Raudlatut Tholibin Portal & CMS server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
