// const myPromise=new Promise((resolve,reject)=>{
//     let success=true;
//     if(success){
//         resolve("Task completed");

//     }else{
//         reject("Task failed");
//     }
// });
// const myPromise=new Promise((resolve,reject)=>{
//     resolve("Data received successfully");
// });
// myPromise.then((result)=>
// {
//     console.log(result);
// });
// const myPromise=new Promise((resolve,reject)=>{
//     reject("Something went wrong");
// });
// myPromise
//     .then((result) => {
//          console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });
// function getData(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Data received");
//         },2000);
//     });
// }
// async function displayData(){
//     console.log("Start");
//     const result=await getData();
//     console.log(result);
//     console.log("End");
// }
// displayData();
// function getData(){
//     return new Promise((resolve,reject)=>{
//         reject("Unable to fetch data");
//     });
// }
// async function displayData(){
//     try{
//         const result = await getData();
//         console.log(result);
//     }catch(error){
//         console.log("Error:",error);
//     }
// }
// displayData();
async function first(){
    console.timeLog("First started");
    await new Promise((resolve)=>{
        setTimeout(resolve,3000);
    });
    console.log("First Completed");
}
function second(){
    console.log("Second executed");
}
first();
second();
