import { useState } from 'react';
import { managerDashboardData, BuddyAssignedHire, HybridSchedule } from './mockData';

interface Props {
  empSchedule: HybridSchedule;
  mgrSchedule: HybridSchedule;
  setMgrSchedule: React.Dispatch<React.SetStateAction<HybridSchedule>>;
}

export default function ManagerDashboard({ empSchedule, mgrSchedule, setMgrSchedule }: Props) {
  const [hires, setHires] = useState<BuddyAssignedHire[]>(managerDashboardData.assignedHires);

  const toggleTask = (hireId: string, taskId: number) => {
    setHires(hires.map(hire => {
      if (hire.id === hireId) {
        return { ...hire, technicalTasks: hire.technicalTasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t) };
      }
      return hire;
    }));
  };

  const toggleManagerDay = (day: keyof HybridSchedule) => {
    setMgrSchedule(prev => ({ ...prev, [day]: !prev[day] }));
  };

  const days = [
    { key: 'mondayOffice', label: 'Luni' },
    { key: 'tuesdayOffice', label: 'Marți' },
    { key: 'wednesdayOffice', label: 'Miercuri' },
    { key: 'thursdayOffice', label: 'Joi' },
    { key: 'fridayOffice', label: 'Vineri' }
  ] as const;

  const overlappingDays = days.filter(d => empSchedule[d.key] && mgrSchedule[d.key]);

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '900px', margin: '0 auto', background: 'white', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <h1>Dashboard Mentor / Manager</h1>
      <p style={{ color: '#666' }}>Salut, <strong>{managerDashboardData.buddyName}</strong>! Aici gestionezi integrarea noilor colegi.</p>

      <hr style={{ margin: '20px 0' }} />

      {hires.map(hire => (
        <div key={hire.id} style={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '20px', background: '#ffffff', marginBottom: '20px' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
            <div>
              <h2 style={{ margin: '0 0 5px 0' }}>{hire.name}</h2>
              <span style={{ color: '#555', backgroundColor: '#f0f0f0', padding: '4px 8px', borderRadius: '4px', fontSize: '0.9em' }}>{hire.role}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '30px', marginTop: '20px' }}>

            {/* Sincronizare Program */}
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: '25px' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1em', margin: '0 0 10px 0' }}>🗓️ Sincronizare Program Hibrid</h3>
                <p style={{ fontSize: '0.85em', color: '#666', marginBottom: '15px' }}>Ajustează-ți zilele de birou (🏢) pentru a planifica sesiuni de shadowing cu noul coleg.</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', background: '#f8f9fa', padding: '15px', borderRadius: '8px', border: '1px solid #eee' }}>

                  {/* Randul Angajatului */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '90px', fontWeight: 'bold', fontSize: '0.9em' }}>{hire.name}:</span>
                    {days.map(day => (
                      <div key={`emp-${day.key}`} style={{ flex: 1, textAlign: 'center', padding: '8px 4px', background: empSchedule[day.key] ? '#e8f0fe' : '#f1f3f4', border: '1px solid #d2e3fc', borderRadius: '4px', fontSize: '0.85em', color: empSchedule[day.key] ? '#1a73e8' : '#888' }}>
                        {day.label}<br/><span style={{ fontSize: '1.2em' }}>{empSchedule[day.key] ? '🏢' : '🏠'}</span>
                      </div>
                    ))}
                  </div>

                  {/* Randul Managerului  */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ width: '90px', fontWeight: 'bold', fontSize: '0.9em' }}>Tu (Alex):</span>
                    {days.map(day => (
                      <button
                        key={`mgr-${day.key}`}
                        onClick={() => toggleManagerDay(day.key)}
                        style={{ flex: 1, textAlign: 'center', padding: '8px 4px', cursor: 'pointer', background: mgrSchedule[day.key] ? '#e8f0fe' : '#fff', border: `1px solid ${mgrSchedule[day.key] ? '#1a73e8' : '#ccc'}`, borderRadius: '4px', fontSize: '0.85em', color: mgrSchedule[day.key] ? '#1a73e8' : '#555' }}
                      >
                         {day.label}<br/><span style={{ fontSize: '1.2em' }}>{mgrSchedule[day.key] ? '🏢' : '🏠'}</span>
                      </button>
                    ))}
                  </div>

                  {/* Indicator de Suprapunere */}
                  <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px dashed #ccc', fontSize: '0.9em' }}>
                    <strong>Zile de suprapunere la birou: </strong>
                    {overlappingDays.length > 0 ? (
                      <span style={{ color: '#1e8e3e', fontWeight: 'bold' }}>
                        {overlappingDays.map(d => d.label).join(', ')} ✅
                      </span>
                    ) : (
                      <span style={{ color: '#d93025', fontWeight: 'bold' }}>Niciuna ⚠️</span>
                    )}
                  </div>

                </div>
              </div>
            </div>

            {/*  Checklist Tehnic */}
            <div style={{ flex: 1, background: '#f8f9fa', padding: '15px', borderRadius: '8px', border: '1px solid #eee' }}>
              <h3 style={{ margin: '0 0 15px 0', fontSize: '1.1em' }}>🛠️ Checklist Tehnic</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {hire.technicalTasks.map(task => (
                  <label key={task.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={task.completed} onChange={() => toggleTask(hire.id, task.id)} style={{ marginTop: '3px' }}/>
                    <span style={{ textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? '#888' : '#333', fontSize: '0.95em' }}>{task.title}</span>
                  </label>
                ))}
              </div>
            </div>

          </div>
        </div>
      ))}
    </div>
  );
}