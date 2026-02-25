export interface Subject {
  id: string;
  courseCode: string;
  name: string;
  semester: number;
}

export const mockSubjects: Subject[] = [
  {
    id: "1",
    courseCode: "CS201",
    name: "Data Structures",
    semester: 3,
  },
  {
    id: "2",
    courseCode: "CS301",
    name: "Computer Networks",
    semester: 5,
  },
  {
    id: "3",
    courseCode: "MA101",
    name: "Engineering Mathematics",
    semester: 2,
  },
  {
    id: "4",
    courseCode: "CS401",
    name: "Operating Systems",
    semester: 6,
  },
];
