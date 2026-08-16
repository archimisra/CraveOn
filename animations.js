/*==========================
    SKELETON LOADER
==========================*/

function showSkeleton(containerId){

    const container = document.getElementById(containerId);

    if(!container) return;

    container.innerHTML="";

    for(let i=0;i<6;i++){

        container.innerHTML += `

        <div class="food-loader">

            <div class="loader-image skeleton"></div>

            <div class="loader-title skeleton"></div>

            <div class="loader-price skeleton"></div>

            <div class="loader-button skeleton"></div>

        </div>

        `;

    }

}

function hideSkeleton(){

    const loaders =
    document.querySelectorAll(".food-loader");

    loaders.forEach(loader=>loader.remove());

}

/*==========================
    PAGE TRANSITION
==========================*/

document.querySelectorAll("a").forEach(link=>{

    link.addEventListener("click",function(e){

        const href=this.getAttribute("href");

        if(!href || href.startsWith("#")) return;

        e.preventDefault();

        document.body.style.opacity="0";

        setTimeout(()=>{

            window.location.href=href;

        },250);

    });

});

/*==========================
    CARD ANIMATION
==========================*/

window.addEventListener("load",()=>{

    document.querySelectorAll(".food-card").forEach((card,index)=>{

        setTimeout(()=>{

            card.classList.add("scale");

        },index*100);

    });

});
