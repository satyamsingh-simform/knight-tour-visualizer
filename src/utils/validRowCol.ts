export function isValid(r:number,c:number){
    if(r>=0 && r<8 && c>=0 && c<8){
        return true;
    }
    else{
        return false;
    }
}