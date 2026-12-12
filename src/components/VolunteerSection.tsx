import { useState } from 'react';
import { 
  HeartHandshake, 
  MapPin, 
  Calendar, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Palette, 
  Leaf, 
  Apple, 
  MessagesSquare, 
  ShieldAlert, 
  Heart, 
  Baby, 
  ThermometerSun, 
  Activity, 
  Award, 
  Ban, 
  ShieldCheck, 
  TrafficCone, 
  Smile, 
  Gift, 
  Droplet, 
  Users, 
  Hourglass, 
  Music,
  Grid,
  ListFilter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VolunteerItem {
  title: string;
  role: string;
  year: string;
  description: string;
  icon: any;
  category: 'advocacy' | 'healthcare' | 'outreach' | 'leadership';
  message: string;
}

export function VolunteerSection() {
  const [activeTab, setActiveTab] = useState<'grid' | 'timeline'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const volunteers: VolunteerItem[] = [
    {
      title: "Content Team Member & Host — TEDxFISAT 2026",
      role: "Content Team Member & Host • Federal Institute of Science and Technology (FISAT)",
      year: "2026",
      description: "Helping Shape the Story, Then Telling It. As a member of the Content Team and a Host for TEDxFISAT 2026, I contributed to both the narrative behind the event and the experience delivered on stage.",
      icon: Users,
      category: "leadership",
      message: "TEDx events are built on ideas, but ideas require structure, communication, and presentation to reach their audience effectively.\n\nAs part of the Content Team for TEDxFISAT 2026, I contributed to the development of event communications, content strategy, promotional materials, and narrative elements that supported the event's identity and outreach efforts. The role required ensuring that the event's messaging remained consistent with its theme while effectively engaging attendees, speakers, and the wider community.\n\nAlongside content responsibilities, I also served as a Host during the event, facilitating stage proceedings, introducing segments, and helping maintain audience engagement throughout the program. The combination of content creation and live presentation provided a unique opportunity to contribute to both the planning and execution of the TEDx experience.\n\nHaving previously served in multiple capacities within TEDxFISAT, the 2026 edition represented a continuation of my journey within the platform—contributing not only to how the event was presented, but also to how its ideas were communicated and experienced.\n\nSome people tell stories. Others build the stage for them. This role allowed me to do both."
    },
    {
      title: "Content & Documentation Team, Program Committee & Host — TEDxFISAT 2025",
      role: "Content & Documentation, Program Committee & Host • Federal Institute of Science and Technology (FISAT)",
      year: "2025",
      description: "From Building the Event to Taking the Stage. TEDxFISAT 2025 marked a progression from volunteer to multi-functional organizer, contributing across content, documentation, program operations, and event hosting.",
      icon: Users,
      category: "leadership",
      message: "Large-scale events succeed when multiple teams operate as a single system. At TEDxFISAT 2025, I had the opportunity to contribute across several of those layers.\n\nAs a member of the Content & Documentation Team, I supported the development of event communications, documentation, and organizational records that captured the journey of the event from planning to execution. Simultaneously, as part of the Program Committee, I contributed to the operational planning and coordination required to deliver a seamless TEDx experience for speakers, attendees, and organizers alike.\n\nBeyond committee responsibilities, I also served as a Host during the event, stepping into an audience-facing role that required stage presence, communication, and real-time adaptability. The transition from working behind the scenes to representing the event from the stage provided a unique perspective on how planning and execution converge during a live program.\n\nThe experience reflected a full-circle journey within TEDxFISAT—from learning how an event is built as a first-year volunteer to actively shaping and presenting one as part of its organizing team.\n\nSome roles happen behind the curtain. Others happen under the spotlight. TEDxFISAT 2025 offered the opportunity to experience both."
    },
    {
      title: "Program Committee Volunteer — TEDxFISAT 2024",
      role: "Program Committee • Federal Institute of Science and Technology (FISAT)",
      year: "2024",
      description: "Selected Before I Had Seniority. As a first-year student, I was one of only four freshmen selected to be part of the TEDxFISAT 2024 organizing team, contributing to the Program Committee responsible for shaping the event experience.",
      icon: Users,
      category: "leadership",
      message: "TEDx events are built long before the audience enters the auditorium. Behind every speaker session and seamless transition lies months of planning, coordination, and execution.\n\nAs a Program Committee Volunteer for TEDxFISAT 2024, I contributed to the team responsible for supporting the development and execution of the event's programming. What made the opportunity particularly meaningful was its selectivity: despite being a first-year student, I was among only four freshmen chosen to join the organizing committee.\n\nWorking alongside senior students and organizers provided early exposure to large-scale event planning, stakeholder coordination, and the operational standards required to deliver a TEDx experience. The role involved supporting program logistics, assisting committee activities, and contributing to the preparation that transformed an idea into a stage-ready event.\n\nFor a first-year student, the experience offered more than event-management exposure—it provided an early introduction to working within high-performing teams where initiative, reliability, and attention to detail mattered more than seniority.\n\nBefore I ever hosted a TEDx event, I learned how one was built."
    },
    {
      title: "Cultural Tamil Nadu Promotion",
      role: "President • Young Indians (Yi), CPS Anna Nagar",
      year: "2021–2023",
      description: "Preserving Heritage Through Participation.",
      icon: Palette,
      category: "leadership",
      message: "Organized and coordinated cultural programs aligned with Young Indians' objective of promoting the heritage, traditions, and artistic identity of Tamil Nadu among students. The initiative celebrated the state's rich cultural legacy through performances, awareness activities, and student-led engagements that highlighted regional art forms, customs, history, and values.\n\nBy creating opportunities for students to actively participate in cultural events, the program encouraged a deeper appreciation of Tamil Nadu's diverse traditions while fostering a sense of cultural pride and identity. The initiative demonstrated the importance of preserving heritage not only through awareness, but through active participation and celebration.\n\nCulture survives when it is experienced, shared, and passed forward. This initiative sought to do all three."
    },
    {
      title: "Earth Day Initiative",
      role: "President • Young Indians (Yi), CPS Anna Nagar",
      year: "2021–2023",
      description: "Turning Environmental Responsibility into Everyday Action.",
      icon: Leaf,
      category: "advocacy",
      message: "Led and organized Earth Day awareness initiatives aimed at encouraging environmental consciousness among students and the wider school community. The program focused on educating participants about sustainability, conservation, responsible resource consumption, and the collective responsibility of protecting the planet for future generations.\n\nThrough awareness campaigns, discussions, and student engagement activities, participants were encouraged to understand the environmental challenges facing the world and explore practical ways to contribute toward a more sustainable future. The initiative emphasized that environmental stewardship begins with individual actions and grows through collective commitment.\n\nBy connecting global environmental concerns with everyday habits, the program sought to inspire students to become more conscious, responsible, and proactive citizens in the effort to protect Mother Earth."
    },
    {
      title: "Nutritional & Healthy Eating",
      role: "President • Young Indians (Yi), CPS Anna Nagar",
      year: "2021–2023",
      description: "Changing Habits Through Awareness.",
      icon: Apple,
      category: "healthcare",
      message: "Organized and coordinated nutritional awareness initiatives aimed at educating students about the long-term benefits of healthy eating and the risks associated with excessive consumption of junk food. The campaign focused on promoting balanced diets, informed food choices, and the importance of nutrition in supporting physical health, academic performance, and overall well-being.\n\nThrough awareness sessions and interactive discussions, students were encouraged to critically evaluate their dietary habits and understand the role nutrition plays in maintaining a healthy lifestyle. The initiative aligned with Young Indians' commitment to fostering responsible decision-making and holistic development among young people.\n\nSmall choices made every day often have the greatest impact over time. This initiative sought to ensure those choices were informed ones."
    },
    {
      title: "Current Affairs & Debate",
      role: "President • Young Indians (Yi), CPS Anna Nagar",
      year: "2021–2023",
      description: "Creating a Space for Informed Perspectives.",
      icon: MessagesSquare,
      category: "leadership",
      message: "Led and organized discussions and debate sessions centered on contemporary national and global issues, providing students with a platform to engage critically with current affairs beyond the classroom curriculum. The initiative encouraged participants to explore diverse viewpoints, analyze real-world developments, and articulate informed opinions on topics shaping society, governance, technology, and public policy.\n\nBy fostering structured dialogue and respectful debate, the program helped students strengthen their communication, research, and critical-thinking skills while developing a deeper understanding of the world around them. The sessions reflected Young Indians' mission of nurturing socially aware and intellectually engaged future leaders capable of contributing thoughtfully to public discourse."
    },
    {
      title: "Child Safety Theatre",
      role: "President • Young Indians (Yi), CPS Anna Nagar",
      year: "2021–2023",
      description: "Teaching a Serious Lesson Through Storytelling.",
      icon: ShieldAlert,
      category: "advocacy",
      message: "Conceptualized and coordinated a child-safety awareness initiative designed for children aged 8–10, using theatre as an engaging and age-appropriate educational medium. Recognizing the sensitivity of the topic, the program moved beyond traditional presentations and employed a professionally staged awareness play to communicate the concepts of Good Touch and Bad Touch in a manner that was both accessible and impactful.\n\nThe initiative involved coordinating external actors and managing the execution of the performance to ensure that the message was delivered effectively while remaining appropriate for young audiences. By combining education with storytelling, the program created an interactive learning experience that encouraged awareness, understanding, and open conversation around personal safety.\n\nThe project demonstrated how creative approaches can make difficult but important conversations more approachable, helping children develop awareness in a safe and supportive environment."
    },
    {
      title: "Stray Animal Welfare",
      role: "President • Young Indians (Yi), CPS Anna Nagar",
      year: "2021–2023",
      description: "Compassion Beyond Human Communities.",
      icon: Heart,
      category: "outreach",
      message: "Led awareness initiatives focused on the welfare and protection of stray animals, encouraging students to develop a more compassionate and responsible approach toward animals in their communities. The program highlighted issues surrounding animal welfare, humane treatment, responsible coexistence, and the challenges faced by stray animals in urban environments.\n\nThrough discussions and awareness activities, participants were introduced to the importance of empathy, community responsibility, and the role individuals can play in supporting animal welfare initiatives. The effort reflected Young Indians' broader commitment to creating socially conscious leaders who recognize responsibility not only toward people, but also toward the wider ecosystem they inhabit."
    },
    {
      title: "Children's Health Orientation",
      role: "President • Young Indians (Yi), CPS Anna Nagar",
      year: "2021–2023",
      description: "Supporting Student Well-Being Through Teacher Awareness.",
      icon: Baby,
      category: "healthcare",
      message: "Organized and coordinated a specialized orientation session on children's health for educators, conducted by a professional pediatrician. The session focused on topics related to student well-being, physical development, health awareness, and the role educators play in identifying and addressing common health concerns among children.\n\nBy connecting healthcare expertise with the educational environment, the initiative provided teachers with valuable insights that could support healthier and more informed learning spaces. The program reflected Young Indians' commitment to promoting holistic development by extending awareness efforts beyond students and into the broader educational community."
    },
    {
      title: "Climate Change Education",
      role: "President • Young Indians (Yi), CPS Anna Nagar",
      year: "2021–2023",
      description: "Understanding a Global Challenge Through Local Conversations.",
      icon: ThermometerSun,
      category: "advocacy",
      message: "Organized and coordinated a Climate Change Awareness Session under the Young Indians chapter, aimed at educating students about one of the most pressing challenges facing the modern world. The session explored the causes and consequences of climate change, the importance of sustainable practices, and the role individuals can play in environmental stewardship.\n\nThrough discussions and interactive learning, participants were encouraged to think critically about environmental responsibility and understand how small actions can collectively contribute to larger sustainability goals. The initiative aligned with Young Indians' vision of developing socially conscious youth capable of contributing to a more sustainable future."
    },
    {
      title: "Organ Donation Advocacy",
      role: "President • Young Indians (Yi), CPS Anna Nagar",
      year: "2021–2023",
      description: "Conversations That Could Save Lives.",
      icon: Activity,
      category: "healthcare",
      message: "Organized and coordinated an awareness session on the importance of organ donation in association with Frontier Lifeline Hospital, one of India's leading cardiac and transplant care institutions. The session introduced students to the medical, ethical, and social significance of organ donation while addressing common misconceptions surrounding the subject.\n\nBy bringing healthcare professionals directly into the discussion, the initiative provided participants with a deeper understanding of how organ donation transforms lives and why informed awareness remains critical in addressing the shortage of donors. The program reflected Young Indians' commitment to exposing students to real-world social and healthcare challenges through meaningful educational engagement."
    },
    {
      title: "State-Level Safety Advocacy",
      role: "President • Young Indians (Yi), CPS Anna Nagar",
      year: "2021–2023",
      description: "Turning Awareness Into Recognition.",
      icon: Award,
      category: "leadership",
      message: "Led a state-level child safety awareness initiative under Young Indians aimed at educating children, parents, and communities on personal safety and protection. The campaign leveraged digital advocacy and student participation to communicate critical awareness messages in an accessible and impactful manner.\n\nThe initiative achieved statewide recognition, with the awareness video produced as part of the campaign being selected among the winning entries and subsequently published as an exemplary resource for promoting child safety awareness. The experience demonstrated the power of youth-led advocacy in driving meaningful social impact beyond the school environment."
    },
    {
      title: "Substance Abuse Prevention",
      role: "Assistant Secretary • SEVA Social Service Club",
      year: "2019–2020",
      description: "Informed Choices Begin with Awareness.",
      icon: Ban,
      category: "advocacy",
      message: "Participated in organizing awareness sessions addressing the harmful effects of substance abuse and drug dependency.\n\nThe initiative aimed to educate students about the long-term consequences of drug use while encouraging informed decision-making and healthy lifestyle choices."
    },
    {
      title: "Child Safety Advocacy",
      role: "Assistant Secretary • SEVA Social Service Club",
      year: "2019–2020",
      description: "Creating Awareness Through Education.",
      icon: ShieldCheck,
      category: "advocacy",
      message: "Supported educational sessions focused on Good Touch and Bad Touch awareness, designed to help children better understand personal safety, boundaries, and appropriate responses to uncomfortable situations.\n\nThe program promoted awareness through age-appropriate communication and discussion."
    },
    {
      title: "Road Safety Awareness",
      role: "Assistant Secretary • SEVA Social Service Club",
      year: "2019–2020",
      description: "Safety Begins with Awareness.",
      icon: TrafficCone,
      category: "advocacy",
      message: "Contributed to awareness programs focused on road safety and responsible driving practices, emphasizing the importance of helmet usage and personal safety.\n\nThe initiative sought to educate students and community members about preventive measures that can significantly reduce road-related injuries."
    },
    {
      title: "Staff Wellness Mobilization",
      role: "Assistant Secretary • SEVA Social Service Club",
      year: "2019–2020",
      description: "Supporting Those Who Support Us.",
      icon: Smile,
      category: "healthcare",
      message: "Helped organize a free health screening initiative for the support staff and attendants of Chennai Public School.\n\nThe program aimed to promote preventive healthcare awareness while recognizing the contributions of individuals who play an important role in the school's daily operations."
    },
    {
      title: "Compassionate Care & Outreach",
      role: "Assistant Secretary • SEVA Social Service Club",
      year: "2019–2020",
      description: "Service Beyond the School Campus.",
      icon: Gift,
      category: "outreach",
      message: "In collaboration with the Rotary Club, I participated in donation drives and outreach visits to old-age homes and orphanages.\n\nThe initiative involved collecting and distributing food supplies and essential materials while spending time with residents and children, promoting compassion, community engagement, and social responsibility among students."
    },
    {
      title: "Blood Donation Mobilization",
      role: "Assistant Secretary • SEVA Social Service Club",
      year: "2019–2020",
      description: "Promoting a Gift That Saves Lives.",
      icon: Droplet,
      category: "healthcare",
      message: "As Assistant Secretary of SEVA, I contributed to the planning and execution of blood donation awareness campaigns and public rallies aimed at educating students and the community about the importance of voluntary blood donation.\n\nThe initiative focused on promoting awareness, encouraging participation, and highlighting the role of blood donors in supporting healthcare systems and saving lives."
    },
    {
      title: "Legacy Outreach Advocate",
      role: "Volunteer • St. Peter's Church, Koyambedu",
      year: "2019",
      description: "Four Years of Service, One Lasting Lesson.",
      icon: Hourglass,
      category: "outreach",
      message: "Completed a fourth consecutive year of participation in orphanage orphanage outreach programs organized by St. Peter's Church, Koyambedu.\n\nOver the years, I contributed to community visits, welfare initiatives, donation activities, festive celebrations, and engagement programs aimed at supporting children in care homes.\n\nLooking back, the experience was less about individual events and more about understanding the value of sustained service, compassion, and the responsibility each person has toward their community. The lessons learned through these engagements would later influence my continued involvement in volunteerism, awareness campaigns, and community-impact initiatives throughout school and college."
    },
    {
      title: "Palliative & Hospice Comfort Visit",
      role: "Volunteer • Celestial Voices Choir",
      year: "2018",
      description: "Bringing Solace and Song to Jeevodaya.",
      icon: HeartHandshake,
      category: "outreach",
      message: "On Sunday, 2 December 2018, I participated in a charity visit to Jeevodaya Palliative and Hospice Care alongside the Celestial Voices choir.\n\nOur visit was centered on providing companionship, comfort, and musical outreach to patients undergoing palliative and hospice care. Sharing songs and music offered a subtle yet warm touch of joy and solace in a sensitive, deeply empathetic setting.\n\nThe experience highlighted the therapeutic power of music and presence, reinforcing the profound impact of showing kindness and building small bridges of connection with individuals navigating challenging life stages.\n\nIt stands as a reminder that simple gifts of song, time, and attention are among the most meaningful forms of service."
    }
  ];

  const categories = [
    { id: 'all', label: 'All Services', count: volunteers.length },
    { id: 'leadership', label: 'Youth Leadership', count: volunteers.filter(v => v.category === 'leadership').length },
    { id: 'advocacy', label: 'Social Advocacy', count: volunteers.filter(v => v.category === 'advocacy').length },
    { id: 'healthcare', label: 'Health & Wellness', count: volunteers.filter(v => v.category === 'healthcare').length },
    { id: 'outreach', label: 'Community Outreach', count: volunteers.filter(v => v.category === 'outreach').length }
  ];

  const filteredVolunteers = volunteers.filter(
    v => selectedCategory === 'all' || v.category === selectedCategory
  );

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full relative py-12 md:py-0 text-left">
      {/* Header Section */}
      <section className="space-y-4 mb-10">
        <div className="flex items-center gap-4 text-[#b5d0fd]">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#b5d0fd] font-bold">VOLUNTEER &amp; CIVIC LEADERSHIP</span>
          <div className="h-[1px] w-20 bg-[#b5d0fd] opacity-30"></div>
        </div>
        <h1 className="font-serif text-5xl md:text-6xl text-white font-light tracking-wide">Volunteer <span className="text-brand-green italic font-normal">Services</span></h1>
        <p className="font-serif text-lg md:text-xl text-white/80 italic font-light max-w-2xl border-l-2 border-[#b5d0fd] pl-6 py-2 leading-relaxed tracking-wide">
          "A lifelong dedication to social mobilization, health initiatives, public awareness workshops, and community-centered civic action."
        </p>
      </section>

      {/* Control Panel: Grid vs Timeline Toggle AND Interactive Filter Tabs */}
      <div className="border border-brand-border/40 bg-black/40 backdrop-blur-md p-6 rounded-2xl mb-12 flex flex-col gap-6">
        
        {/* Layout Swapper & Info metrics */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-border/20 pb-5">
          <div className="flex items-center gap-6">
            <div className="text-left">
              <div className="font-sans text-[11px] font-bold tracking-wider text-gray-400 font-mono uppercase">COMMITMENT INDEX</div>
              <div className="font-serif text-[28px] font-bold text-white mt-1">20+ Completed Projects</div>
            </div>
          </div>

          <div className="flex bg-black/40 p-1.5 rounded-xl border border-brand-border/60 self-start md:self-auto shrink-0">
            <button
              onClick={() => { setActiveTab('grid'); setSelectedCategory('all'); }}
              className={`flex items-center gap-2 px-4 py-2 font-mono text-[11px] font-bold tracking-widest uppercase rounded-lg transition-all ${activeTab === 'grid' ? 'bg-[#b5d0fd] text-black shadow-[0_0_8px_rgba(181,208,253,0.4)]' : 'text-gray-400 hover:text-white'}`}
            >
              <Grid size={13} />
              Organized Hub
            </button>
            <button
              onClick={() => { setActiveTab('timeline'); setSelectedCategory('all'); }}
              className={`flex items-center gap-2 px-4 py-2 font-mono text-[11px] font-bold tracking-widest uppercase rounded-lg transition-all ${activeTab === 'timeline' ? 'bg-[#b5d0fd] text-black shadow-[0_0_8px_rgba(181,208,253,0.4)]' : 'text-gray-400 hover:text-white'}`}
            >
              <ListFilter size={13} />
              Linear Timeline
            </button>
          </div>
        </div>

        {/* Filter Categories for Hub/Grid View */}
        {activeTab === 'grid' && (
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => { setSelectedCategory(cat.id); setExpandedId(null); }}
                className={`py-1.5 px-4 rounded-full font-mono text-[10px] uppercase tracking-wider border transition-all flex items-center gap-2 ${
                  selectedCategory === cat.id
                    ? 'bg-brand-surface border-brand-green text-brand-green font-bold shadow-[0_0_10px_rgba(0,223,137,0.1)]'
                    : 'bg-black/20 border-brand-border/60 text-gray-400 hover:border-gray-500 hover:text-white'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-mono ${selectedCategory === cat.id ? 'bg-brand-green/20 text-brand-green' : 'bg-white/5 text-gray-500'}`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Contents based on active tab selection */}
      <div className="relative min-h-[400px]">
        <AnimatePresence mode="wait">
          {activeTab === 'grid' ? (
            <motion.div
              key="grid-pane"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredVolunteers.map((item, index) => {
                const globalIndex = volunteers.findIndex(v => v.title === item.title);
                const isExpanded = expandedId === globalIndex;
                const IconComponent = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    layout="position"
                    onClick={() => toggleExpand(globalIndex)}
                    className={`group relative bg-brand-surface/40 hover:bg-brand-surface/70 border rounded-2xl p-6 md:p-8 cursor-pointer text-left transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                      isExpanded 
                        ? 'lg:col-span-2 border-brand-green ring-1 ring-brand-green/30 shadow-[0_0_20px_rgba(0,223,137,0.1)]' 
                        : 'border-brand-border/60 hover:border-[#b5d0fd]/40'
                    }`}
                  >
                    {/* Visual Accents */}
                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#b5d0fd]/20" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#b5d0fd]/20" />

                    <div>
                      {/* Badge Top row */}
                      <div className="flex items-center justify-between mb-5">
                        <div className={`p-2.5 rounded-xl border transition-all duration-300 bg-black/60 shadow-[inset_0_1px_3px_rgba(255,255,255,0.05)] ${
                          isExpanded ? 'border-brand-green/30 text-brand-green' : 'border-brand-border text-gray-400 group-hover:text-brand-green'
                        }`}>
                          <IconComponent size={20} className={isExpanded ? 'scale-110 duration-500' : ''} />
                        </div>
                        <div className="font-mono text-[10px] text-[#b5d0fd] bg-[#b5d0fd]/10 border border-[#b5d0fd]/20 px-3 py-1 rounded-md font-bold tracking-widest uppercase">
                          {item.year}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h3 className="font-serif text-2xl font-bold text-white tracking-wide pr-6">{item.title}</h3>
                        
                        <div>
                          <div className="font-mono text-[9px] text-[#b5d0fd] tracking-widest uppercase font-semibold">POSITION &amp; ASSIGNMENT</div>
                          <div className="font-sans text-sm text-gray-300 font-semibold line-clamp-1 truncate">{item.role}</div>
                        </div>

                        <p className="font-sans text-xs md:text-sm text-gray-400 font-light leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Expandable Message Container inside card */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-6 pt-6 border-t border-brand-border/50 text-left cursor-default"
                          onClick={(e) => e.stopPropagation()} // Stop click bubbling up to toggle
                        >
                          <div className="font-mono text-[9px] text-[#b5d0fd] tracking-widest uppercase font-semibold mb-3">RETROSPECTIVE &amp; SERVICE INSIGHTS</div>
                          <div className="font-serif text-xs md:text-sm text-gray-300 italic font-light space-y-4 pl-4 border-l-2 border-brand-green/50 leading-relaxed max-w-full overflow-hidden">
                            {item.message.split('\n\n').map((paragraph: string, idx: number) => (
                              <p key={idx} className="whitespace-pre-line">{paragraph}</p>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Bottom Action Footer */}
                    <div className="mt-8 flex items-center justify-between pointer-events-none text-gray-400 group-hover:text-white transition-colors">
                      <span className="font-mono text-[9px] tracking-widest uppercase font-bold text-brand-green/70">
                        {isExpanded ? 'Active View' : 'Read Narrative'}
                      </span>
                      {isExpanded ? <ChevronUp size={14} className="text-brand-green" /> : <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform" />}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            /* Timeline View Layout (Extremely customized chronological timeline structure) */
            <motion.div
              key="timeline-pane"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative pl-6 md:pl-12 border-l border-[#b5d0fd]/20 space-y-10 py-4 text-left"
            >
              {/* Vertical Glowing dashed overlay line */}
              <div className="absolute top-0 bottom-0 left-[-1.5px] w-[3px] bg-gradient-to-b from-[#b5d0fd]/40 via-brand-green/25 to-transparent pointer-events-none" />

              {volunteers.map((item, index) => {
                const IconComponent = item.icon;
                const isExpanded = expandedId === index;

                return (
                  <div key={item.title} className="relative group">
                    {/* Glowing Bullet Node Indicator */}
                    <div className="absolute left-[-31px] md:left-[-55px] top-1.5 flex items-center justify-center">
                      <div className={`w-[12px] h-[12px] rounded-full rotate-45 border-2 transition-all ${
                        isExpanded 
                          ? 'bg-brand-green border-brand-green scale-125 shadow-[0_0_8px_#00df89]' 
                          : 'bg-black border-[#b5d0fd]/50 group-hover:border-white scale-100 group-hover:bg-[#b5d0fd]'
                      }`} />
                    </div>

                    {/* Year Tag Float left */}
                    <div className="font-mono text-[10px] text-[#b5d0fd] tracking-widest uppercase font-bold mb-2 flex items-center gap-2">
                      <Calendar size={12} className="opacity-75" />
                      <span>{item.year}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-border/60" />
                      <span className="text-[9px] text-gray-500 font-normal normal-case">{item.category.toUpperCase()} STATE</span>
                    </div>

                    {/* Main Card Body */}
                    <div 
                      onClick={() => toggleExpand(index)}
                      className={`p-6 bg-[#0c0d12]/60 hover:bg-[#11131a]/80 border rounded-2xl cursor-pointer text-left transition-all duration-300 relative ${
                        isExpanded 
                          ? 'border-brand-green ring-1 ring-brand-green/30 shadow-[0_0_20px_rgba(0,223,137,0.05)]' 
                          : 'border-brand-border/60 hover:border-gray-500'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <div className="p-1.5 rounded-lg bg-black/60 border border-brand-border/60 text-brand-green">
                              <IconComponent size={14} />
                            </div>
                            <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#b5d0fd] transition-colors">{item.title}</h3>
                          </div>
                          
                          <p className="font-sans text-xs text-[#b5d0fd]/80 font-bold tracking-wide">
                            {item.role}
                          </p>
                          <p className="font-sans text-xs md:text-sm text-gray-400 font-light leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="self-start md:self-auto shrink-0 flex items-center gap-2 font-mono text-[9px] text-gray-500 group-hover:text-white uppercase tracking-widest font-bold">
                          <span>{isExpanded ? 'Collapse' : 'Interactive Detail'}</span>
                          {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                        </div>
                      </div>

                      {/* Expandable Detail Panel */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-6 pt-6 border-t border-brand-border/50 text-left cursor-default"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="font-mono text-[9px] text-brand-green tracking-widest uppercase font-bold mb-3 flex items-center gap-2">
                              <Sparkles size={11} className="animate-spin" />
                              Detailed Achievement Log
                            </div>
                            <div className="font-serif text-xs md:text-sm text-gray-300 italic font-light space-y-4 pl-4 border-l border-brand-green max-w-full overflow-hidden leading-relaxed">
                              {item.message.split('\n\n').map((paragraph: string, idx: number) => (
                                <p key={idx}>{paragraph}</p>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
