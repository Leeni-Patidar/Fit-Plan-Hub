

export default function AboutUs() {
  return (
    <div className="min-h-screen" style={{
      background: 'linear-gradient(135deg, #2C2B30 0%, #4F4F51 50%, #D6D6D6 100%)'
    }}>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 text-black-800">About Fit Plan Hub</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Your ultimate platform connecting fitness enthusiasts with certified trainers to achieve amazing results
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="bg-gray-900 p-8 rounded-lg">
            <h2 className="text-3xl font-bold mb-4 text-blue-500 ">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
             Fit Plan Hub exists to democratize fitness by connecting people with certified trainers through a simple, inclusive digital platform. We believe expert guidance should not be limited by location or cost. Our mission is to empower every individual to achieve lasting health through personalized plans, trusted professionals, and a supportive fitness community
            </p>
          </div>
          <div className="bg-gray-900 p-8 rounded-lg">
            <h2 className="text-3xl font-bold mb-4 text-blue-500">Our Vision</h2>
            <p className="text-gray-300 leading-relaxed">
             Our vision is to become a global fitness ecosystem where technology and expertise unite to transform healthy living. Fit Plan Hub aims to inspire a world where everyone stays active with confidence, guided by trusted trainers and smart tools. We envision a future where fitness is sustainable, personalized, and seamlessly integrated into everyday life.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-500 mb-2">500+</div>
            <div className="text-black-400">Certified Trainers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-500 mb-2">10K+</div>
            <div className="text-black-400">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-500 mb-2">1000+</div>
            <div className="text-black-400">Fitness Plans</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-500 mb-2">50K+</div>
            <div className="text-black-400">Transformations</div>
          </div>
        </div>

        
      </div>
    </div>
  )
}
