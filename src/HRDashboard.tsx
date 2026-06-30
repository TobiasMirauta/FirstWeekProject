import { useState } from 'react';
import { hrDashboardData, hrQuestionsData, NewHire, HrQuestion } from './mockData';

export default function HRDashboard() {
  const [newHires, setNewHires] = useState<NewHire[]>(hrDashboardData);
  const [questions, setQuestions] = useState<HrQuestion[]>(hrQuestionsData);

  // Funcție simulată pentru asignarea unui Buddy
  const handleAssignBuddy = (hireId: string) => {
    const buddyName = prompt("Introdu numele Buddy-ului pentru acest angajat:");
    if (buddyName) {
      setNewHires(newHires.map(hire =>
        hire.id === hireId ? { ...hire, buddyName } : hire
      ));
    }
  };

  // Funcție pentru a marca o întrebare ca rezolvată
  const handleMarkAsAnswered = (questionId: string) => {
    setQuestions(questions.map(q =>
      q.id === questionId ? { ...q, isAnswered: true } : q
    ));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Dashboard HR - Gestiune Onboarding</h1>
      <p style={{ color: '#666' }}>Aici monitorizezi progresul noilor angajați, semnezi acte și asignezi mentori.</p>

      <hr style={{ margin: '20px 0' }} />

      {/* SECȚIUNEA 1: Gestiune Angajați Noi */}
      <h2>Status Angajați Noi</h2>
      <div style={{ display: 'grid', gap: '20px', marginBottom: '40px' }}>
        {newHires.map(hire => (
          <div key={hire.id} style={{
            border: '1px solid #ccc', borderRadius: '8px', padding: '20px',
            background: '#fafafa', boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>{hire.name} - <span style={{ fontSize: '0.8em', color: '#555' }}>{hire.role}</span></h3>
              <div style={{ width: '200px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9em', marginBottom: '5px' }}>
                  <span>Progres Săptămâna 1:</span>
                  <strong>{hire.progress}%</strong>
                </div>
                <progress value={hire.progress} max="100" style={{ width: '100%' }}></progress>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '40px', marginTop: '20px' }}>
              <div style={{ flex: 1 }}>
                <h4>Asociere Onboarding Buddy</h4>
                <div style={{ padding: '15px', background: 'white', border: '1px solid #eee', borderRadius: '4px' }}>
                  {hire.buddyName ? (
                    <p style={{ margin: 0 }}>Buddy alocat: <strong>{hire.buddyName}</strong></p>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ color: '#d93025', fontWeight: 'bold' }}>⚠️ Nealocat</span>
                      <button
                        onClick={() => handleAssignBuddy(hire.id)}
                        style={{ padding: '6px 12px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Asignează Buddy
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <h4>Status Documente Legale</h4>
                <div style={{ padding: '15px', background: 'white', border: '1px solid #eee', borderRadius: '4px' }}>
                  <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
                    {hire.documents.map(doc => (
                      <li key={doc.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                        <span>{doc.name}</span>
                        {doc.isSigned ? (
                          <span style={{ color: '#1e8e3e', fontWeight: 'bold' }}>✓ Semnat</span>
                        ) : (
                          <span style={{ color: '#d93025', fontWeight: 'bold' }}>⏳ În așteptare</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* SECȚIUNEA 2: Inbox Întrebări de la Angajați */}
      <h2>Inbox Întrebări ("Ask HR")</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {questions.map(q => (
          <div key={q.id} style={{
            padding: '15px',
            border: '1px solid',
            borderColor: q.isAnswered ? '#ceead6' : '#fad2cf',
            backgroundColor: q.isAnswered ? '#f6fef8' : '#fce8e6',
            borderRadius: '8px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <div style={{ fontSize: '0.9em', color: '#666', marginBottom: '5px' }}>
                De la: <strong>{q.employeeName}</strong> • {q.date}
              </div>
              <div style={{ fontSize: '1.1em', fontWeight: q.isAnswered ? 'normal' : 'bold' }}>
                "{q.question}"
              </div>
            </div>

            <div>
              {q.isAnswered ? (
                <span style={{ color: '#1e8e3e', fontWeight: 'bold', padding: '8px 16px' }}>✓ Răspuns</span>
              ) : (
                <button
                  onClick={() => handleMarkAsAnswered(q.id)}
                  style={{ padding: '8px 16px', background: '#d93025', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Marchează ca rezolvat
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}