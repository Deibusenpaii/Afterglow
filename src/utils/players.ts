import { PlayersProps } from "@/types";

// Add licensed or public-domain providers only.
export const getMoviePlayers = (_id: string | number, _startAt?: number): PlayersProps[] => [];

export const getTvShowPlayers = (
  _id: string | number,
  _season: number,
  _episode: number,
  _startAt?: number,
): PlayersProps[] => [];
