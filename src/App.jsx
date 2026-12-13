import React, { useState } from 'react';
import {
  ArrowRight, ArrowLeft, ArrowUpRight, Menu, X, Search, Target,
  ChartNoAxesCombined, Users, FileText, Globe, BarChart3, Layers,
  Video, MousePointerClick, ShieldCheck, Smartphone, Mail, Phone,
  MapPin, Instagram, Facebook, Youtube, Linkedin, Quote, CheckCircle2
} from 'lucide-react';

const services = [
  { icon: <ChartNoAxesCombined />, title: 'Automotive SEO', text: 'Drive Your Success with Automotive SEO: Ignite Online Visibility and Outrace the Competition. Accelerate Your Business Growth Today.' },
  { icon: <MousePointerClick />, title: 'PPC Precision', text: 'Maximize visibility and drive quality traffic with meticulously targeted Pay-Per-Click campaigns.' },
  { icon: <Users />, title: 'Social Acceleration', text: 'Engage and influence your audience across social media platforms, amplifying your brand’s presence and connection.' },
  { icon: <FileText />, title: 'Content Excellence', text: 'Craft compelling, audience-specific content that resonates with enthusiasts and drives engagement.' },
  { icon: <Globe />, title: 'Web Design', text: 'Transform visitors into customers with high-performance websites designed for seamless user experiences and increased conversions.' },
  { icon: <BarChart3 />, title: 'Data-Driven Insights', text: 'Leverage data to refine your strategies, making informed decisions that drive revenue growth.' },
  { icon: <Layers />, title: 'End-to-End Solutions', text: 'From initial awareness to post-purchase loyalty, we offer full-funnel solutions that guide customers through every step of their journey.' },
  { icon: <Video />, title: 'Video marketing', text: 'Unleash the Power of Video Marketing: Captivate, Engage, and Elevate Your Brand with Compelling Visual Stories.' }
];

const landscape = [
  { icon: <ChartNoAxesCombined />, title: 'Market Trends Analysis', text: 'Predictive insights to guide real estate strategies.' },
  { icon: <Target />, title: 'Targeted Buyer Persona', text: 'Understand and connect with your ideal property buyers.' },
  { icon: <ShieldCheck />, title: 'Competitor Insights', text: 'Stand out in the property market with informed strategies.' },
  { icon: <FileText />, title: 'Visual Content Appeal', text: 'Captivate buyers with appealing visuals and immersive experiences.' }
];

const conversion = [
  { icon: <MousePointerClick />, title: 'Call-to-Action Optimization', text: 'Our carefully crafted CTAs guide potential buyers through the property journey, enhancing engagement and conversion rates.' },
  { icon: <Globe />, title: 'Landing Page Efficiency', text: 'Tailored landing pages are designed for maximum property lead conversion. They provide seamless user experiences and clear pathways for inquiry submission.' },
  { icon: <Users />, title: 'Social Proof Utilization', text: 'Leverage the power of testimonials and success stories from satisfied buyers to build trust and credibility, encouraging hesitant prospects to take action.' },
  { icon: <Smartphone />, title: 'Mobile-Friendly Experience', text: 'With a responsive design approach, our strategies ensure a seamless browsing experience across all devices.' }
];

const expertise = [
  { icon: <Target />, title: 'Effective CTAs', text: 'See how our strategic CTAs drove a significant increase in property inquiries and accelerated sales for a real estate agency.' },
  { icon: <Globe />, title: 'Conversion-Optimized Landing Pages', text: 'Explore a case study where our landing page optimization increased property lead conversion rates by 30%.' },
  { icon: <ShieldCheck />, title: 'Trust Building with Social Proof', text: 'Discover how leveraging client testimonials boosted buyer confidence, leading to higher conversion rates.' },
  { icon: <Layers />, title: 'Mobile-First Success', text: 'Learn how our mobile-responsive design approach resulted in a 25% increase in inquiries from mobile users.' }
];

