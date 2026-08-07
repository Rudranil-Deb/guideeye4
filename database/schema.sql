-- GuideEye Database Schema

CREATE TABLE IF NOT EXISTS locations (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    short_code VARCHAR(20) NOT NULL,
    category VARCHAR(50) NOT NULL,
    building_code VARCHAR(50) NOT NULL,
    x INTEGER NOT NULL,
    y INTEGER NOT NULL,
    floor_level INTEGER DEFAULT 1,
    is_accessible BOOLEAN DEFAULT TRUE,
    has_elevator BOOLEAN DEFAULT FALSE,
    has_ramp BOOLEAN DEFAULT TRUE,
    description TEXT,
    operating_hours VARCHAR(100),
    contact_number VARCHAR(50),
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pathway_nodes (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    x INTEGER NOT NULL,
    y INTEGER NOT NULL,
    is_accessible BOOLEAN DEFAULT TRUE,
    node_type VARCHAR(50) DEFAULT 'pathway'
);

CREATE TABLE IF NOT EXISTS pathway_edges (
    id VARCHAR(50) PRIMARY KEY,
    source_node_id VARCHAR(50) NOT NULL,
    target_node_id VARCHAR(50) NOT NULL,
    distance FLOAT NOT NULL,
    slope FLOAT DEFAULT 0,
    surface_type VARCHAR(50) DEFAULT 'paved',
    is_wheelchair_accessible BOOLEAN DEFAULT TRUE,
    allows_vehicles BOOLEAN DEFAULT FALSE,
    allows_bicycles BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (source_node_id) REFERENCES pathway_nodes(id),
    FOREIGN KEY (target_node_id) REFERENCES pathway_nodes(id)
);

CREATE TABLE IF NOT EXISTS emergency_contacts (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    building_location VARCHAR(150),
    x INTEGER NOT NULL,
    y INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS search_analytics (
    id VARCHAR(50) PRIMARY KEY,
    query TEXT NOT NULL,
    destination_name VARCHAR(150),
    travel_mode VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
