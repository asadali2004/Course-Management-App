export interface Course {
  id: number;
  title: string;
  instructor: string;
  duration: string;
}

export type CreateCourseRequest = Omit<Course, 'id'>;