const faqs = [
  { q: 'What services does Osumare provide for real estate businesses?', a: 'Osumare provides digital marketing solutions such as SEO, paid advertising, social media marketing, content, website design and conversion optimization for real estate brands.' },
  { q: 'How can digital marketing help my real estate business?', a: 'A focused digital strategy can improve online visibility, reach relevant property buyers, generate qualified inquiries and help turn more prospects into customers.' },
  { q: 'How does Osumare measure campaign success?', a: 'We believe in measurable results. Our data-driven approach means every campaign’s performance is tracked, analyzed and refined. We provide regular reports with key metrics and insights into how strategies are driving growth.' },
  { q: 'How soon can I expect to see results?', a: 'The timeline depends on your goals, audience, channels and current online presence. Paid campaigns can generate early activity, while SEO and content generally need more time to build momentum.' }
];

const testimonials = [
  { name: 'Tabish khan', role: 'Real Estate Partner', quote: "Osumare's expertise in pharma marketing is unparalleled. Their strategies helped us navigate complex regulations while driving remarkable growth." },
  { name: 'Aarav Mehta', role: 'Business Owner', quote: 'The team brought clarity to our digital strategy and helped us connect with the right audience. Communication and execution were excellent.' },
  { name: 'Priya Sharma', role: 'Marketing Director', quote: 'We appreciated the thoughtful approach, clear reporting and focus on meaningful business outcomes throughout the project.' }
];

function Logo() {
  return <a className="logo" href="#home" aria-label="Osumare home">
    <span className="logo-mark"><i></i><i></i><i></i><b>O</b></span>
    <span className="logo-name">Osumare<small>Marketing Solutions</small></span>
  </a>;
}

function Button({ children = 'Get started', href = '#contact', className = '' }) {
  return <a className={`primary-btn ${className}`} href={href}>{children}<ArrowUpRight size={15} /></a>;
}

function SectionHeading({ title, subtitle }) {
  return <div className="section-heading"><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>;
}

function HouseIllustration() {
  return <div className="house-art" aria-label="Illustration of a home for sale" role="img">
    <div className="art-cloud cloud-one"></div><div className="art-cloud cloud-two"></div>
    <div className="sign-post"><span>We Need<br/>Marketing</span></div>
    <div className="house">
      <div className="roof"></div><div className="house-body">
        <div className="window w1"></div><div className="window w2"></div><div className="window w3"></div>
        <div className="door"></div><div className="garage"></div>
      </div>
    </div>
    <div className="art-ground"></div>
  </div>;
}

function GrowthIllustration() {
  return <div className="growth-art" role="img" aria-label="Illustration of business growth">
    <div className="plant-pot">🌱</div><div className="growth-arrow"></div>
    <div className="person">♟</div><div className="growth-spark">✦</div>
  </div>;
}

function ExpertIllustration() {
  return <div className="expert-art" role="img" aria-label="Marketing expert presenting a strategy">
    <div className="board"><span>We Are<br/>Expert</span><i>↗</i></div>
    <div className="presenter"><div className="head"></div><div className="body"></div><div className="leg one"></div><div className="leg two"></div></div>
    <div className="pot">🌿</div>
  </div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['Home','#home'],['About','#about'],['Services','#services'],['Work','#work'],['Contact','#contact']];
  return <header className="site-header"><div className="container nav-wrap">
    <Logo />
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'}>{links.map(([label,href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>
    <a className="outline-btn desktop-contact" href="#contact">Contact us</a>
  </div></header>;
}

