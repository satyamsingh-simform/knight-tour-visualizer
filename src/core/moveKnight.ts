import { renderKnight } from "../ui/renderKnight";
import { isValid } from "../utils/validRowCol";
import { board, knightPosition, moves } from "./gameState";

export async function knightMove(row:number,col:number,moveCount:number){
  if(moveCount===64) return true;

  for(const [r,c] of moves){
    const newRow=row+r;
    const newCol=col+c;

    if(isValid(newRow,newCol)){
      board[newRow][newCol]=moveCount;
      knightPosition.Row=newRow;
      knightPosition.Col=newCol;
      renderKnight();
      await delay(100);

      if(await knightMove(newRow,newCol,moveCount+1)){
        return true;
      }

      //backtrack
      board[newRow][newCol]=-1;
      knightPosition.Row=row;
      knightPosition.Col=col;

      renderKnight();
      await delay(100);
    }
  }

  return false;
}

function delay(ms:number){
  return new Promise(resolve=>setTimeout(resolve,ms));
}