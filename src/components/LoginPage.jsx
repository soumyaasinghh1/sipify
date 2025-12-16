import { motion } from 'framer-motion';
import { ArrowLeft, Music, Shield, Check } from 'lucide-react';

export default function LoginPage({ onNavigateBack }) {
  const features = [
    "Access your top tracks and artists",
    "Analyze your listening history",
    "Generate personalized playlists",
    "View detailed mood profiles",
    "Create and save custom playlists",
  ];

  const handleSpotifyLogin = () => {
    // In production, this would redirect to Spotify OAuth
    // For now, show an alert
    alert('🎵 Spotify OAuth Flow\n\nThis would redirect to:\nhttps://accounts.spotify.com/authorize\n\nFor the demo, click "Try Demo Mode" on the homepage!');
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 90, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-green-900/40 via-emerald-900/40 to-teal-900/40 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            rotate: [90, 0, 90],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-purple-900/40 via-pink-900/40 to-blue-900/40 blur-3xl"
        />
      </div>

      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05, x: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={onNavigateBack}
        className="absolute top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 bg-gray-900/80 backdrop-blur-sm rounded-full border border-gray-700 hover:border-gray-500 transition-all"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </motion.button>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-md w-full mx-4"
      >
        <div className="bg-gray-900/80 backdrop-blur-2xl rounded-3xl p-8 border border-gray-800 shadow-2xl">
          {/* Logo/Icon */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="flex justify-center mb-8"
          >
            <div className="p-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl shadow-lg shadow-green-500/50">
              <Music className="w-16 h-16" />
            </div>
          </motion.div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-center mb-3">
            Connect to <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">Spotify</span>
          </h1>
          <p className="text-gray-400 text-center mb-8">
            Sign in to unlock personalized mood-based playlists
          </p>

          {/* Features List */}
          <div className="space-y-3 mb-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center gap-3 text-gray-300"
              >
                <div className="p-1 bg-green-500/20 rounded-full">
                  <Check className="w-4 h-4 text-green-400" />
                </div>
                <span>{feature}</span>
              </motion.div>
            ))}
          </div>

          {/* Login Button */}
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 40px rgba(29, 185, 84, 0.6)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSpotifyLogin}
            className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full font-bold text-lg shadow-lg shadow-green-500/50 flex items-center justify-center gap-3 mb-4"
          >
            <Music className="w-6 h-6" />
            Continue with Spotify
          </motion.button>

          {/* Security Notice */}
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Shield className="w-4 h-4" />
            <span>Secured with OAuth 2.0</span>
          </div>

          {/* Demo Mode Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-center"
          >
            <p className="text-gray-500 mb-2">Don't want to connect?</p>
            <button
              onClick={onNavigateBack}
              className="text-purple-400 hover:text-purple-300 font-semibold underline"
            >
              Try Demo Mode Instead
            </button>
          </motion.div>
        </div>

        {/* Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 p-4 bg-blue-900/20 backdrop-blur-sm rounded-2xl border border-blue-800/50"
        >
          <p className="text-sm text-blue-300 text-center">
            💡 <strong>Note:</strong> This project is for portfolio demonstration. The Spotify integration uses OAuth 2.0 for secure authentication.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

