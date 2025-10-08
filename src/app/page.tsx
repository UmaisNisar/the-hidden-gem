"use client";

import { motion, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { toast } from "sonner";
import { ImageSkeleton } from "@/components/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ScheduleDialog } from "@/components/schedule-dialog";
import { SITE_TITLE } from "@/lib/constants";
import Footer from "@/components/ui/footer"

// Black, white, grey color scheme only

// Motion variants for consistent animations
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.8 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const buttonHover = {
  scale: 1.05,
  transition: { duration: 0.2 }
};

const buttonTap = {
  scale: 0.95,
  transition: { duration: 0.1 }
};

const cardHover = {
  scale: 1.02,
  y: -8,
  transition: { duration: 0.3 }
};

// Work portfolio data
const workItems = [
  {
    id: 1,
    title: "Basketball Highlights",
    description: "From slam dunks to game-winning shots, we capture every explosive moment in photos and cinematic video",
    image: "/gallery/basketball.jpg",
    type: "photo"
  },
  {
    id: 2,
    title: "Soccer Stories", 
    description: "Dramatic saves and victory celebrations come to life through our dynamic photo and video coverage",
    image: "/gallery/soccer_video.mp4",
    type: "video"
  },
  {
    id: 3,
    title: "Track & Field Excellence",
    description: "Split-second finishes and record-breaking moments preserved in stunning stills and slow motion",
    image: "/gallery/trackandfield.jpg",
    type: "photo"
  },
  {
    id: 4,
    title: "Tennis in Motion",
    description: "Perfect serves and intense rallies captured through both stop-motion photography and fluid video",
    image: "/gallery/tennis.jpg",
    type: "video"
  },
  {
    id: 5,
    title: "Swimming Dynamics",
    description: "Above and below the water, we document aquatic excellence in photos and flowing video sequences",
    image: "/gallery/swimming.jpg",
    type: "photo"
  }
];

// Work section component
function WorkSection({ 
  item, 
  index 
}: { 
  item: typeof workItems[0]; 
  index: number;
}) {
  const ref = useRef(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.7 });
  const [isMuted, setIsMuted] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Handle video playback based on visibility
  useEffect(() => {
    if (!videoRef.current) return;
    const video = videoRef.current;

    if (isInView) {
      // Try to play when in view
      video.muted = isMuted; // respect toggle
      video.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn("Autoplay failed:", err);
        setIsPlaying(false);
      });
    } else {
      // Always pause + mute when leaving
      video.pause();
      video.muted = true;
      setIsMuted(true);
      setIsPlaying(false);
    }
  }, [isInView, isMuted]);

  const toggleMute = () => {
    if (videoRef.current) {
      const newMutedState = !videoRef.current.muted;
      videoRef.current.muted = newMutedState;
      setIsMuted(newMutedState);
    }
  };

  return (
    <FullHeightSection id={`work-${item.id}`} className="relative">
      {/* Background */}
      <div className="absolute inset-0">
        {item.type === 'video' && item.image.endsWith('.mp4') ? (
          <>
            <video
              ref={videoRef}
              src={item.image}
              autoPlay
              muted={isMuted}   
              loop
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={() => setIsLoaded(true)}
            />

            <button
              onClick={toggleMute}
              className="absolute bottom-8 right-8 z-20 p-3 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
            >
              {isMuted ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 9.75L19.5 12l2.25-2.25M19.5 12l2.25 2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.5c-.88 0-1.7-.51-1.94-1.35A9.01 9.01 0 012.25 12c0-.83.11-1.63.32-2.4.24-.84 1.06-1.35 1.94-1.35h2.25z"/>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.5c-.88 0-1.7-.51-1.94-1.35A9.01 9.01 0 012.25 12c0-.83.11-1.63.32-2.4.24-.84 1.06-1.35 1.94-1.35h2.25z"/>
                </svg>
              )}
            </button>

          </>
        ) : (
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
            loading="lazy"
            sizes="100vw"
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
          />
        )}
        {/* Dark gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      </div>

      {/* Content */}
      <motion.div 
        className="relative z-10 text-center px-6 max-w-7xl mx-auto"
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
        whileHover={cardHover}
      >
        <motion.div variants={fadeInUp}>
          <h2 className="font-bold mb-8 leading-tight tracking-tight" style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)' }}>
            {item.title}
          </h2>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-tight">
            {item.description}
          </p>
        </motion.div>
      </motion.div>
    </FullHeightSection>
  );
}

