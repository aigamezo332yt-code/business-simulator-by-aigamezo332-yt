import React from 'react';
import { useGame } from '../context/GameContext';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { UserPlus, UserMinus, Briefcase } from 'lucide-react';
import { Employee } from '../types';

const JOB_TYPES = [
  { type: 'worker', salary: 50, skill: 1, label: 'General Worker' },
  { type: 'manager', salary: 150, skill: 2.5, label: 'Manager' },
  { type: 'marketer', salary: 100, skill: 1.5, label: 'Marketer' },
];

export const EmployeesPanel: React.FC = () => {
  const { state, dispatch, showNotification } = useGame();

  if (state.ownedBusinessIds.length === 0) {
     return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
        <div className="bg-gray-100 p-4 rounded-full mb-4">
           <Briefcase size={48} className="text-gray-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-700">No Business Yet</h2>
        <p className="text-gray-500 mt-2">Start a business to hire a team.</p>
      </div>
    );
  }

  const handleHire = (job: any) => {
    // Recruitment cost is equal to 1 day salary
    const recruitmentCost = job.salary;
    
    if (state.cash < recruitmentCost) {
      showNotification(`Not enough money! Need $${recruitmentCost}`, "error");
      return;
    }

    const newEmployee: Employee = {
      id: Math.random().toString(36).substr(2, 9),
      name: `Emp #${state.employees.length + 1}`,
      salary: job.salary,
      skill: job.skill,
      morale: 1.0,
      type: job.type as any
    };
    dispatch({ type: 'HIRE_EMPLOYEE', payload: newEmployee });
    showNotification("Employee Hired!");
  };

  const handleFire = (id: string) => {
    dispatch({ type: 'FIRE_EMPLOYEE', payload: id });
    showNotification("Employee Fired", "error");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Workforce</h2>
        <div className="text-right">
          <p className="text-xs text-gray-500">Daily Salaries</p>
          <p className="font-bold text-red-500">-${state.employees.reduce((acc, e) => acc + e.salary, 0).toLocaleString()}</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Recruitment</h3>
        <p className="text-xs text-gray-400 mb-2">Hiring Fee = 1 Day Salary</p>
        <div className="grid grid-cols-1 gap-3">
          {JOB_TYPES.map((job) => {
            const hiringCost = job.salary;
            const canAfford = state.cash >= hiringCost;
            return (
              <Card key={job.type} className="flex justify-between items-center py-3">
                <div>
                  <h4 className="font-bold text-gray-800">{job.label}</h4>
                  <p className="text-xs text-gray-500">Salary: ${job.salary}/day • Skill: {job.skill}x</p>
                  {!canAfford && <span className="text-[10px] text-red-500 font-bold">Cost: ${hiringCost} (Low Funds)</span>}
                </div>
                <Button 
                  size="sm" 
                  onClick={() => handleHire(job)} 
                  variant="success"
                  className={!canAfford ? 'opacity-50 grayscale' : ''}
                >
                  <UserPlus size={16} className="mr-1" /> Hire
                </Button>
              </Card>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Current Staff ({state.employees.length})</h3>
        {state.employees.length === 0 ? (
          <p className="text-gray-400 text-sm italic">No employees hired yet.</p>
        ) : (
          <div className="space-y-2">
            {state.employees.map((emp) => (
              <div key={emp.id} className="bg-white p-3 rounded-lg border border-gray-200 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold">
                    {emp.type[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{emp.name}</p>
                    <p className="text-[10px] text-gray-500 uppercase">{emp.type}</p>
                  </div>
                </div>
                <Button size="sm" variant="danger" onClick={() => handleFire(emp.id)} className="px-2 py-1">
                  <UserMinus size={14} />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};