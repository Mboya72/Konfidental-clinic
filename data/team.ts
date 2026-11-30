export type TeamMember = {
  name: string;
  role: string;
  image: string;
  bio: string;
  // Extended details for the modal
  tagline?: string;
  education?: string[];
  expertise?: string[];
  experience?: { period: string; title: string; place: string; detail?: string }[];
  languages?: string[];
  courses?: string[];
  highlights?: string[];
  contact?: { phone?: string; email?: string };
};

export const TEAM: TeamMember[] = [
  {
    name: "Dr. Heena Vaghela",
    role: "Founder & Chief Dental Surgeon",
    image: "/assets/images/team/heena.jpg",
    bio: "B.D.S, Manipal. 12+ years experience. Comprehensive dentistry, endodontics, implants & cosmetic care.",
    tagline:
      "Dedicated and highly skilled Dental Surgeon with more than 12 years of experience in providing exceptional oral healthcare services.",
    education: [
      "B.D.S — Manipal College of Dental Sciences, Manipal MAHE, Karnataka, India (2002–2007)",
      "Secondary & Primary — Oshwal Academy, Mombasa",
    ],
    expertise: [
      "Comprehensive dental diagnosis & treatment planning",
      "Minor oral surgical procedures",
      "Restorative dentistry (fillings, crowns, bridges)",
      "Root canal therapy",
      "Orthodontics",
      "Implantology",
      "Periodontal therapy",
      "Cosmetic dentistry (veneers, teeth whitening)",
    ],
    experience: [
      {
        period: "Oct 2015 – Present",
        title: "Owner & Chief Dental Surgeon",
        place: "Konfidential Clinic, Nairobi",
      },
      {
        period: "Mar 2011 – May 2015",
        title: "Chief Dental Surgeon",
        place: "Pandya Memorial Hospital, Mombasa",
      },
      {
        period: "Jan 2009 – Feb 2011",
        title: "Dental Officer",
        place: "Coast Provincial General Hospital, Mombasa",
      },
      {
        period: "2012 & 2015",
        title: "Locum Dentist",
        place: "Aga Khan Hospital — Mombasa (2012) & Nairobi (Dec 2015 – Jan 2016)",
      },
    ],
    courses: [
      "Advanced Endodontics — DAC College (Aug 2022)",
      "Smile Design & Occlusion with Ceramic Indirect Veneers (Jan 2019)",
      "Alveolar Bone Augmentation for Dental Implants — Dentsply Sirona, South Africa (2019)",
      "Aesthetic Implant Dentistry — Dentsply Sirona, South Africa (2019)",
      "Basic Implant Dentistry Course — Dentsply Sirona, South Africa (2019)",
      "IFZI Dental Implants Course — Nuremberg, Germany (2018)",
    ],
    highlights: [
      "Rotarian — Rotary Club of Nairobi Peponi; served as Club President (2016–2017)",
      "Treasurer — Kenya Dental Association, Coast Branch (2013–2015)",
      "Volunteer dentist at Tumaini Children's Home (2013–2015)",
      "Led numerous free dental camps across Mombasa & Nairobi counties",
    ],
    languages: ["English", "Gujarati", "Kiswahili", "Hindi"],
    contact: {
      phone: "+254 722 687 947",
      email: "drheenavaghela@gmail.com",
    },
  },
  {
    name: "Dr. Mitul Vaghela",
    role: "Orthodontist",
    image: "/assets/images/team/mitul.jpg",
    bio: "MDS Orthodontics & Dentofacial Orthopaedics, Dalian Medical University. Specialising in fixed & removable appliance therapy.",
    tagline:
      "Orthodontist specialising in advanced orthodontic treatments to correct dental and facial irregularities, with a focus on precision, patient satisfaction, and multidisciplinary collaboration.",
    education: [
      "MDS Orthodontics & Dentofacial Orthopaedics — Dalian Medical University, China (2011–2014)",
      "B.D.S — Manipal College of Dental Sciences, Manipal, Karnataka, India (2003–2008)",
    ],
    expertise: [
      "Orthodontic diagnosis & treatment planning",
      "Fixed & removable appliance therapy",
      "Interceptive & preventive orthodontics",
      "Clinical precision & attention to detail",
      "Continuous professional development",
    ],
    experience: [
      {
        period: "2016 – Present",
        title: "Orthodontist",
        place: "Private Dental Practice, Nairobi",
      },
      {
        period: "Jan 2014 – 2016",
        title: "Rotational Internship (Specialist Recognition)",
        place: "Ministry of Medical Services, Kenya",
      },
      {
        period: "2009 – 2010",
        title: "Rotational Internship",
        place: "Coast Province General Hospital, Mombasa",
      },
    ],
    highlights: [
      "Participated in Dental & Eye Camps — Rotary Club of Bahari, Mombasa (2015)",
      "Medical & Dental Check-up Camp — Lions Club of Pwani (2010)",
      "Port Reitz School for the Physically Disabled — Rotary Club of Bahari (2009)",
    ],
    languages: ["English", "Chinese", "Gujarati", "Kiswahili", "Hindi"],
    contact: {
      phone: "+254 728 699 740",
      email: "drmitulvaghela@gmail.com",
    },
  },
  {
    name: "Dr. A",
    role: "Consulting Dental Surgeon",
    image: "/assets/images/team/nisha.jpg",
    bio: "Director & Chief Dental Surgeon at Allsmiles Dental Practice. Long-standing clinical collaborator.",
    tagline:
      "Experienced dental surgeon and clinical collaborator, bringing restorative and cosmetic dentistry expertise to the Konfidential team.",
    expertise: [
      "Restorative dentistry",
      "Cosmetic dentistry",
      "Clinical collaboration & case planning",
    ],
    languages: ["English", "Kiswahili", "Hindi"],
  },
  {
    name: "Dr. B",
    role: "Consulting Dental Surgeon",
    image: "/assets/images/team/parvin.jpg",
    bio: "Director & Chief Dental Surgeon at Drs Jandu and Desai Dental Practice. Restorative & surgical expertise.",
    tagline:
      "Consulting surgeon with deep restorative and surgical expertise, supporting complex cases at Konfidential.",
    expertise: [
      "Restorative dentistry",
      "Oral surgery",
      "Complex case management",
    ],
    languages: ["English", "Kiswahili", "Hindi", "Punjabi"],
  },
  {
    name: "Sarah ",
    role: "Practice Manager",
    image: "/assets/images/team/sarah.jpg",
    bio: "Oversees patient experience, scheduling and clinic operations to keep every visit seamless.",
    tagline:
      "Leads day-to-day clinic operations, ensuring every patient's journey — from booking to follow-up — is smooth and welcoming.",
    expertise: [
      "Clinic operations",
      "Patient experience",
      "Team coordination",
    ],
    languages: ["English", "Kiswahili"],
  },
  {
    name: "Grace ",
    role: "Dental Hygienist",
    image: "/assets/images/team/grace.jpg",
    bio: "Preventive care, scaling & polishing, and patient education for lifelong oral health.",
    tagline:
      "Focused on preventive care and patient education — helping patients build lifelong oral health habits.",
    expertise: [
      "Scaling & polishing",
      "Preventive care",
      "Oral health education",
    ],
    languages: ["English", "Kiswahili"],
  },
  {
    name: "Brian ",
    role: "Dental Assistant",
    image: "/assets/images/team/brian.jpg",
    bio: "Chairside support, sterilisation and patient comfort across all treatment rooms.",
    tagline:
      "Provides chairside support across all treatment rooms, ensuring sterility, comfort and smooth procedures.",
    expertise: [
      "Chairside assistance",
      "Sterilisation protocols",
      "Patient comfort",
    ],
    languages: ["English", "Kiswahili"],
  },
  {
    name: "Amina ",
    role: "Front Desk & Patient Care",
    image: "/assets/images/team/amina.jpg",
    bio: "First point of contact — welcoming patients and coordinating appointments with care.",
    tagline:
      "The first friendly face you'll meet at Konfidential — coordinating appointments and making every patient feel at home.",
    expertise: [
      "Patient reception",
      "Appointment coordination",
      "Patient care",
    ],
    languages: ["English", "Kiswahili", "Somali"],
  },
];