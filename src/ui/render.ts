import { chessBoard } from "./dom";

export function render(){
    for(let r=0;r<8;r++){
        for(let c=0;c<8;c++){
            const cell=document.createElement('div');
            cell.classList.add('cell');
            if((r+c)%2===0){
                cell.style.backgroundColor='#61774b'
            }
            else{
                cell.style.backgroundColor='#eeeed2'
            }
            cell.textContent=`${r}${c}`
            cell.setAttribute('data-row',r.toString());
            cell.setAttribute('data-col',c.toString());
            if(chessBoard){
                chessBoard.appendChild(cell);
            }
            console.log(cell);
        }
    }
}