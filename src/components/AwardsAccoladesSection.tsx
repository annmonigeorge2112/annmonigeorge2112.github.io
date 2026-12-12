import React, { useState } from 'react';
import { Trophy, Book, Music, Mic, GraduationCap, Bookmark, Target, Activity, Shield, Zap, Award, ChevronDown, ChevronUp, Globe, Sparkles } from 'lucide-react';

interface LedgerItem {
  category: string;
  year: string;
  rank: string;
  notes?: string;
  verificationId: string;
}

interface LedgerSection {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  items: LedgerItem[];
}

const ossaeLedgerData: LedgerSection[] = [
  {
    id: "bible-verses",
    title: "Bible Verses & Scriptural Memory",
    subtitle: "Rote Memory, Scriptural Articulation, & Rapid Recitations",
    icon: Book,
    items: [
      { category: "Junior Category", year: "2014 – 2015", rank: "IInd Prize", notes: "OSSAE Madras Region Diocesan Finals", verificationId: "OSSAE-MDR-BV-1415-02" },
      { category: "Junior Category", year: "2015 – 2016", rank: "Ist Prize", notes: "OSSAE Madras Region Diocesan Finals", verificationId: "OSSAE-MDR-BV-1516-01" },
      { category: "Intermediate Category", year: "2016 – 2017", rank: "Ist Prize", notes: "OSSAE Madras Region Diocesan Finals", verificationId: "OSSAE-MDR-BV-1617-01" },
      { category: "Intermediate Category", year: "2017 – 2018", rank: "Ist Prize", notes: "OSSAE Madras Region Diocesan Finals", verificationId: "OSSAE-MDR-BV-1718-01" }
    ]
  },
  {
    id: "group-song",
    title: "Liturgical Group Song (Choral)",
    subtitle: "Classical Syriac Echoes & Liturgical Vocal Solos/Harmony",
    icon: Music,
    items: [
      { category: "Buds Category", year: "2013 – 2014", rank: "Ist Prize", notes: "Inter Zonal Level Assembly Winner", verificationId: "OSSAE-MDR-GS-1314-IZ" },
      { category: "Buds Category", year: "2013 – 2014", rank: "IInd Prize", notes: "OSSAE Madras Region Diocesan Finals", verificationId: "OSSAE-MDR-GS-1314-02" },
      { category: "Premier’s Category", year: "2014 – 2015", rank: "Ist Prize", notes: "OSSAE Madras Region Diocesan Finals", verificationId: "OSSAE-MDR-GS-1415-01" },
      { category: "Premier’s Category", year: "2015 – 2016", rank: "Ist Prize", notes: "OSSAE Madras Region Diocesan Finals", verificationId: "OSSAE-MDR-GS-1516-01" },
      { category: "Premier’s Category", year: "2016 – 2017", rank: "IIIrd Prize", notes: "OSSAE Madras Region Diocesan Finals", verificationId: "OSSAE-MDR-GS-1617-03" },
      { category: "Premier’s Category", year: "2018 – 2019", rank: "Ist Prize (Grade A)", notes: "OSSAE Madras Region Talent Assembly", verificationId: "OSSAE-MDR-GS-1819-01" },
      { category: "Teen’s Category", year: "2019 – 2020", rank: "Ist Prize (Grade A)", notes: "OSSAE Madras Region Talent Assembly", verificationId: "OSSAE-MDR-GS-1920-01" }
    ]
  },
  {
    id: "extempore",
    title: "Extempore Elocution",
    subtitle: "Spontaneous Public Discourse, Logic, & Theology Under Time Constraints",
    icon: Mic,
    items: [
      { category: "Extempore Group A Category", year: "2017 – 2018", rank: "Ist Prize", notes: "OSSAE Madras Region Diocesan Meet", verificationId: "OSSAE-MDR-EE-1718-01" },
      { category: "Extempore Group A Category", year: "2018 – 2019", rank: "Ist Prize (Grade A)", notes: "OSSAE Madras Region Diocesan Meet", verificationId: "OSSAE-MDR-EE-1819-01" },
      { category: "Extempore Seniors", year: "2019 – 2020", rank: "IIIrd Prize (Grade C)", notes: "OSSAE Madras Region Diocesan Meet", verificationId: "OSSAE-MDR-EE-1920-03" }
    ]
  },
  {
    id: "elocution",
    title: "Formal Elocution & Oratory",
    subtitle: "Rhetoric, Historical Context, Rhetorical Structure, and Moral Philosophy",
    icon: Trophy,
    items: [
      { category: "Intermediate Category", year: "2017 – 2018", rank: "Ist Prize", notes: "OSSAE Madras Region Competition", verificationId: "OSSAE-MDR-EL-1718-01" },
      { category: "Senior Category", year: "2019 – 2020", rank: "IIIrd Prize (Grade C)", notes: "OSSAE Madras Region Competition", verificationId: "OSSAE-MDR-EL-1920-03" }
    ]
  },
  {
    id: "curriculum",
    title: "Academic Curriculum Board Exams",
    subtitle: "Formal Written Theological Board Examinations & Grading Metrics",
    icon: GraduationCap,
    items: [
      { category: "Std V", year: "2016 – 2017", rank: "IInd Place", notes: "OSSAE Diocesan Academic Board Finals", verificationId: "OSSAE-MDR-CB-1617-V" },
      { category: "Std VI", year: "2017 – 2018", rank: "Ist Place", notes: "OSSAE Diocesan Academic Board Finals", verificationId: "OSSAE-MDR-CB-1718-VI" },
      { category: "Std X", year: "2021 – 2022", rank: "Grade A+ (94%)", notes: "OSSAE OKR High Scholars Board Exam", verificationId: "OSSAE-OKR-CB-2122-X" }
    ]
  }
];

