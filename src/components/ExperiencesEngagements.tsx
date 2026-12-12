import { useState } from 'react';
import { FadeInUp } from './FadeInUp';
import { 
  Sparkles, 
  Star, 
  Music, 
  Disc, 
  BookOpen, 
  Heart, 
  Award, 
  Flame, 
  Sparkle,
  Church,
  Users,
  ChevronDown,
  ChevronUp,
  MousePointerClick
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function ExperiencesEngagements() {
  const [activeTab, setActiveTab] = useState<'celestial' | 'broadway' | 'notable'>('celestial');
  const [expandedBroadwayId, setExpandedBroadwayId] = useState<number | null>(null);

  const celestialVoices = [
    {
      type: "highlight",
      title: "Choral Music & Vocal Scholarship",
      year: "2020, 2021",
      role: "Hosts & Presenter",
      titleLabel: "Silver Jubilee Scholarship for Excellence in Music",
      description: "Hosting the annual commemorative fund for exceptional classical training and youth vocal musicianship. Awarded to stellar choral performers displaying outstanding sight-singing and harmonic control.",
      icon: Award,
    },
    {
      type: "charity",
      title: "Palliative Comfort Outreach",
      year: "2018",
      role: "Outreach Chorister • Celestial Voices Choir",
      titleLabel: "Charity Visit - Jeevodaya Palliative and Hospice Care",
      description: "Visiting Jeevodaya on Sunday, 2 December 2018 to perform healing choral assemblies and provide friendly companionship to terminal palliative residents navigating sensitive life transitions.",
      icon: Heart,
    },
    {
      type: "concert",
      title: "25 Years Jubilee Festival of Choirs",
      year: "2019",
      role: "Hosts & Active Singer",
      titleLabel: "Festival of Choirs - A Silver Jubilee Initiative",
      description: "Hosting and leading the landmark concert in accordance with 'Our 25 Years Celebration' of choral harmony, bringing together multiple regional guest choirs in united choral fellowship.",
      icon: Sparkles,
    },
    {
      type: "performance",
      title: "Nuh’ro Shahriro – An Angelic Music Concert",
      year: "2019",
      role: "Concert Chorister",
      titleLabel: "Angelic Concert • Museum Theatre, Egmore",
      description: "Performing in the landmark choral production at Egmore's historic and acoustically celebrated Museum Theatre in Chennai, delivering intricate sacred classical arrangements.",
      icon: Music,
    },
    {
      type: "concert",
      title: "Gloria Christmas Carol Series",
      year: "2018 – 2021",
      role: "Featured Choir & Presenter",
      titleLabel: "Union Christian Association Christmas Choral Concerts",
      description: "Sustained seasonal participation across four consecutive years (2018, 2019, 2020, 2021) presenting traditional classical ensembles and complex four-part arrangements.",
      icon: Music,
    },
    {
      type: "performance",
      title: "Ray of Hope: Virtual Ecumenical Choral Assemblies",
      year: "2020",
      role: "Virtual Choir Host & Vocal Lead",
      titleLabel: "Ray of Hope Virtual Christmas Eve",
      description: "Soprano and vocal presenter during the landmark virtual performance uniting global ecumenical vocalists online amidst remote gathering seasons.",
      icon: Flame,
    },
    {
      type: "concert",
      title: "Glorious Gospel Fest 2020",
      year: "2020",
      role: "Choral Delegate",
      titleLabel: "Presented by Glorious Bangalore",
      description: "Participating in one of South India's premium gospel music festivals, presenting collaborative musical praise alongside acclaimed local and regional choirs.",
      icon: Star,
    },
    {
      type: "album",
      title: "Hallelujah Chorale Release",
      year: "2019",
      role: "Featured Vocal Recording artist",
      titleLabel: "CD Album Release - Hallelujah",
      description: "Primary recording and vocal tracking for the studio album presenting beautiful hymns, classical choral scores, and spiritual arrangements.",
      icon: Disc,
    },
    {
      type: "album",
      title: "Yeldho Traditional Release",
      year: "2015",
      role: "Junior Recording Vocalist",
      titleLabel: "CD Album Release - Yeldho",
      description: "Vocal recording for the specialized seasonal album focusing on timeless eastern liturgical chants and traditional Christmas carols.",
      icon: Disc,
    },
    {
      type: "concert",
      title: "Epiphany Ecumenical Carols",
      year: "2020",
      role: "Guest Vocal Group",
      titleLabel: "CSI Redeemer Church epiphanies",
      description: "Performing specialized classical arrangements celebrating the Epiphany season, focusing on ecumenical choral bridge-building.",
      icon: Music,
    },
    {
      type: "concert",
      title: "MCC Alumni Carol Concert",
      year: "2019",
      role: "Featured Presenter-Chorister",
      titleLabel: "Madras Christian College Alumni Assembly",
      description: "Joining seasoned vocalists and collegiate alumni on the historic Madras Christian College grounds to render timeless choral treasures and classical seasonal arrangements.",
      icon: Sparkles,
    },
    {
      type: "concert",
      title: "Stella Maris Christmas Melodies",
      year: "2018",
      role: "Vocal Ensemble Representative",
      titleLabel: "Stella Maris College Choral Showcase",
      description: "Rendering high-art vocal compositions and classical ensembles at Stella Maris College's premium seasonal festival, celebrating festive traditional scores with pristine timing.",
      icon: Music,
    },
    {
      type: "workshop",
      title: "Stephen C. Koshy Masterclass",
      year: "2018",
      role: "Active Hosts & Advanced Attendees",
      titleLabel: "Masterclass with Stephen C. Koshy",
      description: "An intensive masterclass conducted by Stephen C. Koshy (founder conductor of the Hyderabad Choral Society, Organist/conductor of CSI Immanuel Church, Hyderabad, teacher of western Classical Music at Allegra Studio).",
      icon: BookOpen,
      workshopDetails: [
        "Voice culturing & diaphragmatic breathing techniques",
        "Developing a proper singing tone and resonant focus",
        "Vocal modulation techniques and practical stage implications",
        "Importance of complex choral parts/4-part singing in ecclesiastical and classical environments",
        "Global music vocabulary, scales, and Italian musical terminology"
      ]
    }
  ];

  const broadwayEvents = [
    {
      title: "Senior Care Outreach — Shantibhavan",
      role: "Volunteer • Broadway St. Thomas Orthodox Cathedral Prayer Group",
      year: "2020",
      description: "Celebrating an Anniversary Through Service. Spending the day at Shantibhavan Assisted Living Home, engaging in compassionate service, conversation, and fellowship with the elderly residents.",
      icon: Users,
      message: "Milestones are often celebrated through gatherings and festivities. This one was celebrated through service.\n\nAs part of the Prayer Group Anniversary activities at Broadway St. Thomas Orthodox Cathedral, I participated in an outreach visit to Shantibhavan Assisted Living Home. Volunteers spent the day interacting with residents, engaging in meaningful conversations, participating in community activities, and sharing meals together.\n\nThe experience offered a direct, heartfelt opportunity to engage with senior citizens from diverse backdrops, listen to their life journeys, and appreciate the value of companionship. While the visit involved simple acts of presence, it highlighted the importance of inclusion, respect, and active care for our elderly community members.\n\nThe day served as a powerful reminder that community service is not always about organizing large initiatives—sometimes it is simply about being present, listening, and sharing time with those who value it most.\n\nSome celebrations are remembered for how many people attend. Others are remembered for the lives they touch."
    },
    {
      title: "Semi-Classical Dance Performance",
      role: "Lead Dancer & Group Member • Broadway St. Thomas Orthodox Cathedral",
      year: "2018",
      description: "A Fusion of Art, Heritage, and Devotion. Representing the cathedral parish at the Malankara Orthodox Jubilee Fest Regional Level, delivering a polished semi-classical dance presentation.",
      icon: Sparkles,
      message: "Performing on a regional platform is a combination of creative discipline, teamwork, and cultural pride.\n\nAt the Malankara Orthodox Jubilee Fest (Regional Level) 2018, I performed as part of the Semi-Classical Dance Group representing Broadway St. Thomas Orthodox Cathedral. The performance was a polished fusion of traditional Indian classical dance elements with contemporary classical music, presented during a major regional gathering celebrating parish talent and heritage.\n\nOur group dedicated months to conceptualization, choreographic rehearsals, synchronization, and visual coordination. The performance required precise teamwork, expressive storytelling (Abhinaya), and rhythmic control under the pressure of a highly competitive regional stage.\n\nBeyond the performance itself, the festival was an opportunity to engage with other youth communities, celebrate shared traditions, and represent our parish with dedication and excellence. It reinforced my appreciation for performance arts as a medium of community expression, connection, and creative storytelling."
    },
    {
      title: "Christmas Carol Rounds",
      role: "Volunteer • Broadway St. Thomas Orthodox Cathedral (Ayanavaram Prayer Group & Sunday School Group)",
      year: "2018",
      description: "Carrying Celebration Beyond Church Walls. Joining fellow volunteers in festive carol visits to homes across the community, promoting togetherness and goodwill.",
      icon: Music,
      message: "Christmas celebrations often extend beyond services and gatherings, becoming opportunities for connection, fellowship, and community engagement.\n\nAs a volunteer in the Christmas Carol Outreach organized by the Broadway St. Thomas Orthodox Cathedral Ayanavaram Prayer Group and Sunday School Group, I participated in visits to homes across the community, joining fellow volunteers in sharing Christmas messages, music, and festive celebrations. The initiative brought together people of different age groups through a shared tradition that emphasized togetherness and goodwill.\n\nBeyond the carols themselves, the experience fostered community bonding, teamwork, and a sense of service. Participating in the outreach provided an opportunity to contribute to a long-standing tradition while strengthening connections within the local community.\n\nSometimes the most meaningful community initiatives are not measured by scale, but by the joy they bring to the people they reach."
    },
    {
      title: "Parish Summer Camp Engagement",
      role: "Camp Volunteer & Organizer • Broadway St. Thomas Orthodox Cathedral",
      year: "2017",
      description: "Fostering Community and Youth Development. Contributing to the planning, coordination, and youth activities of the cathedral's annual church summer camp.",
      icon: Users,
      message: "A summer camp within a community parish is where friendships are forged, leadership is nurtured, and values are shared.\n\nDuring the 2017 Summer Camp organized by Broadway St. Thomas Orthodox Cathedral, I served as an active camp volunteer and organizer aiding in community building and youth engagement. The camp brought together children and youth for a series of workshops, team activities, creative arts, and fellowship designed to build character, teamwork, and a sense of belonging.\n\nMy responsibilities included helping coordinate group activities, assisting camp leaders, ensuring participant safety, and facilitating cooperative games and peer discussions. The dynamic of guiding younger participants taught me how to communicate across age groups, build trust, and manage group dynamics in a highly active and energetic setting.\n\nFor any youth leader, a summer camp is a foundational milestone. It teaches that leadership is about service, active presence, and building a supportive environment where everyone feels valued."
    }
  ];

  const notableEvents = [
    {
      title: "Young Indians Welcome Ceremony",
      role: "Welcome Ceremony Organization • Young Indians",
      year: "2021 – 2022",
      description: "Coordinating ceremonial activities, institutional greetings, and delegate welcoming workflows during major Young Indians association chapters.",
      icon: Users,
    },
    {
      title: "Inceptra - CPS Band Vocalist",
      role: "Vocalist • CPS Band",
      year: "2019 – 2020",
      description: "Leading vocal performance lineups and rhythm sets for the CPS Band at Inceptra, delivering energetic live music experiences.",
      icon: Music,
    },
    {
      title: "Rotary Chennai Welcome Curation",
      role: "Welcome Ceremony Organization • Silver Beach Club, Rotary Chennai",
      year: "2019 – 2020",
      description: "Directing reception protocols, stage hospitality, and welcome arrangements for distinguished regional Rotary Chennai delegates.",
      icon: Users,
    },
    {
      title: "SEVA Achievements Keynote",
      role: "Keynote Presenter • SEVA",
      year: "2019 – 2020",
      description: "Presenting institutional achievements, ongoing initiatives, and societal project summaries to broad community stakeholders.",
      icon: Award,
    },
    {
      title: "Special Assembly Lead Vocalist",
      role: "Band Vocalists • 7 Long Hours Showcase",
      year: "2018 – 2019",
      description: "Performing as a key vocalist during an intense, high-endurance 7-hour non-stop special assembly music program.",
      icon: Flame,
    },
    {
      title: "Independence Day Compering",
      role: "Primary Compere & Master of Ceremonies",
      year: "2018 – 2019",
      description: "Compering the official Independence Day celebrations, managing stage proceedings, announcements, and guest introduction timelines.",
      icon: Sparkles,
    },
    {
      title: "Western Dance Choreography",
      role: "Choreographer • Western Dance Crew",
      year: "2017 – 2018",
      description: "Conceptualizing energetic choreography, drilling synchronous dance steps, and structuring blocking formations for group performances.",
      icon: Sparkle,
    },
    {
      title: "Shakespearean Monologue: Ophelia's Hamlet Soliloquy",
      role: "Drama Performer • CPS Exhibition",
      year: "2018",
      description: "Delivered the intense dramatic monologue of Ophelia from Act 3, Scene 1 of Shakespeare's \"Hamlet\" during the general exhibition, displaying precise spoken expression and theatrical poise.",
      icon: BookOpen,
    },
    {
      title: "Interactive Human Blood Cell Model",
      role: "Presenter & Model Co-Designer • CPS Exhibition",
      year: "2018",
      description: "Designed, built, and presented an intricate physiological model of the human blood cell, explaining its complex internal and external pathways, cellular properties, and role in anatomy.",
      icon: Heart,
    },
    {
      title: "Hindi Essay & 'Muhavare' Writing Mastery",
      role: "Competitor & Essayist • Hindi Language Department",
      year: "2018",
      description: "Recognized for literary and composition excellence in academic essay compilations and creative 'Muhavare' (idiomatic expressions) writing.",
      icon: BookOpen,
    },
    {
      title: "Annual Day Collaborative Choral Assembly",
      role: "Group Vocalist • Hindi Language Department",
      year: "2018",
      description: "Participating in the headline collaborative group singing vocal performance during the institution’s milestone Annual Day.",
      icon: Music,
    },
    {
      title: "Special Assembly Group Vocal Performance",
      role: "Vocalist • Special Assembly Choir",
      year: "2016",
      description: "Selected to represent the student body during a prestigious Special Assembly group singing, delivering complex harmonious compositions.",
      icon: Music,
    }
  ];

  return (
    <div className="w-full relative py-12 md:py-0 text-left">
      <FadeInUp>
        {/* Header Section */}
        <section className="space-y-4 mb-8">
          <div className="flex items-center gap-4 text-brand-green/80">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#b5d0fd] font-bold">EXPERIENCES &amp; ENGAGEMENTS</span>
            <div className="h-[1px] w-20 bg-[#b5d0fd] opacity-30"></div>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl text-white font-light tracking-wide">Experiences &amp; <span className="text-brand-green italic font-normal">Engagements</span></h1>
          <p className="font-serif text-lg md:text-xl text-white/80 italic font-light max-w-2xl border-l-2 border-[#b5d0fd] pl-6 py-2 leading-relaxed tracking-wide">
            "A dual commitment to advanced ecumenical choral masteries, classical vocal training, and active cathedral community service."
          </p>
        </section>
      </FadeInUp>

      {/* Control Switcher Tabs */}
      <div className="flex bg-black/40 p-1.5 rounded-xl border border-brand-border/60 mb-10 w-fit flex-wrap gap-2">
        <button
          onClick={() => { setActiveTab('celestial'); setExpandedBroadwayId(null); }}
          className={`flex items-center gap-2 px-5 py-2.5 font-mono text-[11px] font-bold tracking-widest uppercase rounded-lg transition-all ${
            activeTab === 'celestial' 
              ? 'bg-[#b5d0fd] text-black shadow-[0_0_10px_rgba(181,208,253,0.4)]' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Music size={13} />
          Celestial Voices
        </button>
        <button
          onClick={() => { setActiveTab('broadway'); setExpandedBroadwayId(null); }}
          className={`flex items-center gap-2 px-5 py-2.5 font-mono text-[11px] font-bold tracking-widest uppercase rounded-lg transition-all ${
            activeTab === 'broadway' 
              ? 'bg-[#b5d0fd] text-black shadow-[0_0_10px_rgba(181,208,253,0.4)]' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Church size={13} />
          Broadway Cathedral
        </button>
        <button
          onClick={() => { setActiveTab('notable'); setExpandedBroadwayId(null); }}
          className={`flex items-center gap-2 px-5 py-2.5 font-mono text-[11px] font-bold tracking-widest uppercase rounded-lg transition-all ${
            activeTab === 'notable' 
              ? 'bg-[#b5d0fd] text-black shadow-[0_0_10px_rgba(181,208,253,0.4)]' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Sparkles size={13} />
          Chennai Public School
        </button>
      </div>

      {/* Dynamic Pane */}
      <div className="relative min-h-[350px]">
        <AnimatePresence mode="wait">
          {activeTab === 'celestial' && (
            <motion.div
              key="celestial-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {/* Celestial Voices Section Introduction Banner */}
              <div className="bg-gradient-to-r from-brand-surface/40 via-[#b5d0fd]/5 to-transparent border border-[#b5d0fd]/10 p-8 rounded-2xl mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden backdrop-blur-md">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-green/5 to-transparent pointer-events-none rounded-full blur-2xl" />
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-brand-green">
                    <Music size={16} className="animate-spin text-brand-green/80" style={{ animationDuration: '6s' }} />
                    <span className="font-mono text-[10px] uppercase tracking-widest font-bold">THE CHOIR PROFILE &amp; REPERTOIRE</span>
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-white italic">Celestial Voices</h2>
                  <p className="font-sans text-sm text-gray-400 font-light max-w-xl leading-relaxed">
                    Celebrating classical four-part choral configurations, virtual ecumenical Christmas broadcasts, studio CD recordings, and advanced vocal workshops.
                  </p>
                </div>
                
                <div className="flex items-center gap-4 bg-brand-surface border border-brand-border/80 px-4 py-3 rounded-xl shrink-0">
                  <div className="text-center px-2">
                    <div className="font-mono text-2xl font-black text-[#b5d0fd]">{celestialVoices.length}</div>
                    <div className="font-mono text-[8px] text-gray-500 uppercase tracking-wider">RECORDS</div>
                  </div>
                  <div className="h-8 w-[1px] bg-brand-border/40" />
                  <div className="text-center px-2">
                    <div className="font-mono text-2xl font-black text-brand-green">4 Part</div>
                    <div className="font-mono text-[8px] text-gray-500 uppercase tracking-wider">CHORAL DEPTH</div>
                  </div>
                </div>
              </div>

              {/* Musical grid layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {celestialVoices.map((item, idx) => {
                  const Icon = item.icon;
                  const isWorkshop = item.type === "workshop";

                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className={`relative rounded-2xl border p-6 md:p-8 backdrop-blur-sm hover:translate-y-[-4px] transition-all duration-300 flex flex-col justify-between ${
                        isWorkshop 
                          ? 'md:col-span-2 lg:col-span-3 border-amber-500/30 bg-gradient-to-br from-brand-surface/90 to-amber-500/5 shadow-[0_0_15px_rgba(245,158,11,0.05)]' 
                          : item.type === "highlight" 
                          ? 'border-brand-green/30 bg-brand-surface-dim/80 shadow-[0_0_15px_rgba(0,223,137,0.03)]'
                          : 'border-brand-border bg-brand-surface/60 hover:border-[#b5d0fd]/40'
                      }`}
                    >
                      {/* Inner glowing element */}
                      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#b5d0fd]/20" />
                      
                      <div>
                        {/* Event Card Header */}
                        <div className="flex items-center justify-between mb-6">
                          <div className={`p-2.5 rounded-xl border ${
                            isWorkshop 
                              ? 'border-amber-500/30 text-amber-400 bg-amber-500/10' 
                              : item.type === "highlight" 
                              ? 'border-brand-green/30 text-brand-green bg-brand-green/10'
                              : 'border-brand-border text-gray-400 bg-black/40'
                          }`}>
                            <Icon size={20} />
                          </div>
                          
                          <div className={`font-mono text-[10px] px-3 py-1 rounded-md border font-extrabold tracking-widest ${
                            isWorkshop 
                              ? 'border-amber-500/20 text-amber-400 bg-amber-500/5'
                              : 'border-[#b5d0fd]/20 text-[#b5d0fd] bg-[#b5d0fd]/10'
                          }`}>
                            {item.year}
                          </div>
                        </div>

                        {/* Title and Metadata */}
                        <div className="space-y-2 mb-4">
                          <span className={`font-mono text-[9px] uppercase tracking-[0.2em] font-semibold ${isWorkshop ? 'text-amber-400' : 'text-brand-green/90'}`}>
                            {item.role}
                          </span>
                          <h3 className="font-serif text-2xl font-bold text-white tracking-wide">{item.title}</h3>
                          <div className="font-sans text-xs text-gray-400 italic">
                            {item.titleLabel}
                          </div>
                        </div>

                        {/* Description */}
                        <p className="font-sans text-xs md:text-sm text-gray-300 font-light leading-relaxed mb-6">
                          {item.description}
                        </p>

                        {/* Custom layout if it is Stephen C. Koshy workshop */}
                        {isWorkshop && item.workshopDetails && (
                          <div className="mt-4 pt-6 border-t border-amber-500/10 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <div className="font-mono text-[10px] text-amber-400 font-bold tracking-wider mb-3 uppercase flex items-center gap-1.5">
                                <Sparkle size={11} className="text-amber-400 animate-spin" style={{ animationDuration: '3s' }} />
                                Masterclass Focus Areas
                              </div>
                              <ul className="space-y-2.5">
                                {item.workshopDetails.map((detail, dIdx) => (
                                  <li key={dIdx} className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                                    <span className="font-sans text-xs text-gray-300 leading-relaxed font-light">{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div className="bg-black/30 border border-amber-500/10 rounded-xl p-4 flex flex-col justify-center">
                              <div className="font-serif text-sm italic text-amber-200/90 leading-relaxed">
                                "Stephen C. Koshy instructs elite techniques of Western Classical Voice including Italian musical semantics, choral voice placement, and unified 4-part choir registers."
                              </div>
                              <div className="mt-3 font-mono text-[9px] text-amber-500 uppercase tracking-widest font-bold">
                                LEGACY CHORAL WORKSHOP
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Accent highlight bar */}
                      <div className={`mt-4 pt-3 flex items-center justify-between border-t ${isWorkshop ? 'border-amber-500/10' : 'border-brand-border/40'}`}>
                        <div className="flex items-center gap-1 text-[9px] font-mono tracking-widest font-black uppercase text-gray-500">
                          {isWorkshop ? "Professional Masterclass Certification" : "Celestial Highlights"}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'broadway' && (
            <motion.div
              key="broadway-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {/* Broadway Cathedral Section Introduction Banner */}
              <div className="bg-gradient-to-r from-brand-surface/40 via-amber-500/5 to-transparent border border-amber-500/10 p-8 rounded-2xl mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden backdrop-blur-md">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/5 to-transparent pointer-events-none rounded-full blur-2xl" />
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-amber-400">
                    <Church size={16} className="text-amber-400" />
                    <span className="font-mono text-[10px] uppercase tracking-widest font-bold">PARISH &amp; COMMUNITY FELLOWSHIP</span>
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-white italic">Broadway St. Thomas Cathedral</h2>
                  <p className="font-sans text-sm text-gray-400 font-light max-w-xl leading-relaxed">
                    A legacy of active parish community mobilization, guiding church group missions, classical dance coordination, summer youth instruction, and senior care operations.
                  </p>
                </div>
                
                <div className="flex items-center gap-4 bg-brand-surface border border-amber-500/20 px-4 py-3 rounded-xl shrink-0">
                  <div className="text-center px-2">
                    <div className="font-mono text-2xl font-black text-amber-400">{broadwayEvents.length}</div>
                    <div className="font-mono text-[8px] text-gray-500 uppercase tracking-wider">PROJECTS</div>
                  </div>
                  <div className="h-8 w-[1px] bg-amber-500/15" />
                  <div className="text-center px-2">
                    <div className="font-mono text-2xl font-black text-[#b5d0fd]">Cathedral</div>
                    <div className="font-mono text-[8px] text-gray-500 uppercase tracking-wider">SERVICE HUB</div>
                  </div>
                </div>
              </div>

              {/* Broadway Cathedral grid layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {broadwayEvents.map((item, idx) => {
                  const Icon = item.icon;
                  const isExpanded = expandedBroadwayId === idx;

                  return (
                    <motion.div
                      key={idx}
                      layout="position"
                      onClick={() => setExpandedBroadwayId(isExpanded ? null : idx)}
                      className={`group relative rounded-2xl border p-6 md:p-8 backdrop-blur-sm cursor-pointer transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                        isExpanded 
                          ? 'md:col-span-2 lg:col-span-3 border-amber-500/40 bg-[#0f1016]/90 shadow-[0_0_20px_rgba(245,158,11,0.08)] ring-1 ring-amber-500/10' 
                          : 'border-brand-border bg-brand-surface/60 hover:border-amber-500/30 hover:bg-brand-surface-dim/40'
                      }`}
                    >
                      {/* Inner glowing element */}
                      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-amber-500/20" />
                      
                      <div>
                        {/* Event Card Header */}
                        <div className="flex items-center justify-between mb-6">
                          <div className={`p-2.5 rounded-xl border transition-colors ${
                            isExpanded 
                              ? 'border-amber-500/40 text-amber-400 bg-amber-500/10'
                              : 'border-brand-border text-gray-400 group-hover:text-amber-400 group-hover:border-amber-500/20 bg-black/40'
                          }`}>
                            <Icon size={20} className={isExpanded ? "scale-110 duration-500" : ""} />
                          </div>
                          
                          <div className={`font-mono text-[10px] px-3 py-1 rounded-md border font-extrabold tracking-widest transition-colors ${
                            isExpanded
                              ? 'border-amber-500/30 text-amber-400 bg-amber-500/5'
                              : 'border-brand-border text-gray-400 group-hover:text-amber-400 bg-black/30'
                          }`}>
                            {item.year}
                          </div>
                        </div>

                        {/* Title and Metadata */}
                        <div className="space-y-2 mb-4">
                          <span className={`font-mono text-[9px] uppercase tracking-[0.2em] font-semibold transition-colors ${
                            isExpanded ? 'text-amber-400' : 'text-gray-400 group-hover:text-amber-400'
                          }`}>
                            {item.role}
                          </span>
                          <h3 className="font-serif text-2xl font-bold text-white tracking-wide pr-6 group-hover:text-amber-400/90 transition-colors">{item.title}</h3>
                        </div>

                        {/* Description */}
                        <p className="font-sans text-xs md:text-sm text-gray-300 font-light leading-relaxed mb-6">
                          {item.description}
                        </p>

                        {/* Expandable detailed message */}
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
                              <div className="font-mono text-[9px] text-[#b5d0fd] tracking-widest uppercase font-semibold mb-3 flex items-center gap-1.5">
                                <Sparkles size={11} className="text-amber-400 animate-spin" />
                                REFLECTIVE JOURNAL &amp; COMMUNITY INSIGHTS
                              </div>
                              <div className="font-serif text-xs md:text-sm text-gray-300 italic font-light space-y-4 pl-4 border-l-2 border-amber-500/50 leading-relaxed max-w-full overflow-hidden">
                                {item.message.split('\n\n').map((paragraph: string, pIdx: number) => (
                                  <p key={pIdx} className="whitespace-pre-line">{paragraph}</p>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Action Footer */}
                      <div className="mt-8 flex items-center justify-between text-gray-400 group-hover:text-white transition-colors border-t border-brand-border/40 pt-3">
                        <span className="font-mono text-[9px] tracking-widest uppercase font-bold text-amber-500/80">
                          {isExpanded ? 'Active View' : 'Read Narrative'}
                        </span>
                        {isExpanded ? <ChevronUp size={14} className="text-amber-400" /> : <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform" />}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'notable' && (
            <motion.div
              key="notable-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {/* Chennai Public School Section Introduction Banner */}
              <div className="bg-gradient-to-r from-brand-surface/40 via-[#b5d0fd]/5 to-transparent border border-[#b5d0fd]/10 p-8 rounded-2xl mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden backdrop-blur-md">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-green/5 to-transparent pointer-events-none rounded-full blur-2xl" />
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#b5d0fd]">
                    <Sparkles size={16} className="text-[#b5d0fd] animate-pulse" />
                    <span className="font-mono text-[10px] uppercase tracking-widest font-bold text-[#b5d0fd]/80">CHENNAI PUBLIC SCHOOL ARCHIVE</span>
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-white italic">Chennai Public School</h2>
                  <p className="font-sans text-sm text-gray-400 font-light max-w-xl leading-relaxed">
                    A collection of academic excellence, interactive exhibitions, literary achievements, dramatic performances, and choreography roles at Chennai Public School.
                  </p>
                </div>
                
                <div className="flex items-center gap-4 bg-brand-surface border border-brand-border px-4 py-3 rounded-xl shrink-0">
                  <div className="text-center px-2">
                    <div className="font-mono text-2xl font-black text-[#b5d0fd]">{notableEvents.length}</div>
                    <div className="font-mono text-[8px] text-gray-500 uppercase tracking-wider">RECORDS</div>
                  </div>
                  <div className="h-8 w-[1px] bg-brand-border/40" />
                  <div className="text-center px-2">
                    <div className="font-mono text-2xl font-black text-brand-green">Multi-Year</div>
                    <div className="font-mono text-[8px] text-gray-500 uppercase tracking-wider">DIVERSITY</div>
                  </div>
                </div>
              </div>

              {/* Chennai Public School Achievements grid layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {notableEvents.map((item, idx) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="relative rounded-2xl border border-brand-border bg-brand-surface/60 p-6 md:p-8 backdrop-blur-sm hover:translate-y-[-4px] hover:border-[#b5d0fd]/40 transition-all duration-300 flex flex-col justify-between"
                    >
                      {/* Inner glowing element */}
                      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#b5d0fd]/20" />
                      
                      <div>
                        {/* Event Card Header */}
                        <div className="flex items-center justify-between mb-6">
                          <div className="p-2.5 rounded-xl border border-brand-border text-gray-400 bg-black/40">
                            <Icon size={20} />
                          </div>
                          
                          <div className="font-mono text-[10px] px-3 py-1 rounded-md border border-[#b5d0fd]/20 text-[#b5d0fd] bg-[#b5d0fd]/10 font-extrabold tracking-widest">
                            {item.year}
                          </div>
                        </div>

                        {/* Title and Metadata */}
                        <div className="space-y-2 mb-4">
                          <span className="font-mono text-[9px] uppercase tracking-[0.2em] font-semibold text-brand-green/90">
                            {item.role}
                          </span>
                          <h3 className="font-serif text-xl md:text-2xl font-bold text-white tracking-wide leading-snug">{item.title}</h3>
                        </div>

                        {/* Description */}
                        <p className="font-sans text-xs md:text-sm text-gray-300 font-light leading-relaxed mb-6">
                          {item.description}
                        </p>
                      </div>

                      {/* Accent highlight bar */}
                      <div className="mt-4 pt-3 flex items-center justify-between border-t border-brand-border/40">
                        <div className="flex items-center gap-1 text-[9px] font-mono tracking-widest font-black uppercase text-gray-500">
                          Honorary Recognition
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
