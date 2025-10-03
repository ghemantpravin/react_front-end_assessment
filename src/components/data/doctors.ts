// src/components/data/doctors.ts

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  email: string;
  phone: string;
  experience: number;
  slots: Record<string, string[]>; 
  image: string;
  education : string;
  services : Record<string, string[]>
  about : string
}

export const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Richard James",
    specialty: "Cardiologist",
    email: "richard@example.com",
    phone: "1234567890",
    experience: 10,
    education : "MBBS, MD",
    slots: {
      Monday: ["9:00 AM", "11:00 AM"],
      Tuesday: ["2:00 PM", "4:00 PM"],
    },
    image: "doctor2.png",
    services : {
      heading : ["What's Included in Your Online Visit"],
      smalltext : ["Explore the services you can access through your virtual consultation—plus what requires in-person care."],
      serText : ["Included Services"],
      alltext1 : ["Diagnosis & treatment of common illnesses"],
      alltext2 : ["Prescription refills for ongoing medications"],
      alltext3 : ["Cold, flu, allergies, and sinus infections"],
      alltext4 : ["Mental health consultations (non-emergency)"],
    },
    about : "Dr. Richard James is a highly respected, board-certified physician specializing in internal medicine with over 25 years of experience in both clinical practice and telehealth. He is dedicated to delivering high-quality, personalized care with a strong focus on patient trust and comfort.s"
  },
  {
    id: 2,
    name: "Dr. Emily Larson",
    specialty: "Dermatologist",
    email: "emily@example.com",
    phone: "0987654321",
    experience: 8,
    education: "MBBS, MD",
    slots: {
      Wednesday: ["10:00 AM", "1:00 PM"],
      Friday: ["3:00 PM"],
    },
    services: {
      heading: ["What's Included in Your Online Visit"],
      smalltext: ["Explore the services you can access through your virtual consultation—plus what requires in-person care."],
      serText: ["Included Services"],
      alltext1: ["Diagnosis & treatment of common illnesses"],
      alltext2: ["Prescription refills for ongoing medications"],
      alltext3: ["Cold, flu, allergies, and sinus infections"],
      alltext4: ["Mental health consultations (non-emergency)"],
    },
    about: "Dr. Richard James is a highly respected, board-certified physician specializing in internal medicine with over 25 years of experience in both clinical practice and telehealth. He is dedicated to delivering high-quality, personalized care with a strong focus on patient trust and comfort.s",
    image: "doctor1.png"
  },
  {
    id: 3,
    name: "Dr. Sarah Patel",
    specialty: "Pediatrician",
    email: "sarah@example.com",
    phone: "1122334455",
    experience: 12,
    education: "MD, FAAOS",
    slots: {
      Monday: ["9:00 AM"],
      Thursday: ["11:00 AM", "2:00 PM"],
    },
    services: {
      heading: ["What's Included in Your Online Visit"],
      smalltext: ["Explore the services you can access through your virtual consultation—plus what requires in-person care."],
      serText: ["Included Services"],
      alltext1: ["Diagnosis & treatment of common illnesses"],
      alltext2: ["Prescription refills for ongoing medications"],
      alltext3: ["Cold, flu, allergies, and sinus infections"],
      alltext4: ["Mental health consultations (non-emergency)"],
    },
    about: "Dr. Richard James is a highly respected, board-certified physician specializing in internal medicine with over 25 years of experience in both clinical practice and telehealth. He is dedicated to delivering high-quality, personalized care with a strong focus on patient trust and comfort.s",
    image: "doctor3.png"
  },
  {
    id: 4,
    name: "Dr. Christopher Lee",
    specialty: "Orthopedic",
    email: "chris@example.com",
    phone: "6677889900",
    experience: 15,
    education: "MBBS, MD",
    slots: {
      Tuesday: ["10:00 AM"],
      Friday: ["1:00 PM", "5:00 PM"],
    },
    services: {
      heading: ["What's Included in Your Online Visit"],
      smalltext: ["Explore the services you can access through your virtual consultation—plus what requires in-person care."],
      serText: ["Included Services"],
      alltext1: ["Diagnosis & treatment of common illnesses"],
      alltext2: ["Prescription refills for ongoing medications"],
      alltext3: ["Cold, flu, allergies, and sinus infections"],
      alltext4: ["Mental health consultations (non-emergency)"],
    },
    about: "Dr. Richard James is a highly respected, board-certified physician specializing in internal medicine with over 25 years of experience in both clinical practice and telehealth. He is dedicated to delivering high-quality, personalized care with a strong focus on patient trust and comfort.s",
    image: "doctor4.png"
  },


  {
    id: 5,
    name: "Dr. Mark Davis",
    specialty: "Cardiologist",
    email: "richard@example.com",
    phone: "1234567890",
    experience: 10,
    education: "MBBS, FCPS (Medicine)",
    slots: {
      Monday: ["9:00 AM", "11:00 AM"],
      Tuesday: ["2:00 PM", "4:00 PM"],
    },
    services: {
      heading: ["What's Included in Your Online Visit"],
      smalltext: ["Explore the services you can access through your virtual consultation—plus what requires in-person care."],
      serText: ["Included Services"],
      alltext1: ["Diagnosis & treatment of common illnesses"],
      alltext2: ["Prescription refills for ongoing medications"],
      alltext3: ["Cold, flu, allergies, and sinus infections"],
      alltext4: ["Mental health consultations (non-emergency)"],
    },
    about: "Dr. Richard James is a highly respected, board-certified physician specializing in internal medicine with over 25 years of experience in both clinical practice and telehealth. He is dedicated to delivering high-quality, personalized care with a strong focus on patient trust and comfort.s",
    image: "doctor6.png"
  },
  {
    id: 6,
    name: "Dr. Emily Carter",
    specialty: "Dermatologist",
    email: "emily@example.com",
    phone: "0987654321",
    experience: 8,
    education: "MD, FRCS",
    slots: {
      Wednesday: ["10:00 AM", "1:00 PM"],
      Friday: ["3:00 PM"],
    },
    services: {
      heading: ["What's Included in Your Online Visit"],
      smalltext: ["Explore the services you can access through your virtual consultation—plus what requires in-person care."],
      serText: ["Included Services"],
      alltext1: ["Diagnosis & treatment of common illnesses"],
      alltext2: ["Prescription refills for ongoing medications"],
      alltext3: ["Cold, flu, allergies, and sinus infections"],
      alltext4: ["Mental health consultations (non-emergency)"],
    },
    about: "Dr. Richard James is a highly respected, board-certified physician specializing in internal medicine with over 25 years of experience in both clinical practice and telehealth. He is dedicated to delivering high-quality, personalized care with a strong focus on patient trust and comfort.s",
    image: "doctor7.png"
  },
  {
    id: 7,
    name: "Dr. Robert Johnson",
    specialty: "Pediatrician",
    email: "sarah@example.com",
    phone: "1122334455",
    experience: 12,
    education: "MD, FACOG",
    slots: {
      Monday: ["9:00 AM"],
      Thursday: ["11:00 AM", "2:00 PM"],
    },
    services: {
      heading: ["What's Included in Your Online Visit"],
      smalltext: ["Explore the services you can access through your virtual consultation—plus what requires in-person care."],
      serText: ["Included Services"],
      alltext1: ["Diagnosis & treatment of common illnesses"],
      alltext2: ["Prescription refills for ongoing medications"],
      alltext3: ["Cold, flu, allergies, and sinus infections"],
      alltext4: ["Mental health consultations (non-emergency)"],
    },
    about: "Dr. Richard James is a highly respected, board-certified physician specializing in internal medicine with over 25 years of experience in both clinical practice and telehealth. He is dedicated to delivering high-quality, personalized care with a strong focus on patient trust and comfort.s",
    image: "doctor8.png"
  },
  {
    id: 8,
    name: "Dr. Olivia Patel",
    specialty: "Orthopedic",
    email: "chris@example.com",
    phone: "6677889900",
    experience: 15,
    education: "MD, PhD (Neurology)",
    slots: {
      Tuesday: ["10:00 AM"],
      Friday: ["1:00 PM", "5:00 PM"],
    },
    services: {
      heading: ["What's Included in Your Online Visit"],
      smalltext: ["Explore the services you can access through your virtual consultation—plus what requires in-person care."],
      serText: ["Included Services"],
      alltext1: ["Diagnosis & treatment of common illnesses"],
      alltext2: ["Prescription refills for ongoing medications"],
      alltext3: ["Cold, flu, allergies, and sinus infections"],
      alltext4: ["Mental health consultations (non-emergency)"],
    },
    about: "Dr. Richard James is a highly respected, board-certified physician specializing in internal medicine with over 25 years of experience in both clinical practice and telehealth. He is dedicated to delivering high-quality, personalized care with a strong focus on patient trust and comfort.s",
    image: "doctor5.png"
  },
];
