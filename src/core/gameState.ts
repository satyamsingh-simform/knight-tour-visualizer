export const moves=[
  [-2, 1],
  [-2, -1],
  [2, 1],
  [2, -1],
  [1, 2],
  [1, -2],
  [-1, 2],
  [-1, -2]
];

export const knightPosition={
    Row:4,
    Col:4,
}

export const visited={
    cellVisited:[],
}

export const board:number[][]=Array.from({length:8},()=>Array(8).fill(-1))

export const knightPath:[number,number][]=[]