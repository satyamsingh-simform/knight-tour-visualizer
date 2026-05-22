import { knightPosition} from "../core/gameState";


export function renderKnight(){

  document.querySelectorAll('.cell')
    .forEach(cell=>cell.textContent='');

    console.log('renderKnight:',knightPosition.Row,knightPosition.Col);
    console.log(`[data-row="${knightPosition.Row}"][data-col="${knightPosition.Col}"]`);
    
    
  const currentCell=document.querySelector(`[data-row="${knightPosition.Row}"][data-col="${knightPosition.Col}"]`)as HTMLElement;
    console.log('current:',currentCell);
    
  if(currentCell){
    currentCell.style.backgroundColor='red'
    currentCell.textContent='♞';
  }

}

