import { board, knightPosition } from "./core/gameState";
import { knightMove } from "./core/moveKnight";
import { render } from "./ui/render"
import { renderKnight } from "./ui/renderKnight";

window.onload=async function(){
    render();
    board[knightPosition.Row][knightPosition.Col]=0;
    renderKnight();
    await knightMove(knightPosition.Row,knightPosition.Col,1);
}