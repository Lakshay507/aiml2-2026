// const b=require("events");
// const obj=new b();
// obj.on("lakshay",(name,marks)=>{
//     console.log(`hello ${name}, your marks are ${marks}`)
// })
// obj.emit("lakshay","Lakshay",100);

// const eventemitter=require("events");
// const studentregistered=new eventemitter();
// studentregistered.on("register",(name,marks)=>{
//     console.log(`hello ${name}, your marks are ${marks}`);
// });
// studentregistered.emit("register","Lakshay",100);

console.log("hello world");
setTimeout(()=>{
    console.log("hello world after 2 seconds"); 
},2000);
setInterval(()=>{
    console.log("hello world after 1 second");
},1000);
setImmediate(()=>{
    console.log("hello world after 0 second");
});
