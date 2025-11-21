import React, { useState, useEffect } from 'react';

export const PuzzleApp: React.FC = () => {
  const [tiles, setTiles] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);

  // Initialize simplified puzzle (just swap last two for demo to be solvable easily or shuffle)
  useEffect(() => {
    shuffleBoard();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shuffleBoard = () => {
    // Create solved state
    let arr = Array.from({ length: 15 }, (_, i) => i + 1);
    arr.push(0); // 0 is empty
    
    // Simple shuffle
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setTiles(arr);
    setSolved(false);
  };

  const moveTile = (index: number) => {
    const emptyIndex = tiles.indexOf(0);
    const row = Math.floor(index / 4);
    const col = index % 4;
    const emptyRow = Math.floor(emptyIndex / 4);
    const emptyCol = emptyIndex % 4;

    const isAdjacent = 
      (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
      (Math.abs(col - emptyCol) === 1 && row === emptyRow);

    if (isAdjacent) {
      const newTiles = [...tiles];
      [newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]];
      setTiles(newTiles);
      checkWin(newTiles);
    }
  };

  const checkWin = (currentTiles: number[]) => {
    const win = currentTiles.every((val, idx) => {
      if (idx === 15) return val === 0;
      return val === idx + 1;
    });
    setSolved(win);
  };

  return (
    <div className="flex flex-col items-center bg-blue-900 p-4 h-full border-2 border-white/20">
      <div className="grid grid-cols-4 gap-1 bg-black p-1 shadow-inner mb-4">
        {tiles.map((tile, idx) => (
          <div
            key={idx}
            onClick={() => moveTile(idx)}
            className={`
              w-10 h-10 flex items-center justify-center font-bold cursor-pointer text-xl
              ${tile === 0 ? 'bg-black' : 'bg-tui-bg border-b-4 border-r-4 border-black text-black hover:bg-white active:border-0 active:translate-x-1 active:translate-y-1'}
            `}
          >
            {tile !== 0 ? tile : ''}
          </div>
        ))}
      </div>
      
      <div className="text-tui-yellow font-mono text-center">
        {solved ? "PUZZLE SOLVED!" : "Arrange 1-15"}
      </div>
      
      <button 
        onClick={shuffleBoard}
        className="mt-4 text-xs uppercase text-white hover:text-tui-yellow underline"
      >
        [ Reset Game ]
      </button>
    </div>
  );
};