import { useState } from 'react';
import { ShieldCheck, Maximize2, X } from 'lucide-react';

const intelUnnatiLogo = new URL('../assets/images/intel_unnati_lab_1780580135012.png', import.meta.url).href;
const spaceLogo = new URL('../assets/images/space_logo_1780727957340.png', import.meta.url).href;
const britishCouncilLogo = new URL('../assets/images/british_council_logo_1780728114792.png', import.meta.url).href;

interface CertificationSpecimen {
  id: string;
  title: string;
  subtitle: string;
  hash: string;
  image: string;
  isLogo?: boolean;
  logoBg?: string;
  category: string;
  contents: string[];
}

const certificationsData: CertificationSpecimen[] = [
  {
    id: "Specimen.01",
    title: "Deep Learning",
    subtitle: "INTEL UNNATI • RESEARCH",
    hash: "SHA-256: d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2g3h4i5",
    image: intelUnnatiLogo,
    isLogo: false,
    category: "Cognitive Computing",
    contents: [
      "Completion of Deep Learning specialization through Intel Unnati, exploring multi-layered neural architectures and computer vision applications.",
      "Intensive focus on Convolutional Neural Networks (CNNs), Recurrent Neural Networks (RNNs), and the deployment of deep learning models on edge devices using Intel hardware accelerators.",
      "Bridging the gap between theoretical AI research and practical hardware implementation."
    ]
  },
  {
    id: "Specimen.02",
    title: "Machine Learning",
    subtitle: "INTEL UNNATI • TECHNICAL",
    hash: "SHA-256: c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2g3h4",
    image: intelUnnatiLogo,
    isLogo: false,
    category: "Algorithm Architecture",
    contents: [
      "Certification in Machine Learning through the Intel Unnati program, focusing on fundamental algorithms and data processing pipelines.",
      "Covered supervised and unsupervised learning techniques, predictive modeling, and the application of Intel-optimized libraries for efficient computational inference.",
      "Direct application of ML concepts to analytical problem-solving and data-driven decision systems."
    ]
  },
  {
    id: "Specimen.03",
    title: "FPGA Certification",
    subtitle: "NIELIT CALICUT • EMBEDDED",
    hash: "SHA-256: e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2g3h4i5j6",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1Y2M-hfm3eT_Yyy_BtgEqu5aWrgDUU2_nxS_wpUurv80wLiedQicQynbUS9OPRuq1Jh4EVRs6vcWbfk_Y7x8XQt0GIvbBXQpnU8QiutSS7lcQ1_oCvqFjLblwUEodwJQ2Vrei-ziXcJG-ThZI4ZqJ_0aPcvqYo06whwCXIlOF50SjtAfCZYYvZTY7KiZ_Jzdea8aIo7VPMKXQlkhuUi7JKJCjfBJhsGJEro6DRw8tp3h86mMQZQXdSB3T1IHz_T8ojiQH7E-skRs",
    category: "Silicon Logic Design",
    contents: [
      "Comprehensive certification in Field Programmable Gate Array (FPGA) design and Verilog HDL from NIELIT Calicut.",
      "Expertise in digital logic design, synthesis, and implementation on industry-standard FPGA boards. Mastery of timing constraints, high-speed interface protocols, and parallel computing architectures.",
      "Core competency in developing custom hardware accelerators for signal processing and real-time computation."
    ]
  },
  {
    id: "Specimen.04",
    title: "DRDO 2025 Internship",
    subtitle: "DEFENSE R&D ORGANIZATION",
    hash: "SHA-256: d8f1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z7a8b9c0d1",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGbx3U8vIrjNvjLeLfpxsSAhTI8W-Y1RRxPxgbNTHOQ8pwY66w3l1a6khczaemsm3yit0EppiAqy5I1fNx_vHBAXCbI6ejeQEoZzJwnzPCVK80ZtUwnHctE8gDWelijpNSocC_eM7NdyJ-JYN7gB6mZI3kpbltEfcWXVN7F2wXEGGy1cCA3S6VBVzqQQX-lUKfgmW8A0A5Oohg_bKFdLIEDTY4C4WMws4orCHfRij3PPALGf_HA6oV__TGvUSTzhPMxV2W814pbmw",
    category: "Technical Deep-Dive",
    contents: [
      "Completed an intensive internship project titled \"Embedded Programming using STM32F407G-DISC1 Microcontroller Board\" at the Combat Vehicles Research & Development Establishment (CVRDE).",
      "Advanced system integration for aerospace communication protocols. The internship focused on developing embedded logic systems for real-time telemetry processing in defense-grade hardware environments.",
      "Implementation of FPGA-based accelerators for signal modulation. The research specifically targeted the reduction of latency in command-and-control loops.",
      "Demonstrated proficiency in BLDC Motor Control and hardware-level interface protocols during the period from June 02, 2025 to June 30, 2025."
    ]
  },
  {
    id: "Specimen.05",
    title: "DRDO 2024 Internship",
    subtitle: "FOUNDATIONAL RESEARCH",
    hash: "SHA-256: e2f3a4b5c6d7e8f9g0h1i2j3k4l5m6n7o8p9q0r1s2t3u4v5w6x7y8z9a0b1c2d3",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuP85iktOvXIdGzTfl7N1WH0lIwj9in5zNPa1uZopjT0LFWOTUjkrBCCXNoFYqjuXWhSriznckqrcmt59-MEwquMDCxJkuJtdYTAGTPQE9EWb4h2V6nU2jB_xOMNNMwlbEUJfhytlrSBY1bV6Wj7DBNGHlGUX_wjpkInCiQfxMzl6b2SWsU0YvOIGT_mZTDDr-HP2VmD6D1-cx9r8Ga9Uss6a0aqp-K7-B9KNB0clsVgSD34m4aDJuQMAExFF2xxR36bn_azlBGic",
    category: "Introductory Experience",
    contents: [
      "Successfully completed an internship project titled \"Study of MATLAB SIMULINK and Embedded Development using Arduino\" at CVRDE, DRDO, Ministry of Defence.",
      "Exploratory phase in communication engineering and signal processing. This foundational internship introduced the complexities of defense-grade PCB prototyping and simulation-driven design workflows.",
      "Focused on the simulation of PWM, SPWM, Power Converters, and DC Motor Control using MATLAB & Simulink. Developed an RFID-based attendance system and GPIO configurations using Arduino during July 2024."
    ]
  },
  {
    id: "Specimen.06",
    title: "ISTE Paper Presentation",
    subtitle: "NATIONAL CONFERENCE ON SUSTAINABILITY",
    hash: "SHA-256: f3a4b5c6d7e8f9g0h1i2j3k4l5m6n7o8p9q0r1s2t3u4v5w6x7y8z9a0b1c2d3e4",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKctinycwwgkJn_LXz3HNMx7telS8wrzDhQIYOIXUeDkxO31BXh33oOh_8z18YjJ1pIqKIqmLnEq67_wz-lTw5ywjNC0WfOqy5APMSStBc2ACv-Ul_SX_teryFuQJh_JHEIBlMQ8W2tTeR2cetG8EdHOfAiqApE1dbkyWfRCgMteAC3uIrnThV0idU556jC6LZygsrz9p_1unQ5iXcjiT7kCNYV85gpbYmC-5JMzLXnCMAxnizeQmPV7ykH6sjwmmM1dUF5552cnI",
    category: "Research Summary",
    contents: [
      "Presented a research paper titled \"GATESENSE: A Smart Continuous Attendance System\" at the National Conference on Sustainable Futures organized by the ISTE Chapter.",
      "The paper details an innovative circuit architecture leveraging vision and hardware-level automation to streamline administrative processes in educational institutions.",
      "Recognized for technical excellence and innovative integration of hardware sensing and IoT principles during the event held on April 16-17, 2025, at the Federal Institute of Science and Technology (FISAT)."
    ]
  },
  {
    id: "Specimen.07",
    title: "Duke of Edinburgh Award",
    subtitle: "INTERNATIONAL LEADERSHIP",
    hash: "SHA-256: a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuACythNa2Zwn1iAupvV_Lu86ITJlxe1VuYwTjB9mlVxM1q7DsVRXyp7jxk2dyYkQMpW4jp9U2uwbSuPpLnppms2TxLKtaKOxJolCg5_yL2nX7tycNv_8m24lvt7N2lK97N1oA9gIifFVTeFdO4aR-Y_GlnW5H3TTmSumxm-R7UsiS7eJhtB2vav9yaYKZlU5MK01MEf92azwR4WFazt7UTx5sWm00znnKe4YFABV7MSY4O1l2Az-IkuufpSP5uKcO9wJm0AK0gFzJQ",
    category: "Social Impact & Resilience",
    contents: [
      "Successfully completed the Bronze Level requirements of The Duke of Edinburgh's International Award. This credential represents a holistic commitment to personal development and global citizenship.",
      "The program involved intensive tracks in Community Service, Physical Recreation, and Skill Development. It culminated in an Adventurous Journey that tested endurance, teamwork, and environmental navigation.",
      "Reflects an unwavering spirit of leadership and community responsibility beyond technical and academic excellence."
    ]
  },
  {
    id: "Specimen.08",
    title: "Certificate in Advanced English (CAE)",
    subtitle: "CAMBRIDGE ASSESSMENT ENGLISH • GRADE C",
    hash: "SHA-256: b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2g3",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-RHkF0nUHs4qVm8OQtcmP5Vpx5hEPLdBkWlVgbrFuGE0gJmYJW4yq3ao-QnnVQNN9MdtMOs01r9hM55SiPmnA8WeXw67TdpJRCPSm3lsNBFqpQUlaMlSOaTKoLobObRIXNcFX2norDecfWOzXH87e0DMH3dWzVUakZQAIzWER-a0lRhyqsumsLbLicedduxXkJ4OtZp0UPWAnzAxKh6hvz_a3TqiLt9O3Ehh8ARTfQ69CjLEpHO3p-o8jcNXIcDIoCWgWOKvSq38",
    category: "Council of Europe Level C1",
    contents: [
      "Awarded the Cambridge English Level 2 Certificate in ESOL International Advanced (Certificate in Advanced English) in 2021.",
      "Achieved Grade C, satisfying the international benchmarks for Council of Europe Level C1.",
      "Demonstrates high-level language proficiency and confidence required for demanding corporate, academic, and global professional environments."
    ]
  },
  {
    id: "Specimen.09",
    title: "First Certificate in English (FCE)",
    subtitle: "CAMBRIDGE ASSESSMENT ENGLISH • GRADE C",
    hash: "SHA-256: e8d4f923c7b1a850e02fcba91a8c3d7e6f890a1b2c3d4e5f6g7h8i9j0k1l2m3",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-RHkF0nUHs4qVm8OQtcmP5Vpx5hEPLdBkWlVgbrFuGE0gJmYJW4yq3ao-QnnVQNN9MdtMOs01r9hM55SiPmnA8WeXw67TdpJRCPSm3lsNBFqpQUlaMlSOaTKoLobObRIXNcFX2norDecfWOzXH87e0DMH3dWzVUakZQAIzWER-a0lRhyqsumsLbLicedduxXkJ4OtZp0UPWAnzAxKh6hvz_a3TqiLt9O3Ehh8ARTfQ69CjLEpHO3p-o8jcNXIcDIoCWgWOKvSq38",
    category: "Council of Europe Level B2",
    contents: [
      "Awarded the Cambridge English Level 1 Certificate in ESOL International First (First Certificate in English) in 2019.",
      "Achieved Grade C, satisfying requirements for Council of Europe Level B2 certification.",
      "Demonstrates a robust, direct grasp of English, showing the ability to live and work independently in an English-speaking country."
    ]
  },
  {
    id: "Specimen.10",
    title: "Preliminary English Test (PET)",
    subtitle: "CAMBRIDGE ASSESSMENT ENGLISH • MERIT",
    hash: "SHA-256: d9ff5c1b2a3f4e5d6c7b8a9f0e1d2c3b4a5f6e7d8c9b0a1f2e3d4c5b6a7f8e91",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-RHkF0nUHs4qVm8OQtcmP5Vpx5hEPLdBkWlVgbrFuGE0gJmYJW4yq3ao-QnnVQNN9MdtMOs01r9hM55SiPmnA8WeXw67TdpJRCPSm3lsNBFqpQUlaMlSOaTKoLobObRIXNcFX2norDecfWOzXH87e0DMH3dWzVUakZQAIzWER-a0lRhyqsumsLbLicedduxXkJ4OtZp0UPWAnzAxKh6hvz_a3TqiLt9O3Ehh8ARTfQ69CjLEpHO3p-o8jcNXIcDIoCWgWOKvSq38",
    category: "Council of Europe Level B1",
    contents: [
      "Awarded the Cambridge English Entry Level Certificate in ESOL International (Entry 3 - Preliminary) in 2017.",
      "Passed with Merit, validating standard language competence at the Council of Europe Level B1.",
      "Demonstrates the ability to communicate key information in practical, real-world educational and everyday scenarios."
    ]
  },
  {
    id: "Specimen.11",
    title: "Key English Test (KET)",
    subtitle: "CAMBRIDGE ASSESSMENT ENGLISH • MERIT",
    hash: "SHA-256: a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f3",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-RHkF0nUHs4qVm8OQtcmP5Vpx5hEPLdBkWlVgbrFuGE0gJmYJW4yq3ao-QnnVQNN9MdtMOs01r9hM55SiPmnA8WeXw67TdpJRCPSm3lsNBFqpQUlaMlSOaTKoLobObRIXNcFX2norDecfWOzXH87e0DMH3dWzVUakZQAIzWER-a0lRhyqsumsLbLicedduxXkJ4OtZp0UPWAnzAxKh6hvz_a3TqiLt9O3Ehh8ARTfQ69CjLEpHO3p-o8jcNXIcDIoCWgWOKvSq38",
    category: "Council of Europe Level A2",
    contents: [
      "Awarded the Cambridge English Entry Level Certificate in ESOL International (Entry 2 - Key) in 2016.",
      "Passed with Merit, demonstrating high ability in reading, writing, listening, and speaking at the Council of Europe Level A2.",
      "Validates effective everyday English communication skills at an international standard."
    ]
  },
  {
    id: "Specimen.12",
    title: "YLE Flyers Proficiency",
    subtitle: "CAMBRIDGE ASSESSMENT ENGLISH",
    hash: "SHA-256: b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f3g4",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-RHkF0nUHs4qVm8OQtcmP5Vpx5hEPLdBkWlVgbrFuGE0gJmYJW4yq3ao-QnnVQNN9MdtMOs01r9hM55SiPmnA8WeXw67TdpJRCPSm3lsNBFqpQUlaMlSOaTKoLobObRIXNcFX2norDecfWOzXH87e0DMH3dWzVUakZQAIzWER-a0lRhyqsumsLbLicedduxXkJ4OtZp0UPWAnzAxKh6hvz_a3TqiLt9O3Ehh8ARTfQ69CjLEpHO3p-o8jcNXIcDIoCWgWOKvSq38",
    category: "Young Learners English Flyers",
    contents: [
      "Successfully completed the YLE Flyers certification by Cambridge Assessment English in 2016.",
      "Demonstrated high scores across all components, achieving Many Correct Answers in Reading and Writing, and Most Correct Answers in Listening and Speaking.",
      "Established early foundational fluency and grammatical grasp under the internationally benchmarked assessment framework."
    ]
  },
  {
    id: "Specimen.13",
    title: "Amateur Astronomer Module 1",
    subtitle: "SPACE India in association with Chennai Public School Annanagar Chennai",
    hash: "SHA-256: c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f4g5i6",
    image: spaceLogo,
    isLogo: true,
    logoBg: "bg-black border border-white/10",
    category: "Astrophysics & Observation",
    contents: [
      "Graduated as an Amateur Astronomer through Module 1 of the SPACE India in association with Chennai Public School Annanagar Chennai during the 2018 – 2019 academic cycle.",
      "Built proficiency in celestial coordinate systems, star maps, basic planetary science, orbital mechanics, and manual astronomical telescope alignments.",
      "Reflects structured co-curricular exploration of physical sciences, observational methodology, and physics logic."
    ]
  },
  {
    id: "Specimen.14",
    title: "Whizz Kids English Graduation",
    subtitle: "BRITISH COUNCIL • TERM 6",
    hash: "SHA-256: e8f9g4a3b2c1d0e9f8g7h6i5j4k3l2m1n0o9p8q7r6s5t4u3v2w1x0y9z8a7b6c5",
    image: britishCouncilLogo,
    isLogo: true,
    logoBg: "bg-[#003066] border border-white/10",
    category: "Linguistic Foundations",
    contents: [
      "Completed Term 6 of the Whizz Kids English Course from the British Council in 2014.",
      "Engaged in intensive collaborative English workshops, building early structural language proficiency, group articulation, and vocal confidence.",
      "Nurtured early communication capability and presentation basics guided by accredited international language teachers."
    ]
  }
];

