import { Championship, StandingEntry } from '../types';

export const calculateStandings = (championship: Championship): StandingEntry[] => {
  const standingsMap = new Map<string, StandingEntry>();

  // Initialize stats for each team
  championship.teams.forEach(team => {
    standingsMap.set(team.id, {
      position: 0,
      teamId: team.id,
      teamName: team.name,
      logoUrl: team.logoUrl,
      played: 0,
      wins: 0,
      draws: 0,
      losses: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      goalDifference: 0,
      points: 0,
      form: []
    });
  });

  // Process matches
  championship.matches.forEach(match => {
    if (match.status !== 'FINISHED' || match.homeScore === undefined || match.awayScore === undefined) {
      return;
    }

    const home = standingsMap.get(match.homeTeamId);
    const away = standingsMap.get(match.awayTeamId);

    if (home && away) {
      home.played += 1;
      away.played += 1;
      home.goalsFor += match.homeScore;
      home.goalsAgainst += match.awayScore;
      away.goalsFor += match.awayScore;
      away.goalsAgainst += match.homeScore;

      if (match.homeScore > match.awayScore) {
        home.wins += 1;
        home.points += 3;
        home.form.unshift('W');
        away.losses += 1;
        away.form.unshift('L');
      } else if (match.homeScore < match.awayScore) {
        away.wins += 1;
        away.points += 3;
        away.form.unshift('W');
        home.losses += 1;
        home.form.unshift('L');
      } else {
        home.draws += 1;
        home.points += 1;
        home.form.unshift('D');
        away.draws += 1;
        away.points += 1;
        away.form.unshift('D');
      }

      // Keep only last 5
      if (home.form.length > 5) home.form.pop();
      if (away.form.length > 5) away.form.pop();
    }
  });

  // Convert map to array, calculate Goal Difference, sort
  const standingsArray = Array.from(standingsMap.values()).map(s => {
    s.goalDifference = s.goalsFor - s.goalsAgainst;
    return s;
  });

  standingsArray.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points; // Points
    if (b.wins !== a.wins) return b.wins - a.wins; // Wins
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference; // GD
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor; // GF
    return a.teamName.localeCompare(b.teamName); // Alphabetical
  });

  // Assign positions
  return standingsArray.map((s, idx) => {
    s.position = idx + 1;
    return s;
  });
};
