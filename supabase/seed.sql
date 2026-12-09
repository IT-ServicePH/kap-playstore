-- KAP Playstore seed data
-- Run AFTER schema.sql in Supabase SQL Editor

insert into public.apps (name, developer, category, section, rating, icon_url, store_url, description, published) values
-- FEATURED / Previously installed
('KAP Messenger', 'KAP Labs', 'apps', 'featured', 4.8, '', 'https://play.google.com/store', 'Fast, lightweight messaging for friends and family.', true),
('Photo Snap Editor', 'KAP Labs', 'apps', 'featured', 4.6, '', 'https://play.google.com/store', 'Edit photos, filters, stickers and collages in seconds.', true),
('Music Flow', 'KAP Labs', 'apps', 'featured', 4.7, '', 'https://play.google.com/store', 'Stream OPM, pop and chill playlists offline.', true),
('File Vault', 'KAP Labs', 'apps', 'featured', 4.5, '', 'https://play.google.com/store', 'Lock photos, files and private notes securely.', true),
('Daily Weather PH', 'KAP Labs', 'apps', 'featured', 4.4, '', 'https://play.google.com/store', 'Accurate weather, typhoon alerts and 7-day forecast for PH.', true),

-- SUGGESTED
('Island Runner', 'Pixel Bay Studios', 'games', 'suggested', 4.7, '', 'https://play.google.com/store', 'Endless runner across Cebu beaches, jeepneys and lechon stalls.', true),
('Word Puzzle Tagalog', 'Salita Games', 'games', 'suggested', 4.6, '', 'https://play.google.com/store', 'Daily Tagalog word puzzles, from easy to expert.', true),
('Basketball Stars 3x3', 'Court Kings', 'games', 'suggested', 4.5, '', 'https://play.google.com/store', 'Fast 3x3 street basketball with local courts and teams.', true),
('Farm Tycoon: Bohol', 'Green Pixel', 'games', 'suggested', 4.8, '', 'https://play.google.com/store', 'Grow mangoes, rice and cacao. Build your dream farm in Bohol.', true),
('Chess Master PH', 'Mind Games Co.', 'games', 'suggested', 4.4, '', 'https://play.google.com/store', 'Play chess offline, solve puzzles, climb the leaderboard.', true),

('Cinema Nights', 'KAP Entertainment', 'movies', 'suggested', 4.6, '', 'https://play.google.com/store', 'Watch trending movies, trailers and local indie films.', true),
('K-Drama Hub', 'Seoul Stream', 'movies', 'suggested', 4.7, '', 'https://play.google.com/store', 'New K-dramas weekly with Tagalog subtitles.', true),
('Anime World', 'Otaku Lab', 'movies', 'suggested', 4.8, '', 'https://play.google.com/store', 'Top anime series, movies and simulcasts in HD.', true),

('Read: Pinoy Komiks', 'Komiks PH', 'books', 'suggested', 4.7, '', 'https://play.google.com/store', 'Classic and new Pinoy komiks, free to read daily.', true),
('Learn Bisaya', 'Linggo Books', 'books', 'suggested', 4.5, '', 'https://play.google.com/store', 'Learn Cebuano words, phrases and stories for beginners.', true),
('Bedtime Stories', 'Storybook Co.', 'books', 'suggested', 4.9, '', 'https://play.google.com/store', 'Gentle bedtime stories for kids, narrated in English & Tagalog.', true),

-- TOP CHARTS
('TikTok Clone Demo', 'KAP Labs', 'apps', 'top', 4.3, '', 'https://play.google.com/store', 'Short videos, trends and creators to follow.', true),
('Shopee Style Shop', 'Market PH', 'apps', 'top', 4.6, '', 'https://play.google.com/store', 'Shop fashion, gadgets and home finds with daily deals.', true),
('Grab Ride Lite', 'Ride PH', 'apps', 'top', 4.5, '', 'https://play.google.com/store', 'Book rides, food and delivery in one lite app.', true),
('Mobile Legends Style MOBA', 'Battle Arena', 'games', 'top', 4.7, '', 'https://play.google.com/store', '5v5 MOBA battles, rank up with your squad.', true),
('Candy Crush Style Saga', 'Sweet Games', 'games', 'top', 4.6, '', 'https://play.google.com/store', 'Match-3 puzzle saga with 1000+ sweet levels.', true),
('Netflix Style Stream', 'Stream Co.', 'movies', 'top', 4.8, '', 'https://play.google.com/store', 'Movies, series and documentaries in 4K.', true),
('Wattpad Style Stories', 'Story Hub', 'books', 'top', 4.7, '', 'https://play.google.com/store', 'Read millions of stories from Pinoy writers.', true),
('Bible App - Tagalog', 'Faith Books', 'books', 'top', 4.9, '', 'https://play.google.com/store', 'Read the Bible in Tagalog and English, offline.', true)
on conflict do nothing;
