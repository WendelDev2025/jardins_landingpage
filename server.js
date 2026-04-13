const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8000;
const baseDir = __dirname;

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject'
};

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return mimeTypes[ext] || 'application/octet-stream';
}

function safeResolve(requestPath) {
  const normalized = path.normalize(requestPath).replace(/^([.][.][/\\])+/, '');
  const resolved = path.resolve(baseDir, '.' + normalized);
  if (!resolved.startsWith(baseDir)) {
    return null; // path traversal attempt
  }
  return resolved;
}

async function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; if (body.length > 1e6) req.destroy(); });
    req.on('end', () => {
      try {
        const data = body ? JSON.parse(body) : {};
        resolve(data);
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

function json(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function formatWhatsappMessage(data) {
  const lines = [
    'Nova solicitação de contato:',
    `- Nome: ${data.name}`,
    `- Email: ${data.email}`,
    `- Telefone: ${data.phone}`,
    `- Condomínio: ${data.condominium}`,
    `- Mensagem: ${data.message || '-'}`,
    `- Origem: landingpage JardinsIntegra`,
    `- Data/Hora: ${new Date().toLocaleString('pt-BR')}`
  ];
  return lines.join('\n');
}

async function handleWhatsapp(req, res, url) {
  try {
    const body = await parseJsonBody(req);

    // Basic validation
    const required = ['name', 'email', 'phone', 'condominium'];
    for (const field of required) {
      if (!body[field] || String(body[field]).trim() === '') {
        return json(res, 400, { success: false, error: `Campo obrigatório ausente: ${field}` });
      }
    }

    // Email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(body.email).trim())) {
      return json(res, 400, { success: false, error: 'Email inválido' });
    }

    // Phone format (BR)
    const digits = String(body.phone).replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 11) {
      return json(res, 400, { success: false, error: 'Telefone inválido' });
    }

    const destinationE164 = '5511940258724'; // Destinatário solicitado
    const text = formatWhatsappMessage(body, url.pathname);

    const token = process.env.WHATSAPP_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

    if (!token || !phoneNumberId) {
      return json(res, 501, {
        success: false,
        error: 'WhatsApp Cloud API não configurada',
        use_wa_me_fallback: true
      });
    }

    // Send via WhatsApp Cloud API
    const endpoint = `https://graph.facebook.com/v20.0/${phoneNumberId}/messages`;
    const payload = {
      messaging_product: 'whatsapp',
      to: destinationE164,
      type: 'text',
      text: { preview_url: false, body: text }
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();
    if (!response.ok) {
      const errMsg = result.error?.message || `Falha ao enviar (HTTP ${response.status})`;
      return json(res, 502, { success: false, error: errMsg });
    }

    const messageId = Array.isArray(result.messages) && result.messages[0]?.id ? result.messages[0].id : undefined;
    return json(res, 200, { success: true, message_id: messageId });
  } catch (e) {
    console.error('Erro /api/whatsapp:', e);
    return json(res, 400, { success: false, error: 'JSON inválido ou erro interno' });
  }
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  let pathname = decodeURIComponent(url.pathname);

  if (pathname === '/') {
    pathname = '/index.html';
  }

  // API route for WhatsApp
  if (pathname === '/api/whatsapp' && req.method === 'POST') {
    return handleWhatsapp(req, res, url);
  }

  let filePath = safeResolve(pathname);
  if (!filePath) {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} -> 403`);
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err) {
      console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} -> 404`);
      res.statusCode = 404;
      res.end('Not Found');
      return;
    }

    if (stats.isDirectory()) {
      const indexPath = path.join(filePath, 'index.html');
      fs.stat(indexPath, (errIndex) => {
        if (errIndex) {
          console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} -> 404`);
          res.statusCode = 404;
          res.end('Not Found');
        } else {
          serveFile(indexPath, res, req);
        }
      });
    } else {
      serveFile(filePath, res, req);
    }
  });
});

function serveFile(fp, res, req) {
  const contentType = getContentType(fp);
  fs.readFile(fp, (err, data) => {
    if (err) {
      console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} -> 500`);
      res.statusCode = 500;
      res.end('Internal Server Error');
      return;
    }
    res.setHeader('Content-Type', contentType);
    res.statusCode = 200;
    res.end(data);
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} -> 200 ${contentType}`);
  });
}

server.listen(PORT, () => {
  console.log(`Servidor iniciado em http://localhost:${PORT}/`);
});