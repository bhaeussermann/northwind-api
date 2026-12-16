export interface Employee {
  lastName: string;
  firstName: string;
  title: string;
  birthDate: string | null;
}

export interface EmployeeWithId extends Employee {
  id: number;
}
