import { query } from '../config/database.js';

export default class SocialLink {
  static async getAll() {
    const sql = 'SELECT * FROM social_links ORDER BY order_position ASC';
    return await query(sql);
  }

  static async getById(id) {
    const sql = 'SELECT * FROM social_links WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0];
  }

  static async create(linkData) {
    const sql = `
      INSERT INTO social_links (platform, url, icon_class, order_position)
      VALUES (?, ?, ?, ?)
    `;

    const result = await query(sql, [
      linkData.platform,
      linkData.url,
      linkData.icon_class || null,
      linkData.order_position || 0
    ]);

    return result.insertId;
  }

  static async update(id, linkData) {
    const updates = [];
    const values = [];

    const fields = ['platform', 'url', 'icon_class', 'order_position'];

    fields.forEach(field => {
      if (linkData[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(linkData[field]);
      }
    });

    if (updates.length === 0) return false;

    values.push(id);
    const sql = `UPDATE social_links SET ${updates.join(', ')} WHERE id = ?`;
    await query(sql, values);
    return true;
  }

  static async delete(id) {
    const sql = 'DELETE FROM social_links WHERE id = ?';
    await query(sql, [id]);
    return true;
  }
}
