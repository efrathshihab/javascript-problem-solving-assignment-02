function matchWinner(teamAGoals, teamBGoals) {
    if (
        typeof teamAGoals !== "number" || typeof teamBGoals !== "number" 
        || Number.isNaN(teamAGoals) ||
        Number.isNaN(teamBGoals)
    ) {
        return "Invalid";
    }
    else if (teamAGoals > teamBGoals) {
        return "Team A Won";
    }
    else if (teamBGoals > teamAGoals) {
        return "Team B Won";
    }
    else {
        return "Draw";
    }
}