/*
  # Add Formation Filter Fields

  ## Overview
  This migration adds additional fields to the formations table to support advanced filtering:
  - Formation status (en cours, prévue)
  - Formation type (Continue, A la carte)
  - Scheduled date for upcoming formations

  ## Changes to Tables

  ### formations table
  - Add `status` column (text) - Status of the formation (en cours, prévue)
  - Add `type` column (text) - Type of formation (Continue, A la carte)
  - Add `scheduled_date` column (date) - Scheduled date for upcoming formations

  ## Notes
  - Uses conditional ALTER TABLE to prevent errors if columns already exist
  - Updates existing formations with default values
  - No data loss, only additions
*/

-- Add status column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'formations' AND column_name = 'status'
  ) THEN
    ALTER TABLE formations ADD COLUMN status text DEFAULT 'en cours';
  END IF;
END $$;

-- Add type column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'formations' AND column_name = 'type'
  ) THEN
    ALTER TABLE formations ADD COLUMN type text DEFAULT 'Continue';
  END IF;
END $$;

-- Add scheduled_date column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'formations' AND column_name = 'scheduled_date'
  ) THEN
    ALTER TABLE formations ADD COLUMN scheduled_date date;
  END IF;
END $$;

-- Update existing formations with sample data
UPDATE formations
SET 
  status = CASE 
    WHEN title LIKE '%Débutants%' THEN 'en cours'
    WHEN title LIKE '%Avancé%' THEN 'prévue'
    ELSE 'en cours'
  END,
  type = CASE 
    WHEN title LIKE '%Node%' THEN 'A la carte'
    ELSE 'Continue'
  END,
  scheduled_date = CASE 
    WHEN title LIKE '%Avancé%' THEN CURRENT_DATE + INTERVAL '15 days'
    WHEN title LIKE '%SEO%' THEN CURRENT_DATE + INTERVAL '30 days'
    ELSE NULL
  END
WHERE status IS NULL OR type IS NULL;
