/* ==============================================================
   CSC Computer Software College
   Single-Page React Application
   ============================================================== */

const { useState, useEffect, useRef } = React;

// ----- DATA -----

const NAV_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Staff', href: '#staff' },
  { label: 'Contact Us', href: '#contact' },
  { label: 'Registration', href: '#registration' },
];

const COURSES = [
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>,
    code: 'HDCA',
    title: 'Honours Diploma in Computer Application (Italy)',
    subjects: 'Windows, MS-Office, HTML5, CSS3, MySQL, Digital Marketing, ChatGPT, TallyPrime, Advanced Excel',
    duration: '1 Year',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    code: 'HDCA Programming',
    title: 'Honours Diploma in Computer Application (Programming)',
    subjects: 'Windows, MS-Office, HTML5, CSS3, MySQL, Digital Marketing, ChatGPT, C, C++, Python',
    duration: '1 Year',
    color: 'from-violet-500 to-purple-400',
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>,
    code: 'DCA',
    title: 'Diploma in Computer Application (Italy)',
    subjects: 'Windows, MS-Office (Word, Excel, PowerPoint), ChatGPT, TallyPrime',
    duration: '6 Months',
    color: 'from-emerald-500 to-teal-400',
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
    code: 'DCA Programming',
    title: 'Diploma in Computer Application (Programming)',
    subjects: 'Windows, MS-Office, ChatGPT, C, C++, Python',
    duration: '6 Months',
    color: 'from-orange-500 to-amber-400',
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    code: 'HDFD',
    title: 'Honours Diploma in Full Stack Developer',
    subjects: 'C, C++, SunJava, Python, HTML5, CSS3, Bootstrap, Advanced JavaScript, React JS, MySQL, MongoDB, Git',
    duration: '1 Year',
    color: 'from-rose-500 to-pink-400',
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
    code: 'DFJD',
    title: 'Diploma in Full Stack Java Developer',
    subjects: 'HTML5, CSS3, Bootstrap, Advanced JavaScript, React JS, Core Java, MySQL, MongoDB, Spring Boot, Git',
    duration: '4 Months',
    color: 'from-sky-500 to-blue-400',
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
    code: 'DFPD',
    title: 'Diploma in Full Stack Python Developer',
    subjects: 'HTML5, CSS3, Bootstrap, Advanced JavaScript, React JS, MySQL, MongoDB, Django, Git',
    duration: '4 Months',
    color: 'from-green-500 to-emerald-400',
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
    code: 'DPFD',
    title: 'Diploma in PHP Full Stack Developer',
    subjects: 'HTML5, CSS3, Bootstrap, Advanced JavaScript, React JS, MySQL, MongoDB, PHP, Laravel, Git',
    duration: '4 Months',
    color: 'from-indigo-500 to-blue-400',
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    code: 'ADMS',
    title: 'Advanced Diploma in MERN / MEAN Stack',
    subjects: 'HTML5, CSS3, Bootstrap, Advanced JavaScript, React / Angular, MySQL, MongoDB, Node.js, Express.js, Git',
    duration: '4 Months',
    color: 'from-cyan-500 to-teal-400',
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
    code: 'ADDA',
    title: 'Advanced Diploma in Data Analytics',
    subjects: 'Advanced Excel, MySQL, MongoDB, Matplotlib, Power BI, Python, NumPy, Pandas',
    duration: '5 Months',
    color: 'from-fuchsia-500 to-pink-400',
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>,
    code: 'ADAD',
    title: 'Advanced Diploma in AI & Data Science',
    subjects: 'Python, NumPy, Pandas, Matplotlib, Scikit-Learn, TensorFlow, Keras',
    duration: '5 Months',
    color: 'from-amber-500 to-yellow-400',
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.254 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
    code: 'TallyPrime',
    title: 'Certified Computer Accountant (CCA)',
    subjects: 'TallyPrime introduction, vouchers, reports, banking, BRS, GST, TDS, payroll, inventory, project accounting',
    duration: '3 Months',
    color: 'from-lime-500 to-green-400',
  },
];

