-- Kamal Yojana MySQL 8 Database Schema (with Application Assistance & Private Document Storage)
CREATE DATABASE IF NOT EXISTS kamal_yojana
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE kamal_yojana;

CREATE TABLE IF NOT EXISTS roles (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(15) NULL,
  state VARCHAR(80) DEFAULT 'Uttar Pradesh',
  district VARCHAR(100) NULL,
  block_or_tehsil VARCHAR(100) NULL,
  village_or_ward VARCHAR(120) NULL,
  pincode VARCHAR(10) NULL,
  gender VARCHAR(30) NULL,
  category_group VARCHAR(40) NULL,
  annual_family_income VARCHAR(60) NULL,
  occupation VARCHAR(80) NULL,
  profile_reuse_consent BOOLEAN NOT NULL DEFAULT FALSE,
  preferred_language VARCHAR(10) NOT NULL DEFAULT 'hi',
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_email (email)
);

CREATE TABLE IF NOT EXISTS user_roles (
  user_id BIGINT NOT NULL,
  role_id BIGINT NOT NULL,
  PRIMARY KEY (user_id, role_id),
  CONSTRAINT fk_user_roles_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_user_roles_role FOREIGN KEY (role_id) REFERENCES roles (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS categories (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(80) NOT NULL UNIQUE,
  name_en VARCHAR(120) NOT NULL,
  name_hi VARCHAR(160) NOT NULL,
  description_en VARCHAR(500) NULL,
  description_hi VARCHAR(500) NULL,
  display_order INT NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  INDEX idx_categories_slug (slug),
  INDEX idx_categories_active (active)
);

CREATE TABLE IF NOT EXISTS schemes (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name_en VARCHAR(200) NOT NULL,
  name_hi VARCHAR(250) NOT NULL,
  summary_en TEXT NOT NULL,
  summary_hi TEXT NOT NULL,
  benefits_en TEXT NULL,
  benefits_hi TEXT NULL,
  eligibility_en TEXT NOT NULL,
  eligibility_hi TEXT NOT NULL,
  application_process_en TEXT NULL,
  application_process_hi TEXT NULL,
  required_documents VARCHAR(1000) NOT NULL,
  state_scope VARCHAR(100) NOT NULL DEFAULT 'All India',
  age_group VARCHAR(80) NOT NULL DEFAULT 'All Ages',
  income_group VARCHAR(100) NOT NULL DEFAULT 'As per official norms',
  gender_eligibility VARCHAR(60) NOT NULL DEFAULT 'All',
  official_url VARCHAR(500) NOT NULL,
  official_domain VARCHAR(150) NOT NULL,
  source_authority VARCHAR(200) NOT NULL,
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  last_verified_at DATE NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  category_id BIGINT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_schemes_category FOREIGN KEY (category_id) REFERENCES categories (id),
  INDEX idx_schemes_slug (slug),
  INDEX idx_schemes_state (state_scope),
  INDEX idx_schemes_category (category_id),
  INDEX idx_schemes_active_verified (active, verified)
);

CREATE TABLE IF NOT EXISTS saved_schemes (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  scheme_id BIGINT NOT NULL,
  notes VARCHAR(500) NULL,
  saved_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_user_scheme (user_id, scheme_id),
  CONSTRAINT fk_saved_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_saved_scheme FOREIGN KEY (scheme_id) REFERENCES schemes (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS scheme_applications (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  scheme_id BIGINT NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'DRAFT',
  applicant_name VARCHAR(120) NOT NULL,
  guardian_name VARCHAR(120) NULL,
  date_of_birth VARCHAR(20) NULL,
  gender VARCHAR(30) NULL,
  mobile_number VARCHAR(15) NULL,
  category_group VARCHAR(40) NULL,
  state VARCHAR(80) NOT NULL DEFAULT 'Uttar Pradesh',
  district VARCHAR(100) NULL,
  block_or_tehsil VARCHAR(100) NULL,
  village_or_ward VARCHAR(120) NULL,
  pincode VARCHAR(10) NULL,
  annual_family_income VARCHAR(60) NULL,
  occupation VARCHAR(80) NULL,
  ration_card_holder BOOLEAN NOT NULL DEFAULT FALSE,
  eligibility_notes VARCHAR(500) NULL,
  reuse_profile_consent BOOLEAN NOT NULL DEFAULT FALSE,
  step_completed INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_app_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_app_scheme FOREIGN KEY (scheme_id) REFERENCES schemes (id) ON DELETE CASCADE,
  INDEX idx_app_user (user_id),
  INDEX idx_app_status (status)
);

CREATE TABLE IF NOT EXISTS user_documents (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  application_id BIGINT NULL,
  document_type VARCHAR(60) NOT NULL,
  original_filename VARCHAR(255) NOT NULL,
  stored_filename VARCHAR(255) NOT NULL,
  content_type VARCHAR(100) NOT NULL,
  file_size_bytes BIGINT NOT NULL,
  uploaded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_doc_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_doc_app FOREIGN KEY (application_id) REFERENCES scheme_applications (id) ON DELETE SET NULL,
  INDEX idx_doc_user (user_id)
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  actor_email VARCHAR(160) NOT NULL,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(80) NOT NULL,
  entity_id VARCHAR(80) NULL,
  details VARCHAR(500) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_audit_created (created_at)
);
