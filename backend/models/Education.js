import { query } from '../config/database.js';

export default class Education {
  static async getAll() {
    const sql = `
      SELECT * FROM education
      ORDER BY start_date DESC, order_position ASC
    `;
    return await query(sql);
  }

  static async getById(id) {
    const sql = 'SELECT * FROM education WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0];
  }

  static async create(eduData) {
    const sql = `
      INSERT INTO education
      (institution, degree, field_of_study, start_date, end_date, description, order_position)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const result = await query(sql, [
      eduData.institution,
      eduData.degree,
      eduData.field_of_study || null,
      eduData.start_date,
      eduData.end_date || null,
      eduData.description || null,
      eduData.order_position || 0
    ]);

    return result.insertId;
  }

  static async update(id, eduData) {
    const updates = [];
    const values = [];

    const fields = [
      'institution', 'degree', 'field_of_study', 'start_date',
      'end_date', 'description', 'order_position'
    ];

    fields.forEach(field => {
      if (eduData[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(eduData[field]);
      }
    });

    if (updates.length === 0) return false;

    values.push(id);
    const sql = `UPDATE education SET ${updates.join(', ')} WHERE id = ?`;
    await query(sql, values);
    return true;
  }

  static async delete(id) {
    const sql = 'DELETE FROM education WHERE id = ?';
    await query(sql, [id]);
    return true;
  }
}
