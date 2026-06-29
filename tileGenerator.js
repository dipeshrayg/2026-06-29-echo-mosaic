/*
 * tileGenerator.js
 * Responsible for creating AI-driven tiles based on the current puzzle state and difficulty level.
 */

/**
 * Generates a new tile object based on the given difficulty level.
 * Tiles have a color and a pattern that adapts to the difficulty level.
 * 
 * @param {number} difficulty - The current difficulty level (1 to 5).
 * @returns {Object} - The generated tile with color and pattern properties.
 */
function generateTile(difficulty) {
    // Define a base set of colors and patterns
    const colors = ['#ff5722', '#4caf50', '#2196f3', '#ffeb3b', '#9c27b0', '#00bcd4', '#e91e63'];
    const patterns = ['solid', 'striped', 'dotted', 'gradient', 'checkered'];

    // Adjust tile properties based on difficulty
    const color = colors[Math.floor(Math.random() * colors.length)];
    const patternCount = Math.min(difficulty, patterns.length); // Increase pattern variety with difficulty
    const pattern = patterns[Math.floor(Math.random() * patternCount)];

    // Tile object
    const tile = {
        color,
        pattern,
    };

    return tile;
}

// Export the generateTile function for use in other scripts
// The index.html includes this file directly, so no further configuration is needed.