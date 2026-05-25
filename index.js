const weatherform=document.querySelector(".weatherForm")
const cityinput=document.querySelector(".cityinput")
const card=document.querySelector(".card")
const apikey="7c9c815fafbee029709004dcd92698d0";

weatherform.addEventListener("submit", async event=>{

    event.preventDefault();

    const city =cityinput.value;

    if(city){
        try{
            const weatherdata=await getweatherdata(city)
            displayweatherinfo(weatherdata)
        }
        catch(error){
            console.error(error);
            displayError(error);
        }
    }else{
        displayError("Please enter a city name")
    }
})

async function getweatherdata(city) {
    const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`

    const response = await fetch(apiurl);
    
    if(!response.ok){
        throw new Error("Could not fetch weather data")
    }

    return await response.json();
}

function displayweatherinfo(data){
    const{name:city,
        main:{temp,humidity},
        weather:[{description,id}]}=data;

        card.textContent="";
        card.style.display="flex";

        const citydisplay=document.createElement("h1")
        const tempdisplay=document.createElement("p")
        const humiditydisplay=document.createElement("p")
        const descdisplay=document.createElement("p")
        const weatheremoji=document.createElement("p")

        citydisplay.textContent=city;
        tempdisplay.textContent=`${((temp-273.15)*(9/5)+32).toFixed(1)}°F`;
        humiditydisplay.textContent=`Humidity:${humidity}%`;
        descdisplay.textContent=description;
        weatheremoji.textContent=getweatheremoji(id);

        citydisplay.classList.add("CityDisplay")
        tempdisplay.classList.add("tempdisplay")
        humiditydisplay.classList.add("humiditydisplay")
        descdisplay.classList.add("descdisplay")
        weatheremoji.classList.add("weatheremoji")

        card.appendChild(citydisplay);
        card.appendChild(tempdisplay);
        card.appendChild(humiditydisplay);
        card.appendChild(descdisplay);
        card.appendChild(weatheremoji);
}

function getweatheremoji(weatherid){
    switch(true){
        case(weatherid>=200 && weatherid<300):
        card.style.background =
        "linear-gradient(180deg, hsl(210, 100%, 60%), hsl(220, 80%, 40%))";
            return "⛈️";
        case(weatherid>=300 && weatherid<400):
        card.style.background =
        "linear-gradient(180deg, hsl(210, 100%, 60%), hsl(220, 80%, 40%))";
            return "🌧️";
        case(weatherid>=500 && weatherid<600):
        card.style.background =
        "linear-gradient(180deg, hsl(210, 100%, 60%), hsl(220, 80%, 40%))";
            return "🌧️"; 
        case(weatherid>=600 && weatherid<700):
        card.style.background =
        "linear-gradient(180deg, hsl(0, 0%, 100%), hsl(0, 0%, 85%))";
            return "❄️"; 
        case(weatherid>=700 && weatherid<800):
        card.style.background =
        "linear-gradient(180deg, hsl(0, 0%, 70%), hsl(0, 0%, 50%))";
            return "🌫️"; 
        case(weatherid === 800):
        card.style.background =
        "linear-gradient(180deg, hsl(45, 100%, 70%), hsl(35, 100%, 55%))";
            return "☀️"; 
        case(weatherid>=801 && weatherid<810):
        card.style.background =
        "linear-gradient(180deg, hsl(210, 30%, 75%), hsl(210, 30%, 55%))";

            return "☁️"; 
        default:
            card.style.background =
        "linear-gradient(180deg, hsl(210, 100%, 75%), hsl(40, 100%, 75%))";
            return "❓";
    }
}

function displayError(message){
    const errordisplay=document.createElement("p")
    errordisplay.textContent=message;
    errordisplay.classList.add("errordisplay")

    card.textContent="";
    card.style.display="flex";
    card.appendChild(errordisplay)
}