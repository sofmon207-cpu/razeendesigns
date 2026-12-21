import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
const toolIcons = [{
  name: 'Ps',
  fullName: 'Photoshop',
  color: '#31A8FF',
  position: 'top-[10%] right-[5%]'
}, {
  name: 'Ai',
  fullName: 'Illustrator',
  color: '#FF9A00',
  position: 'bottom-[25%] right-[0%]'
}, {
  name: 'Canva',
  fullName: 'Canva',
  color: '#00C4CC',
  position: 'bottom-[15%] left-[5%]'
}];
const HeroSection = () => {
  return <section id="home" className="relative min-h-[90svh] flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/20" />
      
      {/* Animated glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl animate-pulse-glow" style={{
      background: 'var(--gradient-glow)'
    }} />

      {/* Grain overlay */}
      <div className="absolute inset-0 grain-overlay" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          ease: 'easeOut'
        }} className="relative z-20 space-y-6 min-w-0">
            <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.2
          }} className="font-body text-muted-foreground text-lg">
<span className="inline-flex items-center gap-2 text-sm text-foreground"><span aria-hidden="true" className="w-2 h-2 rounded-full bg-emerald-400" />Available for freelance work</span>
            </motion.p>

            <motion.h1 initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.3,
            duration: 0.8
          }} className="leading-none tracking-wide">
              <span className="font-hero text-[clamp(3rem,15vw,7rem)] lg:text-[clamp(5rem,10vw,9rem)]">SHAH RAZEEN</span><br />
              <span className="text-gradient font-display text-2xl sm:text-3xl font-bold">Graphic Designer</span>
            </motion.h1>

            <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.5
          }} className="font-body text-lg text-muted-foreground max-w-md">
              I design YouTube thumbnails, mascot logos and stream graphics for gaming creators. Send me your next video idea or channel name to get started.
            </motion.p>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.7
          }} className="flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl" className="px-4 sm:px-8 text-base"><Link to="/#work">View Work</Link></Button>
              <Button asChild variant="heroOutline" size="xl" className="px-4 sm:px-8 text-base"><Link to="/#contact">Contact Me</Link></Button>
            </motion.div>


          </motion.div>

          {/* Right Content - Photo with Orbit */}
          <motion.div initial={{
          opacity: 0,
          scale: 0.8
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 1,
          ease: 'easeOut'
        }} className="pointer-events-none relative flex items-center justify-center mb-16 lg:mb-0">
            {/* Glowing circles */}
            <div className="absolute w-[380px] h-[380px] md:w-[480px] md:h-[480px] rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute w-[340px] h-[340px] md:w-[440px] md:h-[440px] rounded-full bg-primary/30 blur-2xl" />
            <div className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full bg-primary/40" />

            {/* Orbit rings */}
            <div className="orbit-ring hidden lg:block w-[480px] h-[480px] md:w-[580px] md:h-[580px] animate-orbit" />
            <div className="orbit-ring hidden lg:block w-[400px] h-[400px] md:w-[500px] md:h-[500px] animate-orbit-reverse" />

            {/* Designer photo with circular mask */}
            <motion.div initial={{
            y: 50,
            opacity: 0
          }} animate={{
            y: 0,
            opacity: 1
          }} transition={{
            delay: 0.5,
            duration: 0.8
          }} className="relative z-10 rounded-full overflow-hidden w-[260px] h-[260px] md:w-[360px] md:h-[360px] border-4 border-primary/40 shadow-[0_0_40px_rgba(205,255,50,0.3)]">
              <img alt="Shah Razeen - Graphic Designer" className="w-full h-full object-cover object-top scale-110" src="/portrait.webp" loading="eager" decoding="async" />
            </motion.div>

            {/* Floating tool icons */}
            {toolIcons.map((tool, index) => <motion.div key={tool.name} initial={{
            opacity: 0,
            scale: 0
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            delay: 1 + index * 0.1,
            type: 'spring'
          }} className={`floating-icon z-20 w-14 h-14 md:w-20 md:h-20 ${tool.position} animate-float flex items-center justify-center`} style={{
            animationDelay: `${index * 0.5}s`,
            background: "#15181e",
            borderColor: tool.color,
            boxShadow: `0 0 20px ${tool.color}50`
          }}>
                <span style={{
              color: tool.color
            }} className="font-display font-bold text-xs md:text-base">
                  {tool.name}
                </span>
              </motion.div>)}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 1.5
      }} className="absolute bottom-2 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2">
          <span className="font-body text-xs text-muted-foreground">Scroll Down</span>
          <motion.div animate={{
          y: [0, 10, 0]
        }} transition={{
          duration: 1.5,
          repeat: Infinity
        }}>
            <ArrowDown className="w-5 h-5 text-primary" />
          </motion.div>
        </motion.div>
      </div>
      
    </section>;
};
export default HeroSection;
