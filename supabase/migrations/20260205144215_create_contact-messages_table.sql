/*
  # Contact Messages Table

  1. New Tables
    - `contact_messages`
      - `id` (uuid, primary key) - Unique identifier for each message
      - `name` (text) - Name of the person contacting
      - `email` (text) - Email address of the person
      - `subject` (text) - Subject of the message
      - `message` (text) - The actual message content
      - `created_at` (timestamptz) - Timestamp when message was sent
      - `read` (boolean) - Whether the message has been read

  2. Security
    - Enable RLS on `contact_messages` table
    - Add policy to allow anyone to insert messages (public contact form)
    - Only authenticated admin users can read messages
*/

CREATE TABLE IF NOT EXISTS contact_messages (
                                                id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL,
    email text NOT NULL,
    subject text NOT NULL,
    message text NOT NULL,
    created_at timestamptz DEFAULT now(),
    read boolean DEFAULT false
    );

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Allow anyone to submit contact messages
CREATE POLICY "Anyone can submit contact messages"
  ON contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Only authenticated users can read messages (for admin panel later)
CREATE POLICY "Authenticated users can read messages"
  ON contact_messages
  FOR SELECT
                        TO authenticated
                        USING (true);