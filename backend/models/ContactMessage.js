import { query } from '../config/database.js';

export default class ContactMessage {
  // Get all messages
  static async getAll(filters = {}) {
    let sql = 'SELECT * FROM contact_messages';
    const conditions = [];
    const params = [];

    if (filters.is_read !== undefined) {
      conditions.push('is_read = ?');
      params.push(filters.is_read);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    sql += ' ORDER BY created_at DESC';

    // Add pagination
    if (filters.limit) {
      sql += ' LIMIT ?';
      params.push(parseInt(filters.limit));

      if (filters.offset) {
        sql += ' OFFSET ?';
        params.push(parseInt(filters.offset));
      }
    }

    return await query(sql, params);
  }

  // Get message by ID
  static async getById(id) {
    const sql = 'SELECT * FROM contact_messages WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0];
  }

  // Create message
  static async create(messageData) {
    const sql = `
      INSERT INTO contact_messages (name, email, subject, message)
      VALUES (?, ?, ?, ?)
    `;

    const result = await query(sql, [
      messageData.name,
      messageData.email,
      messageData.subject || null,
      messageData.message
    ]);

    return result.insertId;
  }

  // Mark as read
  static async markAsRead(id) {
    const sql = 'UPDATE contact_messages SET is_read = TRUE WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Delete message
  static async delete(id) {
    const sql = 'DELETE FROM contact_messages WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Get unread count
  static async getUnreadCount() {
    const sql = 'SELECT COUNT(*) as count FROM contact_messages WHERE is_read = FALSE';
    const results = await query(sql);
    return results[0].count;
  }

  // Get total count
  static async getTotalCount() {
    const sql = 'SELECT COUNT(*) as count FROM contact_messages';
    const results = await query(sql);
    return results[0].count;
  }
}
