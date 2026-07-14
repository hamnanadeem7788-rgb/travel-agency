const slides = [
{
    title: "Explore Dubai",
    description: "Discover luxury shopping, iconic skyscrapers, golden deserts and unforgettable adventures.",
    image: "dubai.jpg"
},
{
    title: "Discover Japan",
    description: "Experience cherry blossoms, ancient temples, modern cities and rich traditions.",
    image: "japan.jpg"
},
{
    title: "Visit Pakistan",
    description: "Explore breathtaking mountains, lush valleys and the beauty of northern Pakistan.",
    image: "pakistan.jpg"
},
{
    title: "Experience Paris",
    description: "Visit the Eiffel Tower, romantic streets and world-famous cuisine.",
    image: "paris.jpg"
},
{
    title: "Discover Turkey",
    description: "Enjoy Cappadocia, Istanbul and Turkey's rich cultural heritage.",
    image: "turkey.jpg"
},
{
    title: "Explore United Kingdom",
    description: "Visit London, historic castles and beautiful countryside landscapes.",
    image: "uk.jpg"
}
];

let currentIndex = 0;

const heroImage = document.getElementById("heroImage");
const heroTitle = document.getElementById("heroTitle");
const heroDescription = document.getElementById("heroDescription");

const thumbs = document.querySelectorAll(".thumb");

function showSlide(index){

    currentIndex = index;

    heroImage.src = slides[index].image;
    heroTitle.textContent = slides[index].title;
    heroDescription.textContent = slides[index].description;

    thumbs.forEach((thumb)=>{
        thumb.classList.remove("active");
    });

    thumbs[index].classList.add("active");
}

function nextSlide(){

    currentIndex++;

    if(currentIndex >= slides.length){
        currentIndex = 0;
    }

    showSlide(currentIndex);
}

setInterval(nextSlide,3000);

thumbs.forEach((thumb)=>{

    thumb.addEventListener("click",function(){

        let index = this.getAttribute("data-index");

        showSlide(index);

    });

});
// Back To Top Button

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        backToTop.style.opacity = "1";
        backToTop.style.visibility = "visible";

    }else{

        backToTop.style.opacity = "0";
        backToTop.style.visibility = "hidden";

    }

});