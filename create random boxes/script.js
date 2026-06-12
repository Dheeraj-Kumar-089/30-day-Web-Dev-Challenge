
let btn = document.querySelector('div');



btn.addEventListener('click',function(){

    let dv = document.createElement('div');


    let divh = Math.floor(Math.random()*50);

    let c1 = Math.floor(Math.random()*255);
    let c2 = Math.floor(Math.random()*255);
    let c3 = Math.floor(Math.random()*255);
    let x = Math.floor(Math.random()*100);
    let y = Math.floor(Math.random()*100);

    dv.style.position = 'absolute';
    dv.style.height = `${divh}px`;
    dv.style.width = `${divh}px`;
    dv.style.left = x+'%';
    dv.style.top = y+'%';
    dv.style.backgroundColor = `rgb(${c1},${c2},${c3})`;

    document.body.append(dv);

});