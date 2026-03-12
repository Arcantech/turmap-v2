import React, { useState } from 'react';
import './App.css';

function App() {
  const [teams, setTeams] = useState([
    { name: 'Команда 1', position: [0, 0], score: 0 },
    { name: 'Команда 2', position: [5, 5], score: 0 },
  ]);

  const moveTeam = (teamIndex, direction) => {
    const newTeams = [...teams];
    if (direction === 'up') {
      newTeams[teamIndex].position[1] -= 1;
    } else if (direction === 'down') {
      newTeams[teamIndex].position[1] += 1;
    } else if (direction === 'left') {
      newTeams[teamIndex].position[0] -= 1;
    } else if (direction === 'right') {
      newTeams[teamIndex].position[0] += 1;
    }
    setTeams(newTeams);
  };

  return (
    <div className="App bg-gray-800 text-white min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl mb-8">Турнир на карте</h1>
      <div className="space-y-6">
        {teams.map((team, index) => (
          <div
            key={index}
            className="bg-gray-700 p-6 rounded-lg shadow-md w-80 text-center"
          >
            <h2 className="text-xl font-semibold mb-2">{team.name}</h2>
            <p className="mb-2">Позиция: {team.position.join(', ')}</p>
            <p className="mb-4">Очки: {team.score}</p>
            <div className="space-x-2">
              <button
                className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600"
                onClick={() => moveTeam(index, 'up')}
              >
                Вверх
              </button>
              <button
                className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600"
                onClick={() => moveTeam(index, 'down')}
              >
                Вниз
              </button>
              <button
                className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600"
                onClick={() => moveTeam(index, 'left')}
              >
                Влево
              </button>
              <button
                className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600"
                onClick={() => moveTeam(index, 'right')}
              >
                Вправо
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;