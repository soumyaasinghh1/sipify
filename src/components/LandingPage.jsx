import { motion } from 'framer-motion';
import { Music, Sparkles, TrendingUp, Palette, Github, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function LandingPage({ onNavigateToDemo, onNavigateToLogin }) {
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const features = [
    {
      icon: <Music className="w-10 h-10" />,
      title: "Spotify Integration",
      description: "Connect your Spotify account and analyze your listening history with OAuth 2.0 authentication",
      gradient: "from-green-400 to-emerald-600"
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: "Mood Analysis",
      description: "Advanced statistical mapping of audio features including valence, energy, and tempo",
      gradient: "from-purple-400 to-pink-600"
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: "Smart Playlists",
      description: "Generate themed playlists with drink-inspired names based on your mood profile",
      gradient: "from-blue-400 to-cyan-600"
    },
    {
      icon: <Palette className="w-10 h-10" />,
      title: "Visual Insights",
      description: "Beautiful charts and visualizations of your listening patterns and preferences",
      gradient: "from-orange-400 to-red-600"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 z-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-900/30 via-pink-900/30 to-orange-900/30 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-blue-900/30 via-cyan-900/30 to-green-900/30 blur-3xl"
        />
      </div>

      {/* Floating Orbs */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.sin(i) * 20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5
          }}
          className={`absolute w-${20 + i * 10} h-${20 + i * 10} rounded-full blur-xl`}
          style={{
            background: `radial-gradient(circle, ${['#a855f7', '#ec4899', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'][i]}, transparent)`,
            top: `${10 + i * 15}%`,
            left: `${5 + i * 15}%`,
          }}
        />
      ))}

      <div className="relative z-10">
        {/* Navigation */}
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="p-6 flex justify-between items-center backdrop-blur-sm bg-white/5 border-b border-white/10"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-4xl font-black"
          >
            <span className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Sipify
            </span>
          </motion.div>
          
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open('https://github.com/yourusername/sipify', '_blank')}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 rounded-full border border-gray-700 hover:border-gray-500 transition-all shadow-lg hover:shadow-gray-700/50"
          >
            <Github className="w-5 h-5" />
            <span className="font-semibold">GitHub</span>
          </motion.button>
        </motion.nav>

        {/* Hero Section */}
        <div className="container mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center max-w-5xl mx-auto"
          >
            {/* Animated Music Icon */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotateZ: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="inline-block mb-8"
            >
              <div className="text-8xl drop-shadow-2xl">🎵</div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-6xl md:text-8xl font-black mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
                Sipify
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
                Your Mood
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl md:text-3xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
            >
              Transform your <span className="text-green-400 font-semibold">Spotify</span> listening history into{' '}
              <span className="text-purple-400 font-semibold">personalized mood-based playlists</span> with{' '}
              <span className="text-pink-400 font-semibold">drink-inspired themes</span> ☕🍹🍷
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 40px rgba(16, 185, 129, 0.6)"
                }}
                whileTap={{ scale: 0.95 }}
                onClick={onNavigateToDemo}
                className="group relative px-10 py-5 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full font-bold text-xl shadow-2xl shadow-green-500/50 overflow-hidden"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 blur-xl"
                />
                <span className="relative flex items-center gap-2">
                  ✨ Try Demo Mode
                </span>
              </motion.button>

              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 40px rgba(139, 92, 246, 0.6)"
                }}
                whileTap={{ scale: 0.95 }}
                onClick={onNavigateToLogin}
                className="group relative px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-xl shadow-2xl shadow-purple-500/50 overflow-hidden border-2 border-purple-400/50"
              >
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 blur-xl opacity-50"
                />
                <span className="relative flex items-center gap-2">
                  🎵 Connect Spotify
                </span>
              </motion.button>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="mt-20 flex flex-col items-center gap-2 text-gray-500"
            >
              <span className="text-sm">Scroll to explore</span>
              <ChevronDown className="w-6 h-6" />
            </motion.div>
          </motion.div>
        </div>

        {/* Features Section */}
        <div className="container mx-auto px-6 py-32">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-center mb-20 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"
          >
            How It Works
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ 
                  scale: 1.05,
                  rotateZ: hoveredFeature === index ? 2 : 0
                }}
                onHoverStart={() => setHoveredFeature(index)}
                onHoverEnd={() => setHoveredFeature(null)}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-20 rounded-3xl blur-xl transition-all duration-500`} />
                
                <div className="relative p-8 bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-xl rounded-3xl border border-gray-700 group-hover:border-gray-500 transition-all duration-300 shadow-2xl">
                  <motion.div
                    animate={{
                      rotateY: hoveredFeature === index ? 360 : 0
                    }}
                    transition={{ duration: 0.6 }}
                    className={`inline-block p-4 bg-gradient-to-r ${feature.gradient} rounded-2xl mb-6 shadow-lg`}
                  >
                    {feature.icon}
                  </motion.div>
                  
                  <h3 className="text-3xl font-bold mb-4 text-white">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="container mx-auto px-6 py-20">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent"
          >
            Built With Modern Tech
          </motion.h3>
          
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {['React', 'Flask', 'Spotify API', 'OAuth 2.0', 'Framer Motion', 'TailwindCSS', 'Vercel', 'Render'].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)"
                }}
                className="px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 rounded-full border border-gray-700 text-sm font-semibold hover:border-blue-500 transition-all shadow-lg"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="relative border-t border-gray-800 bg-black/50 backdrop-blur-sm">
          <div className="container mx-auto px-6 py-12 text-center">
            <p className="text-gray-400 text-lg mb-2">
              Built with 💜 by <span className="text-white font-semibold">Your Name</span>
            </p>
            <p className="text-gray-600">
              Dec 2024 - March 2025 | Full-Stack Development Portfolio
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