const STAFF = [
  {
    name: 'Vijay Kumar',
    role: 'Centre Director',
    desc: '15+ years in IT education. Passionate about empowering students with industry-ready technology skills and leading CSC towards excellence.',
  },
  {
    name: 'Malathi',
    role: 'Center Head',
    desc: 'Experienced leader overseeing daily center operations, ensuring quality education delivery and student satisfaction.',
  },
  {
    name: 'Ramanan',
    role: 'Python, AI & Data Science Trainer',
    desc: 'Data science professional with hands-on experience in Python, machine learning, TensorFlow, and analytics.',
  },
  {
    name: 'Harishini K',
    role: 'Tally Prime, Programming Trainer',
    desc: 'Skilled trainer in TallyPrime accounting and programming languages, helping students build strong technical foundations.',
  },
  {
    name: 'Dhinagaran',
    role: 'Tally Prime Trainer',
    desc: 'Dedicated TallyPrime trainer with expertise in accounting, GST, payroll, and inventory management modules.',
  },
  {
    name: 'MahaLakshmi',
    role: 'Basics Trainer, Tally Prime Trainer',
    desc: 'Versatile trainer covering computer fundamentals and TallyPrime, guiding beginners to build confidence in technology.',
  },
  {
    name: 'Sai Niklesh V D',
    role: 'Basics Trainer, Programming Trainer, Webmaster, Content Creator',
    desc: 'Multi-talented professional handling programming instruction, website management, and creative content for CSC.',
  },
  {
    name: 'Brijesh',
    role: 'Administrative Head',
    desc: 'Ensures smooth daily operations and provides dedicated support for student enrollments, scheduling, and guidance.',
  },
  {
    name: 'Praveen Raj',
    role: 'Editor, Content Creator',
    desc: 'Creative professional crafting engaging content and managing media production for CSC\'s digital presence.',
  },
];

// ----- INTERSECTION OBSERVER HOOK -----

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = ref.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return ref;
}

