// difficultySystem.js
// Handles adaptive difficulty adjustment for Echo Mosaic

/**
 * Calculates the new difficulty level based on the current state of the puzzle.
 * @param {Object} state - The current game state object.
 * @returns {number} - The adjusted difficulty level.
 */
function adjustDifficulty(state) {
    const filledTiles = state.grid.flat().filter(tile => tile !== null).length;
    const totalTiles = state.gridSize * state.gridSize;
    const fillPercentage = (filledTiles / totalTiles) * 100;

    // Difficulty adjustment logic
    if (fillPercentage < 20) {
        return 1; // Easy difficulty when less than 20% filled
    } else if (fillPercentage < 40) {
        return 2; // Slightly harder
    } else if (fillPercentage < 60) {
        return 3; // Medium difficulty
    } else if (fillPercentage < 80) {
        return 4; // Hard difficulty
    } else {
        return 5; // Maximum difficulty when grid is almost full
    }
}

/**
 * Updates the difficulty based on player progress and sets it in the game state.
 * @param {Object} state - The current game state object.
 */
function updateGameDifficulty(state) {
    const newDifficulty = adjustDifficulty(state);

    // Only update if the new difficulty level is different
    if (state.difficulty !== newDifficulty) {
        state.difficulty = newDifficulty;
        const difficultySlider = document.getElementById('difficulty');
        const difficultyValue = document.getElementById('difficulty-value');

        // Update the UI to reflect the new difficulty
        difficultySlider.value = newDifficulty;
        difficultyValue.textContent = newDifficulty;

        console.log(`Difficulty adjusted to level: ${newDifficulty}`);
    }
}

// Export the key function for integration with the main game logic
// Note: The index.html already includes this script, so it's globally available