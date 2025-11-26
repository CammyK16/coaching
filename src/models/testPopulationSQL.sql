-- Test data population for users, sightings and discussions (SQLite)
PRAGMA foreign_keys = ON;
BEGIN TRANSACTION;

-- 1) Create 100 test users
WITH RECURSIVE cnt(i) AS (
  SELECT 1
  UNION ALL
  SELECT i+1 FROM cnt WHERE i < 100
)
INSERT INTO users (uid, email, name, password, profile_picture, created_at, facebook, instagram, x)
SELECT
  lower(hex(randomblob(8))) AS uid,
  printf('user%03d@example.com', i) AS email,
  printf('Test User %03d', i) AS name,
  'password' || printf('%03d', i) AS password,
  printf('https://pics.example.com/avatar%03d.png', i) AS profile_picture,
  datetime('now', '-' || (i % 365) || ' days', '-' || (abs(random()) % 1440) || ' minutes') AS created_at,
  printf('fb_user_%03d', i) AS facebook,
  printf('insta_%03d', i) AS instagram,
  printf('@user%03d', i) AS x
FROM cnt;

-- 2) Create 300 test sightings
WITH RECURSIVE s(n) AS (
  SELECT 1
  UNION ALL
  SELECT n+1 FROM s WHERE n < 300
)
INSERT INTO sightings (shape, country, state, city, date, time, duration, description, image, likes, dislikes)
SELECT
  CASE (n % 9)
    WHEN 0 THEN 'circle' WHEN 1 THEN 'triangle' WHEN 2 THEN 'disk' WHEN 3 THEN 'oval'
    WHEN 4 THEN 'light' WHEN 5 THEN 'fireball' WHEN 6 THEN 'sphere' WHEN 7 THEN 'cigar' ELSE 'unknown' END AS shape,
  CASE (n % 6)
    WHEN 0 THEN 'USA' WHEN 1 THEN 'Canada' WHEN 2 THEN 'UK' WHEN 3 THEN 'Mexico' WHEN 4 THEN 'Australia' ELSE 'Germany' END AS country,
  printf('State%02d', n % 50) AS state,
  printf('City%03d', n % 500) AS city,
  date('now', '-' || (n % 2000) || ' days') AS date,
  time('now', '+' || (n % 1440) || ' minutes') AS time,
  printf('%d minutes', 1 + (abs(random()) % 240)) AS duration,
  printf('Automated test sighting #%d generated for testing.', n) AS description,
  printf('https://pics.example.com/sighting%04d.jpg', n) AS image,
  abs(random()) % 1000 AS likes,
  abs(random()) % 200 AS dislikes
FROM s;

-- 3) Create 1500 test discussions/comments (randomly assigned to existing users & sightings)
WITH RECURSIVE d(k) AS (
  SELECT 1
  UNION ALL
  SELECT k+1 FROM d WHERE k < 1500
)
INSERT INTO discussions (uid, sighting_id, created_at, text)
SELECT
  (SELECT uid FROM users ORDER BY random() LIMIT 1) AS uid,
  (SELECT sighting_id FROM sightings ORDER BY random() LIMIT 1) AS sightingID,
  datetime('now', '-' || (k % 365) || ' days', '-' || (abs(random()) % 1440) || ' minutes') AS created_at,
  printf('Auto-generated comment #%d', k) AS text
FROM d;

COMMIT;