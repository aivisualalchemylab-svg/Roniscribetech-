import { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  ChevronRight, 
  Clock, 
  DollarSign, 
  Users, 
  FileText, 
  Activity, 
  Phone, 
  ClipboardCheck, 
  ShieldCheck, 
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import BookingWidget from './components/BookingWidget';
import SectionBackground from './components/SectionBackground';

// Types
interface Service {
  index: string;
  icon: any;
  name: string;
  description: string;
  tag: string;
}

interface CaseStudy {
  country: string;
  type: string;
  text: string;
  result: string;
  quote: string;
}

// Data
const SERVICES: Service[] = [
  {
    index: "01",
    icon: FileText,
    name: "Medical Scribing",
    description: "Our scribes connect virtually during your visits, documenting in your EHR in real-time. You focus entirely on the patient, and we handle the chart precisely to your preferences.",
    tag: "Notes Closed Before You Leave the Room"
  },
  {
    index: "02",
    icon: Activity,
    name: "Revenue Cycle (RCM)",
    description: "End to end billing management by AAPC certified coders. From accurate charge entry and claim submissions to aggressive denial management and AR follow ups.",
    tag: "Your Money, Collected"
  },
  {
    index: "03",
    icon: Phone,
    name: "Virtual Health Assistants",
    description: "Extend your front desk globally. Our VHAs handle inbound calls, patient scheduling, insurance verification, and routine inquiries with perfect professionalism.",
    tag: "Your Front Desk, Always On"
  },
  {
    index: "04",
    icon: ClipboardCheck,
    name: "Prior Auth & Referrals",
    description: "Remove the bottleneck preventing patient care. We process incoming/outgoing referrals and navigate the complex prior authorization landscape for faster approvals.",
    tag: "No More Bottlenecks"
  }
];

const CASE_STUDIES: CaseStudy[] = [
  {
    country: "US",
    type: "Cardiology Clinic",
    text: "A busy multi provider cardiology group was losing $40k/month to AR over 120 days. Our RCM team stepped in, cleared the backlog in 60 days, and implemented strict denial management protocols.",
    result: "Result: AR Days reduced from 112 to 34.",
    quote: "We collected revenue we thought was gone forever."
  },
  {
    country: "UK",
    type: "Private GP Practice",
    text: "Doctors were seeing 35+ patients a day, leading to severe burnout. We deployed two full time virtual medical scribes to handle live charting and referral generation.",
    result: "Result: 2.5 hours saved per GP, daily.",
    quote: "I finally have my evenings back."
  },
  {
    country: "AUS",
    type: "Allied Health Group",
    text: "Front desk staff was overwhelmed, leading to a 20% dropped call rate. Our Virtual Health Assistants took over inbound scheduling and appointment reminders.",
    result: "Result: No show rate dropped by 45%.",
    quote: "Our clinic runs like a Swiss watch."
  }
];

const PLANS = [
  {
    name: "Starter",
    tagline: "Perfect for solo practitioners",
    monthlyPrice: "1,499",
    yearlyPrice: "1,199",
    features: [
      "1 Dedicated Medical Scribe",
      "Real-time EHR Documentation",
      "Basic QA Review",
      "HIPAA Compliant",
      "Email Support"
    ]
  },
  {
    name: "Professional",
    tagline: "For growing practices",
    monthlyPrice: "2,999",
    yearlyPrice: "2,399",
    featured: true,
    features: [
      "2 Dedicated Specialists",
      "Scribing + Billing Combo",
      "Advanced QA & Auditing",
      "Denial Management",
      "Priority Support",
      "Monthly Performance Reports"
    ]
  },
  {
    name: "Enterprise",
    tagline: "For multi-provider groups",
    monthlyPrice: "5,999",
    yearlyPrice: "4,799",
    features: [
      "Custom Team Size",
      "Full RCM + Scribing + VA",
      "Dedicated Account Manager",
      "Custom EHR Integration",
      "24/7 Support",
      "SLA Guarantee"
    ]
  }
];

export default function App() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  
  const ringRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a') || target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-obsidian text-cream font-body overflow-x-hidden selection:bg-gold selection:text-obsidian">
      {/* Noise Overlay */}
      <div className="fixed inset-0 noise z-[100] pointer-events-none" />

      {/* Custom Cursor */}
      <div 
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-gold rounded-full pointer-events-none z-[9999] transition-transform duration-0 ease-out"
        style={{ transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0) translate(-50%, -50%)` }}
      />
      <div 
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border border-gold/40 transition-all duration-300 ease-out 
          ${isHovering ? 'w-14 h-14 bg-gold/5 border-gold shadow-[0_0_20px_rgba(201,169,110,0.2)]' : 'w-10 h-10'}`}
        style={{ transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0) translate(-50%, -50%)` }}
      />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-4 md:px-12 h-20 bg-obsidian/80 backdrop-blur-md border-b border-white/5">
        <div className="font-display text-xl md:text-2xl font-medium tracking-widest">
          RONI<span className="text-gold">SCRIBE</span>TECH
        </div>
        
        <div className="hidden lg:flex items-center gap-10">
          <a href="#services" className="text-xs font-semibold uppercase tracking-widest text-cream-dim hover:text-gold transition-colors">Services</a>
          <a href="#process" className="text-xs font-semibold uppercase tracking-widest text-cream-dim hover:text-gold transition-colors">How It Works</a>
          <a href="#cases" className="text-xs font-semibold uppercase tracking-widest text-cream-dim hover:text-gold transition-colors">Case Studies</a>
          <a href="#pricing" className="text-xs font-semibold uppercase tracking-widest text-cream-dim hover:text-gold transition-colors">Pricing</a>
          <a href="#cta-final" className="bg-gold text-obsidian px-6 py-2.5 font-bold rounded-sm text-xs uppercase tracking-widest hover:bg-gold-light transition-all">
            Free Workflow Audit
          </a>
        </div>

        <button className="lg:hidden text-gold" onClick={() => setMobileMenuOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-obsidian flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="font-display text-2xl font-medium tracking-widest">RONI<span className="text-gold">SCRIBE</span>TECH</div>
              <button onClick={() => setMobileMenuOpen(false)} className="text-gold"><X className="w-8 h-8" /></button>
            </div>
            <div className="flex flex-col gap-8 text-3xl font-display">
              <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a href="#process" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
              <a href="#cases" onClick={() => setMobileMenuOpen(false)}>Case Studies</a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
              <a href="#cta-final" onClick={() => setMobileMenuOpen(false)} className="text-gold">Free Workflow Audit</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <header className="relative min-h-screen pt-20 flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay loop muted playsInline 
            className="w-full h-full object-cover scale-105"
          >
            <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 py-12 md:py-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <p className="font-mono text-[10px] md:text-sm tracking-[0.25em] text-gold font-bold uppercase mb-6 md:mb-8 shadow-black drop-shadow-lg">
              US · UK · Australia · HIPAA Compliant
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-8xl font-light leading-[1.15] md:leading-[1.1] max-w-4xl text-white drop-shadow-2xl">
              You Became a Doctor to Heal People. <br className="hidden md:block" />
              <em className="text-gold italic font-normal">Not to Do Paperwork.</em>
            </h1>
            <p className="mt-8 text-base md:text-xl text-white/90 font-medium max-w-xl leading-relaxed drop-shadow-md">
              We take the charts, claims, and admin chaos off your plate permanently. Medical scribes and billing specialists managed by us, starting this week.
            </p>
            
            <div className="mt-8 md:mt-12 flex flex-col sm:flex-row gap-4 md:gap-5">
              <a href="#cta-final" className="bg-gold text-obsidian px-6 sm:px-10 py-4 sm:py-5 rounded font-bold text-xs sm:text-sm uppercase tracking-widest hover:bg-gold-light transition-all flex items-center justify-center gap-2 group shadow-2xl">
                Get Your Free Workflow Audit
                <ArrowRight className="w-4 h-4 sm:w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#services" className="border border-gold/40 bg-obsidian/50 backdrop-blur-md px-6 sm:px-10 py-4 sm:py-5 rounded font-bold text-xs sm:text-sm uppercase tracking-widest text-cream hover:bg-white/5 transition-all text-center">
                See What We Handle
              </a>
            </div>

            <p className="mt-12 text-sm tracking-widest uppercase font-bold text-white drop-shadow-md border-t border-white/20 pt-8 inline-block">
              Used by <strong className="text-gold">500+ weekly note clinics</strong> across 3 continents
            </p>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-20 right-12 hidden xl:flex flex-col gap-12 items-end">
          {[
            { num: "98%", label: "Documentation Accuracy" },
            { num: "40+", label: "Hours Saved Per Week" },
            { num: "30%", label: "Revenue Increase" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.2 }}
              className="text-right"
            >
              <div className="font-display text-6xl text-gold font-bold drop-shadow-xl">{stat.num}</div>
              <div className="text-xs uppercase tracking-[0.2em] font-bold text-white mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </header>

      {/* Trust Bar (Marquee) */}
      <section className="bg-obsidian border-y border-gold/20 py-6 overflow-hidden">
        <div className="flex whitespace-nowrap overflow-hidden">
          <div className="animate-marquee flex items-center gap-16 px-8">
            {Array(4).fill([
              "HIPAA Compliant", "SOC 2 Type II Certified", "ISO 27001 Certified", "AAPC Certified Coders", "GDPR Ready"
            ]).flat().map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-[0.15em] text-cream-dim">
                <span className="text-gold">✦</span> {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="relative py-24 md:py-40 overflow-hidden">
        <SectionBackground variant="dark" />
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <SectionLabel text="The Breaking Point" />
            <h2 className="font-display text-4xl m:text-6xl text-white font-light leading-[1.2]">
              You're working until midnight. <br />
              <em className="text-gold italic font-normal">Insurance is keeping your money.</em>
            </h2>
            <div className="space-y-6 text-cream-dim text-lg leading-relaxed max-w-lg">
              <p>You didn't spend a decade in training to fight EHRs at 11 PM. But here you are charting after hours, watching claims get denied, losing front desk staff to burnout every few months.</p>
              <p>The admin load isn't slowing down. And every week you patch it yourself is another week your clinic can't grow.</p>
            </div>
            <div className="p-8 bg-gold/5 border-l-2 border-gold font-display italic text-2xl text-cream mt-8 leading-relaxed">
              "I was seeing 20 patients a day and still working until 8 PM just to close my charts. Now my notes are done before the patient reaches the door."
            </div>
          </motion.div>

          <div className="flex flex-col border border-gold/20 rounded divide-y divide-gold/15 h-fit">
            {[
              { icon: Clock, title: '"Pajama Time" Charting', desc: "2+ unpaid hours nightly, after a full day of patients." },
              { icon: DollarSign, title: "Leaking Revenue", desc: "Under coded visits and ignored denials costing you thousands. Every month." },
              { icon: Users, title: "Revolving Staff", desc: "Burnout, turnover, training cycles. The same problem, on repeat." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 flex gap-6 hover:bg-gold/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">{item.title}</h4>
                  <p className="text-cream-dim leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 md:py-40 bg-deep-navy relative overflow-hidden">
        <SectionBackground variant="gold" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-3xl mb-16 md:mb-24">
            <SectionLabel text="Our Capabilities" />
            <h2 className="font-display text-4xl md:text-6xl text-white font-light leading-[1.2] mb-6">
              Every Function Your Backend Needs. <br />
              <em className="text-gold italic font-normal">One Team. Fully Managed.</em>
            </h2>
            <p className="text-lg text-cream-dim leading-relaxed">
              Not a staffing agency. Not a software tool. A complete, trained, QA managed backend that plugs into your workflow on day one and never calls in sick.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-gold/20 border border-gold/20 rounded overflow-hidden">
            {SERVICES.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 md:p-12 bg-deep-navy hover:bg-navy transition-all duration-500 relative flex flex-col h-full"
              >
                <div className="absolute top-0 left-0 w-0.5 h-0 bg-gold group-hover:h-full transition-all duration-700 ease-out-expo" />
                <div className="font-mono text-xs tracking-widest text-gold-dim mb-8">{service.index}</div>
                <service.icon className="w-10 h-10 text-gold mb-8 stroke-[1.5] group-hover:drop-shadow-[0_0_8px_rgba(201,169,110,0.5)] transition-all" />
                <h3 className="font-display text-3xl text-white mb-6 group-hover:text-gold transition-colors">{service.name}</h3>
                <p className="text-cream-dim leading-relaxed mb-10 flex-grow">{service.description}</p>
                <div className="inline-block border border-gold/30 px-4 py-1.5 rounded text-[11px] font-bold uppercase tracking-widest text-gold-dim group-hover:border-gold group-hover:text-gold transition-all w-fit">
                  {service.tag}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="relative py-24 md:py-40 bg-gradient-to-b from-deep-navy to-navy overflow-hidden">
        <SectionBackground variant="dark" grid={false} />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-24">
            <SectionLabel text="Implementation" center />
            <h2 className="font-display text-4xl md:text-6xl text-white font-light mt-4">
              Live in Days. <em className="text-gold italic font-normal">Not Months.</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-8 left-[15%] right-[15%] h-[1px] bg-gold/10" />
            
            {[
              { num: "1", title: "We Learn Your Clinic", desc: "Your EHR, your billing codes, your providers. We map everything before anyone touches a single chart." },
              { num: "2", title: "You Approve Your Team", desc: "We match specialists to your specialty. You meet them, approve them, then we begin." },
              { num: "3", title: "We Take Over the Busywork", desc: "Notes, claims, scheduling, auths. Done daily. QA'd constantly. You focus on patients." }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center flex flex-col items-center group"
              >
                <div className="w-16 h-16 rounded-full border border-gold/30 flex items-center justify-center bg-navy z-10 mb-8 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-500">
                  <span className="font-display text-2xl text-gold">{step.num}</span>
                </div>
                <h3 className="font-display text-2xl text-white mb-4">{step.title}</h3>
                <p className="text-cream-dim leading-relaxed max-w-xs">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="relative py-24 md:py-40 overflow-hidden">
        <SectionBackground variant="gold" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-20">
            <SectionLabel text="The Impact" center />
            <h2 className="font-display text-4xl md:text-6xl text-white font-light mt-4">
              The Numbers <em className="text-gold italic font-normal">Don't Lie.</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-gold/20 border border-gold/20 rounded overflow-hidden relative z-10">
            {[
              { value: "0", unit: "hrs", label: "After Hours Charting", desc: "After hours charting. Gone." },
              { value: "30", unit: "%", label: "Revenue Lift", desc: "Average revenue lift in 90 days." },
              { value: "<24", unit: "h", label: "Chart Turnaround", desc: "Chart turnaround. Every single day." },
              { value: "60", unit: "%", label: "Cost Reduction", desc: "Average cost reduction compared to in-house." }
            ].map((metric, i) => (
              <motion.div 
                key={i}
                whileHover={{ backgroundColor: "rgba(11, 18, 32, 1)" }}
                className="p-12 text-center bg-obsidian transition-colors h-full flex flex-col justify-center"
              >
                <div className="font-display text-6xl text-gold font-light mb-4 flex items-baseline justify-center">
                  {metric.value}
                  <span className="text-2xl text-gold-dim ml-1">{metric.unit}</span>
                </div>
                <div className="text-xs uppercase tracking-[0.15em] text-white font-bold mb-4">{metric.label}</div>
                <p className="text-cream-dim text-sm leading-relaxed">{metric.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="cases" className="relative py-24 md:py-40 bg-gradient-to-b from-obsidian to-deep-navy overflow-hidden">
        <SectionBackground variant="dark" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-24">
            <SectionLabel text="Success Stories" center />
            <h2 className="font-display text-4xl md:text-6xl text-white font-light mt-4">
              Real clinics. Real numbers. <em className="text-gold italic font-normal">Real relief.</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CASE_STUDIES.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-navy border border-white/5 rounded p-0 flex flex-col group hover:border-gold/30 transition-all duration-500"
              >
                <div className="bg-gold/5 border-b border-white/5 p-6 flex justify-between items-center group-hover:bg-gold/10 transition-colors">
                  <div className="font-mono text-sm tracking-widest text-gold uppercase">{item.country}</div>
                  <div className="text-[11px] font-bold text-muted uppercase tracking-wider">{item.type}</div>
                </div>
                <div className="p-8 flex-grow">
                  <p className="text-cream-dim leading-relaxed mb-8">{item.text}</p>
                  <div className="p-5 bg-gold/5 border-l-2 border-gold font-mono text-[13px] md:text-sm text-gold">
                    {item.result}
                  </div>
                </div>
                <div className="p-8 border-t border-white/5 bg-black/10">
                  <p className="font-display text-xl italic text-cream leading-relaxed">
                    <span className="text-gold text-3xl leading-none mr-2 font-serif">“</span>
                    {item.quote}
                    <span className="text-gold text-3xl leading-none ml-2 font-serif">”</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-32 md:py-48 bg-black relative overflow-hidden">
        <SectionBackground variant="light" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="font-display text-5xl md:text-7xl text-white font-light leading-none mb-8">
              Plans that work best for your <em className="text-gold italic font-normal">clinic.</em>
            </h2>
            <p className="text-cream-dim text-lg mb-10 leading-relaxed">No lock in contracts. No hidden fees. Just specialized support that pays for itself.</p>
            
            <div className="flex justify-center">
              <div className="relative p-1 bg-white/5 border border-white/10 rounded-full flex gap-1">
                <motion.div 
                  className="absolute p-1 inset-y-1 bg-gold rounded-full shadow-lg shadow-gold/20"
                  initial={false}
                  animate={{ 
                    x: billingCycle === 'monthly' ? 0 : '100%',
                    width: 'calc(50% - 4px)'
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
                <button 
                  onClick={() => setBillingCycle('monthly')}
                  className={`relative z-10 px-8 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-colors ${billingCycle === 'monthly' ? 'text-obsidian' : 'text-cream-dim'}`}
                >
                  Monthly
                </button>
                <button 
                  onClick={() => setBillingCycle('yearly')}
                  className={`relative z-10 px-8 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-colors ${billingCycle === 'yearly' ? 'text-obsidian' : 'text-cream-dim'}`}
                >
                  Yearly
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
            {PLANS.map((plan, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`
                  relative flex flex-col p-8 md:p-10 rounded-lg bg-navy border transition-all duration-500
                  ${plan.featured ? 'border-gold md:scale-105 shadow-[0_20px_60px_-10px_rgba(201,169,110,0.15)] z-20' : 'border-white/10 hover:border-white/20 z-10'}
                `}
              >
                {plan.featured && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-obsidian text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-tighter shadow-lg">Most Popular</div>}
                
                <h3 className="font-display text-2xl md:text-3xl text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="font-display text-5xl md:text-6xl text-gold font-light tracking-tighter">
                    <span className="text-xl md:text-2xl align-top mr-1">$</span>
                    {billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                  </span>
                  <span className="text-gold-dim text-xs md:text-sm uppercase tracking-widest font-bold">/mo</span>
                </div>
                <p className="text-cream-dim text-sm italic mb-10">{plan.tagline}</p>
                
                <div className="space-y-3 mb-10 flex-grow">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted mb-4 border-b border-white/5 pb-2">What's Included</p>
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-cream-dim">
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.featured ? 'text-gold' : 'text-gold/40'}`} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-3">
                  <a href="#cta-final" className={`w-full py-4 rounded text-center text-xs font-bold uppercase tracking-[0.2em] transition-all
                    ${plan.featured ? 'bg-blue-600 border border-blue-600 text-white hover:bg-blue-500 hover:border-blue-500 shadow-xl shadow-blue-900/20' : 'bg-transparent border border-white/10 text-cream-dim hover:text-white hover:bg-white/5'}
                  `}>
                    Get Started
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section id="why" className="relative py-24 md:py-48 bg-obsidian overflow-hidden">
        <SectionBackground variant="gold" grid={false} />
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionLabel text="The Roniscribetech Difference" />
            <h2 className="font-display text-4xl md:text-6xl text-white font-light leading-[1.2] mb-8">
              We don't send you a resume. <br />
              <em className="text-gold italic font-normal">We own the outcome.</em>
            </h2>
            <p className="text-lg text-cream-dim leading-relaxed max-w-lg">
              Most companies hand you a hire and disappear. We manage the training, QA, accuracy, and compliance every day. The output is ours to guarantee.
            </p>
          </motion.div>

          <div className="grid gap-4">
            {[
              { title: "Rigorous Medical Training", desc: "They know anatomy before they touch your EHR." },
              { title: "Triple Layer Quality Assurance", desc: "98%+ accuracy. Verified every note." },
              { title: "Uncompromising Security", desc: "HIPAA. SOC 2 Type II. Clean room environments." }
            ].map((diff, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 border border-white/5 rounded hover:border-gold/30 hover:bg-gold/5 transition-all duration-500 group flex items-start gap-6"
              >
                <div className="w-6 h-6 rounded-full border border-gold-dim flex items-center justify-center mt-1 flex-shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                </div>
                <div>
                  <h4 className="text-white font-bold group-hover:text-gold transition-colors">{diff.title}</h4>
                  <p className="text-cream-dim leading-relaxed mt-2">{diff.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="cta-final" className="relative py-24 md:py-48 bg-gradient-to-br from-navy via-deep-navy to-navy-mid overflow-hidden">
        <SectionBackground variant="dark" />
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <SectionLabel text="Stop Losing Hours You Can't Get Back" />
            <h2 className="font-display text-4xl md:text-7xl text-white font-light leading-none">
              See exactly what's <br />
              <em className="text-gold italic font-normal">slipping through the cracks.</em>
            </h2>
            <p className="text-lg text-cream-dim leading-relaxed mb-8">
              Schedule a free 15-minute discovery call. We'll audit your current workflow, identify where admin is killing your revenue, and show you what a managed backend team would actually change.
            </p>
            <div className="space-y-4">
              {[
                "No commitment or upfront fees required",
                "100% Confidential & HIPAA Compliant Analysis",
                "Custom implementation roadmap delivered post-call"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-white font-bold tracking-tight">
                  <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative z-10">
            <BookingWidget />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-obsidian border-t border-gold/20 py-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="space-y-6">
              <div className="font-display text-2xl font-medium tracking-widest text-white">RONI<span className="text-gold">SCRIBE</span>TECH</div>
              <p className="text-muted text-sm leading-relaxed max-w-[240px]">The premium healthcare backend for modern clinics.</p>
              <div className="flex flex-wrap gap-2">
                {["HIPAA", "SOC 2 TYPE II", "ISO 27001"].map(badge => (
                  <span key={badge} className="px-3 py-1 border border-white/10 text-[10px] font-mono tracking-widest font-bold text-muted rounded-sm">{badge}</span>
                ))}
              </div>
            </div>

            {[
              { title: "Services", links: ["Medical Scribing", "Revenue Cycle (RCM)", "Virtual Health Assistants", "Prior Authorizations"] },
              { title: "Company", links: ["How It Works", "Case Studies", "Pricing", "Careers"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Security Protocol", "BAA Information"] }
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-mono text-xs text-gold uppercase tracking-[0.2em] font-bold mb-8">{col.title}</h4>
                <ul className="space-y-4">
                  {col.links.map(link => (
                    <li key={link}><a href="#" className="text-sm text-muted hover:text-gold transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-sm text-muted">&copy; 2026 Roniscribetech. All rights reserved.</div>
            <a href="mailto:hello@roniscribetech.com" className="text-sm text-gold-dim hover:text-gold transition-colors font-mono tracking-widest">hello@roniscribetech.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionLabel({ text, center }: { text: string; center?: boolean }) {
  return (
    <div className={`flex items-center gap-4 text-gold mb-2 ${center ? 'justify-center' : ''}`}>
      <div className="h-[1px] w-8 bg-gold hidden md:block" />
      <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold">{text}</span>
    </div>
  );
}
