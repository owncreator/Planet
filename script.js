function changeVel(value) {
    document.getElementById("mars").style.animationDuration =
        301 - value.value + "s";
    document.getElementById("value").innerHTML = calk(value.value) + "%";
}
function calk(val) {
    let vo = (val / 300) * 100;
    return vo.toFixed(0);
}
function changeScale(value) {
    document.getElementById("planet").style.transform = `scale(${value.value})`;
    let uy = (value.value * 100) / 1.2;
    document.getElementById("valueZomm").innerHTML = uy.toFixed(0) + "%";
}

let planets = [
    {
        name: "MARS",
        desc: `Mars is the fourth 
        planet from the Sun – a dusty, cold, 
        desert world with a very thin atmosphere. 
        Mars is also a dynamic planet with seasons,
        polar ice caps, canyons, 
        extinct volcanoes, and evidence that it was even more active 
        in the past.`,
        loy: "687 Earth Days",
        moons: ` fobus <br>
                <img width="30px" src="https://www.pngkit.com/png/full/441-4410958_mars-and-survey-the-red-planets-two-moons.png" alt=""> <br>
                Deimus <br>
                <img width="30px" src="https://userscontent2.emaze.com/images/7b7b65e5-81e5-4b3e-8f20-c8d3fbddf5c3/f2f1f8e5-94c7-4df8-aaa1-2e9749a4b90d.png" alt="">`,
        css: `
        :root{
    --texture:url(https://www.solarsystemscope.com/textures/download/2k_mars.jpg);   
    --shadow:rgba(255, 146, 20, 0.6) 0px 0px 50px 12px,
        rgb(255, 102, 0) -26px -2px 24px -25px inset,
        rgba(0, 0, 0, 0.85) -90px -42px 44px 0px inset,
        rgba(255, 255, 255, 0.93) 15px 6px 6px -13px inset;
             --hue: hue-rotate(188deg);
        }`
    },
    {
        name: "EARTH",
        desc: `Our home planet is the third planet from the Sun, and the only place we know of so far that’s inhabited by living things.While Earth is only the fifth largest planet in the solar system, it is the only world in our solar system with liquid water on the surface. Just slightly larger than nearby Venus, Earth is the biggest of the four planets closest to the Sun, all of which are made of rock and metal.`,
        loy: "365 Earth Days",
        moons: ` moon <br>
                <img width="30px" src="https://www.publicdomainpictures.net/pictures/400000/nahled/vollmond-mond-png-clipart.png" alt="">`,
        css: `
        :root{
    --texture:url(https://web.cortland.edu/flteach/civ/davidweb/images/earthmab.jpg);   
    --shadow: rgb(20 81 255 / 54%) 0px 0px 10px 4px, rgb(0 55 255 / 65%) -26px -2px 24px -25px inset, rgba(0, 0, 0, 0.85) -90px -42px 44px 0px inset, rgba(255, 255, 255, 0.93) 15px 6px 6px -13px inset;
         --hue: hue-rotate(30deg);}`
    }
];
let page = 0;
function changePlanet(v) {
    switch (v) {
        case "<":
            {
                if (page > 0) {
                    page--;
                    anm();
                }
            }
            break;
        case ">":
            {
                if (page < planets.length - 1) {
                    page++;
                    anm();
                }
            }
            break;
    }
}
let planet = document.getElementById("planet");
//
let planetName = document.getElementById("name");
let description = document.getElementById("desc");
let yl = document.getElementById("lenghtYear");
let moons = document.getElementById("moons");
let cssy = document.getElementById("cssy");
function changing() {
    iNNer(planetName, planets[page].name);
    iNNer(description, planets[page].desc);
    iNNer(yl, planets[page].loy);
    iNNer(moons, planets[page].moons);
    iNNer(cssy, planets[page].css);
    document.getElementById("");
}
function iNNer(ele, str) {
    ele.innerHTML = str;
}
function anm() {
    var anm = planet.animate(
        [
            { transform: "translate(1)" },
            { transform: "scale(0) translatey(-200px)" }
        ],
        200
    );
    anm.addEventListener("finish", function () {
        changing();
    });
}