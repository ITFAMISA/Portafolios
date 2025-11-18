-- Seed data for Portfolio Database
USE portfolio_db;

-- 1. Insert default admin user
-- Password: Admin@123456 (hashed with bcrypt)
INSERT INTO users (username, email, password_hash) VALUES
('admin', 'admin@portfolio.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5BI7aSOj.cyGm');

-- 2. Insert personal info
INSERT INTO personal_info (
    full_name, title, bio, long_bio, email, phone, location,
    years_experience, projects_completed, clients_served
) VALUES (
    'John Developer',
    'Full-Stack Developer & IT Specialist',
    'Passionate developer crafting modern web applications with cutting-edge technologies.',
    'I am a full-stack developer with expertise in building scalable web applications. With a strong foundation in both frontend and backend technologies, I create seamless user experiences backed by robust server architecture. My passion lies in solving complex problems and delivering high-quality solutions that make a difference.',
    'john@example.com',
    '+1 (555) 123-4567',
    'San Francisco, CA',
    5,
    47,
    32
);

-- 3. Insert technologies
INSERT INTO technologies (name, icon_class, category, proficiency_level, order_position) VALUES
-- Frontend
('React', 'fab fa-react', 'frontend', 95, 1),
('Vue.js', 'fab fa-vuejs', 'frontend', 85, 2),
('Next.js', 'fas fa-code', 'frontend', 90, 3),
('TypeScript', 'fab fa-js-square', 'frontend', 88, 4),
('Tailwind CSS', 'fas fa-palette', 'frontend', 92, 5),
('HTML5', 'fab fa-html5', 'frontend', 98, 6),
('CSS3', 'fab fa-css3-alt', 'frontend', 95, 7),
('JavaScript', 'fab fa-js', 'frontend', 96, 8),

-- Backend
('Node.js', 'fab fa-node', 'backend', 92, 9),
('Express', 'fas fa-server', 'backend', 90, 10),
('PHP', 'fab fa-php', 'backend', 85, 11),
('Python', 'fab fa-python', 'backend', 80, 12),
('Laravel', 'fas fa-gem', 'backend', 82, 13),

-- Database
('MySQL', 'fas fa-database', 'database', 90, 14),
('PostgreSQL', 'fas fa-database', 'database', 85, 15),
('MongoDB', 'fas fa-leaf', 'database', 88, 16),
('Redis', 'fas fa-bolt', 'database', 75, 17),

-- Tools
('Git', 'fab fa-git-alt', 'tools', 95, 18),
('Docker', 'fab fa-docker', 'tools', 85, 19),
('AWS', 'fab fa-aws', 'tools', 78, 20),
('Linux', 'fab fa-linux', 'tools', 88, 21),
('Figma', 'fab fa-figma', 'tools', 82, 22),
('VS Code', 'fas fa-code', 'tools', 98, 23);

-- 4. Insert sample projects
INSERT INTO projects (
    title, description, long_description, project_url, github_url,
    category, status, is_featured, order_position
) VALUES
(
    'E-Commerce Platform',
    'Full-featured online shopping platform with payment integration and admin dashboard.',
    'Built a comprehensive e-commerce solution using React and Node.js with Stripe payment integration. Features include product catalog, shopping cart, order management, user authentication, and a powerful admin dashboard for inventory management.',
    'https://demo-ecommerce.example.com',
    'https://github.com/example/ecommerce',
    'Web Application',
    'completed',
    TRUE,
    1
),
(
    'Task Management System',
    'Collaborative project management tool with real-time updates and team features.',
    'Developed a Trello-like task management application with drag-and-drop functionality, real-time collaboration using WebSockets, team workspaces, and advanced filtering options. Built with React, Node.js, and MongoDB.',
    'https://demo-tasks.example.com',
    'https://github.com/example/task-manager',
    'Web Application',
    'completed',
    TRUE,
    2
),
(
    'Social Media Dashboard',
    'Analytics dashboard for tracking social media performance across multiple platforms.',
    'Created a comprehensive analytics dashboard that aggregates data from various social media APIs. Features beautiful charts, real-time metrics, and exportable reports. Built with Next.js and Chart.js.',
    'https://demo-dashboard.example.com',
    'https://github.com/example/social-dashboard',
    'Dashboard',
    'completed',
    TRUE,
    3
),
(
    'Blog CMS',
    'Content management system for bloggers with markdown support and SEO optimization.',
    'Developed a modern CMS specifically designed for bloggers. Features include markdown editor, image optimization, SEO tools, analytics integration, and multi-author support. Built with Vue.js and Laravel.',
    'https://demo-blog.example.com',
    'https://github.com/example/blog-cms',
    'Web Application',
    'completed',
    FALSE,
    4
),
(
    'Weather Application',
    'Beautiful weather app with location-based forecasts and interactive maps.',
    'Created an elegant weather application with real-time weather data, 7-day forecasts, weather maps, and severe weather alerts. Integrated with OpenWeather API and built with React Native for mobile.',
    'https://demo-weather.example.com',
    'https://github.com/example/weather-app',
    'Mobile App',
    'completed',
    FALSE,
    5
),
(
    'AI Chatbot Platform',
    'Intelligent chatbot platform powered by machine learning for customer support.',
    'Building an AI-powered chatbot platform that can be integrated into websites for automated customer support. Features include natural language processing, learning from interactions, and multilingual support.',
    NULL,
    'https://github.com/example/ai-chatbot',
    'AI/ML',
    'in_progress',
    FALSE,
    6
);

