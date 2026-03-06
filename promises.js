// for better way--> solution for callback hell

// resolve --> data!
// reject --> error!

// proimses--> proxy for a value not neccess. known when the
// promises is crated . it allows you to associate 
// handlers with an asynch. actions eventual success or failure

const promise = new Promise(function(resolve,reject){
    // resolve("Success")
    reject("failure")
})

console.log(promise)

// promise.then(function(result){// for resolve
//     console.log("Sumit") // data!
//     console.log(result) // argument

// },function(error){// for rejection
//     console.log("JAVASCIPT") // data!
//     console.log(error) // arguments
// })

promise.then(function(result){// for resolve
    console.log("Sumit") // data!
    console.log(result) // argument
    
}).catch((error)=>{
    console.log("JAVASCIPT") // data!
    console.log(error)
})