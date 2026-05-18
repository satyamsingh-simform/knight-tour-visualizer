import { renderKnight } from "../ui/renderKnight";
import { isValid } from "../utils/validRowCol";
import { board, knightPosition, moves } from "./gameState";

function getPathLength(row:number,col:number){
  let count=0;

  for(const [r,c] of moves){
    const nextRow=row+r;
    const nextCol=col+c;
    if(isValid(nextRow,nextCol)){
      count++;
    }
  }

  return count;
}

export async function knightMove(row:number,col:number,moveCount:number){
  // all cells visited
  if(moveCount===64){
    return true;
  }

  // sort moves that is visit fewer path cell first
  const sortedMoves=[...moves].sort((a,b)=>{
    const degreeA=getPathLength(row+a[0],col+a[1]);
    const degreeB=getPathLength(row+b[0],col+b[1]);
    return degreeA-degreeB;
  });

  console.log("sortedMoves:",sortedMoves);
  
  // try all moves
  for(const [r,c] of sortedMoves){
    const newRow=row+r;
    const newCol=col+c;

    if(isValid(newRow,newCol)){
      // mark visited
      board[newRow][newCol]=moveCount;
      // move knight
      knightPosition.Row=newRow;
      knightPosition.Col=newCol;

      renderKnight();
      await delay(180);

      // recursive DFS
      const solved=await knightMove(newRow,newCol,moveCount+1);
      console.log(solved);
      
      if(solved){
        return true;
      }

      // BACKTRACK
      board[newRow][newCol]=-1;

      knightPosition.Row=row;
      knightPosition.Col=col;

      renderKnight();

      await delay(180);
    }
  }

  return false;
}

function delay(ms:number){
  return new Promise(resolve=>setTimeout(resolve,ms));
}