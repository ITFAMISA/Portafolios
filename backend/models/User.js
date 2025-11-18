import { query } from '../config/database.js';
import bcrypt from 'bcryptjs';

export default class User {
  // Create new user
  static async create(userData) {
    const { username, email, password } = userData;
    const hashedPassword = await bcrypt.hash(password, 12);

    const sql = `
      INSERT INTO users (username, email, password_hash)
      VALUES (?, ?, ?)
    `;

    const result = await query(sql, [username, email, hashedPassword]);
    return result.insertId;
  }

  // Find user by username
  static async findByUsername(username) {
    const sql = 'SELECT * FROM users WHERE username = ?';
    const results = await query(sql, [username]);
    return results[0];
  }

  // Find user by email
  static async findByEmail(email) {
    const sql = 'SELECT * FROM users WHERE email = ?';
    const results = await query(sql, [email]);
    return results[0];
  }

  // Find user by ID
  static async findById(id) {
    const sql = 'SELECT id, username, email, created_at FROM users WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0];
  }

  // Verify password
  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  // Update user
  static async update(id, userData) {
    const updates = [];
    const values = [];

    if (userData.username) {
      updates.push('username = ?');
      values.push(userData.username);
    }
    if (userData.email) {
      updates.push('email = ?');
      values.push(userData.email);
    }
    if (userData.password) {
      updates.push('password_hash = ?');
      values.push(await bcrypt.hash(userData.password, 12));
    }

    values.push(id);

    const sql = `UPDATE users SET ${updates.join(', ')} WHERE id = ?`;
    await query(sql, values);
    return true;
  }

  // Check if user exists
  static async exists(username, email) {
    const sql = 'SELECT id FROM users WHERE username = ? OR email = ?';
    const results = await query(sql, [username, email]);
    return results.length > 0;
  }
}