// Full-height section component
function FullHeightSection({ 
  id, 
  children, 
  className = "" 
}: { 
  id: string; 
  children: React.ReactNode; 
  className?: string;
}) {
  return (
    <section 
      id={id}
      className={`h-screen w-full snap-start snap-always flex items-center justify-center relative ${className}`}
    >
      {children}
    </section>
  );
}

// Navigation component
function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-white tracking-wide">
          {SITE_TITLE}
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <motion.button 
            onClick={() => scrollToSection('hero')}
            className="text-gray-300 hover:text-white transition-colors tracking-wide"
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            Home
          </motion.button>
          <motion.button 
            onClick={() => scrollToSection('work')}
            className="text-gray-300 hover:text-white transition-colors tracking-wide"
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            Work
          </motion.button>
          <motion.button 
            onClick={() => scrollToSection('about')}
            className="text-gray-300 hover:text-white transition-colors tracking-wide"
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            About
          </motion.button>
          <motion.button 
            onClick={() => scrollToSection('contact')}
            className="text-gray-300 hover:text-white transition-colors tracking-wide"
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            Contact
          </motion.button>
          <motion.div
            whileHover={buttonHover}
            whileTap={buttonTap}
          >
            <ScheduleDialog text="Book" className="bg-white text-black hover:bg-gray-200 px-6 py-2 text-sm font-semibold tracking-wide rounded-full" />
          </motion.div>
        </div>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="md:hidden">
              Menu
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-black border-gray-800">
            <motion.div 
              className="flex flex-col space-y-6 mt-8"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.button 
                onClick={() => scrollToSection('hero')}
                className="text-xl text-gray-300 hover:text-white transition-colors text-left tracking-wide"
                variants={fadeInUp}
                whileHover={buttonHover}
                whileTap={buttonTap}
              >
                Home
              </motion.button>
              <motion.button 
                onClick={() => scrollToSection('work')}
                className="text-xl text-gray-300 hover:text-white transition-colors text-left tracking-wide"
                variants={fadeInUp}
                whileHover={buttonHover}
                whileTap={buttonTap}
              >
                Work
              </motion.button>
              <motion.button 
                onClick={() => scrollToSection('about')}
                className="text-xl text-gray-300 hover:text-white transition-colors text-left tracking-wide"
                variants={fadeInUp}
                whileHover={buttonHover}
                whileTap={buttonTap}
              >
                About
              </motion.button>
              <motion.button 
                onClick={() => scrollToSection('contact')}
                className="text-xl text-gray-300 hover:text-white transition-colors text-left tracking-wide"
                variants={fadeInUp}
                whileHover={buttonHover}
                whileTap={buttonTap}
              >
                Contact
              </motion.button>
              <motion.div
                variants={fadeInUp}
                whileHover={buttonHover}
                whileTap={buttonTap}
              >
                <ScheduleDialog 
                  text="Book" 
                  className="bg-white text-black hover:bg-gray-200 text-sm py-2 font-semibold tracking-wide rounded-full w-full" 
                />
              </motion.div>
            </motion.div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}

// Hero section
function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <FullHeightSection id="hero" className="relative bg-black">
      {/* Content */}
      <motion.div 
        className="relative z-10 text-center px-6 max-w-7xl mx-auto"
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp}>
          <h1 className="font-bold mb-8 leading-tight tracking-tight" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}>
            The Hidden Gem
            <br />
            <span className="text-gray-400">Sports Photography & Videography</span>
          </h1>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-tight">
            Frozen in motion. Played back in motion.
          </p>
        </motion.div>
        <motion.div 
          variants={fadeInUp}
          whileHover={buttonHover}
          whileTap={buttonTap}
        >
          <ScheduleDialog 
            text="Book Your Session" 
            className="bg-white/90 text-black hover:bg-white hover:scale-105 transform transition-all duration-200 text-base px-8 py-3.5 font-medium rounded-full tracking-wide"
          />
        </motion.div>
      </motion.div>
    </FullHeightSection>
  );
}

