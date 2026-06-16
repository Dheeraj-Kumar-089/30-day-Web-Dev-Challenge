
document.body.addEventListener('mousemove',function(e){
    
    document.body.style.setProperty("--x",e.clientX + 'px');
    document.body.style.setProperty("--y",e.clientY + 'px');
})

const video = document.querySelector('video');
const button = document.getElementById('unmutebtn');


document.body.addEventListener('click', () => {
    if (video.muted) {
        video.muted = false; 
        button.innerHTML = '';
    } else {
        video.muted = true;
        button.innerHTML = '<i class="ri-volume-mute-line"></i> Tap to Unmute';
    }
});