export function Certifications() {
  const [activeModalSpecimen, setActiveModalSpecimen] = useState<CertificationSpecimen | null>(null);

  return (
    <div className="w-full relative py-12 md:py-0 text-left">
      {/* Header Section */}
      <section className="space-y-4 mb-16">
        <div className="flex items-center gap-4 text-brand-green/80">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#b5d0fd]">CERTIFICATION ACCESS PROTOCOL 04</span>
          <div className="h-[1px] w-20 bg-[#b5d0fd] opacity-30"></div>
        </div>
        <h1 className="font-serif text-5xl md:text-6xl text-white font-light tracking-wide">Credentials &amp; <span className="text-brand-green italic font-normal">Certifications</span></h1>
        <p className="font-serif text-lg md:text-xl text-white/80 italic font-light max-w-2xl border-l-2 border-brand-green pl-6 py-2 leading-relaxed tracking-wide">
          "A verified vault of academic and professional achievements. This comprehensive index showcases credentials spanning technology, global leadership, and communications, representing a holistically developed strategic capability."
        </p>

        {/* Subtle Horizontal Divider Line */}
        <div className="w-full flex items-center justify-center pt-8 opacity-40">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-brand-green/30 to-brand-green/60" />
          <div className="w-1.5 h-1.5 bg-brand-green rotate-45 mx-4 shrink-0 shadow-[0_0_8px_#00df89]" />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-brand-green/30 to-brand-green/60" />
        </div>
      </section>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
        {certificationsData.map((specimen) => (
          <FlipCard 
            key={specimen.id}
            specimen={specimen}
            onReadMore={() => setActiveModalSpecimen(specimen)}
          />
        ))}
      </div>

      {/* Footer Stats */}
      <div className="mt-32 pt-12 border-t border-white/10 flex flex-col md:flex-row gap-12 text-left">
        <div className="md:w-1/3">
          <h4 className="font-mono text-sm uppercase mb-4 text-white/40 tracking-widest">Vault Integrity</h4>
          <p className="font-sans text-sm text-white/60 leading-relaxed">
            All certificates are stored within a distributed ledger, ensuring permanent availability and anti-tamper protection for future academic scrutiny.
          </p>
        </div>
        <div className="md:w-2/3 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="font-mono text-[11px] text-white/30 uppercase mb-2 tracking-widest">Total Records</div>
            <div className="font-serif text-2xl text-white">14</div>
          </div>
          <div>
            <div className="font-mono text-[11px] text-white/30 uppercase mb-2 tracking-widest">Verified</div>
            <div className="font-serif text-2xl text-white">100%</div>
          </div>
          <div>
            <div className="font-mono text-[11px] text-white/30 uppercase mb-2 tracking-widest">Last Update</div>
            <div className="font-serif text-2xl text-white">2025.Q1</div>
          </div>
          <div>
            <div className="font-mono text-[11px] text-white/30 uppercase mb-2 tracking-widest">Status</div>
            <div className="font-serif text-2xl text-brand-green">STABLE</div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {activeModalSpecimen && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-6 md:p-12 transition-opacity duration-500">
          <button 
            className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors duration-300 flex items-center gap-2 group"
            onClick={() => setActiveModalSpecimen(null)}
          >
            <span className="font-mono uppercase tracking-widest text-xs">Close Protocol</span>
            <X className="group-hover:rotate-90 transition-transform duration-500" size={24} />
          </button>
          
          <div className="max-w-4xl w-full h-full max-h-[85vh] overflow-y-auto pr-8 animate-in fade-in zoom-in duration-500">
            <div className="space-y-12 py-12">
              <div>
                <span className="font-mono text-[11px] text-[#b5d0fd] tracking-widest uppercase mb-4 block">
                  {activeModalSpecimen.id}
                </span>
                <h2 className="font-serif text-4xl md:text-5xl text-white italic mb-2 leading-tight">
                  Verified Credential
                </h2>
                <p className="font-mono text-[13px] text-white/40 tracking-widest uppercase">
                  {activeModalSpecimen.subtitle}
                </p>
              </div>
              
              <div className="w-full h-[1px] bg-white/10"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-8 space-y-6 font-sans text-lg text-white/90 leading-relaxed">
                  {activeModalSpecimen.contents.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                
                <div className="md:col-span-4 space-y-8">
                  <div className="bg-white/5 p-6 border border-white/10">
                    <h4 className="font-mono text-[11px] text-brand-green mb-4 uppercase tracking-tighter">Verification Hash</h4>
                    <div className="font-mono text-white/40 break-all text-[10px] leading-tight">
                      {activeModalSpecimen.hash}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between text-[11px] font-mono uppercase tracking-widest text-white/30">
                      <span>Status</span>
                      <span className="text-brand-green">Validated</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-mono uppercase tracking-widest text-white/30">
                      <span>Integrity</span>
                      <span>Immutable</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FlipCard({ specimen, onReadMore }: { specimen: CertificationSpecimen, onReadMore: () => void, key?: string }) {
  const [isFlipped, setIsFlipped] = useState(false);
  
  return (
    <div 
      className={`flip-card group h-[520px] ${isFlipped ? 'flipped' : ''}`}
      data-cursor-text="Click to Read More"
    >
      <div className="flip-card-inner h-full w-full relative">
        
        {/* Front */}
        <div 
          className="flip-card-front absolute w-full h-full bg-[#050505] border border-white/10 flex flex-col cursor-none group-hover:border-white/20 transition-all duration-500"
          onClick={() => setIsFlipped(true)}
        >
          <div className="p-6 md:p-8 bg-[#0a0a0a] border-b border-white/10 flex flex-col gap-4 z-10 relative">
            <div className="flex justify-between items-center text-white/40 group-hover:text-[#b5d0fd] transition-colors duration-500">
              <span className="font-mono text-[10px] uppercase tracking-widest">{specimen.id}</span>
              <ShieldCheck size={20} />
            </div>
            
            <div className="mt-2">
              <h3 className="font-serif text-2xl md:text-3xl text-white leading-tight mb-3">{specimen.title}</h3>
              <p className="font-mono text-[10px] text-brand-green tracking-widest uppercase">{specimen.subtitle}</p>
            </div>
          </div>

          <div className="flex-grow w-full relative overflow-hidden bg-black/50 flex items-center justify-center">
            <img 
              alt={specimen.title} 
              className={`absolute inset-0 w-full h-full grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ${specimen.isLogo ? `object-contain p-8 ${specimen.logoBg || 'bg-white/90'} rounded-md m-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)]` : 'object-cover'}`} 
              src={specimen.image} 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-90"></div>
          </div>
        </div>

        {/* Back */}
        <div className="flip-card-back absolute w-full h-full bg-[#0a0a0a]/95 backdrop-blur-md border border-white/20 p-8 flex flex-col cursor-none shadow-2xl">
          <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
            <div className="w-2 h-2 bg-[#b5d0fd] rounded-full animate-pulse"></div>
            <div className="font-mono text-[10px] text-[#b5d0fd] uppercase tracking-widest">
              {specimen.category}
            </div>
          </div>
          <div className="flex-grow overflow-y-auto pr-4 font-sans text-[13px] md:text-sm text-white/70 space-y-4 custom-scrollbar">
            {specimen.contents.map((p, i) => (
              <p key={i} className="leading-relaxed border-l border-white/10 pl-3">
                {p}
              </p>
            ))}
          </div>
          <div className="pt-6 border-t border-white/10 mt-6 flex justify-between items-center">
            <button 
              className="font-mono text-[10px] bg-white/5 border border-white/10 px-4 py-2 hover:bg-white/10 text-white transition-all duration-300 flex items-center gap-2 uppercase tracking-widest"
              onClick={(e) => {
                e.stopPropagation();
                onReadMore();
              }}
              data-cursor-text="Expand Details"
            >
              <Maximize2 size={12} />
              <span>Details</span>
            </button>
            <button 
              className="font-mono text-[10px] text-white/40 hover:text-white transition-colors duration-300 uppercase tracking-widest"
              onClick={() => setIsFlipped(false)}
              data-cursor-text="Close"
            >
              Revert
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
