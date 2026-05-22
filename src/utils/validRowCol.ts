import { board } from "../core/gameState";

export function isValid(r:number,c:number){
    return (
        r >= 0 &&
        r < 8 &&
        c >= 0 &&
        c < 8 &&
        board[r][c] === -1
    );
}