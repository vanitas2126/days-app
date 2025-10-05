import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const Home = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const features = [
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Instant calculations with optimized performance'
    },
    {
      icon: '🎨',
      title: 'Beautiful Design',
      description: 'UI glassmorphism modern dengan animasi halus'
    },
    {
      icon: '🌙',
      title: 'Dark Mode',
      description: 'Beralih antara tema terang dan gelap dengan mudah'
    },
    {
      icon: '📱',
      title: 'Responsive',
      description: 'Bekerja dengan baik di seluruh device'
    }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Hero Section */}
      <div className="hero min-h-screen relative">
        <div className="hero-content text-center max-w-6xl mx-auto px-4">
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Main Title */}
            <div className="mb-8">
              <h1 className="text-6xl md:text-8xl font-bold mb-4">
                <span className="gradient-text-green-blue">Calculator</span>
                <br />
                <span className="text-4xl md:text-6xl text-white/80">Daud</span>
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
            </div>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              ASISTEN APLIKASI UNTUK KESEHARIAN KALIAN.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link 
                to="/calculator" 
                className="btn btn-primary btn-lg glass-hover interactive pulse-glow"
              >
                <span className="mr-2">🚀</span>
                Start Calculating
              </Link>
              <Link
                to="/todo"
                className="btn btn-primary btn-lg glass-hover interactive pulse-glow"
              >
                <span className="mr-2">🚀</span>
                Todo App
              </Link>
            </div>

            {/* Floating Calculator Preview */}
            <div className="relative mb-16">
              <div 
                className="card-modern w-80 mx-auto float"
                style={{
                  transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
                }}
              >
                <div className="card-body">
                  <div className="mockup-window border bg-base-300">
                    <div className="px-4 py-16 bg-base-200 text-center">
                      <div className="text-4xl font-mono mb-4">123 + 456</div>
                      <div className="text-2xl text-primary">= 579</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text-green-blue mb-4">
              Kenapa harus memilih calculator kita?
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Temukan fitur-fitur yang membuat kalkulator kami menonjol dari yang lain
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`card-modern p-6 text-center interactive ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
                <p className="text-white/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="card-modern p-8 interactive">
              <div className="text-4xl font-bold gradient-text-green-blue mb-2">99.9%</div>
              <div className="text-white/80">Accuracy Rate</div>
            </div>
            <div className="card-modern p-8 interactive">
              <div className="text-4xl font-bold gradient-text-green-blue mb-2">{'<'}1ms</div>
              <div className="text-white/80">Response Time</div>
            </div>
            <div className="card-modern p-8 interactive">
              <div className="text-4xl font-bold gradient-text-green-blue mb-2">∞</div>
              <div className="text-white/80">Possibilities</div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="card-modern p-12">
            <h2 className="text-4xl font-bold gradient-text-green-blue mb-6">
              Bersiap untuk Progress lebih bagus?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Bergabunglah dengan ribuan pengguna yang telah menemukan kekuatan perhitungan modern
            </p>
            <Link 
              to="/calculator" 
              className="btn btn-primary btn-lg glass-hover interactive pulse-glow"
            >
              <span className="mr-2">⚡</span>
              Mulai Sekarang
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Background Elements */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        {/* Mouse follower */}
        <div
          className="mouse-follower"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            position: 'absolute'
          }}
        ></div>

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => {
          // To avoid React hydration mismatch, generate random values once per render
          const left = Math.random() * 100
          const top = Math.random() * 100
          const animationDelay = Math.random() * 3
          const animationDuration = 2 + Math.random() * 3
          return (
            <div
              key={i}
              className="floating-particle"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                animationDelay: `${animationDelay}s`,
                animationDuration: `${animationDuration}s`,
                position: 'absolute'
              }}
            ></div>
          )
        })}
      </div>
    </div>
  )
}

export default Home
