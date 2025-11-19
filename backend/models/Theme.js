import pool from '../config/database.js';

class Theme {
  // Get all themes
  static async findAll() {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM themes ORDER BY order_position ASC, name ASC'
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Get theme by ID
  static async findById(id) {
    try {
      const [rows] = await pool.query('SELECT * FROM themes WHERE id = ?', [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Get theme by name
  static async findByName(name) {
    try {
      const [rows] = await pool.query('SELECT * FROM themes WHERE name = ?', [name]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Get active theme
  static async getActive() {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM themes WHERE is_active = TRUE LIMIT 1'
      );
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Get themes by category
  static async findByCategory(category) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM themes WHERE category = ? ORDER BY order_position ASC',
        [category]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Create new theme
  static async create(themeData) {
    try {
      const {
        name,
        display_name,
        description,
        category,
        is_active = false,
        is_default = false,
        primary_50, primary_100, primary_200, primary_300, primary_400,
        primary_500, primary_600, primary_700, primary_800, primary_900, primary_950,
        accent_50, accent_100, accent_200, accent_300, accent_400,
        accent_500, accent_600, accent_700, accent_800, accent_900, accent_950,
        dark_50, dark_100, dark_200, dark_300, dark_400,
        dark_500, dark_600, dark_700, dark_800, dark_900, dark_950,
        gradient_from,
        gradient_to,
        gradient_via,
        preview_image,
        order_position = 0,
      } = themeData;

      const [result] = await pool.query(
        `INSERT INTO themes (
          name, display_name, description, category, is_active, is_default,
          primary_50, primary_100, primary_200, primary_300, primary_400,
          primary_500, primary_600, primary_700, primary_800, primary_900, primary_950,
          accent_50, accent_100, accent_200, accent_300, accent_400,
          accent_500, accent_600, accent_700, accent_800, accent_900, accent_950,
          dark_50, dark_100, dark_200, dark_300, dark_400,
          dark_500, dark_600, dark_700, dark_800, dark_900, dark_950,
          gradient_from, gradient_to, gradient_via,
          preview_image, order_position
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          name, display_name, description, category, is_active, is_default,
          primary_50, primary_100, primary_200, primary_300, primary_400,
          primary_500, primary_600, primary_700, primary_800, primary_900, primary_950,
          accent_50, accent_100, accent_200, accent_300, accent_400,
          accent_500, accent_600, accent_700, accent_800, accent_900, accent_950,
          dark_50, dark_100, dark_200, dark_300, dark_400,
          dark_500, dark_600, dark_700, dark_800, dark_900, dark_950,
          gradient_from, gradient_to, gradient_via,
          preview_image, order_position,
        ]
      );

      return await this.findById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  // Update theme
  static async update(id, themeData) {
    try {
      const updates = [];
      const values = [];

      // Build dynamic update query
      Object.keys(themeData).forEach((key) => {
        if (themeData[key] !== undefined && key !== 'id') {
          updates.push(`${key} = ?`);
          values.push(themeData[key]);
        }
      });

      if (updates.length === 0) {
        return await this.findById(id);
      }

      values.push(id);

      await pool.query(
        `UPDATE themes SET ${updates.join(', ')} WHERE id = ?`,
        values
      );

      return await this.findById(id);
    } catch (error) {
      throw error;
    }
  }

  // Set theme as active (deactivates others)
  static async setActive(id) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      // Deactivate all themes
      await connection.query('UPDATE themes SET is_active = FALSE');

      // Activate the selected theme
      await connection.query('UPDATE themes SET is_active = TRUE WHERE id = ?', [id]);

      // Update site settings
      const [theme] = await connection.query('SELECT name FROM themes WHERE id = ?', [id]);
      if (theme.length > 0) {
        await connection.query(
          'UPDATE site_settings SET setting_value = ? WHERE setting_key = ?',
          [theme[0].name, 'active_theme']
        );
      }

      await connection.commit();
      return await this.findById(id);
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  // Delete theme
  static async delete(id) {
    try {
      // Check if theme is active
      const theme = await this.findById(id);
      if (theme && theme.is_active) {
        throw new Error('Cannot delete active theme. Please activate another theme first.');
      }

      const [result] = await pool.query('DELETE FROM themes WHERE id = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  // Reorder themes
  static async updateOrder(orderArray) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      for (const item of orderArray) {
        await connection.query(
          'UPDATE themes SET order_position = ? WHERE id = ?',
          [item.order_position, item.id]
        );
      }

      await connection.commit();
      return true;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  // Get theme preview data (simplified version)
  static formatPreview(theme) {
    return {
      id: theme.id,
      name: theme.name,
      display_name: theme.display_name,
      description: theme.description,
      category: theme.category,
      is_active: theme.is_active,
      colors: {
        primary: theme.primary_500,
        accent: theme.accent_500,
        gradient_from: theme.gradient_from,
        gradient_to: theme.gradient_to,
      },
      preview_image: theme.preview_image,
    };
  }
}

export default Theme;
