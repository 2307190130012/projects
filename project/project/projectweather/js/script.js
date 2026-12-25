async function search() {
    let cname=document.getElementById("cname").value.trim();
    let temp=document.getElementById("temp");
    let hd=document.getElementById("hd");
    let wd=document.getElementById("wd");
    let city=document.getElementById("city");
    const key="ffaeaea91043b6629269dc1f015785c1";
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${cname}&appid=${key}&units=metric`;





   let res=await fetch(url);
   let data=await res.json();
   console.log(data);
   temp.innerHTML=`${data.main.temp}°C`;
   hd.innerHTML=`${data.main.humidity}%`;
   wd.innerHTML=`${data.wind.speed} km/h`;
   city.innerHTML=`${data.name}`;
   let ms=data.weather[0].main;
   console.log(ms);
   if(ms=="Haze")
   {
img.src="./images/drizzle.png";
   }
   else if(ms=="Clouds")
   {
img.src="./images/clouds.png";
   }
   else if(ms=="mist")
{
img.src="./images/mist.png";
}
 else if(ms=="Rain")
 {
    img.src="./images/rain.png";
 }


}


