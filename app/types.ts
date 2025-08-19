export interface Teacher {
  id: number;
  department: string;
  programName: string;
  teacher: string;
  title: string;
  code: string;
  phone: string;
  email: string;
  room: string;
}

export interface StudentDormitory {
  section: string;
  title: string;
  content: string[];
  subSections?: {
    title: string;
    content: string[];
  }[];
}
