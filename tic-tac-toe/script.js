class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.scores = {
            X: 0,
            O: 0,
            draws: 0
        };
        
        // Winning combinations
        this.winningCombinations = [
            [0, 1, 2], // Top row
            [3, 4, 5], // Middle row
            [6, 7, 8], // Bottom row
            [0, 3, 6], // Left column
            [1, 4, 7], // Middle column
            [2, 5, 8], // Right column
            [0, 4, 8], // Diagonal top-left to bottom-right
            [2, 4, 6]  // Diagonal top-right to bottom-left
        ];
        
        this.initializeElements();
        this.bindEvents();
        this.updateDisplay();
    }

    initializeElements() {
        this.cells = document.querySelectorAll('.cell');
        this.currentPlayerText = document.getElementById('current-player-text');
        this.gameMessage = document.getElementById('game-message');
        this.scoreX = document.getElementById('score-x');
        this.scoreO = document.getElementById('score-o');
        this.scoreDraws = document.getElementById('score-draws');
        this.resetBtn = document.getElementById('reset-btn');
        this.newGameBtn = document.getElementById('new-game-btn');
        this.resetScoresBtn = document.getElementById('reset-scores-btn');
        this.playerDisplay = document.querySelector('.current-player');
    }

    bindEvents() {
        // Cell click events
        this.cells.forEach((cell, index) => {
            cell.addEventListener('click', () => this.handleCellClick(index));
        });

        // Button events
        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.newGameBtn.addEventListener('click', () => this.newGame());
        this.resetScoresBtn.addEventListener('click', () => this.resetScores());

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            const key = e.key;
            if (key >= '1' && key <= '9') {
                const index = parseInt(key) - 1;
                this.handleCellClick(index);
            } else if (key === 'r' || key === 'R') {
                this.resetGame();
            } else if (key === 'n' || key === 'N') {
                this.newGame();
            }
        });
    }

    handleCellClick(index) {
        // Check if cell is already filled or game is not active
        if (this.board[index] !== '' || !this.gameActive) {
            return;
        }

        // Make the move
        this.makeMove(index);
        
        // Check for win or draw
        this.checkGameEnd();
        
        // Switch player if game is still active
        if (this.gameActive) {
            this.switchPlayer();
        }
        
        this.updateDisplay();
    }

    makeMove(index) {
        this.board[index] = this.currentPlayer;
        const cell = this.cells[index];
        cell.textContent = this.currentPlayer;
        cell.classList.add(this.currentPlayer.toLowerCase());
        
        // Add animation
        cell.style.transform = 'scale(0)';
        setTimeout(() => {
            cell.style.transform = 'scale(1)';
        }, 50);
    }

    checkGameEnd() {
        const winner = this.checkWinner();
        
        if (winner) {
            this.gameActive = false;
            this.scores[winner]++;
            this.highlightWinningCells(winner);
            this.showMessage(`🎉 Player ${winner} Wins! 🎉`, 'win');
        } else if (this.isDraw()) {
            this.gameActive = false;
            this.scores.draws++;
            this.showMessage('🤝 It\'s a Draw! 🤝', 'draw');
        }
    }

    checkWinner() {
        for (let combination of this.winningCombinations) {
            const [a, b, c] = combination;
            if (this.board[a] && 
                this.board[a] === this.board[b] && 
                this.board[a] === this.board[c]) {
                this.winningCombination = combination;
                return this.board[a];
            }
        }
        return null;
    }

    isDraw() {
        return this.board.every(cell => cell !== '');
    }

    highlightWinningCells(winner) {
        if (this.winningCombination) {
            this.winningCombination.forEach(index => {
                this.cells[index].classList.add('winning');
            });
        }
    }

    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    }

    showMessage(text, type) {
        this.gameMessage.textContent = text;
        this.gameMessage.className = `message ${type}`;
        
        // Auto-hide message after 3 seconds
        setTimeout(() => {
            if (this.gameMessage.classList.contains(type)) {
                this.gameMessage.textContent = '';
                this.gameMessage.className = 'message';
            }
        }, 3000);
    }

    updateDisplay() {
        // Update current player display
        this.currentPlayerText.textContent = this.gameActive 
            ? `Player ${this.currentPlayer}'s Turn` 
            : 'Game Over';
            
        // Update player display styling
        this.playerDisplay.className = 'current-player';
        if (this.gameActive) {
            this.playerDisplay.classList.add(
                this.currentPlayer === 'X' ? 'player-x-turn' : 'player-o-turn'
            );
        }
        
        // Update scores
        this.scoreX.textContent = this.scores.X;
        this.scoreO.textContent = this.scores.O;
        this.scoreDraws.textContent = this.scores.draws;
        
        // Update cell states
        this.cells.forEach(cell => {
            if (!this.gameActive) {
                cell.classList.add('disabled');
            } else {
                cell.classList.remove('disabled');
            }
        });
    }

    resetGame() {
        // Reset board state
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.winningCombination = null;
        
        // Reset cells
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.className = 'cell';
            cell.style.transform = '';
        });
        
        // Clear message
        this.gameMessage.textContent = '';
        this.gameMessage.className = 'message';
        
        this.updateDisplay();
    }

    newGame() {
        this.resetGame();
        // Could add additional new game logic here if needed
    }

    resetScores() {
        this.scores = {
            X: 0,
            O: 0,
            draws: 0
        };
        this.updateDisplay();
        this.showMessage('📊 Scores Reset! 📊', 'draw');
    }

    // AI move (for future enhancement)
    makeAIMove() {
        if (!this.gameActive) return;
        
        const emptyCells = this.board
            .map((cell, index) => cell === '' ? index : null)
            .filter(val => val !== null);
            
        if (emptyCells.length > 0) {
            const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            this.handleCellClick(randomIndex);
        }
    }

    // Get game statistics
    getStats() {
        const totalGames = this.scores.X + this.scores.O + this.scores.draws;
        return {
            totalGames,
            xWinRate: totalGames > 0 ? ((this.scores.X / totalGames) * 100).toFixed(1) : 0,
            oWinRate: totalGames > 0 ? ((this.scores.O / totalGames) * 100).toFixed(1) : 0,
            drawRate: totalGames > 0 ? ((this.scores.draws / totalGames) * 100).toFixed(1) : 0
        };
    }
}

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const game = new TicTacToe();
    
    // Make game accessible globally for debugging
    window.ticTacToe = game;
    
    // Add keyboard hints
    console.log('🎮 Keyboard Controls:');
    console.log('• Press 1-9 to select cells');
    console.log('• Press R to reset game');
    console.log('• Press N for new game');
    
    // Add welcome message
    setTimeout(() => {
        if (game.gameMessage.textContent === '') {
            game.showMessage('🎯 Game Ready! Player X starts first! 🎯', 'draw');
        }
    }, 1000);
});

// Add some utility functions
const TicTacToeUtils = {
    // Export game state
    exportGame: () => {
        return {
            board: window.ticTacToe.board,
            currentPlayer: window.ticTacToe.currentPlayer,
            scores: window.ticTacToe.scores,
            gameActive: window.ticTacToe.gameActive
        };
    },
    
    // Import game state
    importGame: (gameState) => {
        if (window.ticTacToe && gameState) {
            window.ticTacToe.board = gameState.board || Array(9).fill('');
            window.ticTacToe.currentPlayer = gameState.currentPlayer || 'X';
            window.ticTacToe.scores = gameState.scores || { X: 0, O: 0, draws: 0 };
            window.ticTacToe.gameActive = gameState.gameActive !== undefined ? gameState.gameActive : true;
            window.ticTacToe.updateDisplay();
        }
    },
    
    // Get game statistics
    getStats: () => {
        return window.ticTacToe ? window.ticTacToe.getStats() : null;
    }
};
