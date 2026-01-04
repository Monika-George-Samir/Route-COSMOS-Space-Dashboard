const apiKey = "yij6o8Eb3CdZlOsJuodLsYc3t0SUDps7DamC5oL0";
const baseApodUrl = "https://api.nasa.gov/planetary/apod";
const apodImg = document.getElementById("apod-image");
const spaceDevsUrl = "https://lldev.thespacedevs.com/2.3.0/launches/upcoming";
const launchImg = document.getElementById("launchImg");



const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const sections = Array.from(document.querySelectorAll("section[data-section]"));

navLinks.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();

        let target = link.dataset.section;

        for (let i = 0; i < sections.length; i++) {
            sections[i].classList.add("hidden");
        }


        document.querySelector(`section[data-section="${target}"]`).classList.remove("hidden");

    });
});








async function getTodayApod() {
    try {
        const res = await fetch(`${baseApodUrl}?api_key=${apiKey}`);
        // console.log(res);
        if (!res.ok) {
            throw new Error("something went wrong")
        }

        const data = await res.json();
        displayApod(data)
        console.log(data);


    } catch (error) {
        console.log(error.message);

    }
}



function displayApod(data) {

    document.getElementById("apod-date").innerHTML = `Astronomy Picture of the Day - ${data.date}`;

    if (data.media_type === "image") {
        apodImg.src = data.url;
    } else {
        apodImg.src = "./images/placeholder.webp";
    }

    document.getElementById("apod-title").innerHTML = data.title;
    document.getElementById("apod-date-detail").innerHTML = data.date
    document.getElementById("apod-explanation").innerHTML = data.explanation;
    document.getElementById("apod-copyright").innerHTML = data.copyright;
    document.getElementById("apod-date-info").innerHTML = data.date;
    document.getElementById("apod-media-type").innerHTML = data.media_type;
    document.getElementById("apod-date-input").nextElementSibling.innerHTML = data.date;



}


async function getLaunches() {
    try {
        const res = await fetch(`${spaceDevsUrl}?limit=10`);
        if (!res.ok) {
            throw new Error("something went wrong");
        }
        const { results } = await res.json();
        console.log(results);
        // showLaunchesSection();
        displayFirstLaunch(results[0])
        displayLaunches(results.slice(1));


    } catch (error) {
        console.log(error.message);

    }
}

// function showLaunchesSection() {
//     document.getElementById("launches").classList.remove("hidden");
//     document.getElementById("today-in-space").classList.add("hidden");
// }



function displayFirstLaunch(launch) {
    document.getElementById("launchStatus").innerHTML = launch.status.abbrev;
    document.getElementById("firstLaunchName").innerHTML = launch.name;
    document.getElementById("launch_service_provider").innerHTML = launch.launch_service_provider.name;
    document.getElementById("rocketName").innerHTML = launch.rocket.configuration.families[1].name;
    document.getElementById("launchTime").innerHTML = new Date(launch.net).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC"
    }) + " UTC"
    document.getElementById("launchDate").innerHTML = new Date(launch.net).toDateString();
    // document.getElementById("launchCountry").innerHTML = launch.mission.agencies[0].country[0].name;
    document.getElementById("launchCountry").innerHTML = launch.pad.country.name;
    document.getElementById("launchLocation").innerHTML = launch.pad.location.name;
    document.getElementById("launchDescription").innerHTML = launch.mission.description;

    // if(launchImg.image?.image_url){
    //     launchImg.src = launch.image.image_url;
    // }else{
    //     launchImg.src = "./images/launch-placeholder.png"
    // }
    launchImg.src = launch.image?.image_url || "./images/launch-placeholder.png";

}



function displayLaunches(list) {

    let blackBox = "";
    for (let i = 0; i < list.length; i++) {
        blackBox += `<div
            class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
              <img class="w-full h-full object-cover" src="${list[i].image ? list[i].image.image_url : './images/launch-placeholder.png'}" alt="${list[i].name}">
              <div class="absolute top-3 right-3">
                <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                  ${list[i].status.abbrev}
                </span>
              </div>
            </div>
            <div class="p-5">
              <div class="mb-3">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                  ${list[i].name}
                </h4>
                <p class="text-sm text-slate-400 flex items-center gap-2">
                  <i class="fas fa-building text-xs"></i>
                  ${list[i].launch_service_provider.name}
                </p>
              </div>
              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-calendar text-slate-500 w-4"></i>
                  <span class="text-slate-300">${new Date(list[i].net).toDateString()}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-clock text-slate-500 w-4"></i>
                  <span class="text-slate-300">
                  ${new Date(list[i].net).toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
            timeZone: "UTC"
        })} UTC</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-rocket text-slate-500 w-4"></i>
                  <span class="text-slate-300">${list[i].rocket.configuration.name}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                  <span class="text-slate-300 line-clamp-1">${list[i].pad.location.name}</span>
                </div>
              </div>
              <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                <button
                  class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                  Details
                </button>
                <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>
              </div>
            </div>
          </div>`
    }
    document.getElementById("launches-grid").innerHTML = blackBox;
}




async function getSolarSystem(){
    try {
        const res = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");

        if(!res.ok){
            throw new Error("Something went wrong")
        }
        const data = await res.json();
        console.log(data);
        
    } catch (error) {
        console.log(error.message);
        
    }
}




getTodayApod();
getLaunches();
getSolarSystem();


// document.querySelector('[data-section="launches"]').addEventListener("click" , getLaunches)