import { query } from '../config/database.js';

export default class SiteSetting {
  static async getAll() {
    const sql = 'SELECT * FROM site_settings ORDER BY setting_key';
    return await query(sql);
  }

  static async getByKey(key) {
    const sql = 'SELECT * FROM site_settings WHERE setting_key = ?';
    const results = await query(sql, [key]);
    return results[0];
  }

  static async getValue(key, defaultValue = null) {
    const setting = await this.getByKey(key);
    if (!setting) return defaultValue;

    // Parse value based on type
    switch (setting.setting_type) {
      case 'number':
        return parseFloat(setting.setting_value);
      case 'boolean':
        return setting.setting_value === 'true' || setting.setting_value === '1';
      case 'json':
        try {
          return JSON.parse(setting.setting_value);
        } catch {
          return defaultValue;
        }
      default:
        return setting.setting_value;
    }
  }

  static async set(key, value, type = 'string') {
    const existing = await this.getByKey(key);

    // Convert value to string based on type
    let stringValue = value;
    if (type === 'json') {
      stringValue = JSON.stringify(value);
    } else if (type === 'boolean') {
      stringValue = value ? '1' : '0';
    } else {
      stringValue = String(value);
    }

    if (existing) {
      const sql = `
        UPDATE site_settings
        SET setting_value = ?, setting_type = ?
        WHERE setting_key = ?
      `;
      await query(sql, [stringValue, type, key]);
    } else {
      const sql = `
        INSERT INTO site_settings (setting_key, setting_value, setting_type)
        VALUES (?, ?, ?)
      `;
      await query(sql, [key, stringValue, type]);
    }

    return true;
  }

  static async delete(key) {
    const sql = 'DELETE FROM site_settings WHERE setting_key = ?';
    await query(sql, [key]);
    return true;
  }

  static async getMultiple(keys) {
    const placeholders = keys.map(() => '?').join(',');
    const sql = `SELECT * FROM site_settings WHERE setting_key IN (${placeholders})`;
    const results = await query(sql, keys);

    const settings = {};
    results.forEach(row => {
      settings[row.setting_key] = this.parseValue(row.setting_value, row.setting_type);
    });

    return settings;
  }

  static parseValue(value, type) {
    switch (type) {
      case 'number':
        return parseFloat(value);
      case 'boolean':
        return value === 'true' || value === '1';
      case 'json':
        try {
          return JSON.parse(value);
        } catch {
          return value;
        }
      default:
        return value;
    }
  }
}
