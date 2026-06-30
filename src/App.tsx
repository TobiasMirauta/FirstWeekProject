import { useState } from 'react';
import NewEmployeeDashboard from './NewEmployeeDashboard';
import HRDashboard from './HRDashboard';
import ManagerDashboard from './ManagerDashboard';
import { employeeData, HybridSchedule } from './mockData';

function App() {
  // Starea pentru navigare între ecrane
  const [currentView, setCurrentView] = useState<'employee' | 'hr' | 'manager'>('employee');

  // Starea Globală pentru programul hibrid (folosind structura atomică)
  const [empSchedule, setEmpSchedule] = useState<HybridSchedule>(employeeData.hybridSchedule);

  // Programul inițial al managerului (îl setăm diferit ca să vedem cum se sincronizează)
  const [mgrSchedule, setMgrSchedule] = useState<HybridSchedule>({
    mondayOffice: true,
    tuesdayOffice: false,
    wednesdayOffice: true,
    thursdayOffice: true,
    fridayOffice: false
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f2f5' }}>

      {/* Bara de Navigare pentru Demo */}
      <nav style={{ background: '#333', padding: '15px 20px', display: 'flex', gap: '15px', justifyContent: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <button
          onClick={() => setCurrentView('employee')}
          style={{ padding: '8px 16px', cursor: 'pointer', background: currentView === 'employee' ? '#1a73e8' : '#555', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}
        >
          👨‍💻 Vizualizare Angajat Nou
        </button>
        <button
          onClick={() => setCurrentView('manager')}
          style={{ padding: '8px 16px', cursor: 'pointer', background: currentView === 'manager' ? '#1a73e8' : '#555', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}
        >
          🦸‍♂️ Vizualizare Manager/Buddy
        </button>
        <button
          onClick={() => setCurrentView('hr')}
          style={{ padding: '8px 16px', cursor: 'pointer', background: currentView === 'hr' ? '#1a73e8' : '#555', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}
        >
          📋 Vizualizare HR
        </button>
      </nav>

      {/* Randarea dinamică a ecranelor pe baza meniului */}
      <div style={{ padding: '20px' }}>
        {currentView === 'employee' && (
          <NewEmployeeDashboard schedule={empSchedule} setSchedule={setEmpSchedule} />
        )}

        {currentView === 'manager' && (
          <ManagerDashboard empSchedule={empSchedule} mgrSchedule={mgrSchedule} setMgrSchedule={setMgrSchedule} />
        )}

        {currentView === 'hr' && (
          <HRDashboard />
        )}
      </div>

    </div>
  );
}

export default App;