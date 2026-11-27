import Employee from "./Employee";

function TeamList() {
  const employees = [
    {
      id: 1,
      name: "Anna",
      role: "Nageldesignerin",
      task: "Maniküre",
      status: "Beschäftigt",
    },
    {
      id: 2,
      name: "Julia",
      role: "Kosmetikerin",
      task: "Gesichtsbehandlung",
      status: "Beschäftigt",
    },
    {
      id: 3,
      name: "Maria",
      role: "Friseurin",
      task: "Haare färben",
      status: "Beschäftigt",
    },
    {
      id: 4,
      name: "Sofia",
      role: "Lash Stylistin",
      task: "Keine Aufgabe",
      status: "Frei",
    },
    {
      id: 5,
      name: "Lisa",
      role: "Fußpflegerin",
      task: "Pediküre",
      status: "Pause",
    },
  ];

  return (
    <div className="team-list">
      {employees.map((employee) => (
        <Employee
          key={employee.id}
          name={employee.name}
          role={employee.role}
          task={employee.task}
          status={employee.status}
        />
      ))}
    </div>
  );
}

export default TeamList;