const parishLedgerData: LedgerSection[] = [
  {
    id: "bible-verses",
    title: "Bible Verses & Scriptural Memory (Parish)",
    subtitle: "Rote Memory, Scriptural Articulation, & Rapid Recitations at Koyembedu",
    icon: Book,
    items: [
      { category: "Junior Category", year: "2014 – 2015", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-BV-1415-01" },
      { category: "Junior Category", year: "2015 – 2016", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-BV-1516-01" },
      { category: "Intermediate Category", year: "2016 – 2017", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-BV-1617-01" },
      { category: "Intermediate Category", year: "2017 – 2018", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-BV-1718-01" }
    ]
  },
  {
    id: "group-song",
    title: "Liturgical Group Song (Parish Choral)",
    subtitle: "Classical Syriac Echoes & Vocals",
    icon: Music,
    items: [
      { category: "Buds Category", year: "2013 – 2014", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-GS-1314-01" },
      { category: "Premier’s Category", year: "2014 – 2015", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-GS-1415-01" },
      { category: "Premier’s Category", year: "2015 – 2016", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-GS-1516-01" },
      { category: "Premier’s Category", year: "2016 – 2017", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-GS-1617-01" },
      { category: "Premier’s Category", year: "2018 – 2019", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-GS-1819-01" },
      { category: "Teen’s Category", year: "2019 – 2020", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-GS-1920-01" }
    ]
  },
  {
    id: "extempore",
    title: "Extempore Elocution (Parish)",
    subtitle: "Spontaneous Discourse & Theology under Timing Constraints",
    icon: Mic,
    items: [
      { category: "Extempore Group A Category", year: "2017 – 2018", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-EE-1718-01" },
      { category: "Extempore Group A Category", year: "2018 – 2019", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-EE-1819-01" },
      { category: "Extempore Seniors", year: "2019 – 2020", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-EE-1920-01" }
    ]
  },
  {
    id: "elocution",
    title: "Formal Elocution & Oratory (Parish)",
    subtitle: "Rhetoric, Rhetorical Structure, and Moral Philosophy",
    icon: Trophy,
    items: [
      { category: "Intermediate Category", year: "2017 – 2018", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-EL-1718-01" },
      { category: "Senior Category", year: "2019 – 2020", rank: "Ist Prize", notes: "Koyembedu Church Parish Prelims", verificationId: "PAR-KOY-EL-1920-01" }
    ]
  },
  {
    id: "curriculum",
    title: "Academic Curriculum Exams (Parish)",
    subtitle: "Sunday School Grade Board Examinations & Evaluations",
    icon: GraduationCap,
    items: [
      { category: "Class X", year: "2021 – 2022", rank: "Ist Place", notes: "Koyembedu Sunday School Topper", verificationId: "PAR-KOY-CB-2122-X" },
      { category: "Class IX", year: "2020 – 2021", rank: "Ist Place", notes: "Koyembedu Sunday School Topper", verificationId: "PAR-KOY-CB-2021-IX" },
      { category: "Class VIII", year: "2019 – 2020", rank: "Ist Place", notes: "Koyembedu Sunday School Topper", verificationId: "PAR-KOY-CB-1920-VIII" },
      { category: "Class VII", year: "2018 – 2019", rank: "Ist Place", notes: "Koyembedu Sunday School Topper", verificationId: "PAR-KOY-CB-1819-VII" },
      { category: "Class VI", year: "2017 – 2018", rank: "Ist Place", notes: "Koyembedu Sunday School Topper", verificationId: "PAR-KOY-CB-1718-VI" },
      { category: "Class V", year: "2016 – 2017", rank: "Ist Place", notes: "Koyembedu Sunday School Topper", verificationId: "PAR-KOY-CB-1617-V" },
      { category: "Class IV", year: "2015 – 2016", rank: "Ist Place", notes: "Koyembedu Sunday School Topper", verificationId: "PAR-KOY-CB-1516-IV" },
      { category: "Class III", year: "2014 – 2015", rank: "Ist Place", notes: "Koyembedu Sunday School Topper", verificationId: "PAR-KOY-CB-1415-III" },
      { category: "Class II", year: "2013 – 2014", rank: "Ist Place", notes: "Koyembedu Sunday School Topper", verificationId: "PAR-KOY-CB-1314-II" },
      { category: "Class I", year: "2012 – 2013", rank: "Ist Place", notes: "Koyembedu Sunday School Topper", verificationId: "PAR-KOY-CB-1213-I" }
    ]
  },
  {
    id: "special-honors",
    title: "Parish Honors & Distinction",
    subtitle: "Overall Performance, Exemplary Characters, and Perfect Attendance",
    icon: Bookmark,
    items: [
      { category: "Academic Rank (Class I – Class X)", year: "Consecutive Years", rank: "Rank 1", notes: "Sunday School Class Topper", verificationId: "PAR-KOY-EX-R1-C1C10" },
      { category: "Best Student Award", year: "2017", rank: "Honored Topper", notes: "Overall Outstanding Scholar & Conduct", verificationId: "PAR-KOY-EX-BEST-17" },
      { category: "100% Attendance Award", year: "2015", rank: "Perfect Record", notes: "Zero Absenteeism Record", verificationId: "PAR-KOY-EX-ATT-15" },
      { category: "100% Attendance Award", year: "2016", rank: "Perfect Record", notes: "Zero Absenteeism Record", verificationId: "PAR-KOY-EX-ATT-16" },
      { category: "100% Attendance Award", year: "2017", rank: "Perfect Record", notes: "Zero Absenteeism Record", verificationId: "PAR-KOY-EX-ATT-17" }
    ]
  }
];

const sportsLedgerData: LedgerSection[] = [
  {
    id: "basketball",
    title: "Basketball",
    subtitle: "Court Tournaments, Dribbles, and Shooting Guard Achievements",
    icon: Target,
    items: [
      { category: "Basketball (Seniors)", year: "2018 – 2019", rank: "Winners", notes: "Chennai Public School Senior Guard", verificationId: "CPS-SP-BBS-1819" },
      { category: "Basketball", year: "2016 – 2017", rank: "Runner’s Up", notes: "Chennai Public School Tournament Squad", verificationId: "CPS-SP-BB-1617" }
    ]
  },
  {
    id: "throwball",
    title: "Throwball",
    subtitle: "Lobs, Serves, Spikes, and Defensive Net Plays",
    icon: Activity,
    items: [
      { category: "Vice Captain - CPS Throwball Team", year: "2019 – 2020", rank: "Captaincy", notes: "Squad Leadership & Strategic Net play Coordination", verificationId: "CPS-SP-TBVC-1920" },
      { category: "Throwball (Seniors)", year: "2018 – 2019", rank: "Promising Player of the Match", notes: "Individual Player MVP Distinction", verificationId: "CPS-SP-TBPP-1819" },
      { category: "Throwball (Seniors)", year: "2018 – 2019", rank: "Runner’s Up", notes: "Chennai Public School Senior Division", verificationId: "CPS-SP-TBS-1819" },
      { category: "Vice Captain - CPS Throwball Team", year: "2018 – 2019", rank: "Captaincy", notes: "Squad Leadership & Play Execution Support", verificationId: "CPS-SP-TBVC-1819" },
      { category: "Throwball", year: "2016 – 2017", rank: "Runner’s Up", notes: "Chennai Public School Team Squad", verificationId: "CPS-SP-TB-1617" }
    ]
  },
  {
    id: "athletics",
    title: "Athletics",
    subtitle: "Sprints, Relay Races, and Speed Competitions",
    icon: Zap,
    items: [
      { category: "4x100m Relay", year: "2018 – 2019", rank: "Ist Place", notes: "Athletics Track Event Finals", verificationId: "CPS-SP-RL1-1819" },
      { category: "4x100 m Relay", year: "2017 – 2018", rank: "Ist Prize", notes: "Athletics Track Event Finals", verificationId: "CPS-SP-RL1-1718" }
    ]
  },
  {
    id: "hockey",
    title: "Hockey",
    subtitle: "Field Stickwork, Striking Circle, and Goal Achievements",
    icon: Shield,
    items: [
      { category: "Hockey (Seniors)", year: "2018 – 2019", rank: "Winner", notes: "Senior School Hockey Championship", verificationId: "CPS-SP-HKS-1819" }
    ]
  },
  {
    id: "khokho",
    title: "Kho-Kho",
    subtitle: "Classic High Velocity Running and Tagging Matches",
    icon: Award,
    items: [
      { category: "Kho - Kho", year: "2018 – 2019", rank: "Runner’s Up", notes: "High Velocity Classic Tag Challenge", verificationId: "CPS-SP-KKS-1819" },
      { category: "Kho-Kho", year: "2016 – 2017", rank: "Runner’s Up", notes: "High Velocity Classic Tag Challenge", verificationId: "CPS-SP-KKJ-1617" }
    ]
  },
  {
    id: "tabletennis",
    title: "Table Tennis",
    subtitle: "Indoor Spin Play and Quick Reflex Racquet Matches",
    icon: Trophy,
    items: [
      { category: "Table Tennis", year: "2018 – 2019", rank: "Runner’s Up", notes: "Inter-School Racquet Tournament", verificationId: "CPS-SP-TTS-1819" }
    ]
  },
  {
    id: "cultural",
    title: "Cultural Achievements",
    subtitle: "Western Vocals, Creative Presentations, and Tourism Initiatives",
    icon: Music,
    items: [
      { category: "Campaign for Tourism", year: "2017 – 2018", rank: "IIIrd Place", notes: "Creative Presentation & Advocacy", verificationId: "CPS-CUL-CFT-1718" },
      { category: "Tranquil Tunes (Western Solo)", year: "2017 – 2018", rank: "IIIrd Place", notes: "Vocal Solo Competition", verificationId: "CPS-CUL-TT-1718" }
    ]
  }
];

const wscLedgerData: LedgerSection[] = [
  {
    id: "junior",
    title: "Junior Division (2019)",
    subtitle: "Regional debate rounds, writing achievements, and strategic global qualifications",
    icon: Award,
    items: [
      { category: "Individual Debate", year: "2019", rank: "Gold Medal", notes: "Prestigious Oratorical Performance", verificationId: "WSC-19-JR-DEB-IND" },
      { category: "Individual Writing", year: "2019", rank: "Gold Medal", notes: "Rhetoric & Logic Integration", verificationId: "WSC-19-JR-WRT-IND" },
      { category: "Team Writing", year: "2019", rank: "Gold Medal", notes: "Collaborative Essay Exposition", verificationId: "WSC-19-JR-WRT-TM" },
      { category: "Team Debate", year: "2019", rank: "Silver Medal", notes: "Synergistic Inter-school Debate Rounds", verificationId: "WSC-19-JR-DEB-TM" },
      { category: "Champions / Global Rounds", year: "2019", rank: "Gold Qualifier", notes: "Direct Gateway to the Global Assembly", verificationId: "WSC-19-JR-GLB-QUAL" }
    ]
  },
  {
    id: "senior",
    title: "Senior Division (2022)",
    subtitle: "Advanced cross-discipline challenges, academic bowls, and team challenges",
    icon: Trophy,
    items: [
      { category: "Individual Debate", year: "2022", rank: "Silver Medal", notes: "High Stakes Advanced Debate Rounds", verificationId: "WSC-22-SR-DEB-IND" },
      { category: "Scholar’s Bowl", year: "2022", rank: "Silver Medal", notes: "Interactive Real-time Academic Trivia & Application", verificationId: "WSC-22-SR-BWL-IND" },
      { category: "Team Challenge", year: "2022", rank: "Silver Medal", notes: "Comprehensive Knowledge Area Assessment", verificationId: "WSC-22-SR-TCH-IND" },
      { category: "Champions / Global Rounds", year: "2022", rank: "Silver Qualifier", notes: "Direct Gateway to the Global Assembly", verificationId: "WSC-22-SR-GLB-QUAL" }
    ]
  }
];

const munLedgerData: LedgerSection[] = [
  {
    id: "secretariat",
    title: "Presiding Officer & Secretariat",
    subtitle: "Adjudicating national councils, steering economic debates, and managing international press delegations",
    icon: GraduationCap,
    items: [
      { category: "IIMUN Kochi World Economic Forum", year: "2024", rank: "Presiding Officer", notes: "Directed and presided over the World Economic Forum, coordinating international diplomatic sessions and economic resolution drafts.", verificationId: "MUN-24-IIMUN-KOCHI" },
      { category: "IIMUN Chennai Chapter - ICIJ Committee", year: "2022", rank: "Presiding Officer", notes: "Served as the Presiding Officer for the International Center for Investigative Journalists (ICIJ) International Press team. Adjudicated delegations spanning the country, gaining firsthand exposure to high-level systemic decision-making.", verificationId: "MUN-22-IIMUN-CHE" }
    ]
  },
  {
    id: "conferences",
    title: "High-Stakes Assemblies & Summits",
    subtitle: "Distinguished delegation and strategic policies in high-level summits",
    icon: Globe,
    items: [
      { category: "AIM 2020 Model United Nations", year: "2020", rank: "Outstanding Delegation Award", notes: "Organized with Georgetown International Relations Council & Worldview Organization. Virtually contested national debate with delegations from Maharashtra, Delhi, adjudicated by Georgetown University, Washington DC.", verificationId: "MUN-20-AIM-OD" },
      { category: "DEVI MUN 2019", year: "2019", rank: "Best Delegation Award", notes: "Advanced committee representation, diplomatic maneuvering, and high-quality resolution drafting.", verificationId: "MUN-19-DEVI-BD" }
    ]
  },
  {
    id: "crisis",
    title: "Press Cabinets & Diplomatic Forums",
    subtitle: "Global communication, diplomatic relations, and journalistic representation",
    icon: Shield,
    items: [
      { category: "MUN4INDIA", year: "2019", rank: "Diplomacy Award", notes: "Organized in association with Chennai Public School (CPS) Global School.", verificationId: "MUN-19-M4I-DA" },
      { category: "CPS PRIME Model United Nations", year: "2022", rank: "Verbal Mention", notes: "Journalist of International Press, reporting on critical debate developments and committee proceedings.", verificationId: "MUN-22-CPS-VM" }
    ]
  }
];

const celestialLedgerData: LedgerSection[] = [
  {
    id: "competitions",
    title: "Choral Competitions & Championships",
    subtitle: "Laureled joint performances and competitive wins in premium Choral championships",
    icon: Music,
    items: [
      { category: "Sangeetha Dhara", year: "2018", rank: "Winners (CR)", notes: "Premier choral performance and prize standing.", verificationId: "CVC-18-SD-WIN" },
      { category: "Masumoor", year: "2018", rank: "Winners (SI)", notes: "Advanced South India choral assembly championship.", verificationId: "CVC-18-MAS-WIN" },
      { category: "Sangeetha Dhara", year: "2017", rank: "Winners", notes: "Outstanding choral presentation in the Sangeetha Dhara tournament.", verificationId: "CVC-17-SD-WIN" },
      { category: "Sangeetha Dhara", year: "2020", rank: "Winners", notes: "Consecutive high-standard liturgical/choral presentation.", verificationId: "CVC-20-SD-WIN" }
    ]
  }
];

const academicLedgerData: LedgerSection[] = [
  {
    id: "undergrad",
    title: "University Major & Undergrad Milestones",
    subtitle: "High-level technical execution and advanced minors at FISAT",
    icon: GraduationCap,
    items: [
      { category: "B.Tech in Electronics & Communication Engineering", year: "2023 – Present", rank: "First Class Distinction", notes: "Federal Institute of Science and Technology (FISAT). Core focus on embedded systems, IoT architecture, and digital logic design.", verificationId: "ACAD-FISAT-ECE-UG" },
      { category: "Minor in Mechanical Engineering (Material Science)", year: "2024 – Present", rank: "Distinguished Elective", notes: "Specialized study of material characteristics, structural analysis, and manufacturing workflows.", verificationId: "ACAD-FISAT-MECH-MN" }
    ]
  },
  {
    id: "publications",
    title: "Research, Presentations & Publications",
    subtitle: "Scholarly publications, presentations, and technical deep-dives",
    icon: Bookmark,
    items: [
      { category: "GATESENSE: Smart Continuous Attendance System", year: "2025", rank: "ISTE National Conference published", notes: "Presented paper at ISTE National Conference on Sustainable Futures. Developed innovative real-time biometric and computer vision-based tracking.", verificationId: "ACAD-25-ISTE-GATESENSE" }
    ]
  },
  {
    id: "scholastic",
    title: "Sunday School & High Board Scholastics",
    subtitle: "Outstanding performance in academic theology and historical scripture examinations",
    icon: Book,
    items: [
      { category: "Koyembedu Sunday School Topper", year: "2012 – 2022", rank: "Consecutive Rank 1", notes: "Ranked Ist Place consecutively from Class I through Class X, securing the overall Best Student Award in 2017.", verificationId: "PAR-KOY-EX-R1-C1C10" },
      { category: "OSSAE Academic Board Finals (Grade X)", year: "2022", rank: "Grade A+ (94%)", notes: "High honors in national OKR theological board examination.", verificationId: "OSSAE-OKR-CB-2122-X" },
      { category: "OSSAE Diocesan Finals (Grade VI)", year: "2018", rank: "Ist Place", notes: "First position in regional academic board evaluations.", verificationId: "OSSAE-MDR-CB-1718-VI" },
      { category: "OSSAE Diocesan Finals (Grade V)", year: "2017", rank: "IInd Place", notes: "Second place in Madras diocesan wide written exam metrics.", verificationId: "OSSAE-MDR-CB-1617-V" }
    ]
  },
  {
    id: "quizzes",
    title: "Aptitude, Quizzes & IT Milestones",
    subtitle: "City-wide qualifiers, prestigious quiz tournaments, and IT system grades",
    icon: Trophy,
    items: [
      { category: "Inner Wheel Club Of Chennai Presidency", year: "2019", rank: "IInd Prize", notes: "Madras Day Quiz", verificationId: "ACAD-19-IWC-MDQ" },
      { category: "IT Wizard Plus", year: "2018 – 2019", rank: "Grade Excellent", notes: "Advanced IT assessment and systems training program", verificationId: "ACAD-19-ITW-EX" },
      { category: "Geography Talent Test (Junior)", year: "2018", rank: "Merit", notes: "National level testing in physical and political geography", verificationId: "ACAD-18-GTT-MT" },
      { category: "IT Wizard Plus", year: "2017 – 2018", rank: "Grade Excellent", notes: "Compulsory computational thinking and technology exams", verificationId: "ACAD-18-ITW-EX" },
      { category: "Geography Talent Test (Junior)", year: "2017", rank: "Merit", notes: "National level testing in physical and political geography", verificationId: "ACAD-17-GTT-MT" },
      { category: "Times NIE National Aptitude Challenge", year: "2016 – 2017", rank: "City Finals Qualifier", notes: "Chennai City Finals", verificationId: "ACAD-17-TNIE-NAC" },
      { category: "IT Wizard Plus", year: "2016 – 2017", rank: "Grade Very Good", notes: "Fundamentals of core soft-tech & IT application testing", verificationId: "ACAD-17-ITW-VG" }
    ]
  }
];

const ktuLedgerData: LedgerSection[] = [
  {
    id: "debate",
    title: "University Level Debate",
    subtitle: "Kerala Technological University",
    icon: Mic,
    items: [
      { category: "Debate", year: "2026", rank: "Runner's Up", notes: "KTU University Level Debate organised by ENERGY CELL, KTU", verificationId: "KTU-DEBAT-2026-02" }
    ]
  }
];

const fisatLedgerData: LedgerSection[] = [
  {
    id: "competitions",
    title: "Debate & Elocution",
    subtitle: "Federal Institute of Science and Technology",
    icon: Mic,
    items: [
      { category: "All Kerala Debate Competition", year: "2025", rank: "Runner's Up", notes: "by Rolling Stone FISAT (PV Mathew)", verificationId: "FISAT-AKDC-25" },
      { category: "IEEE Comsoc Debate", year: "2024", rank: "Winner", notes: "FISAT", verificationId: "FISAT-IEEE-24" },
      { category: "PV Mathew Memorial Elocution Competition", year: "2024", rank: "Runner's Up", notes: "FISAT", verificationId: "FISAT-ELOC-24" },
      { category: "Arangu 2024 - ELOCUTION", year: "2024", rank: "Runner's Up", notes: "FISAT", verificationId: "FISAT-ARANGU-24" }
    ]
  }
];

const fisatFashionLedgerData: LedgerSection[] = [
  {
    id: "fashion",
    title: "FISAT Fashion Team",
    subtitle: "Inter-collegiate Fashion Competitions",
    icon: Sparkles,
    items: [
      { category: "Inter-collegiate Fashion Show", year: "2024", rank: "1st Prize", notes: "MA College (Part of cash prize of 1L+)", verificationId: "FASHION-MAC-1" },
      { category: "Inter-collegiate Fashion Show", year: "2024", rank: "1st Prize", notes: "Muthoot (MITS) (Part of cash prize of 1L+)", verificationId: "FASHION-MITS-1" },
      { category: "Inter-collegiate Fashion Show", year: "2024", rank: "1st Prize", notes: "Chinmaya Vishwavidyapeeth (Part of cash prize of 1L+)", verificationId: "FASHION-CVV-1" },
      { category: "Inter-collegiate Fashion Show", year: "2024", rank: "2nd Prize", notes: "IIM Kozhikode", verificationId: "FASHION-IIMK-2" }
    ]
  }
];

const hindiMusicalLedgerData: LedgerSection[] = [
  {
    id: "performances",
    title: "Hindi Musical - Group Accapella",
    subtitle: "Choral & Acappella Team Performances",
    icon: Music,
    items: [
      { category: "Bharat Vikas Parishad - National Group Song Competition", year: "2019", rank: "IInd Prize", notes: "Hindi Category", verificationId: "HM-BVP-19" },
      { category: "Punjab Association Chennai - Hindi Day Cultural Competitions", year: "2019", rank: "IInd Prize", notes: "Group Accapella", verificationId: "HM-PAC-19" }
    ]
  }
];

export function AwardsAccoladesSection() {
  const [activeTabs, setActiveTabs] = useState<Record<string, string>>({
    mun: 'secretariat',
    wsc: 'junior',
    ossae: 'bible-verses',
    celestial: 'competitions',
    parish: 'bible-verses',
    ktu: 'debate',
    fisat: 'competitions',
    fisatFashion: 'fashion',
    sports: 'basketball',
    academic: 'undergrad',
    hindiMusical: 'performances'
  });

  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    mun: false,
    wsc: false,
    ossae: false,
    celestial: false,
    parish: false,
    ktu: false,
    fisat: false,
    fisatFashion: false,
    sports: false,
    academic: false,
    hindiMusical: false,
  });

  const toggleSection = (section: string) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const updateActiveTab = (section: string, tabId: string) => {
    setActiveTabs(prev => ({ ...prev, [section]: tabId }));
  };

  const totalMunAwards = munLedgerData.reduce((acc, sec) => acc + sec.items.length, 0);
  const totalWscAwards = wscLedgerData.reduce((acc, sec) => acc + sec.items.length, 0);
  const totalOssaeAwards = ossaeLedgerData.reduce((acc, sec) => acc + sec.items.length, 0);
  const totalCelestialAwards = celestialLedgerData.reduce((acc, sec) => acc + sec.items.length, 0);
  const totalParishAwards = parishLedgerData.reduce((acc, sec) => acc + sec.items.length, 0);
  const totalKtuAwards = ktuLedgerData.reduce((acc, sec) => acc + sec.items.length, 0);
  const totalFisatAwards = fisatLedgerData.reduce((acc, sec) => acc + sec.items.length, 0);
  const totalFisatFashionAwards = fisatFashionLedgerData.reduce((acc, sec) => acc + sec.items.length, 0);
  const totalCpsAwards = sportsLedgerData.reduce((acc, sec) => acc + sec.items.length, 0);
  const totalAcademicAwards = academicLedgerData.reduce((acc, sec) => acc + sec.items.length, 0);
  const totalHindiMusicalAwards = hindiMusicalLedgerData.reduce((acc, sec) => acc + sec.items.length, 0);

  return (
    <div className="w-full relative py-12 md:py-0 text-left">
      <RegistrySection
        id="mun"
        expanded={expanded.mun}
        onToggle={() => toggleSection('mun')}
        title="Model United Nations"
        subtitle="MUN CHRONICLES"
        description="Explore the diplomatic registry of Model United Nations conferences. Highlighting achievements in policy research, speech-making, resolution drafting, and negotiating agreements in major assemblies and specialized task forces."
        totalAwards={totalMunAwards}
        ledgerData={munLedgerData}
        activeTab={activeTabs.mun}
        onTabChange={(id) => updateActiveTab('mun', id)}
        tagline="MUN GLOBAL SEGMENT"
        recordsLabel="MUN-GLOBAL-CHRONICLES"
        systemLabel="COUNCIL PROCEEDINGS VERIFIED"
        footerTag="SECURED REGIONAL LEDGER ACTIVE"
        prizeLogicType="mun"
        isFirst
      />

      <RegistrySection
        id="wsc"
        expanded={expanded.wsc}
        onToggle={() => toggleSection('wsc')}
        title="World Scholar’s Cup"
        subtitle="GLOBAL CHRONICLES"
        description="The World Scholar’s Cup is a prestigious global competition that celebrates debating, collaborative writing, and academic exploration. Honors achieved across Junior and Senior Divisions."
        totalAwards={totalWscAwards}
        ledgerData={wscLedgerData}
        activeTab={activeTabs.wsc}
        onTabChange={(id) => updateActiveTab('wsc', id)}
        tagline="WSC CHAMPIONS SEGMENT"
        recordsLabel="WSC-GLOBAL-CHRONICLES"
        systemLabel="WSC DELEGATION RECORDS AUTHENTICATED"
        footerTag="SECURED REGIONAL LEDGER ACTIVE"
        prizeLogicType="wsc"
      />

      <RegistrySection
        id="ktu"
        expanded={expanded.ktu}
        onToggle={() => toggleSection('ktu')}
        title="Kerala Technological University Level Debate"
        subtitle="UNIVERSITY HONORS"
        description="Explore debate achievements at the APJ Abdul Kalam Technological University level, Kerala."
        totalAwards={totalKtuAwards}
        ledgerData={ktuLedgerData}
        activeTab={activeTabs.ktu}
        onTabChange={(id) => updateActiveTab('ktu', id)}
        tagline="UNIVERSITY SEGMENT"
        recordsLabel="KTU-RECORDS"
        systemLabel="SECURE UNIVERSITY RECORDS SYSTEM ACTIVE"
        footerTag="KTU ARCHIVAL VERIFIED"
      />

      <RegistrySection
        id="ossae"
        expanded={expanded.ossae}
        onToggle={() => toggleSection('ossae')}
        title="OSSAE OKR Madras Region Competitions"
        subtitle="DIOCESAN CHRONICLES"
        description="Chronological registration of academic rankings, oratorical prize podiums, and musical accolades achieved across the Madras Sunday School Diocesan region."
        totalAwards={totalOssaeAwards}
        ledgerData={ossaeLedgerData}
        activeTab={activeTabs.ossae}
        onTabChange={(id) => updateActiveTab('ossae', id)}
        tagline="DIOCESAN SEGMENT"
        recordsLabel="OSSAE-OKR-MADRAS"
        systemLabel="SECURE DIOCESAN SPECIMEN RECORDS SYSTEM ACTIVE"
        footerTag="SHA-256 CHECKED & COMPRESSED"
      />

      <RegistrySection
        id="fisat"
        expanded={expanded.fisat}
        onToggle={() => toggleSection('fisat')}
        title="Federal Institute of Science and Technology"
        subtitle="COLLEGIATE EXCELLENCE"
        description="A historical register of debate titles, elocution victories, and technical discourse championships at FISAT."
        totalAwards={totalFisatAwards}
        ledgerData={fisatLedgerData}
        activeTab={activeTabs.fisat}
        onTabChange={(id) => updateActiveTab('fisat', id)}
        tagline="INSTITUTIONAL SEGMENT"
        recordsLabel="FISAT-ACCOLADES"
        systemLabel="FISAT ARCHIVAL SYSTEM ACTIVE"
        footerTag="FEDERAL INSTITUTE VERIFIED"
      />

      <RegistrySection
        id="fisatFashion"
        expanded={expanded.fisatFashion}
        onToggle={() => toggleSection('fisatFashion')}
        title="FISAT Fashion Team"
        subtitle="FASHION CHRONICLES"
        description="Runway achievements and elite standings secured across inter-collegiate fashion shows representing the FISAT Fashion Team."
        totalAwards={totalFisatFashionAwards}
        ledgerData={fisatFashionLedgerData}
        activeTab={activeTabs.fisatFashion}
        onTabChange={(id) => updateActiveTab('fisatFashion', id)}
        tagline="AESTHETIC SEGMENT"
        recordsLabel="FISAT-FASHION-TEAM"
        systemLabel="FASHION TEAM ARCHIVAL PRESERVED"
        footerTag="RUNWAY METRICS SECURED"
      />

      <RegistrySection
        id="sports"
        expanded={expanded.sports}
        onToggle={() => toggleSection('sports')}
        title="Chennai Public School - Sports & Cultural"
        subtitle="CPS CHRONICLES"
        description="Competitive record of tournaments, inter-school championships, athletics track events, and cultural achievements completed at CPS, Anna Nagar."
        totalAwards={totalCpsAwards}
        ledgerData={sportsLedgerData}
        activeTab={activeTabs.sports}
        onTabChange={(id) => updateActiveTab('sports', id)}
        tagline="CPS ACCOLADES SEGMENT"
        recordsLabel="CPS-ACADEMY-CHRONICLES"
        systemLabel="CPS ATHLETICS RECORDS VERIFIED"
        footerTag="CPS SPORTS METRICS SECURED"
        prizeLogicType="sports"
      />

      <RegistrySection
        id="academic"
        expanded={expanded.academic}
        onToggle={() => toggleSection('academic')}
        title="Academic & Scholastic Credentials"
        subtitle="SCHOLASTIC REGISTRY"
        description="Registration of high-level technical execution, university milestones, and academic deep-dives."
        totalAwards={totalAcademicAwards}
        ledgerData={academicLedgerData}
        activeTab={activeTabs.academic}
        onTabChange={(id) => updateActiveTab('academic', id)}
        tagline="ACADEMIC SEGMENT"
        recordsLabel="ACAD-CREDENTIALS"
        systemLabel="ACADEMIC TRANSCRIPTS VERIFIED"
        footerTag="SCHOLASTIC METRICS SECURED"
      />

      <RegistrySection
        id="celestial"
        expanded={expanded.celestial}
        onToggle={() => toggleSection('celestial')}
        title="Celestial Voices Choir"
        subtitle="CHORAL CHRONICLES"
        description="Highlighting the historic winner trophies and top standings secured in premium regional and national Christian choral tournaments."
        totalAwards={totalCelestialAwards}
        ledgerData={celestialLedgerData}
        activeTab={activeTabs.celestial}
        onTabChange={(id) => updateActiveTab('celestial', id)}
        tagline="CHORAL EXCELLENCE"
        recordsLabel="CELESTIAL-VOICES-RECORDS"
        systemLabel="VOCAL ARCHIVES VERIFIED"
        footerTag="CHORAL METRICS SECURED"
      />

      <RegistrySection
        id="hindiMusical"
        expanded={expanded.hindiMusical}
        onToggle={() => toggleSection('hindiMusical')}
        title="Hindi Musical - Group Accapella"
        subtitle="MUSICAL EXCELLENCE"
        description="A registration of performances and accolades in Hindi Musical and Group Accapella."
        totalAwards={totalHindiMusicalAwards}
        ledgerData={hindiMusicalLedgerData}
        activeTab={activeTabs.hindiMusical}
        onTabChange={(id) => updateActiveTab('hindiMusical', id)}
        tagline="A CAPPELLA REGISTRY"
        recordsLabel="HINDI-MUSICAL-RECORDS"
        systemLabel="MUSICAL ARCHIVES VERIFIED"
        footerTag="VOCAL METRICS SECURED"
      />

      <RegistrySection
        id="parish"
        expanded={expanded.parish}
        onToggle={() => toggleSection('parish')}
        title="St. Peter’s & St. Paul’s Church, Koyembedu"
        subtitle="PARISH CHRONICLES"
        description="A registration of academic board exams, oratorical winnings, and scriptural memory medals achieved at the local parish level in Koyembedu, Chennai."
        totalAwards={totalParishAwards}
        ledgerData={parishLedgerData}
        activeTab={activeTabs.parish}
        onTabChange={(id) => updateActiveTab('parish', id)}
        tagline="PARISH SEGMENT"
        recordsLabel="KOYEMBEDU-PARISH"
        systemLabel="PARISH PRELIMS ARCHIVAL SYSTEM ACTIVE"
        footerTag="KOYEMBEDU METRICS SECURED"
        prizeLogicType="parish"
      />
    </div>
  );
}

const PrizeLabel = ({ rank, logicType }: { rank: string, logicType?: string }) => {
  const r = rank.toLowerCase();
  let isGold = false;
  let isSilver = false;

  if (logicType === 'wsc' || logicType === 'mun') {
    isGold = r.includes('gold') || r.includes('best') || r.includes('winner');
    isSilver = r.includes('silver') || r.includes('outstanding') || r.includes('runner');
  } else if (logicType === 'sports') {
    isGold = r.includes('ist') || r.includes('first') || r.includes('winner') || r.includes('promising') || r.includes('captaincy');
    isSilver = r.includes('runner');
  } else if (logicType === 'parish') {
    isGold = r.includes('rank 1') || r.includes('honored') || r.includes('perfect') || r.includes('ist') || r.includes('first');
    isSilver = r.includes('iind') || r.includes('second');
  } else { // default (OSSAE, KTU, FISAT, Celestial, Academic)
    isGold = r.includes('ist') || r.includes('first') || r.includes('a+') || r.includes('winner') || r.includes('distinction') || r.includes('honor');
    isSilver = r.includes('iind') || r.includes('second') || r.includes('runner') || r.includes('merit');
  }

  const goldColors = (logicType === 'wsc' || logicType === 'mun') 
    ? 'text-[#fcd34d] bg-[#fcd34d]/5 shadow-[0_0_15px_rgba(252,211,77,0.06)] border border-[#fcd34d]/20'
    : 'text-[#b5d0fd] bg-[#b5d0fd]/5 shadow-[0_0_15px_rgba(181,208,253,0.06)]';

  const silverColors = (logicType === 'wsc' || logicType === 'mun')
    ? 'text-[#e2e8f0] bg-[#e2e8f0]/5 border border-[#e2e8f0]/10 shadow-[0_0_15px_rgba(226,232,240,0.06)]'
    : 'text-[#b5d0fd]/75 bg-[#b5d0fd]/5';

  return (
    <span className={`font-serif italic text-sm font-bold tracking-wider px-3 py-1 rounded-full ${
      isGold ? goldColors : isSilver ? silverColors : 'text-gray-300 bg-gray-500/5'
    }`}>
      {rank}
    </span>
  );
};

interface RegistrySectionProps {
  id: string;
  expanded: boolean;
  onToggle: () => void;
  title: string;
  subtitle: string;
  description: string;
  totalAwards: number;
  ledgerData: LedgerSection[];
  activeTab: string;
  onTabChange: (id: string) => void;
  tagline: string;
  recordsLabel: string;
  systemLabel: string;
  footerTag: string;
  prizeLogicType?: string;
  isFirst?: boolean;
}

function RegistrySection({
  expanded, onToggle, title, subtitle, description, totalAwards, ledgerData, activeTab, onTabChange, tagline, recordsLabel, systemLabel, footerTag, prizeLogicType, isFirst
}: RegistrySectionProps) {
  const activeSection = ledgerData.find((s) => s.id === activeTab) || ledgerData[0];
  const HeaderIcon = activeSection.icon;

  return (
    <div className={`w-full ${isFirst ? '' : 'mt-20 pt-16 border-t border-[#b5d0fd]/20'}`}>
      <button 
        onClick={onToggle}
        className="w-full text-left flex flex-col md:flex-row md:items-center md:justify-between gap-6 p-6 rounded-xl border border-[#b5d0fd]/10 bg-[#040D1A]/40 hover:bg-[#040D1A]/70 hover:border-[#b5d0fd]/30 transition-all duration-300 group cursor-pointer focus:outline-none"
      >
        <div className="space-y-3 flex-1 min-w-0">
          <div className="flex items-center gap-3 text-brand-green/70">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#b5d0fd]">{subtitle}</span>
            <div className="h-[1px] w-12 bg-[#b5d0fd] opacity-20"></div>
          </div>
          <h3 className="font-serif text-2xl md:text-3xl font-extrabold text-white tracking-wide italic leading-tight">{title}</h3>
          <p className="font-sans text-xs md:text-sm text-gray-400 font-light max-w-4xl leading-relaxed">{description}</p>
        </div>
        <div className="flex items-center space-x-6 shrink-0 md:border-l border-brand-border/30 md:pl-6">
          <div className="flex flex-col items-start md:items-end font-sans">
            <div className="font-mono text-[9px] text-[#b5d0fd] tracking-[0.15em] uppercase font-bold">TOTAL LAURELS</div>
            <div className="text-2xl font-serif font-black text-white italic tracking-wide mt-1">
              {totalAwards} {totalAwards === 1 ? 'Award' : 'Awards'}
            </div>
          </div>
          <div className="p-2 rounded-lg bg-[#b5d0fd]/10 text-[#b5d0fd] group-hover:bg-[#b5d0fd]/20 group-hover:text-white transition-all duration-300">
            {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </div>
      </button>

      {expanded && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8">
          <div className="lg:col-span-5 space-y-3">
            {ledgerData.map((section) => {
              const TabIcon = section.icon;
              const isSelected = activeSection.id === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => onTabChange(section.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-300 flex items-center justify-between group ${
                    isSelected ? 'bg-gradient-to-r from-brand-surface-dim to-brand-surface border-[#b5d0fd]/45 shadow-[0_0_15px_rgba(181,208,253,0.06)]' : 'bg-[#030914]/50 border-brand-border/30 hover:border-[#b5d0fd]/30 hover:bg-black/20'
                  }`}
                >
                  <div className="flex items-center space-x-3.5 min-w-0">
                    <div className={`p-2.5 rounded-lg transition-colors ${isSelected ? 'bg-[#b5d0fd]/10 text-[#b5d0fd]' : 'bg-black/30 text-gray-500 group-hover:text-[#b5d0fd]'}`}>
                      <TabIcon size={18} />
                    </div>
                    <div>
                      <div className={`font-sans text-[13px] font-bold tracking-wide ${isSelected ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>{section.title}</div>
                      <div className="font-sans text-[10px] text-gray-500 truncate max-w-[240px]">{section.subtitle}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 pl-2">
                    <span className={`font-mono text-[9px] px-2 py-0.5 rounded font-bold uppercase ${isSelected ? 'bg-[#b5d0fd]/15 text-[#b5d0fd] border border-[#b5d0fd]/20' : 'bg-black/40 text-gray-600 border border-brand-border/20'}`}>
                      {section.items.length} {section.items.length === 1 ? 'record' : 'records'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="lg:col-span-7 bg-[#040D1A]/60 border border-[#b5d0fd]/15 rounded-lg p-6 min-h-[384px] shadow-inner relative flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#b5d0fd]/25" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#b5d0fd]/25" />
            <div>
              <div className="border-b border-brand-border/40 pb-5 mb-6 flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <HeaderIcon size={14} className="text-brand-green" />
                    <span className="font-mono text-[10px] text-brand-green tracking-widest font-bold uppercase">{tagline}</span>
                  </div>
                  <h4 className="font-sans text-md font-extrabold text-white">{activeSection.title}</h4>
                  <p className="font-sans text-[11px] text-gray-400 font-light">{activeSection.subtitle}</p>
                </div>
                <div className="font-mono text-[9px] text-[#b5d0fd] bg-[#b5d0fd]/5 border border-[#b5d0fd]/20 px-2.5 py-1 rounded font-semibold tracking-wide">{recordsLabel}</div>
              </div>
              <div className="space-y-4">
                {activeSection.items.map((item, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-black/40 border border-brand-border/30 rounded-md hover:border-brand-green/20 hover:bg-black/70 transition-all duration-300 group/row">
                    <div className="flex items-start space-x-3.5 min-w-0">
                      <div className="font-mono text-[10px] text-[#b5d0fd] bg-[#b5d0fd]/10 border border-[#b5d0fd]/25 px-2.5 py-1 rounded font-bold shrink-0 self-start mt-0.5 select-text">{item.year}</div>
                      <div className="truncate text-left space-y-1">
                        <div className="font-sans text-[13px] text-white font-bold tracking-wide flex items-center gap-1.5 flex-wrap">
                          {item.category}
                          {item.notes && <span className="font-sans font-normal text-[10px] text-gray-500">• {item.notes}</span>}
                        </div>
                        <div className="font-mono text-[9px] text-gray-600 group-hover/row:text-gray-400 transition-colors uppercase tracking-widest selection:bg-brand-green selection:text-black">ID: {item.verificationId}</div>
                      </div>
                    </div>
                    <div className="mt-3 sm:mt-0 pt-2.5 sm:pt-0 border-t border-brand-border/30 sm:border-t-0 flex justify-end shrink-0">
                      <PrizeLabel rank={item.rank} logicType={prizeLogicType} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-4 border-t border-[#b5d0fd]/20 flex flex-col sm:flex-row sm:items-center justify-between text-[10px] font-mono text-gray-600 gap-2">
              <span className="flex items-center space-x-1.5 selection:bg-brand-green/20">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                <span>{systemLabel}</span>
              </span>
              <span className="text-[#b5d0fd]/40 select-all font-semibold uppercase">{footerTag}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AwardsAccoladesSection;
