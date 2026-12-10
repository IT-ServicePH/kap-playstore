export function slugify(value = '') {
  return String(value).toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const PRESENTATIONS = {
  'kap-messenger': {
    icon: '💬', accent: 'mint', tagline: 'Simple conversations, made for everyday connections.',
    features: ['Private one-to-one and group conversations', 'Share photos, files and voice messages', 'Organize chats with pinned conversations'],
    previewHeading: 'Your conversations', previewItems: ['Mika Santos · See you later!', 'Family Group · 3 new messages', 'KAP Team · Photo shared'],
  },
  'photo-snap-editor': {
    icon: '📸', accent: 'rose', tagline: 'A creative photo studio for quick edits and polished memories.',
    features: ['Adjust brightness, contrast and color', 'Apply filters and creative effects', 'Build collages with photos and stickers'],
    previewHeading: 'Edit your photo', previewItems: ['Adjustments · Light & color', 'Filters · Portrait / Vintage', 'Layout · Collage maker'],
  },
  'music-flow': {
    icon: '🎵', accent: 'violet', tagline: 'Your music space for playlists, favorites and listening sessions.',
    features: ['Create playlists for every mood', 'Save favorite tracks and albums', 'Browse OPM, pop and chill collections'],
    previewHeading: 'Now playing', previewItems: ['OPM Essentials · Playlist', 'Chill Tambay · 24 tracks', 'Your Favorites · Saved music'],
  },
  'file-vault': {
    icon: '🔐', accent: 'slate', tagline: 'Keep important files organized in one private place.',
    features: ['Organize documents, photos and notes', 'Protect private folders with a lock', 'Find saved files with quick search'],
    previewHeading: 'My secure folders', previewItems: ['Documents · 12 files', 'Private Photos · 8 files', 'Personal Notes · 4 notes'],
  },
  'daily-weather-ph': {
    icon: '🌤️', accent: 'sky', tagline: 'A clear daily weather overview designed around Philippine conditions.',
    features: ['Check current local weather conditions', 'Review a 7-day forecast', 'Keep an eye on weather advisories and alerts'],
    previewHeading: 'Weather today', previewItems: ['Cebu City · Partly cloudy', 'Today · 29° / 25°', '7-day outlook · View forecast'],
  },
  'island-runner': {
    icon: '🏝️', accent: 'orange', tagline: 'A colorful endless-runner adventure through island-inspired worlds.',
    features: ['Dodge obstacles and collect coins', 'Unlock characters and island locations', 'Beat your personal high score'],
    previewHeading: 'Island adventure', previewItems: ['Beach Run · Best score 2,450', 'Jeepney Dash · New route', 'Daily Challenge · Ready to play'],
  },
  'word-puzzle-tagalog': {
    icon: '🔤', accent: 'amber', tagline: 'Sharpen your vocabulary with bite-sized Filipino word challenges.',
    features: ['Solve daily Tagalog word puzzles', 'Choose relaxed or challenging difficulty', 'Track streaks and puzzle progress'],
    previewHeading: 'Daily salita', previewItems: ['Araw-araw na puzzle · 5 letters', 'Practice · Easy / Expert', 'Your streak · Keep it going'],
  },
  'basketball-stars-3x3': {
    icon: '🏀', accent: 'orange', tagline: 'Quick street-court basketball challenges built around 3-on-3 play.',
    features: ['Play fast 3-on-3 matchups', 'Choose teams and local court settings', 'Improve your player stats and records'],
    previewHeading: '3×3 court', previewItems: ['Quick Match · Find a game', 'Street Court · Select arena', 'Player Stats · View record'],
  },
  'farm-tycoon-bohol': {
    icon: '🌱', accent: 'green', tagline: 'Build a thriving island farm one harvest at a time.',
    features: ['Plant and harvest seasonal crops', 'Expand your farm and improve facilities', 'Complete orders and grow your farm economy'],
    previewHeading: 'Your island farm', previewItems: ['Mango Grove · Ready to harvest', 'Rice Field · Growing', 'Farm Market · 3 orders waiting'],
  },
  'chess-master-ph': {
    icon: '♟️', accent: 'slate', tagline: 'Practice, solve and play chess at your own pace.',
    features: ['Play offline against a computer opponent', 'Solve tactical chess puzzles', 'Review your match history and progress'],
    previewHeading: 'Choose your next move', previewItems: ['Quick Game · Start a match', 'Daily Puzzle · New challenge', 'Practice · Improve your skills'],
  },
  'cinema-nights': {
    icon: '🎬', accent: 'rose', tagline: 'A movie discovery hub for film fans and weekend watchlists.',
    features: ['Explore movie collections and genres', 'Save titles to a personal watchlist', 'Browse trailers and film details'],
    previewHeading: 'Tonight on your list', previewItems: ['Featured Films · Browse picks', 'Coming Soon · See trailers', 'My Watchlist · Saved titles'],
  },
  'k-drama-hub': {
    icon: '🎭', accent: 'pink', tagline: 'Keep your favorite Korean drama discoveries together.',
    features: ['Browse dramas by genre and popularity', 'Save series to your watchlist', 'Track episodes and viewing progress'],
    previewHeading: 'Drama discovery', previewItems: ['Trending Now · New releases', 'Romance · Browse collection', 'Continue Watching · Your list'],
  },
  'anime-world': {
    icon: '🌸', accent: 'violet', tagline: 'A home for anime discovery, series lists and episode tracking.',
    features: ['Explore anime by genre and season', 'Keep a personal watchlist', 'Track watched and upcoming episodes'],
    previewHeading: 'Explore anime', previewItems: ['Popular Series · Browse titles', 'Season Picks · New arrivals', 'My Anime List · Your progress'],
  },
  'read-pinoy-komiks': {
    icon: '📚', accent: 'amber', tagline: 'Discover Filipino komiks and keep your reading list organized.',
    features: ['Browse komiks by collection and genre', 'Save stories to read later', 'Continue from your last reading session'],
    previewHeading: 'Komiks library', previewItems: ['Featured Stories · Read now', 'Pinoy Classics · Browse shelf', 'Reading List · Saved chapters'],
  },
  'learn-bisaya': {
    icon: '🗣️', accent: 'sky', tagline: 'Build everyday Cebuano vocabulary through short lessons.',
    features: ['Learn useful Bisaya words and phrases', 'Practice with topic-based lessons', 'Review vocabulary with quick quizzes'],
    previewHeading: 'Your Bisaya lesson', previewItems: ['Greetings · Maayong buntag', 'Everyday phrases · 12 words', 'Quick quiz · Test your learning'],
  },
  'bedtime-stories': {
    icon: '🌙', accent: 'violet', tagline: 'A cozy story collection for quiet moments and bedtime reading.',
    features: ['Browse age-friendly story collections', 'Save favorite bedtime stories', 'Choose short reads for nightly routines'],
    previewHeading: 'Tonight’s story shelf', previewItems: ['The Little Star · 5 min read', 'Kindness Tales · Story collection', 'Favorites · Saved stories'],
  },
  'tiktok-clone-demo': {
    icon: '▶️', accent: 'slate', tagline: 'A short-video social experience presented as a KAP demo app.',
    features: ['Browse a vertical short-video feed', 'Discover creator and topic profiles', 'Save videos to a personal favorites list'],
    previewHeading: 'Discover videos', previewItems: ['For You · Short clips', 'Following · Creator updates', 'Saved Videos · Your collection'],
  },
  'shopee-style-shop': {
    icon: '🛍️', accent: 'orange', tagline: 'A marketplace-style shopping catalog for everyday finds.',
    features: ['Browse products by shopping category', 'Save items to a wishlist', 'Review product details and deals'],
    previewHeading: 'Today’s finds', previewItems: ['Fashion · Browse collection', 'Gadgets · Popular picks', 'Wishlist · Saved products'],
  },
  'grab-ride-lite': {
    icon: '🚗', accent: 'green', tagline: 'A lightweight mobility and delivery booking concept.',
    features: ['Explore ride and delivery service options', 'Review trip details before booking', 'Keep track of recent activity'],
    previewHeading: 'Where to next?', previewItems: ['Book a Ride · Set destination', 'Food Delivery · Explore options', 'Recent Trips · View activity'],
  },
  'mobile-legends-style-moba': {
    icon: '⚔️', accent: 'violet', tagline: 'A team-based battle arena concept focused on strategy and coordination.',
    features: ['Explore hero roles and abilities', 'Review match modes and team strategy', 'Track player and match statistics'],
    previewHeading: 'Battle arena', previewItems: ['Quick Match · 5v5 mode', 'Hero Collection · Choose a role', 'Rank Overview · Player stats'],
  },
  'candy-crush-style-saga': {
    icon: '🍬', accent: 'pink', tagline: 'A bright match-three puzzle concept with progressive challenges.',
    features: ['Match colorful pieces to complete goals', 'Unlock new puzzle stages', 'Track stars and level progress'],
    previewHeading: 'Puzzle journey', previewItems: ['Continue Level · Stage 12', 'Daily Challenge · New board', 'Achievements · Your stars'],
  },
  'netflix-style-stream': {
    icon: '🍿', accent: 'slate', tagline: 'A streaming-style catalog for browsing films and series.',
    features: ['Explore movies and series by category', 'Save titles to a watchlist', 'Continue browsing from featured collections'],
    previewHeading: 'Discover something to watch', previewItems: ['Featured · Editor picks', 'Series · Browse all', 'My List · Saved titles'],
  },
  'wattpad-style-stories': {
    icon: '✍️', accent: 'rose', tagline: 'A reading and writing community concept for story lovers.',
    features: ['Discover stories by genre and topic', 'Save stories and reading progress', 'Explore writer and reader profiles'],
    previewHeading: 'Stories for you', previewItems: ['Romance · Popular stories', 'New Writers · Discover voices', 'Reading List · Continue reading'],
  },
  'bible-app-tagalog': {
    icon: '📖', accent: 'green', tagline: 'A simple scripture reading companion with Filipino-language focus.',
    features: ['Browse Bible books and chapters', 'Save favorite verses for later', 'Keep a daily reading routine'],
    previewHeading: 'Daily scripture', previewItems: ['Verse of the Day · Read now', 'Old Testament · Browse books', 'Saved Verses · Your collection'],
  },
};

export function getAppPresentation(app) {
  const config = PRESENTATIONS[slugify(app?.name)] || {};
  return {
    icon: config.icon || '📱',
    accent: config.accent || 'mint',
    tagline: config.tagline || app?.description || 'Explore app information, highlights and the latest release.',
    features: config.features || ['Explore the app overview and highlights', 'Check app information and availability', 'Use the release link to get the Android APK'],
    previewHeading: config.previewHeading || 'App overview',
    previewItems: config.previewItems || ['App highlights · Explore features', 'Getting started · View information', 'Latest release · Check availability'],
  };
}
