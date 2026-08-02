
const gameboard =(()=>{
let board = ["","","","","","","","",""];
const placemarker = (index,marker)=>{
    return board[index] = marker
};

return {board,placemarker}
})();

const player =(name,marker)=>{ 
   const pname= () => name;
   const pmarker =() => marker;
    return {pname,pmarker}
}
const player1= player("asep","X");
const player2 = player("cahyo","O" );

let currentplayer=  player1

const checkwinning= ()=> {
  const winninglist = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[2,5,8],[1,4,7],
    [0,4,8],[2,4,6]
  ]
  
  for(let i= 0; i<winninglist.length; i++){
    const [a, b ,c] = winninglist[i]
    if(gameboard.board[a] !=="" &&
       gameboard.board[b] == gameboard.board[a] &&
       gameboard.board[c] == gameboard.board[a]){
        console.log("selamat anda menang")
        return
       }
  }
}
       
const switchplayer = ()=> {

  if(currentplayer == player1){
       currentplayer = player2
   }
  else{
       currentplayer = player1
    }
  }

const playround = ()=>{
    
  }

 
playround()
console.log(gameboard.board)
