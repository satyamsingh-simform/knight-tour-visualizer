import { knightMove } from "./core/moveKnight";
import { render } from "./ui/render"
import { renderKnight } from "./ui/renderKnight";

window.onload=function(){
    render();
    renderKnight();
    setInterval(()=>{
        knightMove();
    },500)
}