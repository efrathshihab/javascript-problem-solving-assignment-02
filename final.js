// Problem - 01 (MatchWinner)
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

// Problem - 02 (ElevatorSafe)

function isElevatorSafe(weights){
    if (!Array.isArray(weights)){
        return "Invalid";
    }
    let totalWeight = 0;

    for (let i=0;i<weights.length;i++){
        totalWeight = totalWeight+weights[i];
    }
    if (totalWeight<=400){
        return true;
    }
    else {
        return false;
    }
}

// Problem - 03 (calculateAiCost)

function calculateAiCost(tokensUsed){
    if (typeof tokensUsed !== "number" || tokensUsed <0) {
        return "Invalid";
    }
    if (tokensUsed <=500){
        return 0;
    }
    let extraTokens=tokensUsed - 500;
    let tokenBlocks=Math.floor(extraTokens/100);
    let totalCost=tokenBlocks*5;
    return totalCost;
}

// Problem - 04 (RatedRestaurant)

function topRatedRestaurant(restaurants){
    if (!Array.isArray(restaurants)|| restaurants.length ===0){
        return "Invalid";
    }
    let topRestaurant = restaurants[0];
    for (let i=1;i<restaurants.length;i++){
        if (restaurants[i].rating> topRestaurant.rating){
            topRestaurant=restaurants[i];
        }
    }
    return topRestaurant.name.toUpperCase();
}

// Problem - 05 (ResponseTime Bug)

function averageResponseTime(times) {
    if (!Array.isArray(times)) {
        return "Invalid";
    }
    if (times.length === 0) {
        return "Invalid";
    }
    let total = 0;
    for (let i = 0; i < times.length; i++) {
        if (
            typeof times[i] !== "number" ||
            Number.isNaN(times[i])
        ) {
            return "Invalid";
        }

        total = total + times[i];
    }
    return total / times.length;
}