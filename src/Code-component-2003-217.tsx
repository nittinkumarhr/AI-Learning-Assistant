// Test file to debug parent dashboard routing
import { useState } from 'react';

interface User {
  name: string;
  role: 'student' | 'teacher' | 'parent';
}

export function DebugTest() {
  const [user, setUser] = useState<User | null>(null);

  const testUsers: User[] = [
    { name: 'Test Student', role: 'student' },
    { name: 'Test Teacher', role: 'teacher' },
    { name: 'Test Parent', role: 'parent' }
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Role Routing Test</h1>
      
      <div className="space-y-4 mb-8">
        {testUsers.map((testUser) => (
          <button
            key={testUser.role}
            onClick={() => setUser(testUser)}
            className="block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Login as {testUser.name} ({testUser.role})
          </button>
        ))}
        
        <button
          onClick={() => setUser(null)}
          className="block px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Logout
        </button>
      </div>

      {user && (
        <div className="border p-4 rounded">
          <h2 className="text-xl mb-2">Current User</h2>
          <p>Name: {user.name}</p>
          <p>Role: {user.role}</p>
          
          <div className="mt-4">
            <h3 className="text-lg">Dashboard would show:</h3>
            {user.role === 'student' ? (
              <div className="bg-blue-100 p-4 rounded">Student Dashboard</div>
            ) : user.role === 'teacher' ? (
              <div className="bg-green-100 p-4 rounded">Teacher Dashboard</div>
            ) : user.role === 'parent' ? (
              <div className="bg-purple-100 p-4 rounded">Parent Dashboard</div>
            ) : (
              <div className="bg-red-100 p-4 rounded">Unknown Role: {user.role}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}