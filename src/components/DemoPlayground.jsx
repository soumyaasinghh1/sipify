import { motion } from 'framer-motion';
import { ArrowLeft, User, Music, TrendingUp, BarChart3 } from 'lucide-react';
import { useState } from 'react';
import { mockUserData, mockTopTracks, mockPlaylists, mockMoodProfile, mockTopArtists } from '../utils/spotifyMock';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export default function DemoPlayground({ onNavigateBack }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);

  const moodData = Object.entries(mockMoodProfile).map(([mood, value]) => ({
    mood: mood.charAt(0).toUpperCase() + mood.slice(1),
    value: value * 100,
    fullMark: 100
  }));

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <User className="w-5 h-5" /> },
    { id: 'moods', label: 'Mood Profile', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'playlists', label: 'Playlists', icon: <Music className="w-5 h-5" /> },
    { id: 'stats', label: 'Statistics', icon: <BarChart3 className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-black/80 border-b border-gray-800"
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNavigateBack}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </motion.button>

          <div className="flex items-center gap-4">
            <img
              src={mockUserData.images[0].url}
              alt="Profile"
              className="w-10 h-10 rounded-full border-2 border-green-500"
            />
            <div className="text-right">
              <p className="font-semibold">{mockUserData.display_name}</p>
              <p className="text-sm text-gray-400">Demo Mode</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="container mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/50'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {tab.icon}
                {tab.label}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-6 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl font-bold mb-2">Welcome back, {mockUserData.display_name}! 👋</h2>
              <p className="text-gray-400 text-lg">Here's your musical taste at a glance</p>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl border border-green-700/50"
              >
                <div className="text-green-400 text-4xl mb-2">🎵</div>
                <p className="text-3xl font-bold">{mockTopTracks.length}</p>
                <p className="text-gray-400">Top Tracks Analyzed</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl border border-purple-700/50"
              >
                <div className="text-purple-400 text-4xl mb-2">🎨</div>
                <p className="text-3xl font-bold">{mockPlaylists.length}</p>
                <p className="text-gray-400">Playlists Generated</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl border border-blue-700/50"
              >
                <div className="text-blue-400 text-4xl mb-2">⭐</div>
                <p className="text-3xl font-bold">{mockTopArtists.length}</p>
                <p className="text-gray-400">Favorite Artists</p>
              </motion.div>
            </div>

            {/* Top Artists */}
            <div>
              <h3 className="text-2xl font-bold mb-4">Your Top Artists</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {mockTopArtists.map((artist, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="text-center"
                  >
                    <img
                      src={artist.image}
                      alt={artist.name}
                      className="w-full aspect-square rounded-2xl mb-3 shadow-lg"
                    />
                    <p className="font-semibold truncate">{artist.name}</p>
                    <p className="text-sm text-gray-400">{artist.playcount} plays</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Mood Profile Tab */}
        {activeTab === 'moods' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl font-bold mb-2">Your Mood Profile 🎭</h2>
              <p className="text-gray-400 text-lg">Statistical analysis of your listening patterns</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Radar Chart */}
              <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
                <h3 className="text-xl font-bold mb-4">Mood Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={moodData}>
                    <PolarGrid stroke="#374151" />
                    <PolarAngleAxis dataKey="mood" stroke="#9CA3AF" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#9CA3AF" />
                    <Radar name="Mood" dataKey="value" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Bar Chart */}
              <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
                <h3 className="text-xl font-bold mb-4">Mood Percentages</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={moodData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="mood" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                      labelStyle={{ color: '#F3F4F6' }}
                    />
                    <Bar dataKey="value" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Mood Breakdown */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Detailed Breakdown</h3>
              {Object.entries(mockMoodProfile).map(([mood, value]) => (
                <div key={mood} className="bg-gray-900/50 p-4 rounded-xl border border-gray-800">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold capitalize">{mood}</span>
                    <span className="text-green-400">{(value * 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${value * 100}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Playlists Tab */}
        {activeTab === 'playlists' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl font-bold mb-2">Your Mood Playlists 🍹</h2>
              <p className="text-gray-400 text-lg">Drink-inspired themed collections</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {mockPlaylists.map((playlist) => (
                <motion.div
                  key={playlist.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedPlaylist(playlist)}
                  className={`p-6 bg-gradient-to-br ${playlist.color} bg-opacity-10 rounded-2xl border-2 cursor-pointer transition-all ${
                    selectedPlaylist?.id === playlist.id ? 'border-white' : 'border-transparent'
                  }`}
                >
                  <h3 className="text-2xl font-bold mb-2">{playlist.name}</h3>
                  <p className="text-gray-300 mb-4">{playlist.description}</p>
                  
                  <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                    <div>
                      <p className="text-gray-400">Energy</p>
                      <p className="font-bold">{(playlist.stats.avgEnergy * 100).toFixed(0)}%</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Mood</p>
                      <p className="font-bold">{(playlist.stats.avgValence * 100).toFixed(0)}%</p>
                    </div>
                    <div>
                      <p className="text-gray-400">BPM</p>
                      <p className="font-bold">{playlist.stats.avgTempo}</p>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm">{playlist.tracks.length} tracks</p>
                </motion.div>
              ))}
            </div>

            {/* Selected Playlist Details */}
            {selectedPlaylist && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800"
              >
                <h3 className="text-2xl font-bold mb-4">Tracks in {selectedPlaylist.name}</h3>
                <div className="space-y-3">
                  {selectedPlaylist.tracks.slice(0, 5).map((track, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 bg-gray-800/50 rounded-xl">
                      <img src={track.album.images[0]?.url} alt="" className="w-14 h-14 rounded-lg" />
                      <div className="flex-1">
                        <p className="font-semibold">{track.name}</p>
                        <p className="text-sm text-gray-400">{track.artists[0].name}</p>
                      </div>
                      <p className="text-sm text-gray-500">{Math.floor(track.duration_ms / 60000)}:{((track.duration_ms % 60000) / 1000).toFixed(0).padStart(2, '0')}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl font-bold mb-2">Listening Statistics 📊</h2>
              <p className="text-gray-400 text-lg">Deep dive into your audio features</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {mockTopTracks.slice(0, 6).map((track, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 bg-gray-900/50 p-4 rounded-xl border border-gray-800"
                >
                  <img src={track.album.images[0]?.url} alt="" className="w-20 h-20 rounded-lg" />
                  <div className="flex-1">
                    <h4 className="font-bold mb-1">{track.name}</h4>
                    <p className="text-sm text-gray-400 mb-2">{track.artists[0].name}</p>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <p className="text-gray-500">Valence</p>
                        <p className="font-semibold text-green-400">{(track.audio_features.valence * 100).toFixed(0)}%</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Energy</p>
                        <p className="font-semibold text-purple-400">{(track.audio_features.energy * 100).toFixed(0)}%</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Tempo</p>
                        <p className="font-semibold text-blue-400">{track.audio_features.tempo.toFixed(0)}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
