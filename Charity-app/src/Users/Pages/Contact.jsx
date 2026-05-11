import React from "react";
import {Mail,Phone,MapPin,Send,} from "lucide-react";

function Contact() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 relative overflow-hidden">
      
      <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-green-500/10 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-green-400/10 blur-[120px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-black mb-6">
            Contact <span className="text-green-400">Us</span>
          </h1>

          <p className="max-w-2xl mx-auto text-gray-400 text-lg">
            Have questions or want to support our mission?
            Reach out to us anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className="bg-white/5 border border-green-500/10 rounded-[35px] p-8 backdrop-blur-xl">
            
            <h2 className="text-3xl font-bold mb-10">
              Send a Message
            </h2>

            <div className="mb-6">
              <label className="block text-gray-300 mb-3">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full bg-white/5 border border-green-500/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 border-none outline-none focus:outline-none focus:ring-0 focus:border-green-500/40 transition"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-300 mb-3">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-green-500/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 border-none outline-none focus:outline-none focus:ring-0 focus:border-green-500/40 transition"
              />
            </div>

            <div className="mb-8">
              <label className="block text-gray-300 mb-3">
                Message
              </label>

              <textarea
                rows="6"
                placeholder="Write your message..."
                className="w-full bg-white/5 border border-green-500/10 rounded-2xl p-5 text-white placeholder-gray-500 border-none outline-none focus:outline-none focus:ring-0 focus:border-green-500/40 transition resize-none"
              ></textarea>
            </div>

            <button className="w-full py-4 rounded-2xl bg-green-500 hover:bg-green-600 transition duration-300 font-bold text-lg shadow-[0_0_30px_rgba(34,197,94,0.4)] flex items-center justify-center gap-3">
              
              <Send size={20} />

              Send Message
            </button>
          </div>

          <div className="space-y-8">
            
            <div className="bg-white/5 border border-green-500/10 rounded-[35px] p-8 backdrop-blur-xl">
              
              <h2 className="text-3xl font-bold mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                
                <div className="flex items-start gap-5">
                  <div className="bg-green-500/10 p-4 rounded-2xl">
                    <Mail
                      className="text-green-400"
                      size={22}
                    />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-1">
                      Email
                    </h3>

                    <p className="text-gray-400">
                      support@helpinhands.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="bg-green-500/10 p-4 rounded-2xl">
                    <Phone
                      className="text-green-400"
                      size={22}
                    />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-1">
                      Phone
                    </h3>

                    <p className="text-gray-400">
                      +91 98765 43210
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="bg-green-500/10 p-4 rounded-2xl">
                    <MapPin
                      className="text-green-400"
                      size={22}
                    />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-1">
                      Location
                    </h3>

                    <p className="text-gray-400">
                      Thrissur, Kerala, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-green-500/10 rounded-[35px] overflow-hidden backdrop-blur-xl">
              
              <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31375.11170699791!2d76.176036!3d10.527641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7ee3159d9e85f%3A0x65f1c2c299c1dc7!2sThrissur%2C%20Kerala!5e0!3m2!1sen!2sin!4v1715437742000!5m2!1sen!2sin"
                width="100%"
                height="350"
                allowFullScreen=""
                loading="lazy"
                className="grayscale contrast-125 brightness-75"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;