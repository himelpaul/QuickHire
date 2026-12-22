export interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  type: string;
  description: string;
  salary?: string;
  experience?: string;
  deadline?: string | null;
  createdAt: string;
}

export interface Application {
  _id: string;
  jobId: string;
  name: string;
  email: string;
  resumeLink: string;
  coverNote?: string;
  createdAt: string;
}

export interface JobFilters {
  search?: string;
  category?: string;
  location?: string;
  type?: string;
  sort?: string;
}

export type NewJob = Omit<Job, "_id" | "createdAt">;
export type NewApplication = Omit<Application, "_id" | "createdAt">;

/** "mongo" keeps what the site sends it, "sample" leaves that to the browser. */
export type Storage = "mongo" | "sample";
