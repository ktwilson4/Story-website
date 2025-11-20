let button1 = document.querySelector(".button1");
let button2 = document.querySelector(".button2");
let image = document.querySelector(".image");
let image1 = document.querySelector(".image1");
let image2 = document.querySelector(".image2");
let fig1 =document.querySelector(".fig1");
let engineroomchoice = document.querySelector(".engineroomchoice");
let fig2 = document.querySelector(".fig2");
let videogames = document.querySelector(".videogames");
let sleep = document.querySelector(".sleep");
let sleepbutton = document.querySelector(".sleepbutton")
let videogamebutton = document.querySelector(".videogamebutton")
let inbed = document.querySelector(".inbed")
let inbedtext = document.querySelector(".inbedtext")
let fortnite = document.querySelector(".fortnite")
let fortnitetext = document.querySelector(".fortnitetext")
let control = document.querySelector(".control")
let controltext = document.querySelector(".controltext")
let spacebutton = document.querySelector(".spacebutton")
let space = document.querySelector(".space")
let spacetext= document.querySelector(".spacetext")
let sleep2 = document.querySelector(".sleep2");
let sleepbutton2 = document.querySelector(".sleepbutton2")
let spaceshipview = document.querySelector(".spaceshipview")
let spaceshiptext = document.querySelector(".spaceshiptext")



spaceshipview.style.display = 'none';
spaceshiptext.style.display ='none';
sleepbutton2.style.display = 'none';
sleep2.style.display ='none';
controltext.style.display = 'none';
control.style.display ='none';
spacebutton.style.display ='none';
space.style.display ='none';
fortnite.style.display='none';
fortnitetext.style.display='none';
inbedtext.style.display='none';
inbed.style.display='none';
engineroomchoice.style.display = 'none';
fig2.style.display = 'none';
videogamebutton.style.display = 'none';
videogames.style.display ='none';
sleepbutton.style.display = 'none';
sleep.style.display ='none';

button1.addEventListener("click",function(){
image.style.display = 'none';
fig1.style.display = 'none';
image2.style.display ='none';
button2.style.display ='none';
image1.style.display='none';
button1.style.display='none';
fig2.style.display = 'block';
engineroomchoice.style.display ='block';
videogamebutton.style.display = 'block';
videogames.style.display ='block';
sleepbutton.style.display = 'block';
sleep.style.display ='block';
});

button2.addEventListener("click",function(){
image.style.display = 'none';
fig1.style.display = 'none';
image2.style.display ='none';
button2.style.display ='none';
image1.style.display='none';
button1.style.display='none';
control.style.display ='block';
controltext.style.display = 'block';
space.style.display ='block';
spacebutton.style.display = 'block';
sleepbutton2.style.display = 'block';
sleep2.style.display ='block';
});

sleepbutton.addEventListener("click",function(){
fig2.style.display = 'none';
engineroomchoice.style.display ='none';
videogamebutton.style.display = 'none';
videogames.style.display ='none';
sleepbutton.style.display = 'none';
sleep.style.display ='none';
inbedtext.style.display='block';
inbed.style.display='block';

});

videogamebutton.addEventListener("click",function(){
fig2.style.display = 'none';
engineroomchoice.style.display ='none';
videogamebutton.style.display = 'none';
videogames.style.display ='none';
sleepbutton.style.display = 'none';
sleep.style.display ='none';
fortnitetext.style.display='block';
fortnite.style.display='block';

});

sleepbutton2.addEventListener("click",function(){
control.style.display ='none';
controltext.style.display = 'none';
space.style.display ='none';
spacebutton.style.display = 'none';
sleepbutton2.style.display = 'none';
sleep2.style.display ='none';
inbedtext.style.display='block';
inbed.style.display='block';

});

spacebutton.addEventListener("click",function(){
control.style.display ='none';
controltext.style.display = 'none';
space.style.display ='none';
spacebutton.style.display = 'none';
sleepbutton2.style.display = 'none';
sleep2.style.display ='none';
spaceshipview.style.display='block';
spaceshiptext.style.display='block';

});