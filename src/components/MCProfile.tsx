import { useState } from 'react';
import { FadeInUp } from './FadeInUp';
import { 
  Mic, 
  Sparkles, 
  Users, 
  Award, 
  Shield, 
  Compass, 
  Calendar, 
  Volume2, 
  Star, 
  Target, 
  Lightbulb, 
  MousePointerClick, 
  Flag 
} from 'lucide-react';
import { motion } from 'motion/react';

export function MCProfile() {
  const stats = [
    { label: "Stages Hosted", value: "12+" },
    { label: "TEDx Roles", value: "2x Co-Host" },
    { label: "Active Years", value: "10 Yrs" },
    { label: "Talent Approvals", value: "Agency Nom" }
  ];

  const domains = [
    {
      title: "Technical & AGM Moderation",
      description: "Directing formal institutional gatherings, technical reviews, and high-stakes annual general meetings (AGMs) with precision schedule-routing.",
      icon: Users,
      color: "from-blue-500/10 to-indigo-500/10",
      iconColor: "text-blue-400"
    },
    {
      title: "Global Storytelling Stages",
      description: "Co-hosting distinguished global and regional TEDx forums, building narrative flow, and bridging powerful ideas directly with the live audience.",
      icon: Sparkles,
      color: "from-amber-500/10 to-yellow-500/10",
      iconColor: "text-amber-400"
    },
    {
      title: "Creative & Fashion Presenting",
      description: "Enlivening large-audience runways, cinehack hackathons, and regional face-offs requiring high charm, quick thinking, and spontaneous audience engagement.",
      icon: Volume2,
      color: "from-pink-500/10 to-rose-500/10",
      iconColor: "text-pink-400"
    },
    {
      title: "National & Civic Ceremonies",
      description: "Leading patriotic celebrations, public health orientation modules, and commemorative institutional assemblies with appropriate gravity and dignity.",
      icon: Shield,
      color: "from-emerald-500/10 to-teal-500/10",
      iconColor: "text-emerald-400"
    }
  ];

  const signatures = [
    {
      title: "TEDxFISAT (2025-2026)",
      role: "Co-Host & Stage Facilitator",
      highlights: "Entrusted for two consecutive years as Co-Host. Formulated stage intros, synchronized transition timelines, and managed live audience attention for global ideas Worth Spreading.",
      keySkill: "Narrative Bridge-Building"
    },
    {
      title: "IEEE AGM (2026)",
      role: "Master of Ceremonies",
      highlights: "Orchestrated the flagship Annual General Meeting for the IEEE FISAT Student Branch. Managed formal agendas, executive welcomes, and transition blocks for institutional achievement recaps.",
      keySkill: "Scholarly Dignity"
    },
    {
      title: "Forum Fashion Face-Off (2025)",
      role: "Presenter & Audience Face",
      highlights: "Delivered runway moderation that successfully engaged large public crowds, resulting in an invitation from a professional talent agent to explore professional MC work.",
      keySkill: "Commercial Audience Magnet"
    }
  ];

  const events = [
    {
      title: "IEEE FISAT Student Branch Annual General Meeting (AGM)",
      role: "Master of Ceremonies • IEEE FISAT Student Branch",
      year: "2026",
      description: "The Voice of a Year in Review. As Master of Ceremonies for the IEEE FISAT Student Branch Annual General Meeting 2026, I guided members through the institution's most important annual gathering—where achievements were reviewed, leaders were recognized, and the future direction of the branch was presented.",
      icon: Users,
      message: "An Annual General Meeting is more than an event. It is a reflection of an organization's journey, impact, and vision.\n\nAs Master of Ceremonies for the IEEE FISAT Student Branch AGM 2026, I was responsible for conducting proceedings during one of the branch's most significant official programs. The event brought together student leaders, faculty advisors, volunteers, chapter representatives, and members to review the accomplishments of the academic year and celebrate the collective efforts that shaped the branch's success.\n\nMy responsibilities included welcoming attendees, facilitating transitions between agenda segments, introducing speakers and office bearers, coordinating stage proceedings, and ensuring the smooth flow of the program. Given the formal nature of the AGM, the role required professionalism, precision, and the ability to maintain engagement while navigating a structured agenda.\n\nThe experience provided an opportunity to represent one of the institution's most active student organizations during a high-visibility event that marked both the conclusion of one leadership cycle and the beginning of another.\n\nFor an organization built on innovation, leadership, and service, the AGM serves as its annual milestone. My role was to help tell that story from the stage."
    },
    {
      title: "TEDxFISAT",
      role: "Co-Host",
      year: "2026",
      description: "The Voice Between Ideas and Their Audience. Selected as the official Co-Host of TEDxFISAT 2026, helping guide audiences through an event built around ideas worth spreading.",
      icon: Mic,
      message: "TEDx events demand more than stage presence. They require the ability to maintain energy, manage transitions, engage audiences, and ensure that every speaker's story is delivered within a seamless event experience.\n\nAs the official Co-Host of TEDxFISAT 2026, I worked alongside the organizing committee to facilitate stage proceedings, introduce speakers, manage audience engagement, and maintain continuity throughout the program. The role required balancing professionalism with spontaneity, ensuring that the event's momentum remained consistent across sessions while creating an engaging environment for attendees.\n\nOperating on the TEDx stage also meant representing the event's brand, values, and vision in real time. Every introduction, transition, and interaction contributed to the audience's overall experience and helped transform a series of talks into a cohesive narrative.\n\nFor a day built around powerful ideas, my responsibility was helping ensure those ideas reached the audience with clarity, energy, and impact."
    },
    {
      title: "TEDxFISAT",
      role: "Co-Host",
      year: "2025",
      description: "The Voice Between Ideas and Their Audience. As Co-Host of TEDxFISAT 2025, I helped transform a series of talks into a cohesive experience—guiding audiences through a day dedicated to ideas, innovation, and storytelling.",
      icon: Sparkles,
      message: "A TEDx event is built around its speakers, but the audience experiences it as a continuous journey. Creating that continuity was at the heart of my role as Co-Host of TEDxFISAT 2025.\n\nWorking alongside the organizing team, I facilitated stage proceedings, introduced speakers, managed transitions between sessions, and maintained audience engagement throughout the event. The role required balancing preparation with adaptability, ensuring that every segment flowed naturally while preserving the energy and momentum of the program.\n\nBeyond stage presence, hosting TEDx demanded an understanding of the event's vision and narrative. Each transition served as a bridge between diverse perspectives, helping audiences connect individual talks to the broader theme of the event. Whether welcoming attendees, setting the tone for discussions, or responding to the dynamic nature of live events, my responsibility was to ensure that the experience felt seamless from beginning to end.\n\nStanding on a TEDx stage is ultimately about service to the ideas being shared. My role was to create the space, energy, and connection that allowed those ideas to resonate with the audience."
    },
    {
      title: "Forum Fashion Face-Off",
      role: "Presenter • FISAT Fashion Team, Forum Mall, Chennai",
      year: "2025",
      description: "The Performance That Became an Opportunity. What began as a presenting role at Forum Fashion Face-Off 2025 concluded with an unexpected professional opportunity—an invitation from a talent agent to pursue Master of Ceremonies work professionally.",
      icon: Star,
      message: "Fashion events are often associated with the runway, but they rely equally on the personalities who connect performers, audiences, and the event narrative.\n\nRepresenting the FISAT Fashion Team as a Presenter at Forum Fashion Face-Off 2025, I was responsible for engaging the audience, supporting event flow, and contributing to the overall stage experience during one of the team's earliest competitive appearances of the season. The role required confidence, spontaneity, audience awareness, and the ability to communicate effectively in a fast-paced live environment.\n\nWorking in front of a large audience and alongside performers, organizers, and guests, I helped maintain the energy of the event while ensuring smooth transitions between segments. The experience combined public speaking, stage presence, and live-event management in a setting where audience engagement was central to the success of the program.\n\nThe event proved to be a significant milestone in my public-speaking journey. Following the presentation, I was approached by a professional talent agent who expressed interest in my hosting abilities and offered an opportunity to explore Master of Ceremonies work professionally. For me, the moment served as an external validation of years spent developing communication, presentation, and stage-management skills across school, cultural, and technical events.\n\nMost opportunities are planned. This one arrived after the final applause."
    },
    {
      title: "FISAT Fashion Team Showcase at CineHack AI",
      role: "Presenter • Pauly Jr. Productions in Association with IEDC FISAT",
      year: "2025",
      description: "Bridging Technology, Creativity, and the Stage. As Presenter for the FISAT Fashion Team Showcase at CineHack AI, I helped deliver a unique intersection of innovation, entertainment, and student creativity.",
      icon: Mic,
      message: "CineHack AI brought together technology, storytelling, and creative expression in a setting that challenged traditional boundaries between engineering and the arts.\n\nRepresenting the FISAT Fashion Team as Presenter during the event, I was responsible for engaging the audience, introducing segments, and facilitating the team's showcase performance. The event featured a movie-themed ramp walk that highlighted the versatility and creative identity of the team while contributing to the broader experience curated by the organizers.\n\nThe role required confidence in front of a diverse audience comprising students, innovators, creators, and industry enthusiasts. Working alongside performers and organizers, I helped maintain the flow of the program and ensure a seamless audience experience throughout the showcase.\n\nThe experience reinforced the value of communication in multidisciplinary environments, where technology and creativity converge to create something larger than either could achieve independently.\n\nSome presentations introduce a performance. Others become part of it."
    },
    {
      title: "Chennai Mahila Association Onam Celebrations",
      role: "Master of Ceremonies",
      year: "2022",
      description: "Hosting a Celebration Larger Than the Stage. As Master of Ceremonies for the Chennai Mahila Association's Onam Celebrations 2022, I had the opportunity to guide an event that brought together culture, community, and distinguished personalities from across the entertainment and public spheres.",
      icon: Users,
      message: "Cultural events derive their energy not only from performances but from the atmosphere that connects them. As Master of Ceremonies for the Chennai Mahila Association's Onam Celebrations 2022, my role was to create that connection.\n\nThe event brought together a diverse audience and featured the presence of several notable personalities and celebrity guests, making it one of the organization's flagship cultural gatherings. Hosting an event of this scale required maintaining audience engagement, managing transitions between performances, coordinating with organizers, and ensuring that the program flowed seamlessly despite the dynamic nature of live events.\n\nBeyond announcing performances and welcoming guests, the role involved representing the spirit of Onam itself—a celebration rooted in tradition, community, and cultural pride. Balancing formality with warmth, I worked to create an environment that allowed every segment of the program to feel connected to the larger celebration.\n\nThe experience reinforced an important lesson in public speaking: the most effective host is not the centre of attention, but the person who ensures everyone else shines."
    },
    {
      title: "YI Cultural 2022 (CPS Edition)",
      role: "Host & Organiser • Young Indians, Chennai Public School Anna Nagar",
      year: "2022",
      description: "Creating Energy Through a Screen. As Host and Organiser of YI Cultural 2022, I helped deliver a fully virtual cultural event, transforming digital platforms into a space for creativity, participation, and community engagement.",
      icon: Star,
      message: "Cultural events thrive on audience interaction, shared experiences, and collective energy—elements that become considerably harder to recreate in a virtual environment.\n\nAs Host and Organiser of YI Cultural 2022, I worked on both the planning and presentation aspects of the event, helping coordinate activities while simultaneously serving as the face of the program. Conducted entirely online, the event required a different approach to engagement, where maintaining audience participation depended less on physical presence and more on effective communication, pacing, and digital coordination.\n\nMy responsibilities included supporting event planning, coordinating participants, managing virtual proceedings, facilitating transitions between segments, and ensuring the program maintained momentum throughout its duration. Hosting in a virtual environment demanded adaptability, quick thinking, and the ability to keep participants engaged despite the limitations of distance.\n\nThe experience provided valuable exposure to digital event management at a time when organizations worldwide were adapting to online formats. It reinforced the importance of communication, audience engagement, and operational planning in ensuring that a virtual event remained as impactful and memorable as an in-person one.\n\nThe venue may have been online, but the objective remained unchanged: bringing people together through a shared experience."
    },
    {
      title: "Independence Day Celebrations",
      role: "Host • Chennai Public School, Anna Nagar",
      year: "2019",
      description: "Returning to the Stage with Greater Responsibility. Following my earlier experience hosting school events, I was selected to serve as Host for Chennai Public School's Independence Day Celebrations 2019, one of the institution's most significant annual observances.",
      icon: Flag,
      message: "National celebrations require a balance of professionalism, confidence, and respect for the occasion being commemorated.\n\nAs Host for the Independence Day Celebrations 2019 at Chennai Public School, Anna Nagar, I was responsible for guiding the audience through the program, facilitating transitions between performances, and maintaining engagement throughout the event. The celebration brought together students, faculty members, parents, and invited guests to commemorate India's Independence Day through cultural performances, patriotic presentations, and ceremonial proceedings.\n\nThe role demanded clear communication, stage presence, and the ability to adapt to the dynamic nature of live events while ensuring that the program remained organized and on schedule. Working closely with organizers and participants, I helped create a seamless experience that allowed performers and speakers to take center stage.\n\nBuilding upon previous hosting experiences, the event further strengthened my confidence in public speaking and reinforced my interest in stage leadership—an interest that would later evolve into hosting larger institutional, technical, and community events.\n\nEvery stage teaches something different. This one taught me how to carry both celebration and responsibility in the same voice."
    },
    {
      title: "Republic Day Celebrations",
      role: "Host • Chennai Public School, Anna Nagar",
      year: "2019",
      description: "Giving Voice to a Day of National Significance. As Host of the Republic Day Celebrations 2019, I guided audiences through one of the school's most important annual commemorative events, celebrating the values and ideals of the Indian Constitution.",
      icon: Flag,
      message: "School celebrations often serve as a student's first introduction to public platforms, and Republic Day carries a significance that extends beyond the stage itself.\n\nAs Host for the Republic Day Celebrations 2019 at Chennai Public School, Anna Nagar, I was responsible for conducting the event proceedings, introducing performances, facilitating transitions, and maintaining audience engagement throughout the program. The celebration brought together students, faculty members, and parents to commemorate India's democratic foundations through cultural performances, speeches, and patriotic presentations.\n\nThe role required confidence, clarity of communication, and the ability to maintain the flow of a formal event while ensuring that the significance of the occasion remained central to the audience experience. Working alongside organizers and performers, I helped create a seamless program that balanced ceremonial dignity with audience engagement.\n\nServing as host for a national celebration further strengthened my early interest in public speaking and stage leadership, contributing to a journey that would later extend to larger cultural, technical, and institutional platforms.\n\nEvery stage builds confidence. Some stages also build perspective."
    },
    {
      title: "CPS Impulse 2019",
      role: "Presenter • Rotary Club, Chennai Public School Anna Nagar",
      year: "2019",
      description: "Learning to Command a Stage Before Knowing Its Value. As Presenter for CPS Impulse 2019, I helped facilitate one of the school's flagship student events while representing the Rotary Club in an audience-facing role.",
      icon: Users,
      message: "Serving as Assistant Secretary of the Rotary Club at Chennai Public School, Anna Nagar, provided opportunities to contribute beyond traditional club activities. One such opportunity was presenting at CPS Impulse 2019, a platform that brought together students, faculty members, and guests through a series of performances, activities, and interactions.\n\nAs Presenter, I was responsible for engaging the audience, facilitating program flow, introducing segments, and maintaining the energy of the event. The experience strengthened my confidence in public speaking and audience management while providing valuable exposure to live-event coordination.\n\nThough modest in scale compared to later opportunities, CPS Impulse represented an important milestone in the development of the communication and stage-management skills that would later define much of my leadership and public-speaking journey.\n\nEvery speaker has an early stage. This was one of mine."
    },
    {
      title: "Independence Day Celebrations",
      role: "Master of Ceremonies • Chennai Public School, Anna Nagar",
      year: "2018",
      description: "Finding My Voice on One of the Nation's Most Important Stages. Serving as Master of Ceremonies for the school's Independence Day celebrations gave me one of my earliest opportunities to lead a large audience through a formal institutional event.",
      icon: Flag,
      message: "National celebrations demand a different kind of stage presence. They are not simply events; they are occasions that carry history, tradition, and collective significance.\n\nAs Master of Ceremonies for the Independence Day Celebrations 2018 at Chennai Public School, Anna Nagar, I was responsible for guiding the audience through the program while ensuring that the spirit and dignity of the occasion were maintained throughout. The role involved introducing performances, facilitating transitions, welcoming dignitaries, and helping coordinate the flow of a large school-wide celebration.\n\nHosting a formal event of this nature required confidence, preparation, and the ability to engage a diverse audience comprising students, faculty members, parents, and guests. It also provided valuable early exposure to public speaking, audience management, and live-event coordination.\n\nThe experience became one of the formative milestones in my journey as a host and presenter, reinforcing the communication skills and stage confidence that would later lead to opportunities across cultural, technical, and institutional platforms.\n\nEvery public speaker has an early stage that shapes the rest. For me, this was one of them."
    },
    {
      title: "Bujji Pre-School 1st Annual Day",
      role: "Master of Ceremonies • Villivakkam, Chennai",
      year: "2016",
      description: "Before the Titles, There Was a Microphone. My first experience as a Master of Ceremonies began not through an application or audition, but because someone noticed a natural ability while I was helping behind the scenes.",
      icon: Mic,
      message: "Long before TEDx stages, technical conferences, and large-scale public events, there was a preschool annual day in Chennai.\n\nWhile assisting my mother during a sports day event at Bujji Pre-School, Villivakkam, I found myself interacting with organizers, participants, and parents in ways that caught the attention of the school's management. Impressed by my confidence, communication skills, and natural ease in engaging an audience, they approached me with an unexpected opportunity: to serve as the Master of Ceremonies for the institution's 1st Annual Day celebrations.\n\nFor a young student, the experience was both exciting and transformative. Hosting the event required introducing performances, engaging the audience, managing stage transitions, and maintaining the flow of the program throughout the evening. What began as a chance opportunity quickly became my first introduction to public speaking, audience engagement, and live event hosting.\n\nLooking back, the event marked the beginning of a journey that would eventually lead to hosting institutional programs, technical conferences, cultural showcases, and TEDx events. The stage was smaller, the audience younger, and the stakes far lower—but the spark was the same.\n\nEvery journey has a first invitation. Mine arrived when someone noticed potential before I knew what to do with it."
    }
  ];

  return (
    <div className="w-full relative py-12 md:py-0 text-left">
      <FadeInUp>
        {/* Header Section */}
        <section className="space-y-4 mb-16">
          <div className="flex items-center gap-4 text-brand-green/80">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#b5d0fd] font-bold">PUBLIC SPEAKING & SPEECHWRITING</span>
            <div className="h-[1px] w-20 bg-[#b5d0fd] opacity-30 animate-pulse font-bold"></div>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl text-white font-light tracking-wide">Hosting &amp; <span className="text-brand-green italic font-normal">Event Facilitation</span></h1>
          <p className="font-serif text-lg md:text-xl text-white/80 italic font-light max-w-2xl border-l-2 border-[#b5d0fd] pl-6 py-2 leading-relaxed tracking-wide">
            "A proven record of commanding the stage, fostering engaging dialogues, and orchestrating seamless transitions in high-stakes professional, global, and cultural platforms."
          </p>
        </section>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 bg-black/40 border border-brand-border/40 p-6 rounded-xl backdrop-blur-md">
          {stats.map((s, idx) => (
            <div key={idx} className="text-center md:text-left border-r last:border-r-0 border-brand-border/20 md:px-4">
              <div className="font-mono text-3xl font-extrabold text-white tracking-wide mb-1" style={{ textShadow: "0 0 10px rgba(181,208,253,0.3)" }}>
                {s.value}
              </div>
              <div className="font-mono text-[9px] text-[#b5d0fd] tracking-widest uppercase font-bold">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Domains Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Target size={18} className="text-[#b5d0fd]" />
            <h2 className="font-serif text-2xl text-white italic font-semibold">Domains of Stage Mastery</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {domains.map((dom, idx) => {
              const Icon = dom.icon;
              return (
                <div key={idx} className="bg-brand-surface/40 p-6 rounded-xl border border-brand-border/60 hover:border-[#b5d0fd]/40 hover:bg-brand-surface/60 transition-all duration-300 relative group">
                  <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#b5d0fd]/10" />
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${dom.color} shrink-0`}>
                      <Icon size={20} className={dom.iconColor} />
                    </div>
                    <div>
                      <h3 className="font-sans text-base font-bold text-white mb-2">{dom.title}</h3>
                      <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">{dom.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Curation of Signature Stages */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <Star size={18} className="text-brand-green" />
            <h2 className="font-serif text-2xl text-white italic font-semibold">Signature Curation &amp; Highlights</h2>
          </div>

          <div className="space-y-6">
            {signatures.map((sig, idx) => (
              <div key={idx} className="bg-brand-surface-dim/40 border border-brand-border/40 hover:border-brand-green/30 rounded-xl p-6 relative overflow-hidden backdrop-blur-md transition-all">
                <div className="absolute top-0 right-0 bg-brand-green/10 border-b border-l border-brand-green/20 font-mono text-[9px] font-bold text-brand-green px-3 py-1 uppercase tracking-wider">
                  {sig.keySkill}
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white pr-24">{sig.title}</h3>
                    <p className="font-mono text-[10px] text-[#b5d0fd] tracking-widest mt-1 uppercase font-semibold">{sig.role}</p>
                  </div>
                </div>
                <p className="font-sans text-sm text-gray-300 font-light leading-relaxed">
                  {sig.highlights}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Back and Restored Chronological Stages Cards */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1.5 h-1.5 bg-[#b5d0fd] rotate-45 shadow-[0_0_4px_#b5d0fd]" />
            <span className="font-mono text-[11px] text-[#b5d0fd] tracking-[0.2em] font-bold uppercase">CHRONOLOGICAL ARCHIVE</span>
          </div>
          <h2 className="font-serif text-3xl text-white italic font-medium tracking-wide mb-8">Chronological Stages &amp; Events</h2>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.08
                }
              }
            }}
          >
            {events.map((event, idx) => (
              <EventCard key={idx} event={event} />
            ))}
          </motion.div>
        </div>

        {/* Final Hook */}
        <div className="mt-16 bg-gradient-to-r from-brand-surface/10 via-[#b5d0fd]/5 to-transparent border border-[#b5d0fd]/10 p-6 rounded-xl flex items-center gap-4">
          <Lightbulb className="text-brand-green shrink-0 animate-bounce" size={24} />
          <p className="font-serif text-sm italic text-gray-400 leading-relaxed">
            "A host is not the focus of attraction, but the conductor that ensures every element, speaker, and connection sparkles. The true stage exists with the goal of bringing people together into a unified experience."
          </p>
        </div>

      </FadeInUp>
    </div>
  );
}

function EventCard({ event }: { event: any; key?: any }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const Icon = event.icon;

  return (
    <motion.div 
      className="relative h-[320px] [perspective:1000px] group cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: {
            type: "spring",
            stiffness: 80,
            damping: 15
          }
        }
      }}
    >
      <div className={`w-full h-full relative transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
        
        {/* Front Side */}
        <div className="absolute inset-0 bg-brand-surface/80 backdrop-blur-md border border-brand-border p-8 overflow-hidden text-left [backface-visibility:hidden]">
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#b5d0fd]/25" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#b5d0fd]/25" />

          <div className="mb-6 flex items-start justify-between">
            <div className="p-3 bg-black/40 border border-brand-border rounded-lg group-hover:border-brand-green/50 transition-all duration-300">
              <Icon size={24} className="text-brand-green" />
            </div>
            <div className="font-mono text-[10px] text-[#b5d0fd] bg-[#b5d0fd]/10 border border-[#b5d0fd]/20 px-3 py-1 rounded font-bold tracking-widest uppercase">
              {event.year}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-serif text-xl font-bold text-white mb-2 line-clamp-2">{event.title}</h3>
              <div className="font-mono text-[11px] text-[#b5d0fd] tracking-[0.1em] uppercase mb-1">RECORDED ROLE</div>
              <div className="font-sans text-sm font-semibold text-gray-300 line-clamp-1">{event.role}</div>
            </div>

            <p className="font-sans text-sm text-gray-400 font-light leading-relaxed line-clamp-3">
              {event.description}
            </p>
          </div>

          <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-60 transition-opacity duration-300 group-hover:opacity-100">
            <div className="flex items-center gap-2 text-brand-green">
              <MousePointerClick size={14} className="animate-pulse" />
              <span className="font-mono text-[9px] uppercase tracking-widest font-semibold">Click to flip</span>
            </div>
          </div>
        </div>

        {/* Back Side (Personalised Message) */}
        <div className="absolute inset-0 bg-brand-green/10 backdrop-blur-lg border border-brand-green/40 p-6 flex flex-col items-center text-center [transform:rotateY(180deg)] [backface-visibility:hidden] overflow-y-auto scrollbar-thin scrollbar-thumb-brand-green/30 scrollbar-track-transparent">
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#b5d0fd]/40" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#b5d0fd]/40" />
          
          <div className="flex flex-col items-center min-h-[calc(100%-1rem)] w-full py-2">
            <QuoteIcon className="w-8 h-8 text-[#b5d0fd]/30 mb-4 shrink-0" />
            <div className="font-serif text-[14px] md:text-[15px] text-white/90 italic font-light leading-relaxed text-left w-full space-y-3 pb-8">
              {event.message.split('\n\n').map((paragraph: string, i: number) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-auto pt-4 flex justify-center opacity-60 w-full bg-gradient-to-t from-brand-green/10 to-transparent">
              <div className="flex items-center gap-2 text-brand-green">
                <MousePointerClick size={14} />
                <span className="font-mono text-[9px] uppercase tracking-widest font-semibold">Click to flip back</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

function QuoteIcon(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
  );
}
