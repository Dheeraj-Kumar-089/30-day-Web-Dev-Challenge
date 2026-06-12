

let downloadbtn = document.querySelector('button');

let indicator= document.querySelector('.inner');
let progress= document.querySelector('h2');


downloadbtn.addEventListener('click',function(){
    downloadbtn.style.pointerEvents = 'none';
    let num = 50 + Math.floor(Math.random()*50);
    indicator.style.width = '0%';
    let i = 0;
    
    let time = setInterval(()=>{
        i++;
        indicator.style.width = `${i}%`;
        progress.innerText = `${i}%`;
    },num);

    setTimeout(()=>{
        clearInterval(time);
        downloadbtn.style.opacity = '0.5';
        
        downloadbtn.innerHTML="Downloaded";
},num*100);
});