import { query, transaction } from '../config/database.js';

export default class Project {
  // Get all projects with optional filtering
  static async getAll(filters = {}) {
    let sql = `
      SELECT p.*,
        GROUP_CONCAT(DISTINCT t.name) as technologies
      FROM projects p
      LEFT JOIN project_technologies pt ON p.id = pt.project_id
      LEFT JOIN technologies t ON pt.technology_id = t.id
    `;

    const conditions = [];
    const params = [];

    if (filters.category) {
      conditions.push('p.category = ?');
      params.push(filters.category);
    }

    if (filters.is_featured !== undefined) {
      conditions.push('p.is_featured = ?');
      params.push(filters.is_featured);
    }

    if (filters.status) {
      conditions.push('p.status = ?');
      params.push(filters.status);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    sql += ' GROUP BY p.id ORDER BY p.order_position ASC, p.created_at DESC';

    const results = await query(sql, params);
    return results;
  }

  // Get project by ID with full details
  static async getById(id) {
    const sql = `
      SELECT p.*,
        GROUP_CONCAT(DISTINCT t.name) as technologies,
        GROUP_CONCAT(DISTINCT t.id) as technology_ids
      FROM projects p
      LEFT JOIN project_technologies pt ON p.id = pt.project_id
      LEFT JOIN technologies t ON pt.technology_id = t.id
      WHERE p.id = ?
      GROUP BY p.id
    `;

    const results = await query(sql, [id]);
    if (results.length === 0) return null;

    const project = results[0];

    // Get project images
    const imagesSql = `
      SELECT * FROM project_images
      WHERE project_id = ?
      ORDER BY order_position ASC
    `;
    project.images = await query(imagesSql, [id]);

    return project;
  }

  // Create new project
  static async create(projectData) {
    return await transaction(async (connection) => {
      // Insert project
      const projectSql = `
        INSERT INTO projects
        (title, description, long_description, featured_image, project_url,
         github_url, category, status, order_position, is_featured)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const [result] = await connection.execute(projectSql, [
        projectData.title,
        projectData.description,
        projectData.long_description || null,
        projectData.featured_image || null,
        projectData.project_url || null,
        projectData.github_url || null,
        projectData.category || null,
        projectData.status || 'completed',
        projectData.order_position || 0,
        projectData.is_featured || false
      ]);

      const projectId = result.insertId;

      // Add technologies if provided
      if (projectData.technologies && projectData.technologies.length > 0) {
        const techSql = `
          INSERT INTO project_technologies (project_id, technology_id)
          VALUES (?, ?)
        `;

        for (const techId of projectData.technologies) {
          await connection.execute(techSql, [projectId, techId]);
        }
      }

      return projectId;
    });
  }

  // Update project
  static async update(id, projectData) {
    return await transaction(async (connection) => {
      const updates = [];
      const values = [];

      const fields = [
        'title', 'description', 'long_description', 'featured_image',
        'project_url', 'github_url', 'category', 'status', 'order_position', 'is_featured'
      ];

      fields.forEach(field => {
        if (projectData[field] !== undefined) {
          updates.push(`${field} = ?`);
          values.push(projectData[field]);
        }
      });

      if (updates.length > 0) {
        values.push(id);
        const sql = `UPDATE projects SET ${updates.join(', ')} WHERE id = ?`;
        await connection.execute(sql, values);
      }

      // Update technologies if provided
      if (projectData.technologies !== undefined) {
        // Remove existing technologies
        await connection.execute('DELETE FROM project_technologies WHERE project_id = ?', [id]);

        // Add new technologies
        if (projectData.technologies.length > 0) {
          const techSql = 'INSERT INTO project_technologies (project_id, technology_id) VALUES (?, ?)';
          for (const techId of projectData.technologies) {
            await connection.execute(techSql, [id, techId]);
          }
        }
      }

      return true;
    });
  }

  // Delete project
  static async delete(id) {
    const sql = 'DELETE FROM projects WHERE id = ?';
    await query(sql, [id]);
    return true;
  }

  // Add image to project
  static async addImage(projectId, imageUrl, caption = '', order = 0) {
    const sql = `
      INSERT INTO project_images (project_id, image_url, image_caption, order_position)
      VALUES (?, ?, ?, ?)
    `;
    const result = await query(sql, [projectId, imageUrl, caption, order]);
    return result.insertId;
  }

  // Remove image from project
  static async removeImage(imageId) {
    const sql = 'DELETE FROM project_images WHERE id = ?';
    await query(sql, [imageId]);
    return true;
  }

  // Get project categories
  static async getCategories() {
    const sql = 'SELECT DISTINCT category FROM projects WHERE category IS NOT NULL ORDER BY category';
    const results = await query(sql);
    return results.map(r => r.category);
  }
}
