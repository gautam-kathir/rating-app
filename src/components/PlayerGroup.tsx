import { useEffect, useState } from 'react';
import { getPlayers } from '../services/playerService';
import { Player } from '../types/Player';

export default function PlayerGroup() {
  const [players, setPlayers] = useState<Player[]>([]);
  useEffect(() => {
    getPlayers().then(response => setPlayers(response));
  }, []);
  return <ul>{players.map(player => <li key={player.id}>{player.playerName} - {player.rating}</li>)}</ul>;
}
