import { renderKnight } from "../ui/renderKnight";
import { isValid } from "../utils/validRowCol";
import { knightPosition, moves, visited } from "./gameState";

export function knightMove(){
    const [r,c]=moves[Math.floor(Math.random()*moves.length)];
    console.log('r-c:',r,c);
    let newRow=knightPosition.Row+r;
    let newCol=knightPosition.Col+c;
    if(isValid(newRow,newCol) && !visited.cellVisited.includes(`${newRow}-${newCol}`)){
        visited.cellVisited.push(`${newRow}-${newCol}`)
        knightPosition.Row+=r;
        knightPosition.Col+=c;
        renderKnight()
    }
    else{
        knightMove();
    }

}