// ----- NAVBAR -----

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-roboto ${scrolled
        ? 'bg-circuit-dark/90 backdrop-blur-md shadow-lg shadow-circuit-accent/5'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <img src="assets/csc_logo.png" alt="CSC Logo" className="h-10 w-auto object-contain" />
            <div className="flex flex-col">
              <span className="font-orbitron font-bold text-lg tracking-wider text-white leading-tight">
                CSC
              </span>
              <span className="text-[10px] text-slate-400 tracking-widest uppercase leading-tight hidden sm:block">
                Computer Software College
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm uppercase tracking-widest text-slate-300 hover:text-circuit-accent transition-colors duration-200 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-circuit-accent after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            id="mobile-menu-toggle"
            className="lg:hidden text-slate-300 hover:text-circuit-accent transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-circuit-dark/95 backdrop-blur-lg border-t border-circuit-accent/10 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-sm uppercase tracking-widest text-slate-300 hover:text-circuit-accent py-2 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

// ----- HERO -----

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Radial glow */}
      <div className="absolute inset-0 hero-gradient"></div>

      {/* Animated floating circuit nodes */}
      <div className="absolute top-20 left-10 w-3 h-3 rounded-full bg-circuit-accent/30 animate-float" style={{ animationDelay: '0s' }}></div>
      <div className="absolute top-40 right-20 w-2 h-2 rounded-full bg-circuit-glow/40 animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-32 left-1/4 w-4 h-4 rounded-full bg-circuit-teal/20 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-20 right-1/3 w-2.5 h-2.5 rounded-full bg-circuit-accent/25 animate-float" style={{ animationDelay: '3s' }}></div>
      <div className="absolute top-1/3 left-1/3 w-2 h-2 rounded-full bg-circuit-glow/30 animate-float" style={{ animationDelay: '4s' }}></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16 sm:mt-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-circuit-accent/30 bg-circuit-accent/5 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-circuit-accent animate-pulse"></span>
          <span className="text-circuit-accent text-xs uppercase tracking-widest font-roboto">Now Enrolling - 2026 Batches</span>
        </div>



        <h1 className="font-orbitron font-bold text-3xl sm:text-5xl md:text-6xl leading-tight text-glow animate-slide-up">
          <span className="text-white">CSC</span>
          <br />
          <span className="bg-gradient-to-r from-circuit-accent via-circuit-glow to-circuit-teal bg-clip-text text-transparent">
            Computer Software College
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto font-roboto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Your gateway to a thriving IT career - professional diploma & certification programs in Full Stack Development, Data Science, AI, and more.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <a
            href="#courses"
            className="btn-glow px-8 py-3.5 rounded-xl font-roboto font-medium text-circuit-dark uppercase tracking-wider text-sm inline-block text-center"
          >
            Explore Courses
          </a>
          <a
            href="#registration"
            className="px-8 py-3.5 rounded-xl font-roboto font-medium text-circuit-accent border border-circuit-accent/30 hover:bg-circuit-accent/10 transition-all duration-300 uppercase tracking-wider text-sm inline-block text-center"
          >
            Register Now
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-lg mx-auto animate-slide-up" style={{ animationDelay: '0.6s' }}>
          {[
            { num: '12+', label: 'Programs Offered' },
            { num: '500+', label: 'Students Trained' },
            { num: '100%', label: 'Practical Training' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-orbitron font-bold text-2xl sm:text-3xl text-circuit-accent">{stat.num}</div>
              <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-circuit-accent/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

// ----- SECTION HEADING -----

function SectionHeading({ badge, title, subtitle }) {
  return (
    <div className="text-center mb-16 reveal">
      {badge && (
        <span className="inline-block px-4 py-1 rounded-full border border-circuit-accent/20 bg-circuit-accent/5 text-circuit-accent text-xs uppercase tracking-widest font-roboto mb-4">
          {badge}
        </span>
      )}
      <h2 className="font-orbitron font-bold text-3xl sm:text-4xl text-white text-glow">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto font-roboto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-6 mx-auto w-24 h-0.5 bg-gradient-to-r from-transparent via-circuit-accent to-transparent"></div>
    </div>
  );
}

// ----- ABOUT US -----

function AboutUs() {
  const ref = useReveal();

  const features = [
    { icon: <svg className="w-8 h-8 text-circuit-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>, title: 'Modern Labs', desc: 'State-of-the-art computer labs with up-to-date hardware and licensed software.' },
    { icon: <svg className="w-8 h-8 text-circuit-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>, title: 'Expert Faculty', desc: 'Industry-experienced trainers bringing real-world knowledge to every class.' },
    { icon: <svg className="w-8 h-8 text-circuit-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>, title: 'Certification', desc: 'Recognized diploma and certificate programs to boost your career credentials.' },
    { icon: <svg className="w-8 h-8 text-circuit-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>, title: 'Placement Support', desc: 'Career guidance and job placement assistance for every graduating student.' },
  ];

  return (
    <section id="about" className="pt-12 md:pt-16 pb-6 md:pb-8" ref={ref}>
      <div className="section-container">
        <SectionHeading
          badge="Who We Are"
          title="About CSC"
          subtitle="CSC Computer Software College is a premier technology training institute in Vellore, dedicated to building job-ready IT professionals through industry-aligned programs."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-12">
          {/* Text */}
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-orbitron font-semibold text-xl text-circuit-accent mb-4">Our Mission</h3>
              <p className="text-slate-300 leading-relaxed font-roboto mb-6">
                To provide affordable, high-quality computer education that empowers students and professionals with practical, job-ready skills. From Full Stack Development to AI & Data Science, we cover the technologies that matter most in today's job market.
              </p>
              <h3 className="font-orbitron font-semibold text-xl text-circuit-accent mb-4">Our Vision</h3>
              <p className="text-slate-300 leading-relaxed font-roboto">
                To become the most trusted computer training institute in Tamil Nadu - known for producing skilled, confident, and employable technology professionals who drive innovation in the software industry.
              </p>
            </div>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feat, i) => (
              <div
                key={feat.title}
                className="glass-card rounded-xl p-5 card-glow hover:-translate-y-1 transition-all duration-300 reveal"
                style={{ transitionDelay: `${0.15 * (i + 1)}s` }}
              >
                <div className="text-3xl mb-3">{feat.icon}</div>
                <h4 className="font-roboto font-bold text-white text-sm mb-1">{feat.title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ----- COURSES -----

function CourseCard({ icon, code, title, subjects, duration, color, index }) {
  const subjectList = subjects.split(', ');

  return (
    <div
      className="glass-card rounded-2xl overflow-hidden card-glow hover:-translate-y-2 transition-all duration-300 group reveal border border-transparent hover:border-circuit-accent/30 flex flex-col"
      style={{ transitionDelay: `${0.05 * index}s` }}
    >
      {/* Color accent bar */}
      <div className={`h-1 bg-gradient-to-r ${color}`}></div>

      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <span className="text-3xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">{icon}</span>
          <div>
            <span className={`inline-block text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
              {code}
            </span>
            <h3 className="font-roboto font-semibold text-white text-sm leading-snug mt-0.5">{title}</h3>
          </div>
        </div>

        {/* Subjects as tags */}
        <div className="flex flex-wrap gap-1.5 mb-4 content-start items-start">
          {subjectList.map((subj) => (
            <span key={subj} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-700/60 text-slate-300 border border-slate-600/40 flex-none leading-tight">
              {subj.trim()}
            </span>
          ))}
        </div>

        {/* Duration */}
        <div className="flex items-center gap-2 pt-3 border-t border-slate-700/50 mt-auto">
          <svg className="w-4 h-4 text-circuit-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-circuit-accent text-xs font-medium uppercase tracking-wider">{duration}</span>
        </div>
      </div>
    </div>
  );
}

function Courses() {
  const ref = useReveal();

  return (
    <section id="courses" className="pt-6 md:pt-8 pb-10 md:pb-12" ref={ref}>
      <div className="section-container">
        <SectionHeading
          badge="What We Teach"
          title="Our Programs"
          subtitle="Industry-aligned diploma and certification programs designed to build practical, job-ready skills - from Full Stack Development to AI & Data Science."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.map((course, i) => (
            <CourseCard key={course.code} {...course} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ----- STAFF -----

function StaffCard({ name, role, desc, index }) {
  return (
    <div
      className="glass-card rounded-2xl p-8 text-center card-glow hover:-translate-y-1 transition-all duration-300 group reveal border border-transparent hover:border-circuit-accent/30 flex flex-col h-full"
      style={{ transitionDelay: `${0.1 * index}s` }}
    >
      <h3 className="font-orbitron font-bold text-xl text-white tracking-wide">{name}</h3>
      <div className="mt-2 mb-4">
        <span className="inline-block font-roboto text-xs font-bold uppercase tracking-widest text-circuit-dark bg-circuit-accent py-1 px-3 rounded-full shadow-[0_0_10px_rgba(0,212,255,0.3)]">
          {role}
        </span>
      </div>
      <p className="font-roboto text-sm text-slate-400 leading-relaxed mt-auto">{desc}</p>
    </div>
  );
}

function Staff() {
  const ref = useReveal();

  return (
    <section id="staff" className="py-10 md:py-12" ref={ref}>
      <div className="section-container">
        <SectionHeading
          badge="Our Team"
          title="Expert Faculty"
          subtitle="Meet the experienced professionals who make CSC a centre of excellence in computer education."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STAFF.map((member, i) => (
            <StaffCard key={member.name} {...member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ----- CONTACT -----

function Contact() {
  const ref = useReveal();

  const contactItems = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: 'Phone',
      value: '8870472433 / 8870472431',
      href: 'tel:+918870472433',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: 'Address',
      value: '39/C, Elangovadigal Street, Pulavar Nagar, Vellore, Tamil Nadu',
      href: 'https://www.google.com/maps/search/39+C+Elangovadigal+Street+Pulavar+Nagar+Vellore+Tamil+Nadu',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: 'Email',
      value: 'cscrangapuram@gmail.com',
      href: 'mailto:cscrangapuram@gmail.com',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      label: 'Working Hours',
      value: 'Mon - Sat: 9:00 AM - 8:00 PM',
      href: '#',
    },
  ];

  return (
    <section id="contact" className="py-10 md:py-12" ref={ref}>
      <div className="section-container">
        <SectionHeading
          badge="Get In Touch"
          title="Contact Us"
          subtitle="Have questions about our programs or want to visit the college? Reach out - we would love to hear from you."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {contactItems.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="glass-card rounded-xl p-6 flex items-start gap-4 card-glow hover:-translate-y-1 transition-all duration-300 group reveal border border-transparent hover:border-circuit-accent/20"
              style={{ transitionDelay: `${0.1 * i}s` }}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-circuit-accent/10 flex items-center justify-center text-circuit-accent group-hover:bg-circuit-accent/20 transition-colors duration-300">
                {item.icon}
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-circuit-accent font-medium mb-1">{item.label}</p>
                <p className="text-slate-300 font-roboto text-sm leading-relaxed">{item.value}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ----- REGISTRATION -----

function Registration() {
  const ref = useReveal();

  return (
    <section id="registration" className="py-10 md:py-12" ref={ref}>
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeading
            badge="Enroll Now"
            title="Registration"
            subtitle="Ready to start your tech career? Register today and join the next batch at CSC Computer Software College, Vellore."
          />

          <div className="glass-card rounded-2xl p-8 md:p-12 neon-border reveal">
            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              {[
                { icon: <svg className="w-6 h-6 text-circuit-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, text: 'Flexible batch timings' },
                { icon: <svg className="w-6 h-6 text-circuit-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>, text: 'Easy enrollment process' },
                { icon: <svg className="w-6 h-6 text-circuit-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>, text: 'Hands-on project-based learning' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 justify-center sm:justify-start">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-slate-300 text-sm font-roboto">{item.text}</span>
                </div>
              ))}
            </div>

            <p className="text-slate-400 font-roboto mb-8 leading-relaxed">
              Click the button below to open our registration form. Fill in your details and our team will reach out to you within 24 hours to confirm your enrollment and batch schedule.
            </p>

            {/* CTA Button */}
            <a
              id="register-now-btn"
              href="https://docs.google.com/forms/d/e/1FAIpQLSdy19RCFyL9CaJAkpFfww3Y5IkDN_o1orUuVaHLXRCfAyTh4Q/viewform?usp=publish-editor"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow inline-flex items-center gap-3 px-10 py-4 rounded-xl font-roboto font-bold text-circuit-dark uppercase tracking-wider text-sm animate-pulse-glow"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Register Now
            </a>

            <p className="mt-4 text-slate-500 text-sm font-roboto">
              Or call us directly: <a href="tel:+918870472433" className="text-circuit-accent hover:underline">8870472433</a> / <a href="tel:+918870472431" className="text-circuit-accent hover:underline">8870472431</a>
            </p>

            <p className="mt-2 text-xs text-slate-600">
              You will be redirected to a secure Google Form
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----- FOOTER -----

function Footer() {
  return (
    <footer className="border-t border-circuit-accent/10 bg-circuit-dark/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Branding */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="assets/csc_logo.png" alt="CSC Logo" className="h-10 w-auto object-contain" />
              <div className="flex flex-col">
                <span className="font-orbitron font-bold text-xl tracking-wider text-white leading-tight">CSC</span>
                <span className="text-[10px] text-slate-400 tracking-widest uppercase leading-tight">Computer Software College</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed font-roboto">
              CSC Computer Software College, Vellore - your gateway to a successful career in software technology.
            </p>
            <p className="text-slate-500 text-xs mt-3 font-roboto">
              39/C, Elangovadigal Street, Pulavar Nagar, Vellore, Tamil Nadu
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-orbitron font-semibold text-sm text-white mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-slate-400 hover:text-circuit-accent text-sm transition-colors duration-200 font-roboto">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-orbitron font-semibold text-sm text-white mb-4 uppercase tracking-wider">Contact</h4>
            <div className="space-y-2 mb-6">
              <a href="tel:+918870472433" className="block text-slate-400 hover:text-circuit-accent text-sm transition-colors font-roboto">Phone: 8870472433</a>
              <a href="tel:+918870472431" className="block text-slate-400 hover:text-circuit-accent text-sm transition-colors font-roboto">Phone: 8870472431</a>
            </div>

            <h4 className="font-orbitron font-semibold text-sm text-white mb-3 uppercase tracking-wider">Follow Us</h4>
            <div className="flex gap-3">
              {/* Facebook */}
              <a href="#" className="w-10 h-10 rounded-lg bg-circuit-accent/10 flex items-center justify-center text-circuit-accent hover:bg-circuit-accent/20 transition-colors duration-300" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </a>
              {/* Instagram */}
              <a href="https://www.instagram.com/csc_rangapuram_vellore?igsh=MWV1ZjdnZ2tmcDN4NA==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-circuit-accent/10 flex items-center justify-center text-circuit-accent hover:bg-circuit-accent/20 transition-colors duration-300" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
              </a>
              {/* YouTube */}
              <a href="#" className="w-10 h-10 rounded-lg bg-circuit-accent/10 flex items-center justify-center text-circuit-accent hover:bg-circuit-accent/20 transition-colors duration-300" aria-label="YouTube">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
              </a>
              {/* WhatsApp */}
              <a href="https://wa.me/918870472433" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-circuit-accent/10 flex items-center justify-center text-circuit-accent hover:bg-circuit-accent/20 transition-colors duration-300" aria-label="WhatsApp">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-circuit-accent/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs font-roboto">
            &copy; 2026 CSC Computer Software College, Vellore. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs font-roboto">
            Designed for technology education
          </p>
        </div>
      </div>
    </footer>
  );
}

// ----- APP -----

function App() {
  return (
    <React.Fragment>
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <Courses />
        <Staff />
        <Contact />
        <Registration />
      </main>
      <Footer />
    </React.Fragment>
  );
}

// ----- MOUNT -----

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
