import {board,knightPosition,knightPath} from "./core/gameState";
import { knightMove } from "./core/moveKnight";
import { render } from "./ui/render";
import { renderKnight } from "./ui/renderKnight";

window.onload=async()=>{
  render();
  // starting position
  board[knightPosition.Row][knightPosition.Col]=0;
  // show initial horse
  renderKnight();
  // store first cell
  knightPath.push([knightPosition.Row,knightPosition.Col]);

  // calculate full knight path
  await knightMove(knightPosition.Row,knightPosition.Col,1);

  // clear board after calculation
  for(let r=0;r<8;r++){
    for(let c=0;c<8;c++){
      board[r][c]=-1;
    }
  }

  // show only starting cell again
  board[knightPosition.Row][knightPosition.Col]=0;

  renderKnight();

  let currentStep=0;

  const nextBtn=document.getElementById('nextBtn')!;
  const autoBtn=document.getElementById('autoBtn')!;

  // move one step
  nextBtn.addEventListener('click',()=>{
    if(currentStep>=knightPath.length) return;
    const [row,col]=knightPath[currentStep];
    knightPosition.Row=row;
    knightPosition.Col=col;
    board[row][col]=currentStep;
    renderKnight();
    currentStep++;
  });

  // complete tour
  autoBtn.addEventListener('click',async()=>{
    while(currentStep<knightPath.length){
      const [row,col]=knightPath[currentStep];
      knightPosition.Row=row;
      knightPosition.Col=col;
      board[row][col]=currentStep;
      renderKnight();
      currentStep++;
      await delay(120);
    }
  });
}

function delay(ms:number){
  return new Promise(r=>setTimeout(r,ms));
}