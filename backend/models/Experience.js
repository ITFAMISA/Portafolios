import { query } from '../config/database.js';

export default class Experience {
  // Get all experiences
  static async getAll() {
    const sql = `
      SELECT * FROM experiences
      ORDER BY is_current DESC, start_date DESC, order_position ASC
    `;
    return await query(sql);
  }

  // Get experience by ID
  static async getById(id) {
    const sql = 'SELECT * FROM experiences WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0];
  }

  // Create experience
  static async create(expData) {
    const sql = `
      INSERT INTO experiences
      (company, position, description, start_date, end_date, location, is_current, order_position)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const result = await query(sql, [
      expData.company,
      expData.position,
      expData.description || null,
      expData.start_date,
      expData.end_date || null,
      expData.location || null,
      expData.is_current || false,
      expData.order_position || 0
    ]);

    return result.insertId;
  }

  // Update experience
  static async update(id, expData) {
    const updates = [];
    const values = [];

    const fields = [
      'company', 'position', 'description', 'start_date',
      'end_date', 'location', 'is_current', 'order_position'
    ];

    fields.forEach(field => {
      if (expData[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(expData[field]);
      }
    });

    if (updates.length === 0) return false;

    values.push(id);
    const sql = `UPDATE experiences SET ${updates.join(', ')} WHERE id = ?`;
    await query(sql, values);
    return true;
  }

  // Delete experience
  static async delete(id) {
    const sql = 'DELETE FROM experiences WHERE id = ?';
    await query(sql, [id]);
    return true;
  }
}
