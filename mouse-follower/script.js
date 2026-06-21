let mousefollower = document.querySelector('.mouse-follower')

let x = 0;
let y = 0;

document.body.addEventListener('mousemove',function(e){

    x=e.clientX;
    y=e.clientY;
});

function far(){
    mousefollower.style.transform = `translate(${x}px,${y}px)`;
    requestAnimationFrame(far);
}

far()


