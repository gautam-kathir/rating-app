import apiClient from './apiClient';
import { Player } from '../types/Player';

export const getPlayers = async (): Promise<Player[]> => {
  const { data } = await apiClient.get<Player[]>('/v1/players');
  return data;
};
