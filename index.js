// in js all code executed by callstack 

// timers .........

setTimeout(function(){  //web api --> asynch code
    console.log(1)
    
},3000)//delay
console.log(2)

setInterval(function(){ //web api --> asynch code
    console.log(3)
    
},3000)// interval 
console.log(4)

// all code goes to call stack 
// firstly synchr code get executed

// asynchronous Code......

// web api code return to callback queue --> return event loop(check's call stack)
// if call stack empty then only event loop sending initiate
//  event loop sending code from callback queue to call stack

// 4--> call stack , web api , call back queue , evevnt loop