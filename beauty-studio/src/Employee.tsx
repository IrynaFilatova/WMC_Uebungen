interface EmployeeProps {
  name: string;
  role: string;
  task: string;
  status: string;
}

function Employee({ name, role, task, status }: EmployeeProps) {
  return (
    <div className="employee">
      <h2>{name}</h2>
      <p>Beruf: {role}</p>
      <p>Aufgabe: {task}</p>
      <p className={status}>Status: {status}</p>
    </div>
  );
}

export default Employee;
