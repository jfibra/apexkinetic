export interface GymClass {
  id: string;
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat";
  time: string;
  name: string;
  discipline: "Strength" | "HIIT" | "Mobility" | "Recovery";
  coach: string;
  duration: string;
  spotsLeft: number;
}

export const CLASSES: GymClass[] = [
  { id: "c1", day: "Mon", time: "06:30 AM", name: "Barbell Foundations", discipline: "Strength", coach: "Devon Cross", duration: "55 min", spotsLeft: 4 },
  { id: "c2", day: "Mon", time: "12:15 PM", name: "Metabolic Ignite 45", discipline: "HIIT", coach: "Maya Reyes", duration: "45 min", spotsLeft: 6 },
  { id: "c3", day: "Mon", time: "06:00 PM", name: "Contrast Cold & Breath", discipline: "Recovery", coach: "Soren Lind", duration: "40 min", spotsLeft: 3 },
  { id: "c4", day: "Tue", time: "07:00 AM", name: "Kettlebell Conditioning", discipline: "Strength", coach: "Devon Cross", duration: "50 min", spotsLeft: 5 },
  { id: "c5", day: "Tue", time: "05:30 PM", name: "Athletic Flow Mobility", discipline: "Mobility", coach: "Nadia Chen", duration: "50 min", spotsLeft: 8 },
  { id: "c6", day: "Wed", time: "06:30 AM", name: "Sled & Turf Engine", discipline: "HIIT", coach: "Maya Reyes", duration: "45 min", spotsLeft: 2 },
  { id: "c7", day: "Wed", time: "06:30 PM", name: "Olympic Lifting Lab", discipline: "Strength", coach: "Devon Cross", duration: "60 min", spotsLeft: 4 },
  { id: "c8", day: "Thu", time: "07:00 AM", name: "Spine & Hip Unlock", discipline: "Mobility", coach: "Nadia Chen", duration: "45 min", spotsLeft: 7 },
  { id: "c9", day: "Fri", time: "12:00 PM", name: "Velocity Sprint Intervals", discipline: "HIIT", coach: "Maya Reyes", duration: "45 min", spotsLeft: 5 },
  { id: "c10", day: "Sat", time: "09:00 AM", name: "Team Hybrid Circuit", discipline: "HIIT", coach: "Devon Cross", duration: "60 min", spotsLeft: 3 },
  { id: "c11", day: "Sat", time: "11:00 AM", name: "Sauna & Plunge Reset", discipline: "Recovery", coach: "Soren Lind", duration: "45 min", spotsLeft: 6 },
];

export const TRAINERS = [
  { name: "Devon Cross", role: "Head of Strength", cert: "CSCS • USAW L2", initials: "DC", bio: "12 years coaching collegiate athletes and hybrid strength competitors." },
  { name: "Maya Reyes", role: "Conditioning Lead", cert: "NASM-PES • EXOS", initials: "MR", bio: "Architect of Apex's VO2-max and sled conditioning protocols." },
  { name: "Nadia Chen", role: "Mobility & Yoga Director", cert: "FRCms • E-RYT 500", initials: "NC", bio: "Specializes in joint longevity, end-range strength, and athletic recovery." },
  { name: "Soren Lind", role: "Recovery & Breathwork", cert: "Thermal Specialist", initials: "SL", bio: "Guides contrast cold-plunge, Nordic sauna, and nervous-system down-regulation." },
];
