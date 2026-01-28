let number=Math.floor((Math.random() *20)+1);
document.getElementById('box').innerHTML='?';
console.log(number);
let a=20;
document.getElementById('score').innerHTML=a;
let b=0;
document.getElementById('yourScore').innerHTML=b;
const bodyStyle=document.body.getAttribute('style');

//functionality for comparing input and random values
document.getElementById('check').addEventListener('click',()=>{
let input=document.getElementById('input').value;
if(input>=1 && input<=20){
if(input>number && a>0){
    document.getElementById('guess').innerHTML="Too High...!";
    document.getElementById('score').innerHTML=--a;
}

else if(input<number && a>0){
    document.getElementById('guess').innerHTML="Too Low...!";
    document.getElementById('score').innerHTML=--a;
}
else if(a==0){
    document.body.setAttribute("style",'background:red');
    document.getElementById('guess').innerHTML="You lost the Game😔...!";

}
else if(input==number){
    document.body.setAttribute("style",'background:green');
    document.getElementById('box').innerHTML=number;
    document.getElementById('guess').innerHTML="You Guessed correct👍😊...!";
    document.getElementById('input').setAttribute("style",'background:black;color:white');
    document.getElementById('score').innerHTML=a;

    if(a>b){
        b=a;
        document.getElementById('yourScore').innerHTML=b;
        
    }
    else{
        document.getElementById('yourScore').innerHTML=b;
    }

    }
}
else{
    alert("choose the value between 1-20 only..!");
}

})
// functionality when we click on again button
document.getElementById('restart').addEventListener('click',()=>{
    a=20;
    document.getElementById('score').innerHTML=a;
    document.body.setAttribute('style',bodyStyle);
    document.getElementById('guess').innerHTML='Start Guessing';
    document.getElementById('box').innerHTML='?';
    document.getElementById('input').value='';
    number=Math.floor((Math.random() *20)+1);
    console.log(number);    
})
