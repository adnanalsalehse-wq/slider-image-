let nextEl = document.querySelector(".next");

let prevEl = document.querySelector(".prev");

let imgsEl = document.querySelectorAll("img");



let imageContainerEl = document.querySelector(".image-container");

let currentImg = 1;

let autoPlayTimer;

nextEl.addEventListener("click", () => {
    currentImg++;
    clearTimeout(autoPlayTimer); 
    updateImg();

});

prevEl.addEventListener("click", () => {

    currentImg--;
    clearTimeout(autoPlayTimer);
    updateImg();
})

function updateImg() {
    if(currentImg > imgsEl.length) {
        currentImg = 1;
    } else if(currentImg < 1) {
        currentImg = imgsEl.length;
    }
    imageContainerEl.style.transform 
    = `translateX(-${(currentImg - 1) 
    * 500}px)`;
    setTimeout(()=> {
       currentImg++
       updateImg()
    }, 4000);
}

updateImg();