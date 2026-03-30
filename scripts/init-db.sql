-- VibeFlow Database Schema
-- Complete schema for users, projects, screens, logic flows, and related data

-- Users table (for AuthJS)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  slug VARCHAR(255) UNIQUE NOT NULL,
  thumbnail_url VARCHAR(255),
  status VARCHAR(50) DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_projects_slug ON projects(slug);

-- Screens table (artboards)
CREATE TABLE IF NOT EXISTS screens (
  id SERIAL PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  width INTEGER DEFAULT 1024,
  height INTEGER DEFAULT 768,
  background_color VARCHAR(50) DEFAULT '#ffffff',
  elements JSONB,
  route VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_screens_project_id ON screens(project_id);

-- Elements table (SVG elements)
CREATE TABLE IF NOT EXISTS elements (
  id SERIAL PRIMARY KEY,
  screen_id INTEGER NOT NULL REFERENCES screens(id) ON DELETE CASCADE,
  element_type VARCHAR(100) NOT NULL,
  name VARCHAR(255),
  x FLOAT DEFAULT 0,
  y FLOAT DEFAULT 0,
  width FLOAT DEFAULT 100,
  height FLOAT DEFAULT 100,
  properties JSONB,
  content TEXT,
  z_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_elements_screen_id ON elements(screen_id);

-- Logic Flows table (workflow nodes and edges)
CREATE TABLE IF NOT EXISTS logic_flows (
  id SERIAL PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  nodes JSONB NOT NULL,
  edges JSONB NOT NULL,
  variables JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_logic_flows_project_id ON logic_flows(project_id);

-- Logic Nodes table
CREATE TABLE IF NOT EXISTS logic_nodes (
  id SERIAL PRIMARY KEY,
  flow_id INTEGER NOT NULL REFERENCES logic_flows(id) ON DELETE CASCADE,
  node_type VARCHAR(100) NOT NULL,
  name VARCHAR(255),
  config JSONB,
  position JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_logic_nodes_flow_id ON logic_nodes(flow_id);

-- Logic Edges table (connections between nodes)
CREATE TABLE IF NOT EXISTS logic_edges (
  id SERIAL PRIMARY KEY,
  flow_id INTEGER NOT NULL REFERENCES logic_flows(id) ON DELETE CASCADE,
  source_node_id INTEGER NOT NULL REFERENCES logic_nodes(id) ON DELETE CASCADE,
  target_node_id INTEGER NOT NULL REFERENCES logic_nodes(id) ON DELETE CASCADE,
  condition VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_logic_edges_flow_id ON logic_edges(flow_id);
CREATE INDEX idx_logic_edges_source ON logic_edges(source_node_id);
CREATE INDEX idx_logic_edges_target ON logic_edges(target_node_id);

-- Project Configuration table
CREATE TABLE IF NOT EXISTS project_configs (
  id SERIAL PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  config_key VARCHAR(255) NOT NULL,
  config_value JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_project_configs_project_id ON project_configs(project_id);

-- Generated Code Versions table (for code export history)
CREATE TABLE IF NOT EXISTS code_versions (
  id SERIAL PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  code_output TEXT NOT NULL,
  export_format VARCHAR(50) DEFAULT 'nextjs',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_code_versions_project_id ON code_versions(project_id);

-- Collaborators table (for future team features)
CREATE TABLE IF NOT EXISTS collaborators (
  id SERIAL PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(50) DEFAULT 'editor',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(project_id, user_id)
);

CREATE INDEX idx_collaborators_project_id ON collaborators(project_id);
CREATE INDEX idx_collaborators_user_id ON collaborators(user_id);

-- Activity Log table (for audit trail)
CREATE TABLE IF NOT EXISTS activity_logs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  project_id INTEGER REFERENCES projects(id) ON DELETE SET NULL,
  action VARCHAR(255) NOT NULL,
  details JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_activity_logs_user_id ON activity_logs(user_id);
CREATE INDEX idx_activity_logs_project_id ON activity_logs(project_id);
