-- ============================================================
-- Portfolio Config: single-row table storing entire config as JSONB
-- ============================================================
CREATE TABLE IF NOT EXISTS portfolio_config (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  config JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed with default config (single row, id = 'default')
INSERT INTO portfolio_config (id, config)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  '{
    "theme": {
      "light": {
        "primaryColor": "#E60000",
        "secondaryColor": "#990000",
        "backgroundColor": "#FFFFFF",
        "textColor": "#1c1917",
        "accentColor": "#FF0000"
      },
      "dark": {
        "primaryColor": "#E60000",
        "secondaryColor": "#990000",
        "backgroundColor": "#0A0A0A",
        "textColor": "#F3F4F6",
        "accentColor": "#FF0000"
      }
    },
    "hero": {
      "name": "Muhammad Osama",
      "title": "Hi, My Name Is",
      "subtitle": "Social Media & Brand Growth Specialist",
      "roles": ["Social Media Manager", "Brand Growth Specialist", "Meta Ads Strategist", "Content Marketing Expert"],
      "description": "Helping hotels, tourism businesses, restaurants, gyms, and lifestyle brands grow their online presence through strategic social media management, content creation, paid advertising, and lead generation.",
      "ctaText": "Let'\''s Work Together",
      "profileImage": "",
      "backgroundImage": "/hero-bg.jpg"
    },
    "about": {
      "description": "I help businesses grow their online presence through strategic social media management, creative content, paid advertising, and lead generation.",
      "timeline": [],
      "skills": [
        {"name": "Social Media Management", "level": 94, "icon": "Megaphone"},
        {"name": "Meta Ads Management", "level": 90, "icon": "BarChart3"},
        {"name": "Content Strategy", "level": 93, "icon": "PenTool"},
        {"name": "Graphic Design", "level": 88, "icon": "Palette"}
      ]
    },
    "projects": [],
    "contact": {
      "email": "Knofaa@outlook.com",
      "phone": "",
      "address": "",
      "heading": "Let'\''s Work Together",
      "subtitle": "Ready to bring your ideas to life?"
    },
    "navbar": {"brandName": "Osama."},
    "footer": {"text": "© 2026 Muhammad Osama. Crafting digital experiences with passion."},
    "socialLinks": [],
    "profile": {},
    "skills": [],
    "experience": [],
    "services": [],
    "testimonials": []
  }'::JSONB
)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- Contact Submissions
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================
-- Row Level Security
-- ============================================================
ALTER TABLE portfolio_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Allow public read on portfolio_config
CREATE POLICY "Allow public read portfolio_config"
  ON portfolio_config FOR SELECT USING (true);

-- Allow public insert on portfolio_config (for admin saves)
CREATE POLICY "Allow public update portfolio_config"
  ON portfolio_config FOR UPDATE USING (true);

-- Allow public insert on portfolio_config (for upsert)
CREATE POLICY "Allow public insert portfolio_config"
  ON portfolio_config FOR INSERT WITH CHECK (true);

-- Allow public insert on contact_submissions
CREATE POLICY "Allow public insert contact_submissions"
  ON contact_submissions FOR INSERT WITH CHECK (true);

-- Allow public read on contact_submissions (for admin view)
CREATE POLICY "Allow public read contact_submissions"
  ON contact_submissions FOR SELECT USING (true);