-- 5. Link technologies to projects
-- E-Commerce Platform
INSERT INTO project_technologies (project_id, technology_id) VALUES
(1, 1), -- React
(1, 4), -- TypeScript
(1, 5), -- Tailwind CSS
(1, 9), -- Node.js
(1, 10), -- Express
(1, 14); -- MySQL

-- Task Management System
INSERT INTO project_technologies (project_id, technology_id) VALUES
(2, 1), -- React
(2, 9), -- Node.js
(2, 16); -- MongoDB

-- Social Media Dashboard
INSERT INTO project_technologies (project_id, technology_id) VALUES
(3, 3), -- Next.js
(3, 4), -- TypeScript
(3, 5), -- Tailwind CSS
(3, 9); -- Node.js

-- Blog CMS
INSERT INTO project_technologies (project_id, technology_id) VALUES
(4, 2), -- Vue.js
(4, 11), -- PHP
(4, 13), -- Laravel
(4, 14); -- MySQL

-- Weather Application
INSERT INTO project_technologies (project_id, technology_id) VALUES
(5, 1), -- React
(5, 8), -- JavaScript
(5, 9); -- Node.js

-- AI Chatbot
INSERT INTO project_technologies (project_id, technology_id) VALUES
(6, 1), -- React
(6, 12), -- Python
(6, 16); -- MongoDB

-- 6. Insert experiences
INSERT INTO experiences (
    company, position, description, start_date, end_date,
    location, is_current, order_position
) VALUES
(
    'Tech Innovations Inc.',
    'Senior Full-Stack Developer',
    'Leading development of enterprise web applications. Architecting scalable solutions and mentoring junior developers. Technologies: React, Node.js, AWS, Docker.',
    '2021-06-01',
    NULL,
    'San Francisco, CA',
    TRUE,
    1
),
(
    'Digital Solutions Co.',
    'Full-Stack Developer',
    'Developed and maintained multiple client projects. Implemented RESTful APIs and modern frontend interfaces. Collaborated with design team for optimal UX.',
    '2019-03-01',
    '2021-05-31',
    'Remote',
    FALSE,
    2
),
(
    'StartUp Labs',
    'Frontend Developer',
    'Built responsive web applications using React and Vue.js. Focused on performance optimization and cross-browser compatibility.',
    '2017-01-15',
    '2019-02-28',
    'New York, NY',
    FALSE,
    3
),
(
    'WebDev Agency',
    'Junior Developer',
    'Assisted in development of client websites. Learned modern development practices and agile methodologies.',
    '2015-07-01',
    '2016-12-31',
    'Boston, MA',
    FALSE,
    4
);

-- 7. Insert education
INSERT INTO education (
    institution, degree, field_of_study, start_date, end_date,
    description, order_position
) VALUES
(
    'Stanford University',
    'Master of Science',
    'Computer Science',
    '2013-09-01',
    '2015-06-01',
    'Focused on software engineering, algorithms, and web technologies. Graduated with honors.',
    1
),
(
    'University of California',
    'Bachelor of Science',
    'Information Technology',
    '2009-09-01',
    '2013-06-01',
    'Comprehensive study of IT systems, programming, and database management.',
    2
),
(
    'Udacity',
    'Nanodegree',
    'Full-Stack Web Development',
    '2018-01-01',
    '2018-06-01',
    'Intensive program covering modern web development stack including React, Node.js, and PostgreSQL.',
    3
);

-- 8. Insert social links
INSERT INTO social_links (platform, url, icon_class, order_position) VALUES
('GitHub', 'https://github.com/yourusername', 'fab fa-github', 1),
('LinkedIn', 'https://linkedin.com/in/yourusername', 'fab fa-linkedin', 2),
('Twitter', 'https://twitter.com/yourusername', 'fab fa-twitter', 3),
('Email', 'mailto:john@example.com', 'fas fa-envelope', 4),
('Portfolio', 'https://yourportfolio.com', 'fas fa-globe', 5);

-- 9. Insert site settings
INSERT INTO site_settings (setting_key, setting_value, setting_type) VALUES
('site_title', 'John Developer - Portfolio', 'string'),
('site_description', 'Full-Stack Developer & IT Specialist Portfolio', 'string'),
('meta_keywords', 'web developer, full-stack, react, node.js, portfolio', 'string'),
('analytics_id', '', 'string'),
('theme_color', '#3B82F6', 'string'),
('enable_contact_form', '1', 'boolean'),
('items_per_page', '10', 'number');

-- 10. Insert sample contact message
INSERT INTO contact_messages (name, email, subject, message, is_read) VALUES
(
    'Jane Smith',
    'jane@example.com',
    'Project Inquiry',
    'Hi, I am interested in hiring you for a web development project. Could we schedule a call to discuss the details?',
    FALSE
),
(
    'Mike Johnson',
    'mike@company.com',
    'Collaboration Opportunity',
    'I represent a tech startup and we are looking for talented developers. Would you be interested in discussing a potential collaboration?',
    FALSE
);

-- Success message
SELECT 'Database seeded successfully!' AS message;
SELECT COUNT(*) AS total_projects FROM projects;
SELECT COUNT(*) AS total_technologies FROM technologies;
SELECT COUNT(*) AS total_experiences FROM experiences;
