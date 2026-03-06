
setTimeout(function(){
    console.log("fetching!")
    setTimeout(function(){
        console.log("posts!")
        setTimeout(function(){
            console.log("likes!")
            setTimeout(()=>{
                console.log("comments!")
            },1000)
        },2000)
    },3000)
},4000)

//Callback(callback(callback(callback(...))))--->callbackHell
// increases complexity ,indentation