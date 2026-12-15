import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const USERS_PATH = path.resolve(__dirname, '../data/users.json');

export class FileUserStore {
  constructor(filePath = USERS_PATH) {
    this.filePath = filePath;
    this.users = this.load();
  }

  load() {
    try {
      if (fs.existsSync(this.filePath)) {
        const raw = fs.readFileSync(this.filePath, 'utf8');
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // Ignore corrupt users file
    }
    return [];
  }

  save() {
    fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
    fs.writeFileSync(this.filePath, JSON.stringify(this.users, null, 2), 'utf8');
  }

  async findByEmail(email) {
    const normalized = String(email || '').trim().toLowerCase();
    return this.users.find((u) => u.email === normalized) || null;
  }

  async findById(id) {
    return this.users.find((u) => u.id === id) || null;
  }

  async create({ fullName, email, passwordHash }) {
    const normalized = String(email || '').trim().toLowerCase();
    if (await this.findByEmail(normalized)) {
      const err = new Error('An account with this email already exists.');
      err.code = 'EMAIL_EXISTS';
      throw err;
    }
    const user = {
      id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      fullName: String(fullName).trim(),
      email: normalized,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    this.users.push(user);
    this.save();
    return user;
  }
}
