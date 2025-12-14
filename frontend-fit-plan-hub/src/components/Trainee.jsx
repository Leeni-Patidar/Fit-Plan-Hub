

import { useState } from "react"
import { UserPlus, UserMinus, Star, Users } from "lucide-react"

export default function Trainee() {

  // 🔐 Auth check
  const isLoggedIn = !!localStorage.getItem("token")
  const userRole = localStorage.getItem("role") // expected: "user"

  // Mock trainer data
  const [trainers, setTrainers] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      specialty: "Strength Training & HIIT",
      followers: 150,
      rating: 4.9,
      isFollowing: false,
      bio: "Certified personal trainer specializing in strength building and high-intensity workouts",
      image:"../assests/trainer_image/trainer2.jpg"
    },
    {
      id: 2,
      name: "Mike Chen",
      specialty: "Yoga & Flexibility",
      followers: 830,
      rating: 4.8,
      image: "../assests/trainer_image/trainer1.jpg",
      isFollowing: false,
      bio: "Yoga instructor focused on mindfulness and flexibility for overall wellness",
    },
    {
      id: 3,
      name: "Jone Rodriguez",
      specialty: "Weight Loss & Cardio",
      followers: 152,
      rating: 5.0,
      image: "../assests/trainer_image/trainer3.jpg",
      isFollowing: true,
      bio: "Weight loss expert helping clients achieve sustainable fitness transformations",
    },
  ])

  const handleFollowToggle = (trainerId) => {
    setTrainers((prev) =>
      prev.map((trainer) =>
        trainer.id === trainerId
          ? {
              ...trainer,
              isFollowing: !trainer.isFollowing,
              followers: trainer.isFollowing
                ? trainer.followers - 1
                : trainer.followers + 1,
            }
          : trainer
      )
    )
  }

  return (
    <div className="min-h-screen" style={{
      background: 'linear-gradient(135deg, #2C2B30 0%, #4F4F51 50%, #D6D6D6 100%)'
    }}>
      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Meet Our Trainers</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Connect with certified fitness professionals who will guide you through your transformation journey
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer) => (
            <div
              key={trainer.id}
              className="bg-gray-900 rounded-lg overflow-hidden hover:scale-105 transition-all"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 bg-black/70 px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="text-yellow-500 fill-yellow-500" size={16} />
                  <span className="text-sm font-bold text-white">{trainer.rating}</span>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{trainer.name}</h3>
                <p className="text-blue-500 font-semibold mb-3">
                  {trainer.specialty}
                </p>
                <p className="text-gray-400 text-sm mb-4">{trainer.bio}</p>

                <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{trainer.followers.toLocaleString()} followers</span>
                  </div>
                  <span>{trainer.experience}</span>
                </div>

                {/* 🔐 Follow Button (ONLY for logged-in users) */}
                {isLoggedIn && userRole === "user" && (
                  <button
                    onClick={() => handleFollowToggle(trainer.id)}
                    className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all Rs{
                      trainer.isFollowing
                        ? "bg-gray-800 hover:bg-gray-700"
                        : "bg-blue-500 hover:bg-blue-600"
                    }`}
                  >
                    {trainer.isFollowing ? (
                      <>
                        <UserMinus size={20} />
                        Unfollow
                      </>
                    ) : (
                      <>
                        <UserPlus size={20} />
                        Follow
                      </>
                    )}
                  </button>
                )}

                {/* 🔒 Message for non-logged users */}
                {!isLoggedIn && (
                  <p className="text-center text-sm text-gray-500 mt-4">
                    Login as a user to follow trainers
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
