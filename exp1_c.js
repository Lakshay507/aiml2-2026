const eventemitter=require("events");
class Button extends eventemitter{
    click(){
        this.emit("click");
    }
}
const button=new Button();
button.on("click",()=>{
    console.log("click");
});
button.click();