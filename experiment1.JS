const eventemitter=require("events");
const ud=new eventemitter();
ud.on("greet", (name)=>{
    console.log(`hello ${name}`);}
    );

    
ud.emit("greet","Lakshay");
ud.on("exit",(name)=>{
    console.log(`have a nice day , bye ${name}`);
});
ud.emit("exit","LAKSHAY")