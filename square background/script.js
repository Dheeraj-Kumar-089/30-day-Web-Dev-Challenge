const container = document.getElementById('grid-container');

function createGrid() {
    // Clear any existing tiles (helpful if the user resizes the window)
    container.innerHTML = "";

    // Square size matches our CSS (25px)
    const tileSize = 25; 
    
    // Calculate total columns and rows needed to fill the screen
    const columns = Math.ceil(window.innerWidth / tileSize)+1;
    const rows = Math.ceil(window.innerHeight / tileSize)+1;
    const totalTiles = columns * rows;

    // Generate and append the tiles
    for (let i = 0; i < totalTiles; i++) {
        const tile = document.createElement('div');
        tile.classList.add('grid-tile');
        container.appendChild(tile);
    }
}

// Initialize the grid on page load
createGrid();

// Recalculate grid size if the user resizes their browser window
window.addEventListener('resize', createGrid);