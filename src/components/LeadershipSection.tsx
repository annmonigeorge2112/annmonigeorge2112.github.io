
import React, { useState } from 'react';
import { Atom, Sparkles, Mic, ChevronDown, Award, Globe, MessageSquare, Crown, FileText, Users, X, Heart, Trophy } from 'lucide-react';

interface LeadershipSpecimen {
  id: string;
  tag: string;
  title: string;
  category: string;
  timeline: string;
  organization: string;
  frontQuote: string;
  frontText: string;
  backParagraphs: string[];
  icon: React.ComponentType<{ className?: string; size?: number }>;
  skills: string[];
}

const specimensData: LeadershipSpecimen[] = [
  {
    id: "TB-CPS-2018",
    tag: "VICE-CAPTAIN",
    title: "Vice-Captain",
    category: "Sports Leadership & Athletics",
    timeline: "2018 — 2019",
    organization: "Chennai Public School Throwball Team",
    frontQuote: "Leadership Before the Whistle.",
    frontText: "As Vice-Captain of the Chennai Public School Throwball Team, I helped lead a competitive squad through district-level tournaments, balancing performance, teamwork, and discipline both on and off the court.",
    backParagraphs: [
      "Competitive sport teaches leadership in a uniquely honest way. Results are public, preparation is demanding, and success depends on collective performance rather than individual achievement.",
      "As Vice-Captain of the Chennai Public School Throwball Team, I worked closely with the team captain and coaching staff to support training sessions, coordinate team activities, and maintain morale during a demanding competitive season. The role required leading by example, fostering teamwork, and ensuring that players remained focused on both individual improvement and collective goals.",
      "The season's efforts culminated in a Runner-Up finish at the Thiruvallur District Interschool Games, a significant achievement that reflected the team's commitment, discipline, and competitive spirit. Competing against some of the strongest school teams in the district, the tournament provided valuable exposure to high-pressure match environments and reinforced the importance of consistency, communication, and adaptability on the court.",
      "In addition to team achievements, my performance during the season led to selection for the district-level throwball selection trials, providing an opportunity to compete alongside and against some of the region's most promising athletes. The experience offered exposure to a higher level of competition and further strengthened my understanding of teamwork, resilience, and performance under pressure.",
      "Serving as Vice-Captain also involved responsibilities beyond match days. Supporting younger players, assisting with team coordination, and helping maintain a positive and disciplined team culture were equally important aspects of the role. Through these experiences, I developed skills in leadership, communication, and collaborative problem-solving long before encountering them in academic and professional environments.",
      "Sport has a way of revealing character quickly. This role taught me that leadership is not measured by individual statistics, but by the ability to elevate the performance of the team around you.",
      "The medal recognized a tournament. The lessons lasted much longer."
    ],
    icon: Trophy,
    skills: ["TEAM LEADING", "ATHLETIC DISCIPLINE", "COMPETITIVE STRATEGY", "COMMUNICATION", "TEAMWORK"]
  },
  {
    id: "TB-CPS-2019",
    tag: "VICE-CAPTAIN",
    title: "Vice-Captain",
    category: "Sports Leadership & Athletics",
    timeline: "2019 — 2020",
    organization: "Chennai Public School Throwball Team",
    frontQuote: "Two Seasons. One Responsibility.",
    frontText: "Continuing as Vice-Captain of the Chennai Public School Throwball Team for a second consecutive year meant carrying forward a culture of discipline, teamwork, and competitive excellence while helping prepare the team for increasingly demanding levels of competition.",
    backParagraphs: [
      "Leadership in sport is rarely a one-time appointment. Being entrusted with the Vice-Captaincy for a second year reflected both continuity and responsibility—the expectation that experience gained in one season would be used to strengthen the next.",
      "As Vice-Captain of the Chennai Public School Throwball Team, I played an active role in supporting team operations, assisting coaches during training sessions, coordinating with teammates, and maintaining team morale throughout the academic year. The position required balancing competitive ambitions with the day-to-day responsibilities of ensuring that the team functioned as a cohesive unit.",
      "Having already experienced district-level competition, I worked closely with both senior and junior players to foster communication, consistency, and collective accountability. The role extended beyond performance on the court; it involved mentoring teammates, encouraging participation, and helping create an environment where every player could contribute effectively to the team's objectives.",
      "Competitive throwball demands quick decision-making, coordination, and trust among team members. Serving in a leadership position reinforced these principles while providing valuable experience in motivating individuals with different strengths and personalities toward a common goal. Whether during training sessions, practice matches, or competitive fixtures, maintaining team cohesion remained a central responsibility.",
      "The experience further strengthened my understanding of leadership under pressure. Unlike individual pursuits, team sports require leaders to think beyond personal performance and focus on collective outcomes. Every victory is shared, every setback is collective, and every improvement depends on the willingness of individuals to work together.",
      "By the end of my second term as Vice-Captain, the role had become more than a sporting position. It had become an early lesson in teamwork, accountability, communication, and the importance of leading through action rather than instruction.",
      "Long before managing teams, coordinating events, or leading organizations, I learned one of leadership's most valuable lessons on a throwball court: success belongs to the team, not the individual."
    ],
    icon: Trophy,
    skills: ["TEAMWORK", "ACCOUNTABILITY", "ATHLETIC DISCIPLINE", "PEER MENTORSHIP", "COMMUNICATION"]
  },
  {
    id: "SEVA-CPS-2019",
    tag: "ASSISTANT SECRETARY",
    title: "Assistant Secretary",
    category: "Social Service & Community Outreach",
    timeline: "2019 — 2020",
    organization: "SEVA (Social Service Club), Chennai Public School, Anna Nagar",
    frontQuote: "My First Leadership Role Wasn't About Events. It Was About Impact.",
    frontText: "Elected as Assistant Secretary of SEVA, the school's social service club, I helped lead initiatives that connected students with community needs, transforming awareness into action through service-oriented programs and public welfare campaigns.",
    backParagraphs: [
      "Long before I entered engineering, IEEE, or student governance, my introduction to leadership came through community service.",
      "As the elected Assistant Secretary of SEVA, Chennai Public School's Social Service Club, I worked closely with fellow student leaders, faculty coordinators, and external partners to organize initiatives focused on public welfare, social responsibility, and community engagement. Operating in collaboration with the Rotary Club of Silver Beach, Chennai, the club served as a platform through which students could contribute meaningfully to causes extending beyond the school campus.",
      "One of our major areas of focus was healthcare awareness and community welfare. The club supported blood donation awareness campaigns and rallies designed to educate the public about the importance of voluntary blood donation and its role in saving lives. We also facilitated free health check-up initiatives for school support staff and attendants, helping promote preventive healthcare and well-being within the broader school community.",
      "Community outreach formed another significant component of our work. Through donation drives and visits to old-age homes and orphanages, we organized the collection and distribution of food supplies, essential materials, and other resources. These experiences offered students direct exposure to the realities faced by underserved communities while fostering empathy, responsibility, and social awareness.",
      "The club also conducted several educational and awareness-oriented programs addressing critical social issues. These included sessions on road safety and helmet usage, child protection and Good Touch–Bad Touch awareness, and educational programs highlighting the harmful effects of substance abuse and drug dependency. By creating opportunities for informed discussions around these topics, we sought to promote responsible decision-making and community awareness among students.",
      "Serving as Assistant Secretary required coordinating volunteers, supporting event planning, managing communication efforts, and ensuring the successful execution of service initiatives throughout the academic year. More importantly, it provided an early understanding of leadership as a vehicle for service rather than recognition.",
      "Looking back, SEVA was where I first learned that leadership is most meaningful when it improves the lives of others. The projects may have been local, but the lessons in responsibility, empathy, and community impact have remained with me ever since."
    ],
    icon: Heart,
    skills: ["COMMUNITY OUTREACH", "EVENT PLANNING", "SOCIAL RESPONSIBILITY", "HEALTH AWARENESS", "TEAM LEADERSHIP"]
  },
  {
    id: "DOE-CPS-2019",
    tag: "TEAM LEAD",
    title: "Team Lead — Group 1",
    category: "Youth Development & Exploration",
    timeline: "2019 — 2020",
    organization: "The Duke of Edinburgh's International Award, Chennai Public School, Anna Nagar",
    frontQuote: "Keeping Progress Moving When Everything Else Stopped.",
    frontText: "As Team Lead for Group 1 in The Duke of Edinburgh's International Award, I was responsible for coordinating participant progress, monitoring activity completion, and ensuring that a globally recognized youth development program continued effectively during the disruptions of the pandemic.",
    backParagraphs: [
      "The success of the Duke of Edinburgh's International Award is built on consistency. Participants must complete activities, document progress, maintain records, and meet requirements across multiple developmental areas over an extended period of time. During the pandemic, that process became significantly more complex.",
      "As Team Lead for Group 1 at Chennai Public School, Anna Nagar, my primary responsibility was ensuring that participants remained on track with their Award requirements despite the transition to a largely virtual environment. This involved coordinating activity completion, monitoring timelines, maintaining communication between participants and supervisors, and ensuring that documentation standards were consistently met.",
      "A significant part of the role involved reviewing progress logs, tracking submissions, verifying activity records, and helping participants understand and fulfill the requirements associated with their chosen activities. With students working independently and often remotely, maintaining accountability became essential to ensuring successful completion of the program.",
      "The Award's adaptation to virtual formats also required participants to engage in online exploration activities, research-based projects, and video-based submissions that replicated elements of the traditional experience. As Team Lead, I helped coordinate these efforts while ensuring that documentation remained organized and compliant with Award guidelines.",
      "Beyond administration, the position required maintaining motivation and engagement during a period when many students were struggling to sustain extracurricular commitments. Regular follow-ups, progress reviews, and peer coordination became critical components of keeping the group moving toward completion.",
      "While the role was largely operational, it provided an early introduction to project tracking, accountability management, documentation oversight, and team coordination—skills that would later become central to my work in student organizations, event management, and technical communities.",
      "Leadership is not always about directing a team forward. Sometimes it is about making sure nobody falls behind."
    ],
    icon: Globe,
    skills: ["TEAM LEADERSHIP", "PROJECT TRACKING", "ACCOUNTABILITY", "DOCUMENTATION", "TEAM COORDINATION", "ADAPTABILITY"]
  },
  {
    id: "YI-CPS-2020",
    tag: "CHAIRPERSON",
    title: "Chairperson",
    category: "Leadership & Social Impact",
    timeline: "2020 — 2021",
    organization: "Young Indians (Yi), Chennai Public School, Anna Nagar",
    frontQuote: "Leading During a Time When Leadership Looked Different.",
    frontText: "My first year as Chairperson of Young Indians began during one of the most disruptive periods in recent history, requiring a shift from traditional student leadership to community impact through awareness, advocacy, and digital engagement.",
    backParagraphs: [
      "Leadership in 2020 demanded adaptability before anything else.",
      "As Chairperson of the Young Indians (Yi) chapter at Chennai Public School, Anna Nagar, I led student-driven initiatives aligned with the vision of Young Indians, the youth wing of the Confederation of Indian Industry (CII), dedicated to shaping responsible future leaders and contributing to India's development.",
      "At a time when conventional activities were heavily restricted, our focus shifted toward awareness-driven campaigns capable of creating impact beyond the classroom. Working with students, faculty, healthcare professionals, and external stakeholders, I helped coordinate programs addressing child safety, health awareness, nutrition, environmental responsibility, and social welfare.",
      "Among the most significant initiatives was a state-level Child Safety Awareness campaign, where our efforts contributed to educational content that received broader recognition and publication. Simultaneously, the chapter conducted awareness programs promoting healthy lifestyles, responsible citizenship, environmental conservation, and the importance of protecting vulnerable communities.",
      "The role required coordinating volunteers, managing outreach efforts, and maintaining engagement despite operational challenges. More importantly, it demonstrated that meaningful leadership is not measured by the size of an audience, but by the relevance of the message delivered.",
      "My first year as Chairperson was less about organizing events and more about building a platform for awareness, responsibility, and social consciousness—values that would continue to define the chapter's work in the years ahead."
    ],
    icon: Crown,
    skills: ["ADVOCACY", "COMMUNITY IMPACT", "OUTREACH", "LEADERSHIP", "PROJECT MANAGEMENT"]
  },
  {
    id: "YI-CPS-2021",
    tag: "CHAIRPERSON",
    title: "Chairperson",
    category: "Leadership & Social Impact",
    timeline: "2021 — 2022",
    organization: "Young Indians (Yi), Chennai Public School, Anna Nagar",
    frontQuote: "Turning Awareness Into Action.",
    frontText: "In my second year as Chairperson, the focus evolved from maintaining engagement to expanding impact—transforming awareness campaigns into structured initiatives that connected students with real-world social challenges.",
    backParagraphs: [
      "By the second year, leadership became less about adaptation and more about scale.",
      "As Chairperson of the Young Indians chapter, I oversaw a diverse portfolio of social awareness and community engagement programs that addressed issues ranging from healthcare and environmental sustainability to child welfare and civic responsibility.",
      "One of the chapter's most impactful collaborations involved awareness programs on organ donation conducted in association with Frontier Lifeline Hospital. These initiatives introduced students to the societal importance of organ donation while encouraging informed discussions around public health and medical ethics.",
      "The chapter also organized climate change awareness campaigns, Earth Day initiatives, nutritional health programs, and discussions focused on current affairs. These activities encouraged students to engage critically with contemporary issues while developing a stronger sense of civic responsibility.",
      "Beyond awareness campaigns, we worked on initiatives supporting stray animal protection and community welfare, broadening the chapter's impact beyond the school environment. Each program required planning, stakeholder coordination, volunteer management, and sustained engagement to ensure that awareness translated into meaningful participation.",
      "This year marked the transition from leading individual activities to building a culture of socially conscious leadership—one that encouraged students not only to learn about issues but also to understand their role in addressing them."
    ],
    icon: Crown,
    skills: ["STAKEHOLDER COORD", "COMMUNITY ENGAGEMENT", "EVENT PLANNING", "CIVIC RESPONSIBILITY", "LEADERSHIP"]
  },
  {
    id: "YI-CPS-2022",
    tag: "CHAIRPERSON",
    title: "Chairperson",
    category: "Leadership & Social Impact",
    timeline: "2022 — 2023",
    organization: "Young Indians (Yi), Chennai Public School, Anna Nagar",
    frontQuote: "Leaving a Culture, Not Just a Calendar of Events.",
    frontText: "In my final year as Chairperson, the focus shifted from organizing programs to institutionalizing a culture of awareness, leadership, and social responsibility that would continue beyond my tenure.",
    backParagraphs: [
      "The success of a student leader is not measured by the events they conduct. It is measured by what remains after they leave.",
      "During my third year as Chairperson of Young Indians at Chennai Public School, Anna Nagar, I led some of the chapter's most comprehensive awareness and engagement initiatives while mentoring younger members who would carry the organization's mission forward.",
      "The chapter continued its work across multiple social domains, including child safety, public health, environmental sustainability, nutritional awareness, and civic engagement. Among the most meaningful initiatives was a student-led awareness play on Good Touch and Bad Touch for children aged 8–10, designed to communicate an important subject in an age-appropriate and accessible manner.",
      "We also organized professional awareness sessions for educators, including children's health orientations conducted by pediatric healthcare specialists. These initiatives reflected a broader philosophy that community impact extends beyond students and into the wider educational ecosystem.",
      "Cultural programs promoting the heritage and traditions of Tamil Nadu formed another significant component of the chapter's activities, aligning social engagement with cultural preservation. Through debates, discussions on current affairs, environmental campaigns, healthcare awareness initiatives, and community-driven projects, the chapter maintained a diverse portfolio of impact-oriented programs.",
      "Looking back, the position was never simply about leading a student organization. It was about creating opportunities for students to engage with society beyond academics, understand the responsibilities that accompany leadership, and develop a mindset focused on contribution rather than participation alone.",
      "Three years as Chairperson taught me that leadership is not about directing people toward an objective. It is about helping them recognize that the objective belongs to them as well."
    ],
    icon: Crown,
    skills: ["CULTURAL PRESERVATION", "MENTORSHIP", "EVENT CURATION", "SOCIAL RESPONSIBILITY", "LEADERSHIP"]
  },
  {
    id: "IEEE-FISAT-2023",
    tag: "CONTENT WRITER (SUBCOMMITTEE)",
    title: "Content Writer (Subcommittee)",
    category: "Operations & Communications",
    timeline: "2023 — 2024",
    organization: "IEEE FISAT Student Branch",
    frontQuote: "The Invitation Wasn't an Application. It Was a Recommendation.",
    frontText: "My journey into IEEE FISAT Student Branch began not through a recruitment drive, but through a direct recommendation following a Master of Ceremonies role for a program hosted by IIT Bombay at the CCF Lab, FISAT.",
    backParagraphs: [
      "Some opportunities are applied for. Others are earned before they are offered.",
      "My entry into IEEE FISAT Student Branch came through the latter. Following my performance as a Master of Ceremonies for an IIT Bombay-hosted program conducted at the CCF Lab, FISAT, I was recommended for the Student Branch's Content Subcommittee—a recognition that reflected not only communication skills but also the ability to represent an event with professionalism, confidence, and audience engagement.",
      "As a Content Writer within the Subcommittee, I became part of the team responsible for shaping the branch's public communication. This involved drafting promotional content, event announcements, engagement campaigns, reports, and communication materials across a variety of technical and professional development initiatives. The role required balancing clarity with creativity, ensuring that complex event concepts and technical topics remained accessible and engaging to students.",
      "Working within one of the institution's most active student organizations exposed me to the operational side of large-scale event execution and community building. Every event required coordination between multiple teams, timelines, and stakeholders, and content often served as the connecting thread between planning and participation. Through writing, I contributed to ensuring that initiatives reached their intended audience and generated meaningful engagement.",
      "More importantly, this role became my introduction to the culture of IEEE itself. It was here that I learned how technical communities are built, how student-led organizations operate at scale, and how effective communication can influence participation, visibility, and impact. The experience laid the foundation for a progression of responsibilities that would later extend into leadership, documentation, event management, regional chapter involvement, and strategic communications.",
      "Looking back, the recommendation was not merely an entry point into a subcommittee. It was the beginning of a journey through the broader IEEE ecosystem—one that started with a microphone in hand and evolved into a portfolio of leadership, communication, and organizational roles.",
      "Sometimes the first opportunity does more than open a door. It defines the corridor that follows."
    ],
    icon: FileText,
    skills: ["CONTENT WRITING", "EVENT OPERATIONS", "COMMUNITY BUILDING", "COMMUNICATION"]
  },
  {
    id: "FISAT-CR-2023",
    tag: "CLASS REPRESENTATIVE",
    title: "Class Representative",
    category: "Advocacy & Coordination",
    timeline: "2023 — 2024",
    organization: "Federal Institute of Science and Technology (FISAT)",
    frontQuote: "The First Election. The First Mandate. The First Test of Leadership.",
    frontText: "Elected by a majority vote during my first year at FISAT, I served as the Class Representative for ECE Batch A, becoming the voice of a cohort navigating the transition from school classrooms to engineering education.",
    backParagraphs: [
      "The first year of engineering is a period of uncertainty. New faces, unfamiliar systems, different expectations, and the challenge of finding a place within an entirely new environment. Leadership during this phase is less about authority and more about trust.",
      "As a first-year student in Electronics and Communication Engineering at the Federal Institute of Science and Technology (FISAT), I was elected Class Representative through a democratic voting process, securing the confidence of my peers to represent their interests and concerns. The election itself was an early lesson in accountability: leadership was not assigned—it was entrusted.",
      "The role required acting as the primary communication channel between students and faculty, ensuring that academic updates, institutional announcements, and departmental information were communicated clearly and efficiently. At the same time, I represented student concerns, feedback, and suggestions to faculty members, helping establish a productive relationship between a newly formed class and the academic system guiding it.",
      "As the elected representative, I also participated in student governance processes, including casting votes in Student Union elections on behalf of the class. This responsibility provided an early introduction to institutional representation, decision-making, and the broader mechanisms through which student voices contribute to campus life.",
      "Beyond formal responsibilities, the position involved helping students adapt to engineering education itself. For many classmates, the first year was their initial experience with higher education. Building connections, encouraging participation, fostering communication, and creating a sense of collective identity became equally important aspects of the role.",
      "Serving as Class Representative during the first year provided valuable exposure to leadership, stakeholder management, public communication, and faculty engagement. It was my first opportunity to lead within a structured institution and the first experience of representing not just personal opinions, but the collective interests of an entire group.",
      "Every leadership journey begins somewhere. Mine began with a classroom full of unfamiliar faces, a majority vote of confidence, and the responsibility to turn both into a community."
    ],
    icon: Users,
    skills: ["ADVOCACY", "STAKEHOLDER MANAGEMENT", "COORDINATION", "COMMUNICATION", "CONFLICT RESOLUTION"]
  },
  {
    id: "IEEE-FISAT-2024",
    tag: "CONTENT WRITER & VOLUNTEER",
    title: "Content Writer & Volunteer",
    category: "Operations & Communications",
    timeline: "2024 — 2025",
    organization: "IEEE FISAT Student Branch",
    frontQuote: "Learning the System Before Leading It.",
    frontText: "My journey within IEEE FISAT Student Branch began as a Content Writer and Volunteer — a role that offered a front-row seat to the operations, culture, and execution behind one of Kerala's most active student communities.",
    backParagraphs: [
      "Every leadership role begins with contribution.",
      "As a Content Writer and Volunteer for IEEE FISAT Student Branch, I worked within the Subcommittee (SubCom) structure that supports the branch's extensive portfolio of technical, professional, and community-driven initiatives. The position provided exposure to the operational framework behind a student organization that consistently executes events across multiple domains, chapters, and affinity groups throughout the academic year.",
      "As a Content Writer, I contributed to event promotions, announcements, reports, and communication materials that helped shape the branch's public presence. The role required translating event objectives, technical concepts, and organizational activities into content that was clear, engaging, and accessible to a diverse student audience. Through this work, I developed an understanding of how communication influences participation, engagement, and community growth.",
      "Alongside content responsibilities, I actively volunteered across numerous IEEE FISAT Student Branch events and initiatives. This involvement extended into event logistics, participant coordination, registration support, on-ground execution, and operational assistance. Working behind the scenes provided valuable insight into the planning, coordination, and teamwork required to deliver successful programs consistently.",
      "The experience also offered exposure to multiple dimensions of IEEE operations, from technical events and workshops to professional development programs and community engagement initiatives. By contributing across different teams and functions, I gained a comprehensive understanding of how a large student branch sustains its activities while maintaining high standards of execution.",
      "More importantly, the role served as the foundation for future leadership positions within IEEE. It was through volunteering, writing, observing, and contributing that I developed the organizational, communication, and operational skills that would later support larger responsibilities across student branch, chapter, and regional activities.",
      "Leadership often receives the recognition. Volunteering is where the understanding is built. This role gave me both the perspective and the foundation that shaped everything that followed."
    ],
    icon: FileText,
    skills: ["CONTENT WRITING", "EVENT LOGISTICS", "VOLUNTEERING", "OPERATIONAL SUPPORT", "COMMUNITY ENGAGEMENT"]
  },
  {
    id: "FISAT-CR-2024",
    tag: "CLASS REPRESENTATIVE",
    title: "Class Representative",
    category: "Advocacy & Coordination",
    timeline: "2024 — 2025",
    organization: "Federal Institute of Science and Technology (FISAT)",
    frontQuote: "The Voice in the Room and the Bridge Between Two Sides.",
    frontText: "As Class Representative for ECE Batch A, I served as the primary link between students and faculty, ensuring that communication, coordination, and student concerns moved efficiently in both directions.",
    backParagraphs: [
      "A class representative's responsibilities are often perceived as administrative. In reality, the role sits at the center of an ecosystem involving students, faculty members, academic schedules, and institutional processes.",
      "As the Class Representative for ECE Batch A at the Federal Institute of Science and Technology (FISAT), I was entrusted with representing the interests and concerns of my cohort while maintaining effective communication with faculty and departmental authorities. The position required balancing advocacy with accountability, ensuring that information flowed accurately and that issues were addressed constructively.",
      "The role involved coordinating academic communications, disseminating important announcements, organizing class-related activities, consolidating student feedback, and facilitating discussions between students and faculty. Whether managing schedule updates, communicating examination-related information, coordinating departmental requirements, or addressing student concerns, I functioned as a central point of contact for the batch.",
      "Beyond communication, the position required leadership within a diverse group of students with varying priorities, perspectives, and challenges. Effective representation meant listening carefully, identifying common concerns, and presenting them professionally while maintaining a collaborative relationship with faculty members and administrators.",
      "Serving as Class Representative also provided early exposure to stakeholder management, conflict resolution, and organizational coordination. Many situations demanded quick decision-making, diplomacy, and the ability to balance institutional requirements with student expectations. These experiences helped develop leadership skills that later proved valuable in larger organizational and professional roles.",
      "More than a title, the position was an exercise in responsibility. Success was rarely measured by visibility but by whether communication remained clear, concerns were addressed, and the class functioned smoothly as a collective.",
      "Most people remember the announcements. My role was ensuring that the conversations behind them were heard, understood, and acted upon."
    ],
    icon: Users,
    skills: ["ADVOCACY", "STAKEHOLDER MANAGEMENT", "COORDINATION", "COMMUNICATION", "CONFLICT RESOLUTION"]
  },

  {
    id: "IEEE-SPS-2025",
    tag: "CONTENT WRITER & EVENT LEAD",
    title: "Content Writer & Event Lead",
    category: "Technical Communication & Operations",
    timeline: "2025 — 2026",
    organization: "IEEE Signal Processing Society Kerala Chapter",
    frontQuote: "Writing the Story, Building the Event, Training the Next Team.",
    frontText: "As a Content Writer for IEEE SPS Kerala Chapter, I contributed far beyond content creation — leading flagship initiatives, mentoring new volunteers, and supporting one of Kerala’s most active technical communities from both behind the screen and on the ground.",
    backParagraphs: [
      "Technical Communication & Community: As a Content Writer for the IEEE Signal Processing Society Kerala Chapter, I worked at the intersection of technical communication, event operations, and volunteer engagement. My role extended beyond producing content; it involved helping shape how the chapter connected with students, professionals, researchers, and volunteers across Kerala’s signal processing ecosystem.",
      "Event Leadership: One of my most significant responsibilities was serving as Event Lead for SIGNAL 4.0, the chapter’s flagship technical program. Leading an initiative of this scale required coordinating volunteers, supporting operational planning, facilitating communication between teams, and ensuring that both the participant experience and event execution reflected the standards expected of a flagship IEEE SPS program. The experience provided first-hand exposure to managing large-scale technical events that brought together participants from diverse academic and professional backgrounds.",
      "Volunteer Development & Mentorship: Beyond event leadership, I contributed to the chapter’s long-term volunteer development efforts by training and mentoring two interns during their onboarding and engagement process. This responsibility extended beyond task delegation; it involved helping new volunteers understand chapter operations, content workflows, event execution practices, and the professional standards associated with representing IEEE SPS Kerala Chapter.",
      "Operational Execution & Hosting: As a host and volunteer, I actively supported numerous chapter activities throughout the year, contributing to event coordination, participant engagement, on-stage facilitation, and operational execution. Working across multiple functions provided a comprehensive understanding of how successful technical communities operate — from strategic planning and communications to real-time problem-solving during events.",
      "Societal Impact (RescueLink): I also contributed to the chapter’s RescueLink initiative, an effort that demonstrated how technical communities can extend their impact beyond academic and professional development into broader societal engagement. Participating in initiatives of this nature reinforced the idea that engineering communities are most valuable when they combine technical expertise with meaningful public service.",
      "Entering Direct Leadership: What made the year particularly significant was that it marked my first experience within IEEE SPS Kerala Chapter. Rather than observing from the sidelines, I entered directly into leadership, content, training, and operational responsibilities that allowed me to contribute meaningfully to the chapter’s growth and impact.",
      "Building the Foundation: Most people encounter a successful event, a polished post, or a well-run initiative. My role was helping build the systems, teams, and stories that made those outcomes possible."
    ],
    icon: MessageSquare,
    skills: ["TECHNICAL WRITING", "EVENT LEADERSHIP", "VOLUNTEER TRAINING", "COMMUNITY ENGAGEMENT", "SOCIETAL INITIATIVES"]
  },
  {
    id: "IEEE-WISP-2025",
    tag: "WISP LEAD",
    title: "Women in Signal Processing (WiSP) Lead",
    category: "Leadership & Community",
    timeline: "2025 — 2026",
    organization: "IEEE FISAT Student Branch",
    frontQuote: "Building Spaces Where Technical Excellence Feels Like Belonging.",
    frontText: "As Women in Signal Processing (WiSP) Lead at IEEE FISAT Student Branch, I worked to create opportunities, conversations, and communities that encouraged greater participation and visibility for women within engineering and signal processing.",
    backParagraphs: [
      "Technical growth rarely happens in isolation. It happens when people feel represented, supported, and empowered to participate.",
      "As the Women in Signal Processing (WiSP) Lead of IEEE FISAT Student Branch, I was responsible for driving initiatives that encouraged engagement, leadership, and professional development among students interested in signal processing and related engineering disciplines. The role combined community building with event management, requiring both strategic planning and hands-on execution.",
      "Working closely with the Student Branch and the IEEE Signal Processing Society Student Branch Chapter, I contributed to the conceptualization, planning, and execution of programs designed to foster learning, mentorship, and networking opportunities. These initiatives aimed to create an environment where technical discussions were accessible, inclusive, and impactful, encouraging greater participation from students across different academic backgrounds.",
      "The position required coordinating with organizing teams, speakers, volunteers, and participants while ensuring that each initiative aligned with both the broader mission of IEEE and the objectives of Women in Signal Processing. From planning awareness campaigns and technical sessions to supporting engagement-driven activities, I worked to strengthen the connection between professional development and community building.",
      "Beyond event execution, the role involved advocating for representation within technical spaces. By highlighting the achievements, experiences, and contributions of women in engineering and technology, WiSP initiatives sought to demonstrate that diversity is not merely a measure of inclusion but a driver of innovation and excellence.",
      "What made the role particularly meaningful was its focus on creating lasting impact beyond individual events. Every session, discussion, and initiative was an opportunity to build confidence, encourage leadership, and help students see themselves as active contributors to the future of technology.",
      "The success of a community is not measured solely by the events it hosts, but by the people it empowers. My role was to help create the conditions for that empowerment to happen."
    ],
    icon: Users,
    skills: ["COMMUNITY BUILDING", "EVENT MANAGEMENT", "LEADERSHIP", "STRATEGIC PLANNING", "PROFESSIONAL DEVELOPMENT", "TECHNICAL COMMUNICATION"]
  },
  {
    id: "IEEE-SPS-2026",
    tag: "CONTENT LEAD",
    title: "Content Lead",
    category: "Communication & Technical Operations",
    timeline: "2026 — 2027 · ONGOING",
    organization: "IEEE SPS Kerala Chapter",
    frontQuote: "The Last Word Before It Goes Live. The First Person There When It Happens.",
    frontText: "As Content Lead for IEEE SPS Kerala Chapter, I oversee a two-person content team and hold final approval authority over the chapter's communications while remaining actively involved in the operational execution of its flagship initiatives and technical events.",
    backParagraphs: [
      "Editorial Scope: Content and operations are often treated as separate functions. In practice, the strongest communications come from understanding both. As Content Lead, I manage a focused team of two and oversee the chapter's complete content workflow — from ideation and drafting to review and final publication. Every campaign, event announcement, technical feature, and public-facing communication passes through a process I have helped design and continuously refine. Nothing reaches the chapter's audience without my approval.",
      "Technical Precision: The role demands a balance of technical understanding and editorial precision. Writing for a community that spans students, researchers, professionals, and industry leaders requires translating topics such as signal processing, machine learning, embedded systems, and VLSI into content that remains both accurate and accessible. Beyond producing content, I am responsible for maintaining consistency in the chapter's voice, ensuring that every communication reflects the standards of one of Kerala's most active IEEE technical communities.",
      "Operational Grounding & feedback loops: At the same time, I remain deeply involved in the chapter's ground-level operations as a volunteer. Working on events from within has provided a perspective that cannot be gained from a content calendar alone. Whether assisting with registrations, coordinating event logistics, supporting workshop execution, or handling participant engagement, I have experienced firsthand the operational realities behind major initiatives such as SIGNAL 4.0 and other chapter programs.",
      "Community Building: This dual role creates a valuable feedback loop. Volunteering provides the context that informs effective communication, while content leadership ensures those experiences are translated into narratives that engage and inspire the wider IEEE community. The chapter's public identity and its on-ground execution are, in my view, two expressions of the same objective: building a credible, impactful, and well-run technical community."
    ],
    icon: Mic,
    skills: ["CONTENT STRATEGY", "TECHNICAL EDITING", "TEAM LEADERSHIP", "OPERATIONS", "MARCOM"]
  },
  {
    id: "IEEE-FISAT-2026",
    tag: "DOCUMENTATION CO-LEAD",
    title: "Documentation Co-Lead",
    category: "Writing, Operations & Strategy",
    timeline: "2026 — 2027 · ONGOING",
    organization: "IEEE FISAT Student Branch",
    frontQuote: "Where Ideas Become Proposals, Events Become Records, and Nothing Falls Through the Cracks.",
    frontText: "As Documentation Co-Lead for IEEE FISAT Student Branch, I manage a 5-member content writing team, coordinate large-scale submission task forces, and contribute to the branch's content and event planning ecosystem that supports one of Kerala's most decorated IEEE student communities.",
    backParagraphs: [
      "Operational Infrastructure: The visible success of a student branch is measured in events, awards, and impact. The invisible success is measured in the systems that make those outcomes possible. At IEEE FISAT Student Branch, a three-time recipient of the IEEE Region 10 Exemplary Student Branch Award, I serve as Documentation Co-Lead, overseeing the processes that support funding applications, grant proposals, institutional reporting, award submissions, and chapter verification requirements.",
      "Team & Workflow Management: Alongside my co-lead, I manage a team of five content writers while coordinating larger working groups of ten or more members during critical submission periods. Together, we maintain structured workflows, enforce quality standards, track deadlines, manage version control, and ensure every document leaving the branch is accurate, competitive, and submission-ready.",
      "Content Advocacy: Documentation, however, is only one layer of the role. As a Content Writer, I contribute to the branch's communications across major initiatives and events, translating technical concepts and organisational achievements into content that is informative, engaging, and accessible. Whether promoting an event, documenting an accomplishment, or communicating opportunities to members, my work helps shape how the branch presents itself internally and externally.",
      "Strategic Event Planning: I also contribute as an Event Planner, working within the operational framework that precedes every successful program. From coordinating logistics and aligning stakeholders to supporting execution strategies and contingency planning, I help build the structure that allows events to run smoothly. The branch's flagship initiatives—including DROID, SpectroSpect, SIGNIFY, IMPULSE, RIDE, and numerous technical and professional development programs—depend on careful planning long before participants arrive.",
      "Systems of Execution: What connects these responsibilities is a common objective: creating systems of execution. Whether it is a grant proposal, a content campaign, an event plan, or an award submission, the work is fundamentally about transforming ideas into outcomes through organisation, coordination, and attention to detail. Most people remember the event, the award, or the announcement. My role exists in the infrastructure that made each of them possible."
    ],
    icon: FileText,
    skills: ["DOCUMENTATION", "TECHNICAL WRITING", "EVENT PLANNING", "TEAM COORDINATION", "GRANT WRITING"]
  },
  {
    id: "FFT-2026",
    tag: "TEAM MANAGER",
    title: "Team Manager",
    category: "Creative Management & Design",
    timeline: "2026 — 2027 · ONGOING",
    organization: "FISAT Fashion Team",
    frontQuote: "22 People. One Brand. One Stage.",
    frontText: "Managing the FISAT Fashion Team means far more than coordinating performances. It means building and sustaining the identity, operations, and presence of a 22-member creative collective — from logistics and technical execution to content, design, and public-facing storytelling.",
    backParagraphs: [
      "Operational Backbone: I oversee the complete operational infrastructure for the entire 22-member ensemble. This includes complex scheduling, travel logistics for regional tours, coordinating daily rehearsals, managing venue agreements, and ensuring seamless communication across all team sectors.",
      "Technical Execution: Serving as Technical Coordinator, I manage the sound system architecture, stage layout design, and backstage workflow. My responsibility is to ensure that all technical components function in absolute synchronization with our performances.",
      "Digital Identity & Story: Beyond management, I curate our digital presence. As lead content writer, I craft the narratives, branding materials, and promotional campaigns. Simultaneously, I design the visual graphics that define FFT's public persona, ensuring a consistent and elevated aesthetic.",
      "Stage Representation: The culmination of these efforts occurs on stage. Whether presenting our team or acting as Master of Ceremonies, I ensure our collective's vision is communicated clearly and effectively to our audience."
    ],
    icon: Crown,
    skills: ["TEAM MANAGEMENT", "TECHNICAL COORD", "CONTENT WRITING", "DIGITAL DESIGN", "PUBLIC PRESENTING"]
  },
  {
    id: "FFT-2025",
    tag: "TEAM MANAGER",
    title: "Team Manager",
    category: "Creative Management & Design",
    timeline: "2025 — 2026",
    organization: "FISAT Fashion Team",
    frontQuote: "From Campus Team to Competitive Machine.",
    frontText: "As Team Manager of the FISAT Fashion Team, I helped coordinate the operations, branding, and execution behind a season that transformed FFT from a traditional college fashion club into one of Kerala’s most competitive inter-collegiate fashion teams — culminating in a ₹1.22 lakh prize-winning season.",
    backParagraphs: [
      "Process Restructuring: The 2025–26 season marked a turning point for the FISAT Fashion Team. Through a complete organizational restructuring, the team evolved from a performance-oriented student group into a professionally managed competitive unit capable of operating across multiple campuses, competitions, and production environments. As Team Manager, I was responsible for ensuring that transformation functioned in practice.",
      "Operational Leadership: Managing a team of over twenty members required coordinating schedules, travel plans, competition logistics, rehearsals, registrations, and team communication across an increasingly demanding event calendar. Every performance involved layers of planning that rarely appeared in the spotlight: transportation arrangements, venue coordination, participant management, operational troubleshooting, and the countless decisions required to move an entire team from preparation to execution.",
      "Recruitment & Growth: The season began with the team’s participation in Face of Forum, where FFT successfully advanced through multiple competitive rounds and secured the Men’s Face of Forum 2025 title. Building on this momentum, I coordinated operational support for one of the team’s largest recruitment drives, where fashion auditions attracted a packed auditorium and resulted in the onboarding of a new generation of performers. The expanded roster would later become a key contributor to the team’s competitive success throughout the year.",
      "Technical & Creative Synergy: Alongside management responsibilities, I contributed to the team’s technical and creative ecosystem. As Technical Coordinator, I worked on the production infrastructure supporting performances, ensuring smooth coordination between performers, production teams, and event organizers. As Content Writer and Digital Designer, I helped shape the team’s public identity through promotional campaigns, visual assets, event creatives, and digital storytelling that reflected FFT’s increasingly professional image.",
      "Triumphant Season: The results were tangible. Following the season debut at Bharatham ’26, the team secured First Prize victories at MA College, Muthoot Institute of Technology and Science (MITS), and Chinmaya Vishwavidyapeeth, along with a Second Prize finish at IIM Kozhikode. By the end of the academic year, FFT had accumulated a total prize pool of ₹1.22 lakh, establishing itself as one of the most successful student fashion teams in the regional circuit.",
      "Operational Integration: The role demanded constant movement between leadership, logistics, branding, operations, and stage management. Some days involved coordinating an entire travelling team. Others involved designing promotional campaigns, solving production challenges, or stepping forward as a presenter and master of ceremonies. Together, these responsibilities formed a single objective: ensuring that creative excellence was supported by operational excellence.",
      "Most people remember the ramp walk, the lights, and the trophies. I worked on the systems that made all three possible.",
      "Technical Communication & Community: As a Content Writer for the IEEE Signal Processing Society Kerala Chapter, I worked at the intersection of technical communication, event operations, and volunteer engagement. My role extended beyond producing content; it involved helping shape how the chapter connected with students, professionals, researchers, and volunteers across Kerala’s signal processing ecosystem.",
      "Event Leadership: One of my most significant responsibilities was serving as Event Lead for SIGNAL 4.0, the chapter’s flagship technical program. Leading an initiative of this scale required coordinating volunteers, supporting operational planning, facilitating communication between teams, and ensuring that both the participant experience and event execution reflected the standards expected of a flagship IEEE SPS program. The experience provided first-hand exposure to managing large-scale technical events that brought together participants from diverse academic and professional backgrounds.",
      "Volunteer Development & Mentorship: Beyond event leadership, I contributed to the chapter’s long-term volunteer development efforts by training and mentoring two interns during their onboarding and engagement process. This responsibility extended beyond task delegation; it involved helping new volunteers understand chapter operations, content workflows, event execution practices, and the professional standards associated with representing IEEE SPS Kerala Chapter.",
      "Operational Execution & Hosting: As a host and volunteer, I actively supported numerous chapter activities throughout the year, contributing to event coordination, participant engagement, on-stage facilitation, and operational execution. Working across multiple functions provided a comprehensive understanding of how successful technical communities operate — from strategic planning and communications to real-time problem-solving during events.",
      "Societal Impact (RescueLink): I also contributed to the chapter’s RescueLink initiative, an effort that demonstrated how technical communities can extend their impact beyond academic and professional development into broader societal engagement. Participating in initiatives of this nature reinforced the idea that engineering communities are most valuable when they combine technical expertise with meaningful public service.",
      "Entering Direct Leadership: What made the year particularly significant was that it marked my first experience within IEEE SPS Kerala Chapter. Rather than observing from the sidelines, I entered directly into leadership, content, training, and operational responsibilities that allowed me to contribute meaningfully to the chapter’s growth and impact.",
    ],
    icon: Crown,
    skills: ["TEAM MANAGEMENT", "TECHNICAL COORD", "CONTENT WRITING", "DIGITAL DESIGN", "STAGE PRODUCTION"]
  }];

