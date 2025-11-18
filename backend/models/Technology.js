import { query } from '../config/database.js';

export default class Technology {
  // Get all technologies
  static async getAll(category = null) {
    let sql = 'SELECT * FROM technologies';
    const params = [];

    if (category) {
      sql += ' WHERE category = ?';
      params.push(category);
    }

    sql += ' ORDER BY order_position ASC, name ASC';

    return await query(sql, params);
  }

  // Get technologies grouped by category
  static async getGroupedByCategory() {
    const sql = `
      SELECT category, JSON_ARRAYAGG(
        JSON_OBJECT(
          'id', id,
          'name', name,
          'icon_class', icon_class,
          'proficiency_level', proficiency_level,
          'order_position', order_position
        )
      ) as technologies
      FROM technologies
      GROUP BY category
      ORDER BY category
    `;

    const results = await query(sql);
    return results;
  }

  // Get technology by ID
  static async getById(id) {
    const sql = 'SELECT * FROM technologies WHERE id = ?';
    const results = await query(sql, [id]);
    return results[0];
  }

  // Create technology
  static async create(techData) {
    const sql = `
      INSERT INTO technologies
      (name, icon_class, category, proficiency_level, order_position)
      VALUES (?, ?, ?, ?, ?)
    `;

    const result = await query(sql, [
      techData.name,
      techData.icon_class || null,
      techData.category || 'other',
      techData.proficiency_level || 50,
      techData.order_position || 0
    ]);

    return result.insertId;
  }

  // Update technology
  static async update(id, techData) {
    const updates = [];
    const values = [];

    const fields = ['name', 'icon_class', 'category', 'proficiency_level', 'order_position'];

    fields.forEach(field => {
      if (techData[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(techData[field]);
      }
    });

    if (updates.length === 0) return false;

    values.push(id);
    const sql = `UPDATE technologies SET ${updates.join(', ')} WHERE id = ?`;
    await query(sql, values);
    return true;
  }

  // Delete technology
  static async delete(id) {
    const sql = 'DELETE FROM technologies WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Get technologies for a project
  static async getByProject(projectId) {
    const sql = `
      SELECT t.*
      FROM technologies t
      INNER JOIN project_technologies pt ON t.id = pt.technology_id
      WHERE pt.project_id = ?
      ORDER BY t.name
    `;

    return await query(sql, [projectId]);
  }
}
