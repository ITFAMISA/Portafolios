-- Theme System Extension for Portfolio Database
-- This script adds theme management capabilities

USE portfolio_db;

-- Add themes table for storing color palette configurations
CREATE TABLE IF NOT EXISTS themes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) UNIQUE NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT FALSE,
    is_default BOOLEAN DEFAULT FALSE,

    -- Primary colors
    primary_50 VARCHAR(7) NOT NULL,
    primary_100 VARCHAR(7) NOT NULL,
    primary_200 VARCHAR(7) NOT NULL,
    primary_300 VARCHAR(7) NOT NULL,
    primary_400 VARCHAR(7) NOT NULL,
    primary_500 VARCHAR(7) NOT NULL,
    primary_600 VARCHAR(7) NOT NULL,
    primary_700 VARCHAR(7) NOT NULL,
    primary_800 VARCHAR(7) NOT NULL,
    primary_900 VARCHAR(7) NOT NULL,
    primary_950 VARCHAR(7) NOT NULL,

    -- Accent colors
    accent_50 VARCHAR(7),
    accent_100 VARCHAR(7),
    accent_200 VARCHAR(7),
    accent_300 VARCHAR(7),
    accent_400 VARCHAR(7),
    accent_500 VARCHAR(7),
    accent_600 VARCHAR(7),
    accent_700 VARCHAR(7),
    accent_800 VARCHAR(7),
    accent_900 VARCHAR(7),
    accent_950 VARCHAR(7),

    -- Dark theme colors
    dark_50 VARCHAR(7),
    dark_100 VARCHAR(7),
    dark_200 VARCHAR(7),
    dark_300 VARCHAR(7),
    dark_400 VARCHAR(7),
    dark_500 VARCHAR(7),
    dark_600 VARCHAR(7),
    dark_700 VARCHAR(7),
    dark_800 VARCHAR(7),
    dark_900 VARCHAR(7),
    dark_950 VARCHAR(7),

    -- Additional theme properties
    gradient_from VARCHAR(7),
    gradient_to VARCHAR(7),
    gradient_via VARCHAR(7),

    -- Theme metadata
    preview_image VARCHAR(255),
    category ENUM('vibrant', 'minimal', 'nature', 'professional', 'creative') DEFAULT 'professional',
    order_position INT DEFAULT 0,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_name (name),
    INDEX idx_active (is_active),
    INDEX idx_category (category),
    INDEX idx_order (order_position)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add theme setting to site_settings if not exists
INSERT INTO site_settings (setting_key, setting_value, setting_type)
VALUES ('active_theme', 'cyberpunk', 'string')
ON DUPLICATE KEY UPDATE setting_value = setting_value;

-- Ensure only one theme is active at a time (trigger)
DELIMITER //
CREATE TRIGGER before_theme_activate
BEFORE UPDATE ON themes
FOR EACH ROW
BEGIN
    IF NEW.is_active = TRUE AND OLD.is_active = FALSE THEN
        UPDATE themes SET is_active = FALSE WHERE id != NEW.id;
    END IF;
END//
DELIMITER ;

