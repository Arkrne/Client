/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";
import { 
  Phone, Mail, MapPin, Heart, BookOpen, Flame, 
  Users, Search, Calendar, ChevronRight, Info, 
  Flower2, Building, ArrowRight
} from "lucide-react";
import ScrollExpandMedia from "@/components/blocks/scroll-expansion-hero";
import { LampContainer } from "@/components/ui/lamp";
import { GradientBackground } from "@/components/ui/gradient-backgrounds";
import * as motion from "framer-motion/client";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Home() {
  return (
    <GradientBackground className="min-h-screen flex flex-col font-sans">
      <main className="flex-1 flex flex-col w-full z-10">
      {/* Urgent Banner */}
      <div className="bg-blue-900 text-white py-2 px-4 relative z-[101]">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 text-sm sm:text-base font-medium">
          <span>In Immediate Need? We are available 24/7.</span>
          <a href="tel:+639123456789" className="flex items-center gap-2 bg-white text-blue-900 px-3 py-1 rounded-full font-bold hover:bg-blue-50 transition-colors">
            <Phone size={16} />
            +63 912 345 6789
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 left-0 right-0 z-[100] bg-white/95 backdrop-blur-md border-b border-blue-100 shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-blue-500">
              <Image 
                src="/client1.jpg" 
                alt="Musni Urian Logo" 
                fill 
                className="object-cover"
              />
            </div>
            <span className="font-semibold text-blue-900 text-lg hidden sm:block">
              Musni Urian
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-blue-900">
            <Link href="#obituaries" className="hover:text-blue-600 transition-colors">Obituaries</Link>
            <Link href="#services" className="hover:text-blue-600 transition-colors">Services</Link>
            <Link href="#about" className="hover:text-blue-600 transition-colors">About Us</Link>
            <Link href="#resources" className="hover:text-blue-600 transition-colors">Resources</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link 
              href="https://www.facebook.com/share/18h48UD7N1/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 transition-colors p-2"
              aria-label="Facebook Page"
            >
              <FacebookIcon className="w-5 h-5" />
            </Link>
            <Link 
              href="#contact" 
              className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div>
        <ScrollExpandMedia
          mediaType="video"
          mediaSrc="https://me7aitdbxq.ufs.sh/f/2wsMIGDMQRdYuZ5R8ahEEZ4aQK56LizRdfBSqeDMsmUIrJN1"
          bgImageSrc="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1920&auto=format&fit=crop"
          title="Musni Urian Funeral Services"
          scrollToExpand="Scroll to explore"
        >
          <div className="max-w-4xl mx-auto text-center mt-12 md:mt-24 bg-white/90 backdrop-blur-lg p-8 md:p-12 rounded-3xl shadow-xl border border-white/50">
            <h2 className="text-3xl md:text-5xl font-serif text-blue-950 mb-6">
              Compassionate Care in Times of Need
            </h2>
            <p className="text-lg md:text-xl text-blue-900 leading-relaxed mb-8">
              Providing dignified, personalized, and comforting funeral services to honor the life and legacy of those you cherish.
            </p>
            
            {/* Quick Links */}
            <div className="grid sm:grid-cols-3 gap-4 mt-8">
              <Link href="#obituaries" className="flex flex-col items-center justify-center p-4 bg-blue-50 rounded-2xl hover:bg-blue-100 transition-colors border border-blue-100 group">
                <Search className="text-blue-600 mb-2 group-hover:scale-110 transition-transform" size={28} />
                <span className="font-semibold text-blue-950">Recent Obituaries</span>
              </Link>
              <Link href="#services" className="flex flex-col items-center justify-center p-4 bg-blue-50 rounded-2xl hover:bg-blue-100 transition-colors border border-blue-100 group">
                <Heart className="text-blue-600 mb-2 group-hover:scale-110 transition-transform" size={28} />
                <span className="font-semibold text-blue-950">Our Services</span>
              </Link>
              <Link href="#contact" className="flex flex-col items-center justify-center p-4 bg-blue-50 rounded-2xl hover:bg-blue-100 transition-colors border border-blue-100 group">
                <Phone className="text-blue-600 mb-2 group-hover:scale-110 transition-transform" size={28} />
                <span className="font-semibold text-blue-950">Contact Us</span>
              </Link>
            </div>
          </div>
        </ScrollExpandMedia>
      </div>

      {/* Lamp Message Section */}
      <section className="relative -mt-20">
        <LampContainer bgImageSrc="https://images.unsplash.com/photo-1444491741275-3747c53c99b4?q=80&w=1920&auto=format&fit=crop">
          <motion.h1
            initial={{ opacity: 0.5, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeInOut",
            }}
            className="mt-8 bg-gradient-to-br from-blue-100 to-white py-4 bg-clip-text text-center text-4xl font-serif tracking-tight text-transparent md:text-6xl"
          >
            Honoring Lives <br /> Comforting Families
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-6 text-center text-blue-100 max-w-2xl text-lg md:text-xl leading-relaxed"
          >
            We stand by your side with unwavering support, ensuring every detail is handled with the utmost respect and care. Our mission is to guide you through the journey of grief with dignity and compassion.
          </motion.p>
        </LampContainer>
      </section>

      {/* Obituaries and Tributes */}
      <section id="obituaries" className="py-24 relative">
        <img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1920&auto=format&fit=crop" alt="Background" className="absolute inset-0 w-full h-full object-cover z-0" />
        <div className="absolute inset-0 bg-blue-50/90 backdrop-blur-sm z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"
          >
            <div className="max-w-2xl">
              <h2 className="text-4xl font-serif text-blue-950 mb-4">Obituaries & Tributes</h2>
              <p className="text-lg text-slate-600">
                Honor and remember those who have passed. Leave a message of condolence, share a memory, or send flowers to the family.
              </p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search obituaries..." 
                  className="w-full pl-10 pr-4 py-3 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Eleanor Grace Smith", dates: "March 12, 1945 - April 20, 2026", photo: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=200&auto=format&fit=crop" },
              { name: "Robert James Miller", dates: "June 5, 1938 - April 18, 2026", photo: "https://images.unsplash.com/photo-1544717302-de2939b7ef71?q=80&w=200&auto=format&fit=crop" },
              { name: "Maria Rosa Hernandez", dates: "August 22, 1952 - April 15, 2026", photo: "https://images.unsplash.com/photo-1554721299-e0b8ac76cd7d?q=80&w=200&auto=format&fit=crop" }
            ].map((item, i) => (
              <motion.div 
                key={item.name} 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true, margin: "-50px" }}
                className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col h-full"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full flex-shrink-0 overflow-hidden border-2 border-blue-100">
                    <img src={item.photo} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-950 text-lg">{item.name}</h3>
                    <p className="text-sm text-slate-500">{item.dates}</p>
                  </div>
                </div>
                <p className="text-slate-600 mb-6 flex-grow text-sm line-clamp-3">
                  {item.name.split(' ')[0]} passed away peacefully surrounded by family. A beloved community member who will be deeply missed by all who knew them.
                </p>
                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                  <button className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1">
                    <BookOpen size={14} /> Read Obituary
                  </button>
                  <span className="text-slate-300">|</span>
                  <button className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1">
                    <Flower2 size={14} /> Send Flowers
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            transition={{ delay: 0.6 }} 
            className="mt-8 text-center"
          >
            <button className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-900 transition-colors bg-white px-6 py-3 rounded-full shadow-sm border border-blue-100 hover:shadow-md">
              View All Obituaries <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 relative">
        <img src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1920&auto=format&fit=crop" alt="Background" className="absolute inset-0 w-full h-full object-cover z-0" />
        <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl font-serif text-blue-950 mb-6">Our Services</h2>
            <p className="text-lg text-slate-600">
              Comprehensive and deeply personal care tailored to your family&apos;s traditions, beliefs, and specific wishes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Traditional Funerals */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="group rounded-3xl overflow-hidden bg-white/95 backdrop-blur-sm border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1616035174092-28c04ec4794e?q=80&w=600&auto=format&fit=crop" 
                  alt="Traditional Funerals" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent"></div>
                <Heart className="absolute bottom-4 left-4 text-white drop-shadow-md" size={28} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-950 mb-3">Traditional Funerals</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Complete funeral services including viewing, formal ceremony, transportation, and graveside committal, honoring cultural and religious traditions.
                </p>
                <Link href="#" className="text-blue-600 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <ChevronRight size={16} />
                </Link>
              </div>
            </motion.div>

            {/* Cremation Options */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className="group rounded-3xl overflow-hidden bg-white/95 backdrop-blur-sm border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1528629297340-d1d466945dc5?q=80&w=600&auto=format&fit=crop" 
                  alt="Cremation Services" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent"></div>
                <Flame className="absolute bottom-4 left-4 text-white drop-shadow-md" size={28} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-950 mb-3">Cremation Options</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Dignified options ranging from direct cremation to cremation with a full traditional memorial service and family viewing.
                </p>
                <Link href="#" className="text-blue-600 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <ChevronRight size={16} />
                </Link>
              </div>
            </motion.div>

            {/* Pre-Planning */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true, margin: "-50px" }}
              className="group rounded-3xl overflow-hidden bg-white/95 backdrop-blur-sm border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop" 
                  alt="Pre-Planning" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent"></div>
                <Calendar className="absolute bottom-4 left-4 text-white drop-shadow-md" size={28} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-950 mb-3">Pre-Planning</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Relieve your family of emotional and financial burdens by organizing your arrangements in advance with our expert counselors.
                </p>
                <Link href="#" className="text-blue-600 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <ChevronRight size={16} />
                </Link>
              </div>
            </motion.div>

            {/* Personalization */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true, margin: "-50px" }}
              className="group rounded-3xl overflow-hidden bg-white/95 backdrop-blur-sm border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1518599904199-0ca897819ddb?q=80&w=600&auto=format&fit=crop" 
                  alt="Personalization" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent"></div>
                <Users className="absolute bottom-4 left-4 text-white drop-shadow-md" size={28} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-950 mb-3">Personalization</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Make the service truly unique with custom options like dove releases, tribute videos, tailored music, and specific cultural touches.
                </p>
                <Link href="#" className="text-blue-600 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <ChevronRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Us & Our Facility */}
      <section id="about" className="py-24 relative">
        <img src="https://images.unsplash.com/photo-1542152864-16a1b2413fc4?q=80&w=1920&auto=format&fit=crop" alt="Background" className="absolute inset-0 w-full h-full object-cover z-0" />
        <div className="absolute inset-0 bg-slate-50/95 backdrop-blur-sm z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl font-serif text-blue-950 mb-6">About Us & Our Facility</h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-4">
                  For generations, Musni Urian Funeral Services has been a pillar of comfort and professionalism in our community. We treat every family that walks through our doors as an extension of our own.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Our state-of-the-art facility was designed with peace and comfort in mind. From our spacious, serene chapels to our welcoming reception areas, every detail is crafted to provide a tranquil environment during difficult times.
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                <div className="flex gap-4">
                  <div className="bg-blue-100 p-3 rounded-2xl h-fit text-blue-600">
                    <Building size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-950 mb-1">Facility Tour</h4>
                    <p className="text-sm text-slate-600 mb-2">Explore our calming chapels and spaces.</p>
                    <button className="text-blue-600 text-sm font-semibold hover:underline">View Gallery</button>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-blue-100 p-3 rounded-2xl h-fit text-blue-600">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-950 mb-1">Meet the Staff</h4>
                    <p className="text-sm text-slate-600 mb-2">Get to know our dedicated directors.</p>
                    <button className="text-blue-600 text-sm font-semibold hover:underline">Our Team</button>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1000&auto=format&fit=crop" 
                alt="Funeral Home Facility" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Resources & Guidance */}
      <section id="resources" className="py-24 relative border-t border-slate-100">
        <img src="https://images.unsplash.com/photo-1433838552652-f9a46b332c40?q=80&w=1920&auto=format&fit=crop" alt="Background" className="absolute inset-0 w-full h-full object-cover z-0" />
        <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-0"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-4xl font-serif text-blue-950 mb-6">Resources & Guidance</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-16">
              You don&apos;t have to navigate this journey alone. We provide free resources and guidance to help you through the practical and emotional steps following a loss.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto text-left">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="p-8 rounded-3xl bg-blue-50/50 border border-blue-100 hover:bg-blue-50 transition-colors"
            >
              <Info className="text-blue-600 mb-6" size={32} />
              <h3 className="text-xl font-bold text-blue-950 mb-3">When a Death Occurs</h3>
              <p className="text-slate-600 mb-6">A clear, step-by-step guide on what to do immediately after a loss, helping you navigate the first 24 hours.</p>
              <Link href="#" className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">Read Guide <ArrowRight size={16} /></Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className="p-8 rounded-3xl bg-blue-50/50 border border-blue-100 hover:bg-blue-50 transition-colors"
            >
              <Heart className="text-blue-600 mb-6" size={32} />
              <h3 className="text-xl font-bold text-blue-950 mb-3">Grief Support</h3>
              <p className="text-slate-600 mb-6">Access our library of grief resources, support group schedules, and recommendations for local counseling.</p>
              <Link href="#" className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">Find Support <ArrowRight size={16} /></Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true, margin: "-50px" }}
              className="p-8 rounded-3xl bg-blue-50/50 border border-blue-100 hover:bg-blue-50 transition-colors"
            >
              <BookOpen className="text-blue-600 mb-6" size={32} />
              <h3 className="text-xl font-bold text-blue-950 mb-3">Legal & Administrative</h3>
              <p className="text-slate-600 mb-6">Basic guidance on obtaining death certificates, handling estate matters, and notifying relevant organizations.</p>
              <Link href="#" className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">Learn More <ArrowRight size={16} /></Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer id="contact" className="bg-blue-950 text-blue-100 py-16">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-blue-400">
                <Image 
                  src="/client1.jpg" 
                  alt="Musni Urian Logo" 
                  fill 
                  className="object-cover"
                />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white">Musni Urian</h3>
            </div>
            <p className="text-blue-200/80 leading-relaxed mb-6">
              Providing compassionate, dignified, and professional funeral services to families in their time of greatest need.
            </p>
            <Link 
              href="https://www.facebook.com/share/18h48UD7N1/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-300 hover:text-white transition-colors"
            >
              <FacebookIcon className="w-6 h-6" />
              <span>Follow us on Facebook</span>
            </Link>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Contact Us 24/7</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="text-blue-400 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-white">+63 912 345 6789</p>
                  <p className="text-sm text-blue-200/60">Available 24 Hours a Day</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-blue-400 mt-1" size={20} />
                <p>info@musniurianfuneral.com</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-blue-400 mt-1" size={20} />
                <p>123 Peaceful Ave, Memorial City, 1000</p>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="#obituaries" className="hover:text-white transition-colors">Recent Obituaries</Link></li>
              <li><Link href="#services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link href="#about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#resources" className="hover:text-white transition-colors">Resources & Support</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Pre-Planning Guide</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-blue-900/50 text-center text-sm text-blue-200/50">
          <p>&copy; {new Date().getFullYear()} Musni Urian Funeral Services. All rights reserved.</p>
        </div>
      </footer>
      </main>
    </GradientBackground>
  );
}