// About section
function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <FullHeightSection id="about" className="relative bg-black">
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Content */}
      <motion.div 
        className="relative z-10 text-center px-6 max-w-7xl mx-auto"
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
        whileHover={cardHover}
      >
        <motion.div variants={fadeInUp}>
          <h2 className="font-bold mb-12 leading-tight tracking-tight text-white"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)' }}>
            About The Hidden Gem
          </h2>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-tight">
            The Hidden Gem specializes in capturing the most intense moments in sports through both 
            photography and videography, revealing the raw power, determination, and artistry of 
            athletic performance from every angle.
          </p>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-4xl mx-auto leading-tight">
            From professional leagues to amateur competitions, we bring the same level of passion 
            and precision to every project. Whether it's a perfectly timed still or a cinematic 
            highlight reel, we ensure your athletic moments are preserved as the hidden gems they truly are.
          </p>
        </motion.div>
        <motion.div 
          variants={fadeInUp}
          whileHover={buttonHover}
          whileTap={buttonTap}
        >
          <ScheduleDialog 
            text="Let's Work Together" 
            className="bg-white text-black hover:bg-gray-200 text-lg px-8 py-4 font-semibold tracking-wide"
          />
        </motion.div>
      </motion.div>
    </FullHeightSection>
  );
}


// Contact section
function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to send message');

      setFormData({ name: '', email: '', message: '' });
      toast.success('Thank you for your message! We\'ll get back to you soon.');
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <FullHeightSection id="contact" className="relative bg-black">
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Content */}
      <motion.div 
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
        whileHover={cardHover}
      >
        <motion.div variants={fadeInUp}>
          <h2 className="font-bold mb-8 leading-tight tracking-tight text-white"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)' }}>
            Get In Touch
          </h2>
        </motion.div>
        <motion.div variants={fadeInUp}>
          <p className="text-xl md:text-2xl text-gray-300 mb-16 leading-tight">
            Ready to capture your next moment?
          </p>
        </motion.div>

        <motion.form 
          onSubmit={handleSubmit}
          className="space-y-8 text-left max-w-2xl mx-auto"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp}>
            <Label htmlFor="name" className="text-gray-200 text-lg font-medium tracking-wide">Name</Label>
            <Input 
              id="name" name="name" type="text" required
              value={formData.name} onChange={handleChange}
              className="bg-gray-900 border-gray-700 focus:border-white text-white placeholder-gray-500 mt-2"
              placeholder="Your name"
              disabled={isSubmitting}
            />
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Label htmlFor="email" className="text-gray-200 text-lg font-medium tracking-wide">Email</Label>
            <Input 
              id="email" name="email" type="email" required
              value={formData.email} onChange={handleChange}
              className="bg-gray-900 border-gray-700 focus:border-white text-white placeholder-gray-500 mt-2"
              placeholder="your@email.com"
              disabled={isSubmitting}
            />
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Label htmlFor="message" className="text-gray-200 text-lg font-medium tracking-wide">Message</Label>
            <Textarea 
              id="message" name="message" required rows={4}
              value={formData.message} onChange={handleChange}
              className="bg-gray-900 border-gray-700 focus:border-white text-white placeholder-gray-500 mt-2"
              placeholder="Tell me about your project..."
              disabled={isSubmitting}
            />
          </motion.div>
          <motion.div variants={fadeInUp} whileHover={!isSubmitting ? buttonHover : undefined} whileTap={!isSubmitting ? buttonTap : undefined}>
            <Button 
              type="submit"
              className="w-full bg-white text-black hover:bg-gray-200 text-lg py-4 font-semibold tracking-wide"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </Button>
          </motion.div>
        </motion.form>
      </motion.div>
    </FullHeightSection>
  );
}


// Main page component
export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-y-scroll overflow-x-hidden snap-y snap-mandatory">
      <Navigation />
      <Hero />
      <section id="work">
        {workItems.map((item, index) => (
          <WorkSection key={item.id} item={item} index={index} />
        ))}
      </section>
      <About />
      <Contact />
      <Footer />
    </div>
  );
}