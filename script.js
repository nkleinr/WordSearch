// This is grid for the word search
const gridData = [
  "P I S T O N S L X P",
  "Q W E R T Y U I O P",
  "A S D F G H J K L Z",
  "L I O N S V B N M Q",
  "A X C V H O O P E T",
  "P A N T H E R S M I",
  "E R E D W I N G S G",
  "C R U I S E O P Q E",
  "D E T R O I T C I R",
  "Y H J K L Z X C V S"
];

const words = {
  PISTONS: ["0,0","0,1","0,2","0,3","0,4","0,5","0,6"],
  LIONS: ["3,0","3,1","3,2","3,3","3,4"],
  TIGERS: ["4,9","5,9","6,9","7,9","8,9","9,9"],
  PANTHERS: ["5,0","5,1","5,2","5,3","5,4","5,5","5,6","5,7"],
  REDWINGS: ["6,1","6,2","6,3","6,4","6,5","6,6","6,7","6,8"],
  CRUISE: ["7,0","7,1","7,2","7,3","7,4","7,5"]
};

const validWords = Object.keys(words);
let selected = [];
let foundWords = [];

const grid = document.getElementById("grid");
gridData.forEach((row, rIdx) => {
  row.split(" ").forEach((letter, cIdx) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.textContent = letter;
    cell.dataset.row = rIdx;
    cell.dataset.col = cIdx;
    cell.addEventListener("click", selectCell);
    grid.appendChild(cell);
  });
});

// Clicks letters
function selectCell(e) {
  const cell = e.target;
  const id = `${cell.dataset.row},${cell.dataset.col}`;
  if (cell.classList.contains("correct")) return; // already found

  if (cell.classList.contains("selected")) {
    cell.classList.remove("selected");
    selected = selected.filter(pos => pos !== id);
  } else {
    cell.classList.add("selected");
    selected.push(id);
  }

  checkForWord();
}

// Do selected letters make a word
function checkForWord() {
  for (let word of validWords) {
    const positions = words[word];
    const allSelected = positions.every(pos => selected.includes(pos));
    if (allSelected && !foundWords.includes(word)) {
      markWordFound(word);
    }
  }
}

// Word is found
function markWordFound(word) {
  const positions = words[word];
  positions.forEach(pos => {
    const [r, c] = pos.split(",");
    const cell = document.querySelector(`[data-row='${r}'][data-col='${c}']`);
    cell.classList.add("correct");
    cell.classList.remove("selected");
  });
  document.getElementById(word.toLowerCase()).classList.add("found");
  foundWords.push(word);
  selected = [];
  document.getElementById("message").textContent = `Good Job! You found: ${word}`;
  
  if (foundWords.length === validWords.length) {
    document.getElementById("message").textContent = "You found all Detroit teams! You are a true fan.";
  }
}

// Resets game
function resetGame() {
  selected = [];
  foundWords = [];
  document.querySelectorAll(".cell").forEach(c => 
    c.classList.remove("selected", "correct")
  );
  document.querySelectorAll("#word-list span").forEach(s => 
    s.classList.remove("found")
  );
  document.getElementById("message").textContent = "";
}


document.getElementById("reset-btn").addEventListener("click", resetGame);
