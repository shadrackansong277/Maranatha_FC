import { createContext, useContext, useState } from 'react';
import { players as seed, feedbackData as seedFB, matches as seedMatches } from '../data/mockData';

const Ctx = createContext(null);

export function AppProvider({ children }) {
  const [players, setPlayers]   = useState(seed);
  const [feedback, setFeedback] = useState(seedFB);
  const [matches, setMatches]   = useState(seedMatches);
  const [performances, setPerfs] = useState({});  // { matchId_playerId: {...stats} }
  const [activePlayer, setActivePlayer] = useState(null);

  function registerPlayer(data) {
    const p = {
      id:       players.length + 1,
      num:      parseInt(data.num) || players.length + 1,
      first:    data.firstName.trim(),
      last:     data.lastName.trim(),
      pos:      data.position,
      age:      data.dob ? Math.floor((Date.now() - new Date(data.dob)) / 31557600000) : 18,
      goals:    0, assists: 0, tackles: 0, passes: 0, rating: 0, apps: 0,
      status:   data.medStatus || 'Fit',
      squad:    data.squad || 'Senior',
      foot:     data.foot || 'Right',
      dob:      data.dob || '',
      phone:    data.phone || '',
      ephone:   data.ephone || '',
      ename:    data.ename || '',
      blood:    data.blood || '',
      nation:   data.nation || 'Ghanaian',
      addr:     data.addr || '',
      medNotes: data.medNotes || '',
    };
    setPlayers(prev => [...prev, p]);
    return p;
  }

  function addFeedback(playerId, entry) {
    setFeedback(prev => ({
      ...prev,
      [playerId]: [entry, ...(prev[playerId] || [])],
    }));
  }

  function updatePlayerStatus(playerId, status) {
    setPlayers(prev => prev.map(p => p.id === playerId ? { ...p, status } : p));
  }

  function savePerformance(matchId, playerId, stats) {
    const key = `${matchId}_${playerId}`;
    setPerfs(prev => ({ ...prev, [key]: stats }));
    // update player totals
    setPlayers(prev => prev.map(p => {
      if (p.id !== playerId) return p;
      const prev_key_data = performances[key] || { goals:0, assists:0, tackles:0, passes:0 };
      return {
        ...p,
        goals:   p.goals   + (stats.goals   - (prev_key_data.goals   || 0)),
        assists: p.assists  + (stats.assists  - (prev_key_data.assists  || 0)),
        tackles: p.tackles  + (stats.tackles  - (prev_key_data.tackles  || 0)),
        passes:  p.passes   + (stats.passes   - (prev_key_data.passes   || 0)),
        rating:  stats.rating > 0 ? +((p.rating + stats.rating) / 2).toFixed(1) : p.rating,
        apps:    p.apps + (prev_key_data.goals === undefined ? 1 : 0),
      };
    }));
  }

  function getPerformance(matchId, playerId) {
    return performances[`${matchId}_${playerId}`] || null;
  }

  return (
    <Ctx.Provider value={{
      players, registerPlayer, updatePlayerStatus,
      feedback, addFeedback,
      matches, upcoming: [],
      performances, savePerformance, getPerformance,
      activePlayer, setActivePlayer,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export const useApp = () => useContext(Ctx);
