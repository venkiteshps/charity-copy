import React from 'react'
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      {/* Hero section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#021a0d] to-black"></div>

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-green-500/20 blur-[180px] rounded-full animate-pulse"></div>

        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-green-400/10 blur-[160px] rounded-full animate-pulse"></div>

        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Give Hope <br />
            <span className="text-green-400">Save Lives</span>
          </h1>

          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed mb-10">
            Your small contribution can create a big impact. Help people in
            need and become the reason for someone’s smile today.
          </p>

          {/*Button */}
          <Link to={'/listing'}>
            <button className="px-12 py-5 bg-green-500 hover:bg-green-600 transition-all duration-300 rounded-full text-xl font-semibold shadow-[0_0_40px_rgba(34,197,94,0.5)] hover:scale-105">
              Donate Now
            </button>
          </Link>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-7 h-12 border-2 border-green-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-green-400 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/*Section 1 */}
      <section
        className="relative h-[90vh] bg-fixed bg-center bg-cover flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1974&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 text-center px-6">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Together We Can <span className="text-green-400">Change</span>
            <br />
            The World
          </h2>

          <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
            Millions of people still struggle for food, shelter, and education.
            Your support helps provide essential resources and hope.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-28 px-6 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-green-500/10 blur-[150px] rounded-full"></div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-5">
              Why Donate Through <span className="text-green-400">Us?</span>
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto">
              We ensure transparency, impact, and direct support to people who
              truly need help.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white/5 border border-green-500/10 rounded-3xl p-8 backdrop-blur-xl hover:-translate-y-3 transition duration-500 hover:border-green-500/30">
              <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center text-3xl mb-6">
                ❤️
              </div>

              <h3 className="text-2xl font-bold mb-4">Trusted Donations</h3>

              <p className="text-gray-400 leading-relaxed">
                Every donation is securely processed and reaches verified
                charities and individuals.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white/5 border border-green-500/10 rounded-3xl p-8 backdrop-blur-xl hover:-translate-y-3 transition duration-500 hover:border-green-500/30">
              <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center text-3xl mb-6">
                🌍
              </div>

              <h3 className="text-2xl font-bold mb-4">Global Impact</h3>

              <p className="text-gray-400 leading-relaxed">
                Help people from different parts of the world by supporting
                health, food, and education campaigns.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white/5 border border-green-500/10 rounded-3xl p-8 backdrop-blur-xl hover:-translate-y-3 transition duration-500 hover:border-green-500/30">
              <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center text-3xl mb-6">
                🤝
              </div>

              <h3 className="text-2xl font-bold mb-4">Community Support</h3>

              <p className="text-gray-400 leading-relaxed">
                Join thousands of donors who believe in kindness and social
                responsibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/*Section 2 */}
      <section
        className="relative h-[80vh] bg-fixed bg-center bg-cover flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1518398046578-8cca57782e17?q=80&w=1974&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/75"></div>

        <div className="relative z-10 text-center px-6">
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-8">
            Your Kindness Can <br />
            <span className="text-green-400">Inspire Hope</span>
          </h2>

          <Link to={'/listing'}>
            <button className="px-10 py-4 rounded-full bg-green-500 hover:bg-green-600 transition text-lg font-semibold shadow-[0_0_35px_rgba(34,197,94,0.5)]">
              Start Donating
            </button>
          </Link >
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="relative py-28 bg-[#050505] overflow-hidden">

        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-green-500/10 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-green-400/10 blur-[120px] rounded-full"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Our <span className="text-green-400">Gallery</span>
            </h2>

            <p className="max-w-2xl mx-auto text-gray-400 text-lg">
              Moments of kindness, support, and hope created through donations.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Image 1 */}
            <div className="group relative overflow-hidden rounded-3xl h-[350px]">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1974&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              <div className="absolute bottom-6 left-6">
                <h3 className="text-white text-2xl font-bold">
                  Helping Hands
                </h3>
              </div>
            </div>

            {/* Image 2 */}
            <div className="group relative overflow-hidden rounded-3xl h-[350px]">
              <img
                src="https://images.unsplash.com/photo-1518398046578-8cca57782e17?q=80&w=1974&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              <div className="absolute bottom-6 left-6">
                <h3 className="text-white text-2xl font-bold">
                  Food Support
                </h3>
              </div>
            </div>

            {/* Image 3 */}
            <div className="group relative overflow-hidden rounded-3xl h-[350px]">
              <img
                src="https://images.unsplash.com/photo-1524069290683-0457abfe42c3?q=80&w=1932&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              <div className="absolute bottom-6 left-6">
                <h3 className="text-white text-2xl font-bold">
                  Education
                </h3>
              </div>
            </div>

            {/* Image 4 */}
            <div className="group relative overflow-hidden rounded-3xl h-[350px]">
              <img
                src="https://images.unsplash.com/photo-1524069290683-0457abfe42c3?q=80&w=1932&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              <div className="absolute bottom-6 left-6">
                <h3 className="text-white text-2xl font-bold">
                  Better Future
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}


export default Home
