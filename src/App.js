import './App.css';
import { useState } from 'react';
import MagicBento from './MagicBento';
import AnimatedList from './AnimatedList';

function App() {
  const [openSection, setOpenSection] = useState('');

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? '' : section);
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const experienceCards = [
    {
      color: '#0a1628',
      title: 'Johns Hopkins Transplant Research Center',
      description: 'Clinical Research Coordinating Intern | Jun-Aug 2023 | Baltimore, MD • Conducted Phase 3 trials for fungal sepsis treatment • Patient recruitment & EPIC data systems • IRB compliance & regulatory standards • Shadowed Dr. Ostrander & Dr. Avery',
      label: 'Research'
    },
    {
      color: '#0a1628',
      title: 'Medstar Health Medical Center',
      description: 'Hospital Volunteer & Surgical Observer | Jan-Feb 2024 | Chevy Chase, MD • Observed orthopedic surgical procedures • Pre-operative patient preparation training • Hospital operations & appointment scheduling • Operating room protocol exposure',
      label: 'Clinical'
    },
    {
      color: '#0a1628',
      title: 'Sibley Memorial Hospital',
      description: 'Physician Shadow | April 2023 | Washington, DC • Neurosurgery patient rounds assistance • Inpatient & outpatient care observation • Pre & post operative consultation training • Patient-doctor communication development',
      label: 'Shadow'
    }
  ];

  const leadershipCards = [
    {
      color: '#0a1628',
      title: 'Illuminate Youth Mentoring Program',
      description: 'Co-founder | Oct 2023 - April 2025 • Established mentoring for 35+ students • Maintained 2:1 student-tutor ratio • Created workplans for IOWA, CogAT, SOLS • Facilitated middle school transition support',
      label: 'Founder'
    },
    {
      color: '#0a1628',
      title: 'FBLA - VP of Activities',
      description: 'Vice President | Sept 2023 - May 2025 • 1st Place Regional & State Winner • Top 20 Nationals placement • Coordinated competitions & field trips • Established service projects & fundraising',
      label: 'Leadership'
    },
    {
      color: '#0a1628',
      title: 'UN CCPR-142 Co-Representative',
      description: 'Lead Researcher | 2024 • Led team of 3 on Turkey humanitarian report • Presented to UN HR Committee in Geneva • Secured 2 accepted recommendations • Collaborated with Turkish Delegation',
      label: 'Research'
    },
    {
      color: '#0a1628',
      title: 'IB Diploma Extended Essay',
      description: 'Research Scholar | 2024 • Conducted primary & secondary research • Analyzed Alan Mulally\'s Ford turnaround • Focused on organizational culture • Studied managerial leadership traits',
      label: 'Academic'
    }
  ];

  const experienceItems = [
    {
      title: 'Johns Hopkins Transplant Research Center',
      subtitle: 'Clinical Research Coordinating Intern | Jun-Aug 2023 | Baltimore, MD',
      points: [
        'Conducted Phase 3 clinical trials for novel PDT variation treating fungal sepsis',
        'Recruited and enrolled participants through daily patient rounds',
        'Managed patient data using EPIC and Excel ensuring accurate records',
        'Attended IRB meetings as note-taker learning regulatory compliance',
        'Shadowed Dr. Darin Ostrander and Dr. Robin Avery in clinical & operative procedures'
      ]
    },
    {
      title: 'Medstar Health Medical Center',
      subtitle: 'Hospital Volunteer & Surgical Observer | Jan-Feb 2024 | Chevy Chase, MD',
      points: [
        'Observed orthopedic surgeon during live surgical procedures',
        'Completed pre-operative preparation training course',
        'Supported hospital operations through call management and appointment scheduling',
        'Gained exposure to operating room protocols and sterile environments'
      ]
    },
    {
      title: 'Sibley Memorial Hospital',
      subtitle: 'Physician Shadow | April 2023 | Washington, DC',
      points: [
        'Assisted neurosurgeon during daily patient rounds in hospital',
        'Witnessed patient-doctor interactions in inpatient and outpatient settings',
        'Received training through pre and post operative case discussions',
        'Developed understanding of effective medical communication strategies'
      ]
    }
  ];

  const leadershipItems = [
    {
      title: 'Illuminate Youth Mentoring Program',
      subtitle: 'Co-founder | Oct 2023 - April 2025',
      points: [
        'Established afterschool mentoring program helping 35+ middle school students',
        'Directed weekly tutor groups maintaining 2:1 student-to-tutor ratio',
        'Created customized workplans for IOWA, CogAT, and SOLS exam preparation',
        'Facilitated smooth transition support for incoming middle school students'
      ]
    },
    {
      title: 'FBLA - VP of Activities',
      subtitle: 'Vice President | Sept 2023 - May 2025',
      points: [
        'Won 1st Place at Regional and State competitions',
        'Achieved Top 20 placement at National FBLA competition',
        'Coordinated field trips and competitive workshops for chapter members',
        'Established community service projects and fundraising initiatives'
      ]
    },
    {
      title: 'UN CCPR-142 Co-Representative',
      subtitle: 'Lead Researcher - Centre for Voter Initiative and Action | 2024',
      points: [
        'Led team of 3 researchers to draft comprehensive humanitarian report on Turkey',
        'Presented findings to UN Human Rights Committee in Geneva, Switzerland',
        'Successfully secured 2 accepted recommendations from delegation',
        'Collaborated directly with Turkish Delegation representatives'
      ]
    },
    {
      title: 'IB Diploma Extended Essay',
      subtitle: 'Research Scholar | 2024',
      points: [
        'Conducted primary and secondary research on corporate turnaround strategies',
        'Analyzed Alan Mulally\'s transformative leadership at Ford Motor Company (2008)',
        'Focused research on organizational culture and change management',
        'Examined key managerial traits driving successful business transformation'
      ]
    }
  ];

  const awardsCards = [
    {
      color: '#0a1628',
      title: 'FBLA',
      description: '1st Place Regional & State Winner | Top 20 at Nationals in Sports & Entertainment Management',
      label: 'Competition'
    },
    {
      color: '#0a1628',
      title: 'PVSA',
      description: 'Bronze Level Recognition | 100+ Hours of Civic Engagement & Congressional Advocacy',
      label: 'Service'
    },
    {
      color: '#0a1628',
      title: 'Fairfax County',
      description: 'Board of Supervisors Formal Resolution Recognition | Commended for Advocacy & Lobbying Excellence',
      label: 'Government'
    },
    {
      color: '#0a1628',
      title: 'National Merit',
      description: 'Commended Student Recognition | Academic Excellence & Achievement',
      label: 'Academic'
    },
    {
      color: '#0a1628',
      title: 'Honor Roll',
      description: 'Consistent Honor Roll Student | 4-Year Varsity Student Athlete',
      label: 'Achievement'
    }
  ];

  const skillsAndCerts = [
    'Clinical Research Coordination & Protocol Management',
    'CITI Program Certified: Clinical Research Coordinator',
    'Good Clinical Practice (GCP) and ICH Guidelines',
    'Human Subject Research - Biomedical Focus',
    'Design and Interpretations of Clinical Trials',
    'EPIC Electronic Health Records Management',
    'Advanced Excel for Data Analysis & Management',
    'IRB Compliance & Regulatory Standards',
    'Patient Recruitment & Enrollment Strategies',
    'Medical Communication & Documentation',
    'Research Data Collection & Organization',
    'Native Proficiency in Telugu Language'
  ];

  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <img src="/logo.svg" alt="Pritish Chemakura Logo" className="nav-logo" />
          </div>
          <div className="nav-links">
            <button onClick={() => scrollToSection('about')}>About</button>
            <button onClick={() => scrollToSection('experience')}>Experience</button>
            <button onClick={() => scrollToSection('leadership')}>Leadership</button>
            <button onClick={() => scrollToSection('achievements')}>Awards</button>
            <button onClick={() => scrollToSection('skills')}>Skills</button>
            <button onClick={() => scrollToSection('contact')}>Contact</button>
          </div>
        </div>
      </nav>

      <header className="header">
        <div className="container">
          <div className="hero-content">
            <h1 className="name">
              <span className="name-first">PRITISH</span>
              <span className="name-last">CHEMAKURA</span>
            </h1>
            <p className="title">Premed Biochemistry Student | Clinical Research Enthusiast</p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => scrollToSection('contact')}>Get In Touch</button>
              <button className="btn-secondary" onClick={() => scrollToSection('experience')}>View Experience</button>
            </div>
          </div>
        </div>
      </header>

      <main className="container">
        <section id="about" className="section about-section">
          <h2>About Me</h2>
          <div className="about-content">
            <p>I'm a passionate premed student pursuing a Bachelor's in Biochemistry at The University of Texas at Austin, with a minor in Business and Public Policy. My journey in medicine has been shaped by hands-on clinical research experience and a deep commitment to advancing healthcare through research and patient care.</p>
            <div className="education-cards">
              <div className="card">
                <h3>University of Texas at Austin</h3>
                <p>B.S. Biochemistry | Minor: Business & Public Policy</p>
                <span className="year">2025 - 2029</span>
              </div>
              <div className="card">
                <h3>George C. Marshall High School</h3>
                <p>GPA: 4.08 | SAT: 1500</p>
                <span className="year">Graduated 2025</span>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section experience-section">
          <h2>Clinical Experience</h2>
          <div className="accordion">
            {experienceItems.map((item, index) => (
              <div key={index} className={`accordion-item ${openSection === `exp-${index}` ? 'active' : ''}`}>
                <button className="accordion-header" onClick={() => toggleSection(`exp-${index}`)}>
                  <div className="accordion-title">
                    <h3>{item.title}</h3>
                  </div>
                  <span className="accordion-icon">{openSection === `exp-${index}` ? '−' : '+'}</span>
                </button>
                <div className="accordion-content">
                  <p className="role">{item.subtitle}</p>
                  <ul>
                    {item.points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="leadership" className="section leadership-section">
          <h2>Leadership & Projects</h2>
          <div className="accordion">
            {leadershipItems.map((item, index) => (
              <div key={index} className={`accordion-item ${openSection === `lead-${index}` ? 'active' : ''}`}>
                <button className="accordion-header" onClick={() => toggleSection(`lead-${index}`)}>
                  <div className="accordion-title">
                    <h3>{item.title}</h3>
                  </div>
                  <span className="accordion-icon">{openSection === `lead-${index}` ? '−' : '+'}</span>
                </button>
                <div className="accordion-content">
                  <p className="role">{item.subtitle}</p>
                  <ul>
                    {item.points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="achievements" className="section achievements-section">
          <h2>Honors & Awards</h2>
          <MagicBento
            cardData={awardsCards}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            clickEffect={true}
            enableMagnetism={true}
            glowColor="42, 82, 152"
          />
        </section>

        <section id="skills" className="section skills-section">
          <h2>Skills & Certifications</h2>
          <div className="animated-list-wrapper-full">
            <AnimatedList
              items={skillsAndCerts.map(skill => <p className="list-item-text">{skill}</p>)}
              showGradients={true}
              enableArrowNavigation={false}
              displayScrollbar={false}
            />
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <h2>Get In Touch</h2>
          <div className="contact-grid">
            <a href="mailto:pritishchemakura@utexas.edu" className="contact-card">
              <div className="contact-icon">✉</div>
              <h4>Email</h4>
              <p>pritishchemakura@utexas.edu</p>
            </a>
            <a href="tel:703-473-2739" className="contact-card">
              <div className="contact-icon">📱</div>
              <h4>Phone</h4>
              <p>(703) 473-2739</p>
            </a>
            <a href="https://linkedin.com/in/pritishchemakura" target="_blank" rel="noopener noreferrer" className="contact-card">
              <div className="contact-icon">💼</div>
              <h4>LinkedIn</h4>
              <p>linkedin.com/in/pritishchemakura</p>
            </a>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h4>Location</h4>
              <p>Vienna, VA</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Pritish Chemakura. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
