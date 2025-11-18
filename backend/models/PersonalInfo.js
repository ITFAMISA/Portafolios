import { query } from '../config/database.js';

export default class PersonalInfo {
  // Get personal info (should only be one record)
  static async get() {
    const sql = 'SELECT * FROM personal_info LIMIT 1';
    const results = await query(sql);
    return results[0] || null;
  }

  // Create or update personal info
  static async upsert(infoData) {
    const existing = await this.get();

    if (existing) {
      return await this.update(existing.id, infoData);
    } else {
      return await this.create(infoData);
    }
  }

  // Create personal info
  static async create(infoData) {
    const sql = `
      INSERT INTO personal_info
      (full_name, title, bio, long_bio, profile_image, resume_url,
       email, phone, location, years_experience, projects_completed, clients_served)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const result = await query(sql, [
      infoData.full_name,
      infoData.title,
      infoData.bio || null,
      infoData.long_bio || null,
      infoData.profile_image || null,
      infoData.resume_url || null,
      infoData.email || null,
      infoData.phone || null,
      infoData.location || null,
      infoData.years_experience || 0,
      infoData.projects_completed || 0,
      infoData.clients_served || 0
    ]);

    return result.insertId;
  }

  // Update personal info
  static async update(id, infoData) {
    const updates = [];
    const values = [];

    const fields = [
      'full_name', 'title', 'bio', 'long_bio', 'profile_image', 'resume_url',
      'email', 'phone', 'location', 'years_experience', 'projects_completed', 'clients_served'
    ];

    fields.forEach(field => {
      if (infoData[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(infoData[field]);
      }
    });

    if (updates.length === 0) return false;

    values.push(id);
    const sql = `UPDATE personal_info SET ${updates.join(', ')} WHERE id = ?`;
    await query(sql, values);
    return true;
  }
}
