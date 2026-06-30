export interface Task { id: number; title: string; completed: boolean; }
export interface ItSetupItem { system: string; status: 'Access Granted' | 'Pending HR Approval' | 'Not Started'; }
export interface TeamMember { id: string; name: string; role: string; isBuddy?: boolean; isCurrentUser?: boolean; isHR?: boolean; reports?: TeamMember[]; }

export interface HybridSchedule {
  mondayOffice: boolean;
  tuesdayOffice: boolean;
  wednesdayOffice: boolean;
  thursdayOffice: boolean;
  fridayOffice: boolean;
}

export interface EmployeeData {
  name: string;
  role: string;
  department: string;
  progress: number;
  hybridSchedule: HybridSchedule;
  buddy: { name: string; contact: string; };
  tasks: Task[];
  itSetup: ItSetupItem[];
  teamHierarchy: TeamMember;
}

export interface HrDocument { id: string; name: string; isSigned: boolean; }
export interface NewHire { id: string; name: string; role: string; progress: number; buddyName: string | null; documents: HrDocument[]; }
export interface HrQuestion { id: string; employeeName: string; question: string; date: string; isAnswered: boolean; }

export interface BuddyAssignedHire {
  id: string;
  name: string;
  role: string;
  progress: number;
  scheduleOverlap: string[];
  hrStatusWarning: boolean;
  technicalTasks: Task[];
}

export const managerDashboardData: { buddyName: string, assignedHires: BuddyAssignedHire[] } = {
  buddyName: "Alex",
  assignedHires: [
    {
      id: "n1",
      name: "Tobias",
      role: "Software Engineer",
      progress: 75,
      scheduleOverlap: ["Luni", "Marți", "Miercuri"],
      hrStatusWarning: true,
      technicalTasks: [
        { id: 101, title: "Oferă acces pe repository-ul de Backend", completed: true },
        { id: 102, title: "Review la primul Pull Request (Demo)", completed: false },
        { id: 103, title: "Sesiune de Pair Programming (1 oră)", completed: false }
      ]
    }
  ]
};

export const hrQuestionsData: HrQuestion[] = [
  { id: "q1", employeeName: "Tobias", question: "Unde pot găsi formularul pentru deducere impozit?", date: "29 Iun 2026", isAnswered: false },
  { id: "q2", employeeName: "Maria", question: "Cum rezerv loc de parcare?", date: "28 Iun 2026", isAnswered: true }
];

export const hrDashboardData: NewHire[] = [
  { id: "n1", name: "Tobias", role: "Software Engineer", progress: 75, buddyName: null, documents: [{ id: "d1", name: "Contract", isSigned: true }, { id: "d3", name: "SSM", isSigned: false }] },
  { id: "n2", name: "Maria", role: "Junior QA", progress: 40, buddyName: "Elena Pop", documents: [{ id: "d1", name: "Contract", isSigned: true }, { id: "d2", name: "Politica de Lucru Hibrid", isSigned: false }] }
];

export const employeeData: EmployeeData = {
  name: "Tobias",
  role: "Software Engineer",
  department: "Engineering",
  progress: 30,
  hybridSchedule: {
    mondayOffice: true,
    tuesdayOffice: true,
    wednesdayOffice: true,
    thursdayOffice: false,
    fridayOffice: false
  },
  buddy: { name: "Alex", contact: "@alex_eng" },
  tasks: [
    { id: 1, title: "Setează mediul de dezvoltare local", completed: true },
    { id: 2, title: "Citește documentația de arhitectură a proiectului", completed: false },
    { id: 3, title: "Programează un call de 15 min cu Alex", completed: false }
  ],
  itSetup: [
    { system: "Github Enterprise", status: "Access Granted" },
    { system: "AWS Console", status: "Pending HR Approval" }
  ],
  teamHierarchy: {
    id: "company_root",
    name: "Meridian",
    role: "Organizație",
    reports: [
      { id: "hr1", name: "Diana HR", role: "HR & Onboarding Specialist", isHR: true },
      {
        id: "m1", name: "Elena Pop", role: "Engineering Manager",
        reports: [
          {
            id: "s1", name: "Alex", role: "Senior Backend Developer", isBuddy: true,
            reports: [ { id: "n1", name: "Tobias", role: "Software Engineer", isCurrentUser: true } ]
          }
        ]
      }
    ]
  }
};