-- Insert default theme presets
INSERT INTO themes (
    name, display_name, description, is_active, is_default, category,
    primary_50, primary_100, primary_200, primary_300, primary_400,
    primary_500, primary_600, primary_700, primary_800, primary_900, primary_950,
    accent_50, accent_100, accent_200, accent_300, accent_400,
    accent_500, accent_600, accent_700, accent_800, accent_900, accent_950,
    dark_50, dark_100, dark_200, dark_300, dark_400,
    dark_500, dark_600, dark_700, dark_800, dark_900, dark_950,
    gradient_from, gradient_to, gradient_via,
    order_position
) VALUES
-- 1. Cyberpunk Theme (Default)
(
    'cyberpunk', 'Cyberpunk Neon',
    'Electric blues and vibrant cyans with dark backgrounds - perfect for tech portfolios',
    TRUE, TRUE, 'vibrant',
    '#eff6ff', '#dbeafe', '#bfdbfe', '#93c5fd', '#60a5fa',
    '#3b82f6', '#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a', '#172554',
    '#ecfeff', '#cffafe', '#a5f3fc', '#67e8f9', '#22d3ee',
    '#06b6d4', '#0891b2', '#0e7490', '#155e75', '#164e63', '#083344',
    '#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8',
    '#64748b', '#475569', '#334155', '#1e293b', '#0f172a', '#020617',
    '#3b82f6', '#06b6d4', '#8b5cf6',
    1
),
-- 2. Ocean Deep Theme
(
    'ocean', 'Ocean Deep',
    'Deep ocean blues with turquoise accents - calm and professional',
    FALSE, FALSE, 'professional',
    '#f0f9ff', '#e0f2fe', '#bae6fd', '#7dd3fc', '#38bdf8',
    '#0ea5e9', '#0284c7', '#0369a1', '#075985', '#0c4a6e', '#082f49',
    '#ccfbf1', '#99f6e4', '#5eead4', '#2dd4bf', '#14b8a6',
    '#0d9488', '#0f766e', '#115e59', '#134e4a', '#0f3f3a', '#042f2e',
    '#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8',
    '#64748b', '#475569', '#334155', '#1e293b', '#0f172a', '#020617',
    '#0ea5e9', '#14b8a6', '#06b6d4',
    2
),
-- 3. Sunset Blaze Theme
(
    'sunset', 'Sunset Blaze',
    'Warm oranges and purples like a beautiful sunset - creative and bold',
    FALSE, FALSE, 'creative',
    '#fff7ed', '#ffedd5', '#fed7aa', '#fdba74', '#fb923c',
    '#f97316', '#ea580c', '#c2410c', '#9a3412', '#7c2d12', '#6c2c0f',
    '#fdf4ff', '#fae8ff', '#f5d0fe', '#f0abfc', '#e879f9',
    '#d946ef', '#c026d3', '#a21caf', '#86198f', '#701a75', '#581c5d',
    '#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8',
    '#64748b', '#475569', '#334155', '#1e293b', '#0f172a', '#020617',
    '#f97316', '#d946ef', '#fb923c',
    3
),
-- 4. Forest Emerald Theme
(
    'forest', 'Forest Emerald',
    'Rich emerald greens with natural tones - fresh and organic',
    FALSE, FALSE, 'nature',
    '#f0fdf4', '#dcfce7', '#bbf7d0', '#86efac', '#4ade80',
    '#22c55e', '#16a34a', '#15803d', '#166534', '#14532d', '#0a3318',
    '#fefce8', '#fef9c3', '#fef08a', '#fde047', '#facc15',
    '#eab308', '#ca8a04', '#a16207', '#854d0e', '#713f12', '#5a3310',
    '#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8',
    '#64748b', '#475569', '#334155', '#1e293b', '#0f172a', '#020617',
    '#22c55e', '#eab308', '#4ade80',
    4
),
-- 5. Purple Dream Theme
(
    'purple_dream', 'Purple Dream',
    'Elegant purples and magentas - sophisticated and modern',
    FALSE, FALSE, 'creative',
    '#faf5ff', '#f3e8ff', '#e9d5ff', '#d8b4fe', '#c084fc',
    '#a855f7', '#9333ea', '#7e22ce', '#6b21a8', '#581c87', '#3b0764',
    '#fdf4ff', '#fae8ff', '#f5d0fe', '#f0abfc', '#e879f9',
    '#d946ef', '#c026d3', '#a21caf', '#86198f', '#701a75', '#581c5d',
    '#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8',
    '#64748b', '#475569', '#334155', '#1e293b', '#0f172a', '#020617',
    '#a855f7', '#d946ef', '#c084fc',
    5
),
-- 6. Monochrome Pro Theme
(
    'monochrome', 'Monochrome Pro',
    'Sleek grays and whites - timeless and professional',
    FALSE, FALSE, 'minimal',
    '#ffffff', '#fafafa', '#f5f5f5', '#e5e5e5', '#d4d4d4',
    '#a3a3a3', '#737373', '#525252', '#404040', '#262626', '#171717',
    '#fafaf9', '#f5f5f4', '#e7e5e4', '#d6d3d1', '#a8a29e',
    '#78716c', '#57534e', '#44403c', '#292524', '#1c1917', '#0c0a09',
    '#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8',
    '#64748b', '#475569', '#334155', '#1e293b', '#0f172a', '#020617',
    '#737373', '#78716c', '#a3a3a3',
    6
),
-- 7. Crimson Fire Theme
(
    'crimson', 'Crimson Fire',
    'Bold reds and deep crimsons - powerful and energetic',
    FALSE, FALSE, 'vibrant',
    '#fef2f2', '#fee2e2', '#fecaca', '#fca5a5', '#f87171',
    '#ef4444', '#dc2626', '#b91c1c', '#991b1b', '#7f1d1d', '#6b1515',
    '#fff1f2', '#ffe4e6', '#fecdd3', '#fda4af', '#fb7185',
    '#f43f5e', '#e11d48', '#be123c', '#9f1239', '#881337', '#701a2e',
    '#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8',
    '#64748b', '#475569', '#334155', '#1e293b', '#0f172a', '#020617',
    '#ef4444', '#f43f5e', '#f87171',
    7
),
-- 8. Arctic Ice Theme
(
    'arctic', 'Arctic Ice',
    'Cool blues and icy whites - clean and minimal',
    FALSE, FALSE, 'minimal',
    '#f0f9ff', '#e0f2fe', '#bae6fd', '#7dd3fc', '#38bdf8',
    '#0ea5e9', '#0284c7', '#0369a1', '#075985', '#0c4a6e', '#082f49',
    '#f0fdfa', '#ccfbf1', '#99f6e4', '#5eead4', '#2dd4bf',
    '#14b8a6', '#0d9488', '#0f766e', '#115e59', '#134e4a', '#042f2e',
    '#fafafa', '#f4f4f5', '#e4e4e7', '#d4d4d8', '#a1a1aa',
    '#71717a', '#52525b', '#3f3f46', '#27272a', '#18181b', '#09090b',
    '#0ea5e9', '#14b8a6', '#38bdf8',
    8
);

-- Update site_settings to use active theme
UPDATE site_settings
SET setting_value = (SELECT name FROM themes WHERE is_active = TRUE LIMIT 1)
WHERE setting_key = 'active_theme';
