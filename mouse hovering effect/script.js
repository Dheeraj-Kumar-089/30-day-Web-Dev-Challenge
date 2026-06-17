

var crsr = document.querySelector('.cursor');

document.body.addEventListener('mousemove',function(dets){

    console.log(dets.x)

   
    crsr.style.left = dets.x+'px';
    crsr.style.top = dets.y+'px';


});