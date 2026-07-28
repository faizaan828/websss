// ================= PAGE CHANGE =================


function changePage(oldPage,newPage){

    document
    .getElementById(oldPage)
    .classList.remove("active");


    setTimeout(()=>{

        document
        .getElementById(newPage)
        .classList.add("active");

    },500);

}



// ================= HOME =================


function goEnvelope(){

    changePage(
        "home",
        "envelopePage"
    );

}



// ================= ENVELOPE =================


function openEnvelope(){

    let envelope =
    document.querySelector(".envelope");


    envelope.classList.add("open");


    setTimeout(()=>{

        changePage(
            "envelopePage",
            "letterPage"
        );


    },2500);

}





// ================= LETTER =================


function showCards(){

    changePage(
        "letterPage",
        "cardsPage"
    );

}



// ================= CARDS =================


function showGallery(){

    changePage(
        "cardsPage",
        "galleryPage"
    );

}



// ================= GALLERY =================


function showFinal(){

    changePage(
        "galleryPage",
        "finalPage"
    );

}





// ================= FLOATING HEARTS =================


function createHeart(){


    let heart =
    document.createElement("div");


    heart.className="heart";


    heart.innerHTML="❤️";


    heart.style.left =
    Math.random()*100 + "%";


    heart.style.animationDuration =
    (Math.random()*5+5)+"s";


    heart.style.fontSize =
    (Math.random()*25+15)+"px";


    document
    .getElementById("hearts")
    .appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },9000);


}



setInterval(createHeart,350);






// ================= ROSE PETALS =================


function createPetal(){


    let petal =
    document.createElement("div");


    petal.className="petal";


    petal.innerHTML="🌸";


    petal.style.left =
    Math.random()*100+"%";


    petal.style.animationDuration =
    (Math.random()*5+7)+"s";



    document
    .getElementById("petals")
    .appendChild(petal);



    setTimeout(()=>{

        petal.remove();

    },12000);


}



setInterval(createPetal,800);








// ================= HEART EXPLOSION =================


function heartExplosion(){



    for(let i=0;i<50;i++){


        let heart =
        document.createElement("div");


        heart.innerHTML="❤️";


        heart.style.position="fixed";


        heart.style.left="50%";


        heart.style.top="50%";


        heart.style.fontSize =
        (Math.random()*30+15)+"px";


        heart.style.transition="2s";


        heart.style.zIndex="9999";



        document.body.appendChild(heart);



        setTimeout(()=>{


            heart.style.transform = `

            translate(
            ${Math.random()*600-300}px,
            ${Math.random()*600-300}px
            )

            scale(1.5)

            `;


            heart.style.opacity="0";


        },50);



        setTimeout(()=>{

            heart.remove();

        },2500);


    }



    



}






// ================= IMAGE ZOOM =================



document
.querySelectorAll(".photo img")
.forEach(img=>{


    img.onclick=function(){


        this.classList.toggle("zoom");


    }


});