/**
 * Mood Analysis Algorithm
 * Uses Spotify audio features to map tracks to mood categories
 * Statistical approach based on valence, energy, and tempo
 */

// Mood thresholds based on statistical analysis
export const MOOD_THRESHOLDS = {
  happy: { valence: 0.6, energy: 0.5 },
  energetic: { energy: 0.7, tempo: 120 },
  calm: { energy: 0.4, valence: 0.3 },
  melancholic: { valence: 0.3, energy: 0.5 },
  party: { danceability: 0.65, energy: 0.6 }
};

// Drink-style mappings for playlist themes
export const DRINK_THEMES = {
  espresso: {
    name: "Espresso Shot",
    icon: "☕",
    criteria: (f) => f.energy > 0.7 && f.tempo > 130,
    description: "High energy, fast tempo - your morning boost"
  },
  mojito: {
    name: "Mojito Vibes",
    icon: "🍃",
    criteria: (f) => f.valence > 0.6 && f.energy > 0.5,
    description: "Happy, uplifting tunes with tropical energy"
  },
  redwine: {
    name: "Red Wine",
    icon: "🍷",
    criteria: (f) => f.energy < 0.5 && f.acousticness > 0.3,
    description: "Mellow, introspective tracks for winding down"
  },
  champagne: {
    name: "Champagne Dreams",
    icon: "🥂",
    criteria: (f) => f.danceability > 0.65 && f.valence > 0.5,
    description: "Sophisticated, danceable hits for celebration"
  },
  whiskey: {
    name: "Whiskey Neat",
    icon: "🥃",
    criteria: (f) => f.valence < 0.4 && f.acousticness > 0.4,
    description: "Deep, reflective tracks with emotional depth"
  },
  smoothie: {
    name: "Berry Smoothie",
    icon: "🍓",
    criteria: (f) => f.valence > 0.5 && f.energy < 0.6 && f.tempo < 120,
    description: "Sweet, gentle melodies for relaxation"
  }
};

/**
 * Calculate mood profile from audio features
 * @param {Array} tracks - Array of track objects with audio_features
 * @returns {Object} Mood profile with percentages
 */
export function calculateMoodProfile(tracks) {
  if (!tracks || tracks.length === 0) return {};

  const moodScores = {
    happy: 0,
    energetic: 0,
    calm: 0,
    melancholic: 0,
    party: 0
  };

  tracks.forEach(track => {
    const features = track.audio_features;
    if (!features) return;

    // Happy: high valence + moderate energy
    if (features.valence > MOOD_THRESHOLDS.happy.valence && 
        features.energy > MOOD_THRESHOLDS.happy.energy) {
      moodScores.happy++;
    }

    // Energetic: high energy + fast tempo
    if (features.energy > MOOD_THRESHOLDS.energetic.energy && 
        features.tempo > MOOD_THRESHOLDS.energetic.tempo) {
      moodScores.energetic++;
    }

    // Calm: low energy + low valence
    if (features.energy < MOOD_THRESHOLDS.calm.energy) {
      moodScores.calm++;
    }

    // Melancholic: low valence + moderate energy
    if (features.valence < MOOD_THRESHOLDS.melancholic.valence) {
      moodScores.melancholic++;
    }

    // Party: high danceability + high energy
    if (features.danceability > MOOD_THRESHOLDS.party.danceability && 
        features.energy > MOOD_THRESHOLDS.party.energy) {
      moodScores.party++;
    }
  });

  // Convert to percentages
  const total = tracks.length;
  const profile = {};
  Object.keys(moodScores).forEach(mood => {
    profile[mood] = parseFloat((moodScores[mood] / total).toFixed(2));
  });

  return profile;
}

/**
 * Generate playlists based on drink themes
 * @param {Array} tracks - All available tracks
 * @returns {Array} Array of themed playlists
 */
export function generateDrinkPlaylists(tracks) {
  const playlists = [];

  Object.entries(DRINK_THEMES).forEach(([key, theme]) => {
    const matchingTracks = tracks.filter(track => {
      const features = track.audio_features;
      return features && theme.criteria(features);
    });

    if (matchingTracks.length > 0) {
      // Calculate average stats
      const stats = calculatePlaylistStats(matchingTracks);

      playlists.push({
        id: key,
        name: `${theme.name} ${theme.icon}`,
        description: theme.description,
        tracks: matchingTracks.slice(0, 15), // Limit to 15 tracks
        stats: stats,
        color: getGradientForTheme(key)
      });
    }
  });

  return playlists;
}

/**
 * Calculate statistics for a playlist
 * @param {Array} tracks - Playlist tracks
 * @returns {Object} Statistics
 */
function calculatePlaylistStats(tracks) {
  const features = tracks.map(t => t.audio_features);
  
  const sum = (arr, key) => arr.reduce((acc, f) => acc + (f[key] || 0), 0);
  const avg = (arr, key) => sum(arr, key) / arr.length;

  return {
    avgEnergy: parseFloat(avg(features, 'energy').toFixed(2)),
    avgValence: parseFloat(avg(features, 'valence').toFixed(2)),
    avgTempo: Math.round(avg(features, 'tempo')),
    avgDanceability: parseFloat(avg(features, 'danceability').toFixed(2))
  };
}

/**
 * Get Tailwind gradient classes for theme
 * @param {string} theme - Theme key
 * @returns {string} Tailwind gradient classes
 */
function getGradientForTheme(theme) {
  const gradients = {
    espresso: "from-amber-600 to-yellow-500",
    mojito: "from-green-500 to-emerald-400",
    redwine: "from-rose-700 to-red-900",
    champagne: "from-yellow-300 to-amber-200",
    whiskey: "from-orange-800 to-amber-900",
    smoothie: "from-pink-400 to-purple-400"
  };
  return gradients[theme] || "from-blue-500 to-purple-500";
}

/**
 * Analyze single track mood
 * @param {Object} audioFeatures - Spotify audio features
 * @returns {string} Dominant mood
 */
export function analyzeSingleTrackMood(audioFeatures) {
  const { valence, energy, tempo, danceability } = audioFeatures;

  if (energy > 0.7 && tempo > 130) return "energetic";
  if (valence > 0.6 && energy > 0.5) return "happy";
  if (danceability > 0.65) return "party";
  if (energy < 0.4) return "calm";
  if (valence < 0.3) return "melancholic";

  return "neutral";
}

/**
 * Get mood color
 * @param {string} mood - Mood name
 * @returns {string} Hex color
 */
export function getMoodColor(mood) {
  const colors = {
    happy: "#FFD700",
    energetic: "#FF6B6B",
    calm: "#4ECDC4",
    melancholic: "#95A5A6",
    party: "#E74C3C",
    neutral: "#3498DB"
  };
  return colors[mood] || colors.neutral;
}