export function LeadershipSection() {
  const [expandedYear, setExpandedYear] = useState<string | null>(null);
  const [expandedSpecimenId, setExpandedSpecimenId] = useState<string | null>(null);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const toggleSpecimen = (id: string) => {
    setExpandedSpecimenId(prev => (prev === id ? null : id));
  };

  const years = [
    "2018 — 2019", "2019 — 2020", "2020 — 2021", "2021 — 2022", "2022 — 2023",
    "2023 — 2024", "2024 — 2025", "2025 — 2026", "2026 — 2027"
  ].reverse();

  return (
    <div className="w-full relative py-12 text-left">
      <div className="mb-8 p-4 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center">
        <p className="font-mono text-[10px] text-gray-400 uppercase tracking-widest text-center">
          <span className="text-brand-green">✦</span> CLICK A YEAR TO EXPAND, THEN CLICK A ROLE TO VIEW DETAILS ✦
        </p>
      </div>
      <section className="space-y-4 mb-16">
        <div className="flex items-center gap-4 text-brand-green/80">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#b5d0fd]">STEWARDSHIP & INITIATIVE</span>
          <div className="h-[1px] w-20 bg-[#b5d0fd] opacity-30"></div>
        </div>
        <h1 className="font-serif text-5xl md:text-6xl text-white font-light tracking-wide">Leadership &amp; <span className="text-brand-green italic font-normal">Stewardship</span></h1>
      </section>

      <section className="space-y-4">
        {years.map((year) => {
          const yearSpecimens = specimensData.filter(s => s.timeline.includes(year));
          const hasData = yearSpecimens.length > 0;
          const isExpanded = expandedYear === year;

          return (
            <div key={year} className="border border-white/10 rounded-xl overflow-hidden bg-white/[0.02]">
              <button
                onClick={() => hasData && setExpandedYear(isExpanded ? null : year)}
                className={`w-full flex items-center justify-between p-6 transition-colors ${hasData ? 'hover:bg-white/[0.05] cursor-pointer' : 'cursor-default'}`}
              >
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-lg tracking-widest text-white">{year}</span>
                  {hasData && (
                    <span className="font-mono text-[10px] text-brand-green bg-brand-green/10 px-2 py-0.5 rounded border border-brand-green/20">
                      {yearSpecimens.length} {yearSpecimens.length === 1 ? 'POSITION' : 'POSITIONS'}
                    </span>
                  )}
                </div>
                {hasData && (
                  <ChevronDown className={`text-brand-green transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                )}
              </button>

              {isExpanded && hasData && (
                <div className="border-t border-white/10 p-4 md:p-6 bg-black/25 space-y-4">
                  {yearSpecimens.map((specimen) => {
                    const isSubExpanded = expandedSpecimenId === specimen.id;
                    const isFlipped = !!flippedCards[specimen.id];
                    const SpecimenIcon = specimen.icon;

                    return (
                      <div 
                        key={specimen.id}
                        className="border border-white/5 rounded-xl overflow-hidden bg-[#0a0a0f]/80 hover:bg-[#111116]/60 transition-all duration-300"
                      >
                        {/* Interactive Role Header (Sub-dropdown) */}
                        <button
                          type="button"
                          onClick={() => toggleSpecimen(specimen.id)}
                          className="w-full flex items-center justify-between p-4 md:p-5 text-left cursor-pointer transition-colors hover:bg-white/[0.02] select-none"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="p-2.5 rounded-lg bg-brand-green/5 border border-brand-green/10 text-brand-green shadow-inner">
                              <SpecimenIcon size={18} />
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-mono text-[9px] text-[#00df89] tracking-widest font-bold uppercase">
                                  {specimen.category}
                                </span>
                              </div>
                              <h4 className="font-serif text-lg md:text-xl text-white font-medium tracking-wide mt-0.5">
                                {specimen.organization}
                              </h4>
                              <p className="font-serif text-md md:text-lg text-gray-300 font-medium tracking-wide mt-0.5">
                                {specimen.title}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3">
                            <ChevronDown className={`text-brand-green transition-transform duration-300 ${isSubExpanded ? 'rotate-180' : ''}`} size={16} />
                          </div>
                   </button>

                        {/* Sub-dropdown Content panel */}
                        {isSubExpanded && (
                          <div className="border-t border-white/5 p-4 md:p-6 bg-[#07070a]/90 space-y-6">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                              
                              {/* Left Column: Perspective controls */}
                              <div className="lg:col-span-4 border-l-2 border-brand-green pl-6 py-1">
                                <p className="font-mono text-xs text-[#00df89] mb-1 tracking-widest">{specimen.tag}</p>
                                <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">{specimen.category}</p>
                                <p className="font-sans text-[11px] text-gray-400 mt-2 font-mono uppercase tracking-[0.1em]">{specimen.timeline}</p>

                                <div className="mt-6 p-4 bg-black/40 border border-brand-border/40 rounded-lg space-y-3">
                                  <span className="block font-mono text-[8.5px] text-gray-500 tracking-wider">PERSPECTIVE MONITOR</span>
                                  <div className="flex flex-col gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => setFlippedCards(prev => ({ ...prev, [specimen.id]: false }))}
                                      className={`w-full py-1.5 px-3 rounded font-mono text-[9px] uppercase tracking-wider text-left transition-all duration-300 flex items-center justify-between border cursor-pointer ${!isFlipped ? 'bg-brand-green/10 text-[#00df89] border-brand-green/30 shadow-[0_0_10px_rgba(0,223,137,0.05)] font-bold' : 'bg-transparent text-gray-500 border-transparent hover:text-white hover:bg-white/[0.02]'}`}
                                    >
                                      <span>SPOTLIGHT (FRONT)</span>
                                      <span className={`inline-block w-1.5 h-1.5 rounded-full ${!isFlipped ? 'bg-[#00df89] animate-pulse' : 'bg-transparent'}`} />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setFlippedCards(prev => ({ ...prev, [specimen.id]: true }))}
                                      className={`w-full py-1.5 px-3 rounded font-mono text-[9px] uppercase tracking-wider text-left transition-all duration-300 flex items-center justify-between border cursor-pointer ${isFlipped ? 'bg-brand-green/10 text-[#00df89] border-brand-green/30 shadow-[0_0_10px_rgba(0,223,137,0.05)] font-bold' : 'bg-transparent text-gray-500 border-transparent hover:text-white hover:bg-white/[0.02]'}`}
                                    >
                                      <span>BACKSTAGE (BACK)</span>
                                      <span className={`inline-block w-1.5 h-1.5 rounded-full ${isFlipped ? 'bg-[#00df89] animate-pulse' : 'bg-transparent'}`} />
                                    </button>
                                  </div>
                                </div>


                              </div>

                              {/* Right Column: 3D Flip Card Container */}
                              <div className="lg:col-span-8">
                                <div 
                                  className={`flip-card w-full cursor-pointer ${isFlipped ? 'flipped' : ''}`} 
                                  style={{ height: '350px' }}
                                  onClick={() => toggleFlip(specimen.id)}
                                >
                                  <div className="flip-card-inner transition-transform duration-700 ease-in-out w-full h-full relative">
                                    
                                    {/* FRONT SIDE */}
                                    <div className="flip-card-front bg-[#111116]/90 border border-brand-border/60 rounded-xl p-6 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden h-full">
                                      <div className="absolute top-0 right-0 bg-brand-green text-black font-mono text-[8.5px] font-bold px-3 py-1 uppercase tracking-widest">THE SPOTLIGHT</div>
                                      
                                      {/* Fancy Hover Indicator overlay to hint flipping */}
                                      <div className="absolute inset-0 flex flex-col justify-center items-center opacity-0 hover:opacity-100 transition-opacity bg-black/75 z-10">
                                        <span className="font-mono text-white tracking-widest text-[10px] uppercase text-center px-4 border border-brand-green/30 py-2 rounded bg-black/80">
                                          ✦ Click card to explore backstage process ✦
                                        </span>
                                      </div>

                                      <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 bg-[radial-gradient(circle,rgba(0,223,137,0.08)_0%,transparent_70%)] pointer-events-none blur-[25px]" />
                                      
                                      <div className="space-y-4 pt-4 flex-1 flex flex-col justify-center">
                                        <p className="font-mono text-[9px] text-[#00df89] tracking-widest uppercase font-bold text-center">FRONT INTRO</p>
                                        <p className="font-serif text-xl md:text-2xl text-white font-medium text-center leading-relaxed tracking-wide italic">
                                          "{specimen.frontQuote}"
                                        </p>
                                        <p className="font-sans text-stone-300 text-xs md:text-sm text-center leading-relaxed max-w-lg mx-auto">
                                          {specimen.frontText}
                                        </p>
                                      </div>

                                      <div className="pt-4 border-t border-white/5 flex items-center justify-between mt-auto shrink-0">
                                        <span className="font-mono text-[8px] text-stone-500 uppercase font-semibold">STAGE POSITION: FRONT</span>
                                        <span className="font-mono text-[8px] text-brand-green uppercase font-semibold animate-pulse tracking-wider">
                                          ✦ Click card to flip ✦
                                        </span>
                                      </div>
                                    </div>

                                    {/* BACK SIDE */}
                                    <div className="flip-card-back bg-[#14141b] border border-brand-green/20 rounded-xl p-6 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden h-full">
                                      <div className="absolute top-0 right-0 bg-brand-red text-white font-mono text-[8.5px] font-bold px-3 py-1 uppercase tracking-widest">BACKSTAGE DEEP DIVE</div>
                                      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                                      
                                      <div className="space-y-4 pt-3 flex-1 flex flex-col min-h-0">
                                        <p className="font-mono text-[9px] text-brand-green uppercase tracking-widest font-bold">BEHIND THE SCENES REGISTRY</p>
                                        
                                        {/* Custom Scrollable container for voluminous text */}
                                        <div className="space-y-4 text-xs md:text-[13px] text-gray-300 leading-relaxed font-sans overflow-y-auto pr-1.5 my-1 custom-scrollbar flex-1 text-left">
                                          {specimen.backParagraphs.map((par, i) => {
                                            const parts = par.split(':');
                                            if (parts.length > 1) {
                                              return (
                                                <p key={i}>
                                                  <strong className="text-[#00df89] font-mono text-xs">{parts[0]}:</strong>
                                                  <span>{parts.slice(1).join(':')}</span>
                                                </p>
                                              );
                                            }
                                            return <p key={i}>{par}</p>;
                                          })}
                                        </div>
                                      </div>

                                      <div className="pt-3 border-t border-white/5 flex items-center justify-between mt-auto shrink-0">
                                        <span className="font-mono text-[8px] text-stone-500 uppercase font-semibold">STAGE POSITION: BACKSTAGE</span>
                                        <span className="font-mono text-[8px] text-brand-green uppercase font-semibold tracking-wider">
                                          ✦ Click card to return ✦
                                        </span>
                                      </div>
                                    </div>

                                  </div>
                                </div>
                              </div>

                            </div>

                            {/* Skills Tag Section at the bottom of the open details panel */}
                            <div className="flex flex-wrap gap-2 pt-5 border-t border-white/5">
                              {specimen.skills.map((skill) => (
                                <span key={skill} className="bg-[#111111] border border-brand-green/20 hover:border-brand-green/50 text-[#00df89] hover:bg-[#00df89]/5 font-mono text-[9px] px-2.5 py-1 transition-all duration-300">{skill}</span>
                              ))}
                            </div>

                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </section>


    </div>
  );
}

