const puzzleContainer = document.getElementById('puzzle-container');
const shuffleBtn = document.getElementById('shuffle-btn');

const rows = 4;
const cols = 4;
const totalPieces = rows * cols;

let positions = []; // to store current positions of pieces

function createPuzzle() {
    puzzleContainer.innerHTML = '';
    positions = [];

    for (let i = 0; i < totalPieces; i++) {
        const piece = document.createElement('div');
        piece.classList.add('puzzle-piece');

        // Set background image with offset so pieces show correct part
        piece.style.backgroundImage = "url('image/puzzle.webp')";
        const row = Math.floor(i / cols);
        const col = i % cols;
        piece.style.backgroundPosition = `-${col * 100}px -${row * 100}px`;

        piece.setAttribute('data-index', i);
        piece.setAttribute('draggable', true);

        // Drag and Drop event handlers
        piece.addEventListener('dragstart', dragStart);
        piece.addEventListener('dragover', dragOver);
        piece.addEventListener('drop', drop);

        puzzleContainer.appendChild(piece);
        positions.push(i);
    }
}

let draggedIndex = null;

function dragStart(e) {
    draggedIndex = +e.target.getAttribute('data-index');
}

function dragOver(e) {
    e.preventDefault(); // Allow drop
}

function drop(e) {
    e.preventDefault();
    const targetIndex = +e.target.getAttribute('data-index');
    if (draggedIndex === null || targetIndex === null) return;

    // Swap the pieces visually and in data-index
    const draggedPiece = puzzleContainer.querySelector(`[data-index='${draggedIndex}']`);
    const targetPiece = puzzleContainer.querySelector(`[data-index='${targetIndex}']`);

    if (!draggedPiece || !targetPiece) return;

    // Swap positions in the DOM
    const draggedPos = Array.from(puzzleContainer.children).indexOf(draggedPiece);
    const targetPos = Array.from(puzzleContainer.children).indexOf(targetPiece);

    puzzleContainer.insertBefore(draggedPiece, puzzleContainer.children[targetPos]);
    puzzleContainer.insertBefore(targetPiece, puzzleContainer.children[draggedPos]);

    // Swap data-index attributes
    draggedPiece.setAttribute('data-index', targetIndex);
    targetPiece.setAttribute('data-index', draggedIndex);

    draggedIndex = null;
}

function shufflePuzzle() {
    // Shuffle the pieces randomly
    for (let i = positions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [positions[i], positions[j]] = [positions[j], positions[i]];
    }

    // Rearrange DOM elements according to shuffled positions
    const pieces = Array.from(puzzleContainer.children);
    pieces.sort((a, b) => {
        return positions.indexOf(+a.getAttribute('data-index')) - positions.indexOf(+b.getAttribute('data-index'));
    });

    puzzleContainer.innerHTML = '';
    pieces.forEach(piece => puzzleContainer.appendChild(piece));
}

shuffleBtn.addEventListener('click', shufflePuzzle);

createPuzzle();
