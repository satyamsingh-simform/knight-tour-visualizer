import { board, knightPosition } from "../core/gameState";

export function renderKnight(){

  document.querySelectorAll('.cell')
    .forEach(cell=>{

      const current=cell as HTMLElement;

      const row=Number(current.dataset.row);
      const col=Number(current.dataset.col);

      // show move number
      if(board[row][col]!==-1){
        current.textContent=String(board[row][col]);
      }else{
        current.textContent='';
      }

    });

  console.log('renderKnight:',knightPosition.Row,knightPosition.Col);

  const currentCell=document.querySelector(
    `[data-row="${knightPosition.Row}"][data-col="${knightPosition.Col}"]`
  ) as HTMLElement;

  console.log('current:',currentCell);

  if(currentCell){
    currentCell.innerHTML=`${board[knightPosition.Row][knightPosition.Col]}
   <span class="horse">♞</span>`;
  }
}