import { useState } from 'react';
import { employeeData, Task, TeamMember, HybridSchedule } from './mockData';

// Definim ce primește componenta de la App.tsx
interface Props {
  schedule: HybridSchedule;
  setSchedule: React.Dispatch<React.SetStateAction<HybridSchedule>>;
}

const OrgChartNode = ({ member }: { member: TeamMember }) => {
  let bgColor = '#ffffff'; let borderColor = '#cccccc'; let highlightText = '';
  if (member.isCurrentUser) { bgColor = '#e6f4ea'; borderColor = '#1e8e3e'; highlightText = '🟢 (Tu)'; }
  else if (member.isBuddy) { bgColor = '#e8f0fe'; borderColor = '#1a73e8'; highlightText = '🤝 (Buddy)'; }
  else if (member.isHR) { bgColor = '#fce8e6'; borderColor = '#d93025'; highlightText = '📋 (HR)'; }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '10px' }}>
      <div style={{ border: `2px solid ${borderColor}`, backgroundColor: bgColor, padding: '10px 20px', borderRadius: '8px', textAlign: 'center', minWidth: '160px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{member.name} {highlightText}</div>
        <div style={{ fontSize: '0.85em', color: '#555' }}>{member.role}</div>
      </div>
      {member.reports && member.reports.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: '2px', height: '20px', backgroundColor: '#ccc' }}></div>
          <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', borderTop: member.reports.length > 1 ? '2px solid #ccc' : 'none', paddingTop: '10px', position: 'relative' }}>
            {member.reports.map((child) => (
              <OrgChartNode key={child.id} member={child} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Observă cum primim `schedule` și `setSchedule` aici
export default function NewEmployeeDashboard({ schedule, setSchedule }: Props) {
  const [tasks, setTasks] = useState<Task[]>(employeeData.tasks);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const toggleScheduleDay = (day: keyof HybridSchedule) => {
    setSchedule(prev => ({ ...prev, [day]: !prev[day] }));
  };

  const officeDaysCount = Object.values(schedule).filter(isOffice => isOffice).length;

  const daysList = [
    { key: 'mondayOffice', label: 'Luni' },
    { key: 'tuesdayOffice', label: 'Marți' },
    { key: 'wednesdayOffice', label: 'Miercuri' },
    { key: 'thursdayOffice', label: 'Joi' },
    { key: 'fridayOffice', label: 'Vineri' }
  ] as const;

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '900px', margin: '0 auto', color: '#333', background: 'white', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <h1>Bun venit la Meridian, {employeeData.name}! 🎉</h1>
      <p style={{ fontSize: '1.1em', color: '#555' }}>Rol: <strong>{employeeData.role}</strong> | Departament: <strong>{employeeData.department}</strong></p>
      <hr style={{ margin: '30px 0', border: 'none', borderTop: '1px solid #eaeaea' }} />

      <h2>1. Progres Onboarding</h2>
      <progress value={employeeData.progress} max="100" style={{ width: '100%', height: '20px' }}></progress>
      <p style={{ fontWeight: 'bold' }}>{employeeData.progress}% completat</p>

      <h2 style={{ marginTop: '30px' }}>2. Checklist Ziua 1</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', background: '#fcfcfc', padding: '15px', borderRadius: '8px', border: '1px solid #eee' }}>
        {tasks.map(task => (
          <label key={task.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '1.05em' }}>
            <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
            <span style={{ textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? '#888' : '#000' }}>{task.title}</span>
          </label>
        ))}
      </div>

      <h2 style={{ marginTop: '30px' }}>3. Planificator Hibrid (Se sincronizează cu Managerul)</h2>
      <div style={{ background: '#e8f0fe', padding: '20px', borderRadius: '8px', border: '1px solid #c2d7fa' }}>
        <div style={{ marginBottom: '20px', padding: '15px', background: 'white', borderRadius: '8px', border: '1px solid #ccc' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 style={{ margin: 0 }}>Selectează Programul Tău</h3>
            <span style={{ fontWeight: 'bold', color: officeDaysCount === 3 ? '#1e8e3e' : '#d93025', backgroundColor: officeDaysCount === 3 ? '#e6f4ea' : '#fce8e6', padding: '6px 12px', borderRadius: '4px' }}>
              {officeDaysCount}/3 zile la birou
            </span>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {daysList.map(day => (
              <button
                key={day.key} onClick={() => toggleScheduleDay(day.key)}
                style={{ flex: 1, padding: '12px 10px', cursor: 'pointer', border: `2px solid ${schedule[day.key] ? '#1a73e8' : '#ddd'}`, backgroundColor: schedule[day.key] ? '#e8f0fe' : '#fff', color: schedule[day.key] ? '#1a73e8' : '#555', borderRadius: '6px', fontWeight: 'bold', transition: 'all 0.2s' }}
              >
                {day.label} <br/><span style={{ fontSize: '0.8em', fontWeight: 'normal' }}>{schedule[day.key] ? '🏢 Birou' : '🏠 Remote'}</span>
              </button>
            ))}
          </div>
        </div>
        <p><strong>🤝 Mentor alocat:</strong> {employeeData.buddy.name}</p>
      </div>

      <h2 style={{ marginTop: '30px' }}>4. Structura Echipei</h2>
      <div style={{ overflowX: 'auto', padding: '30px 20px', background: '#fafafa', borderRadius: '8px', border: '1px solid #eaeaea', display: 'flex', justifyContent: 'center' }}>
        <OrgChartNode member={employeeData.teamHierarchy} />
      </div>
    </div>
  );
}