function App() {
  const [faqOpen, setFaqOpen] = useState(2);
  const [testimonial, setTestimonial] = useState(0);
  const [form, setForm] = useState({ name:'', phone:'', email:'', message:'' });
  const [submitted, setSubmitted] = useState(false);

  const updateForm = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submitForm = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return <><Header />
    <main>
      <section className="hero section-pad" id="home">
        <div className="hero-glow"></div><div className="container hero-inner">
          <p className="eyebrow">REAL ESTATE DIGITAL GROWTH PARTNER</p>
          <h1>Elevate <span>Real Estate Success</span> with<br className="desktop-break"/> Osumare's Digital Expertise</h1>
          <p className="hero-subtitle">Tailored Solutions for Thriving in the Digital Real Estate Landscape</p>
          <Button href="#services" />
          <HouseIllustration />
        </div>
      </section>

      <section className="mastery section-pad" id="about"><div className="container">
        <SectionHeading title="Real Estate-Focused Digital Mastery" />
        <div className="mastery-grid">
          <GrowthIllustration />
          <div className="copy-block"><h3>Unlock the Potential of Digital Real Estate Excellence</h3>
            <p>At Osumare, we understand that the real estate landscape demands a digital presence that aligns with the intricacies of property marketing. Our range of specialized services is meticulously designed to catapult your brand's success in the ever-evolving digital property market.</p>
            <Button href="#contact" /></div>
        </div>
      </div></section>

      <section className="services section-pad" id="services"><div className="container">
        <SectionHeading title="Our Service Offerings" subtitle="Strategies that Drive Property Market Excellence" />
        <div className="service-grid">{services.map((s) => <article className="service-card" key={s.title}><div className="icon-bubble">{s.icon}</div><h3>{s.title}</h3><p>{s.text}</p></article>)}</div>
        <Button href="#contact" />
      </div></section>

      <section className="landscape section-pad"><div className="container">
        <SectionHeading title="Navigating Real Estate's Digital Landscape" subtitle="Insights for Real Estate Marketing Advantage" />
        <div className="landscape-grid"><div className="insight-list">{landscape.map((item) => <article className="insight-card" key={item.title}><div className="mini-icon">{item.icon}</div><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div><ExpertIllustration /></div>
      </div></section>

      <section className="conversion section-pad"><div className="container">
        <SectionHeading title="Driving Property Inquiries to Conversions" subtitle="Streamlined Strategies for Real Estate Success" />
        <div className="conversion-feature"><div className="property-art"><div className="property-house">⌂</div><Search className="big-search"/></div><div className="copy-block"><h3>Optimized Path to Property Purchase</h3><p>In the dynamic realm of real estate, the journey from a property inquiry to a successful conversion demands a well-crafted approach. At Osumare, we specialize in guiding potential buyers through this journey seamlessly, maximizing inquiries-turned-conversions with expert strategies.</p><Button href="#contact"/></div></div>
        <h2 className="center-title">Driving Property Inquiries to Conversions</h2>
        <div className="feature-grid">{conversion.map((item) => <article className="feature-item" key={item.title}><div className="large-icon">{item.icon}</div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </div></section>

      <section className="expertise section-pad" id="work"><div className="container">
        <SectionHeading title="Our Expertise in Action" />
        <div className="feature-grid expertise-grid">{expertise.map((item) => <article className="feature-item" key={item.title}><div className="large-icon">{item.icon}</div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </div></section>

      <section className="peace section-pad"><div className="container peace-inner">
        <SectionHeading title="Your Peace of Mind" subtitle="Through our conversion-focused strategies, we ensure that property seekers are not just visitors, but engaged prospects ready to make their next move in the real estate market." />
        <Button href="#contact"/>
      </div></section>

      <section className="testimonials section-pad"><div className="container">
        <SectionHeading title="What Our Pharma Partners Say" subtitle="Driving Transformations, One Brand at a Time" />
        <div className="testimonial-card"><div className="video-placeholder"><div className="video-shape"><span>O</span></div><button className="play-button" aria-label="Video preview">▶</button><span className="video-caption">OSUMARE CLIENT STORY</span></div><div className="testimonial-content"><div className="person-row"><div className="avatar">{testimonials[testimonial].name.charAt(0)}</div><div><strong>{testimonials[testimonial].name}</strong><small>{testimonials[testimonial].role}</small></div><Quote className="quote-icon"/></div><p>{testimonials[testimonial].quote}</p></div></div>
        <div className="slider-controls"><button onClick={() => setTestimonial((testimonial + testimonials.length - 1) % testimonials.length)} aria-label="Previous testimonial"><ArrowLeft/></button><button onClick={() => setTestimonial((testimonial + 1) % testimonials.length)} aria-label="Next testimonial"><ArrowRight/></button></div>
      </div></section>

      <section className="faq section-pad"><div className="container">
        <SectionHeading title="Frequently Asked Questions" subtitle="Pinpoint your audience with precision, ensuring your marketing efforts reach those most likely to engage with your brand." />
        <div className="faq-list">{faqs.map((item,i) => <article className={`faq-item ${faqOpen === i ? 'active' : ''}`} key={item.q}>
          <button className="faq-question" onClick={() => setFaqOpen(faqOpen === i ? -1 : i)} aria-expanded={faqOpen === i}><span>{i+1}. {item.q}</span><span className="faq-chevron">{faqOpen === i ? '−' : '+'}</span></button>
          {faqOpen === i && <div className="faq-answer">{item.a}</div>}
        </article>)}</div>
      </div></section>

      <section className="contact section-pad" id="contact"><div className="container">
        <SectionHeading title="Connect with Our Digital Marketing Experts" subtitle={<>Reach Out for Tailored Strategies and Results-Driven Solutions.<br/>Let’s Elevate Your Online Presence Together</>} />
        <form className="contact-form" onSubmit={submitForm}>
          <div className="form-fields">
            <div className="form-column">
              <label>Name<input name="name" value={form.name} onChange={updateForm} placeholder="Enter your name" required /></label>
              <label>Phone<input name="phone" type="tel" value={form.phone} onChange={updateForm} placeholder="Enter your number" required pattern="[0-9+() -]{7,}" /></label>
              <label>Email<input name="email" type="email" value={form.email} onChange={updateForm} placeholder="Enter your email" required /></label>
            </div>
            <label className="message-label">Message<textarea name="message" value={form.message} onChange={updateForm} placeholder="Enter your message..." required /></label>
          </div>
          <button className="primary-btn submit-btn" type="submit">Get started <ArrowUpRight size={15}/></button>
          {submitted && <p className="success-message"><CheckCircle2 size={17}/> Thank you! Your details have been validated. Connect this form to your preferred backend to receive submissions.</p>}
        </form>
      </div></section>
    </main>

    <footer className="footer"><div className="container"><div className="footer-panel">
      <div className="footer-brand"><Logo/><p>The best digital marketing agency in Pune with a proven track record of consistently delivering quality service.</p><h3>Address</h3><p>Survey No. 43, Pathare Thube Nagar,<br/>Nagar Road, Kharadi, Pune-14,<br/>Maharashtra, India.</p><h3>Contacts</h3><a href="mailto:hello@osumare.in"><Mail size={15}/> hello@osumare.in</a><a href="tel:+918459876226"><Phone size={15}/> +91 8459 876 226</a></div>
      <div className="footer-menu"><h3>Menu</h3><a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#work">Work</a><a href="#contact">Blog</a><a href="#contact">Career</a></div>
      <div className="footer-social"><h3>Social</h3><div className="social-icons"><a href="https://x.com/" aria-label="X"><span>𝕏</span></a><a href="https://facebook.com/" aria-label="Facebook"><Facebook/></a><a href="https://youtube.com/" aria-label="YouTube"><Youtube/></a><a href="https://pinterest.com/" aria-label="Pinterest"><span>℘</span></a><a href="https://wa.me/918459876226" aria-label="WhatsApp"><Phone/></a><a href="https://instagram.com/" aria-label="Instagram"><Instagram/></a><a href="https://linkedin.com/" aria-label="LinkedIn"><Linkedin/></a></div></div>
    </div><p className="copyright">© 2023 Osumare. All rights reserved.</p></div></footer>
  </>;
}

export default App;
