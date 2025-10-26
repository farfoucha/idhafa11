/*
  # Create Training Catalog Schema

  ## Overview
  This migration creates the complete database schema for a training catalog application.
  It includes tables for categories, themes, formations (courses), and users with proper relationships.

  ## New Tables

  ### 1. `categories`
  Stores training categories (e.g., "Développement Web", "Design", "Marketing")
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text, unique, required) - Category name
  - `description` (text) - Category description
  - `created_at` (timestamptz) - Creation timestamp

  ### 2. `themes`
  Stores training themes/sub-categories
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text, required) - Theme name
  - `description` (text) - Theme description
  - `category_id` (uuid, foreign key) - References categories table
  - `created_at` (timestamptz) - Creation timestamp

  ### 3. `formations`
  Stores training courses/formations
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text, required) - Formation title
  - `description` (text) - Detailed description
  - `image_url` (text) - Image URL for the formation
  - `duration` (integer) - Duration in hours
  - `level` (text) - Difficulty level (Débutant, Intermédiaire, Avancé)
  - `price` (numeric) - Price in euros
  - `category_id` (uuid, foreign key) - References categories table
  - `theme_id` (uuid, foreign key) - References themes table
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 4. `users`
  Stores user information
  - `id` (uuid, primary key) - References auth.users
  - `email` (text, unique, required) - User email
  - `full_name` (text) - User full name
  - `created_at` (timestamptz) - Creation timestamp

  ### 5. `user_formations`
  Junction table for user enrollments in formations
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, foreign key) - References users table
  - `formation_id` (uuid, foreign key) - References formations table
  - `enrolled_at` (timestamptz) - Enrollment timestamp
  - `completed` (boolean) - Completion status
  - Unique constraint on (user_id, formation_id)

  ## Security
  - Enable RLS on all tables
  - Public read access for categories, themes, and formations
  - Authenticated users can read their own user data
  - Authenticated users can manage their own enrollments
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create themes table
CREATE TABLE IF NOT EXISTS themes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Create formations table
CREATE TABLE IF NOT EXISTS formations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  image_url text,
  duration integer DEFAULT 0,
  level text DEFAULT 'Débutant',
  price numeric(10, 2) DEFAULT 0,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  theme_id uuid REFERENCES themes(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  created_at timestamptz DEFAULT now()
);

-- Create user_formations junction table
CREATE TABLE IF NOT EXISTS user_formations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  formation_id uuid REFERENCES formations(id) ON DELETE CASCADE NOT NULL,
  enrolled_at timestamptz DEFAULT now(),
  completed boolean DEFAULT false,
  UNIQUE(user_id, formation_id)
);

-- Enable RLS on all tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE themes ENABLE ROW LEVEL SECURITY;
ALTER TABLE formations ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_formations ENABLE ROW LEVEL SECURITY;

-- Categories policies (public read access)
CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Only authenticated users can insert categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Only authenticated users can update categories"
  ON categories FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Themes policies (public read access)
CREATE POLICY "Anyone can view themes"
  ON themes FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Only authenticated users can insert themes"
  ON themes FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Only authenticated users can update themes"
  ON themes FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Formations policies (public read access)
CREATE POLICY "Anyone can view formations"
  ON formations FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Only authenticated users can insert formations"
  ON formations FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Only authenticated users can update formations"
  ON formations FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Users policies (users can only view their own data)
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- User formations policies (users can manage their own enrollments)
CREATE POLICY "Users can view own enrollments"
  ON user_formations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own enrollments"
  ON user_formations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own enrollments"
  ON user_formations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own enrollments"
  ON user_formations FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_themes_category_id ON themes(category_id);
CREATE INDEX IF NOT EXISTS idx_formations_category_id ON formations(category_id);
CREATE INDEX IF NOT EXISTS idx_formations_theme_id ON formations(theme_id);
CREATE INDEX IF NOT EXISTS idx_user_formations_user_id ON user_formations(user_id);
CREATE INDEX IF NOT EXISTS idx_user_formations_formation_id ON user_formations(formation_id);

-- Insert sample data for categories
INSERT INTO categories (name, description) VALUES
  ('Développement Web', 'Formations sur le développement web front-end et back-end'),
  ('Design', 'Formations sur le design UI/UX et graphique'),
  ('Marketing Digital', 'Formations sur le marketing en ligne et les réseaux sociaux'),
  ('Data Science', 'Formations sur l''analyse de données et le machine learning')
ON CONFLICT (name) DO NOTHING;

-- Insert sample themes
INSERT INTO themes (name, description, category_id) VALUES
  ('React', 'Framework JavaScript pour créer des interfaces utilisateur', (SELECT id FROM categories WHERE name = 'Développement Web')),
  ('Node.js', 'Environnement d''exécution JavaScript côté serveur', (SELECT id FROM categories WHERE name = 'Développement Web')),
  ('UI/UX Design', 'Conception d''interfaces utilisateur et expérience utilisateur', (SELECT id FROM categories WHERE name = 'Design')),
  ('SEO', 'Optimisation pour les moteurs de recherche', (SELECT id FROM categories WHERE name = 'Marketing Digital'))
ON CONFLICT DO NOTHING;

-- Insert sample formations
INSERT INTO formations (title, description, image_url, duration, level, price, category_id, theme_id) VALUES
  (
    'React pour Débutants',
    'Apprenez les bases de React et créez votre première application web moderne.',
    'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800',
    40,
    'Débutant',
    299.99,
    (SELECT id FROM categories WHERE name = 'Développement Web'),
    (SELECT id FROM themes WHERE name = 'React')
  ),
  (
    'React Avancé et Hooks',
    'Maîtrisez les concepts avancés de React incluant les hooks, le context API et les optimisations.',
    'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800',
    60,
    'Avancé',
    499.99,
    (SELECT id FROM categories WHERE name = 'Développement Web'),
    (SELECT id FROM themes WHERE name = 'React')
  ),
  (
    'Node.js et Express',
    'Créez des APIs REST robustes avec Node.js et Express.',
    'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800',
    50,
    'Intermédiaire',
    399.99,
    (SELECT id FROM categories WHERE name = 'Développement Web'),
    (SELECT id FROM themes WHERE name = 'Node.js')
  ),
  (
    'Design UI/UX Moderne',
    'Apprenez à créer des interfaces utilisateur attrayantes et intuitives.',
    'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    35,
    'Débutant',
    349.99,
    (SELECT id FROM categories WHERE name = 'Design'),
    (SELECT id FROM themes WHERE name = 'UI/UX Design')
  ),
  (
    'SEO et Marketing de Contenu',
    'Optimisez votre site web pour les moteurs de recherche et augmentez votre visibilité.',
    'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
    30,
    'Intermédiaire',
    279.99,
    (SELECT id FROM categories WHERE name = 'Marketing Digital'),
    (SELECT id FROM themes WHERE name = 'SEO')
  )
ON CONFLICT DO NOTHING;