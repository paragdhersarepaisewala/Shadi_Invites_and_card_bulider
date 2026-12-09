-- Shadi Cards Online Portal — Hardened MySQL Schema (Hostinger & Laragon UTF-8mb4 Compatible)
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS `shadicards` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `shadicards`;

CREATE TABLE IF NOT EXISTS `cards` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(120) NOT NULL,
  `client_pin` VARCHAR(64) NOT NULL DEFAULT '',
  `pin_hash` VARCHAR(255) DEFAULT NULL,
  `religion` VARCHAR(32) NOT NULL DEFAULT 'hindu',
  `card_template` VARCHAR(64) NOT NULL DEFAULT 'hindu-royal',
  `couple_title` VARCHAR(160) NOT NULL,
  `groom_name` VARCHAR(80) NOT NULL,
  `bride_name` VARCHAR(80) NOT NULL,
  `wedding_date` VARCHAR(80) NOT NULL,
  `primary_venue` VARCHAR(180) NOT NULL,
  `config_json` LONGTEXT NOT NULL,
  `video_url` VARCHAR(255) DEFAULT NULL,
  `music_url` VARCHAR(255) DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_cards_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `rsvps` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `card_id` INT UNSIGNED NOT NULL,
  `guest_name` VARCHAR(120) NOT NULL,
  `phone` VARCHAR(40) DEFAULT NULL,
  `side` ENUM('groom', 'bride', 'both') NOT NULL DEFAULT 'both',
  `attending` ENUM('yes', 'no', 'maybe') NOT NULL DEFAULT 'yes',
  `guest_count` TINYINT UNSIGNED NOT NULL DEFAULT 1,
  `attending_functions` TEXT DEFAULT NULL,
  `message` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_rsvps_card` (`card_id`),
  CONSTRAINT `fk_rsvps_card` FOREIGN KEY (`card_id`) REFERENCES `cards` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `login_attempts` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `card_id` INT UNSIGNED NOT NULL,
  `ip_hash` CHAR(64) NOT NULL,
  `attempted_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `succeeded` TINYINT(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_attempts_lookup` (`card_id`, `ip_hash`, `attempted_at`),
  CONSTRAINT `fk_attempts_card` FOREIGN KEY (`card_id`) REFERENCES `cards` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
