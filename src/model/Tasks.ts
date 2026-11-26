export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

export interface CreateTaskBody {
  title: string;
  description?: string | null;
}

export interface UpdateTaskBody {
  title?: string;
  description?: string;
  completed?: boolean;
}