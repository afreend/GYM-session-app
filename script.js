{\rtf1\ansi\ansicpg1252\cocoartf2868
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;\f1\fnil\fcharset0 AppleColorEmoji;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww34000\viewh21460\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 let users = JSON.parse(localStorage.getItem("users")) || [];\
\
let sessions = JSON.parse(localStorage.getItem("sessions")) || [\
\{ name:"
\f1 \uc0\u55356 \u57283 
\f0  Morning Cardio", trainer:"John", time:"6:00 AM - 7:00 AM"\},\
\{ name:"
\f1 \uc0\u55356 \u57291 
\f0  Weight Training", trainer:"David", time:"8:00 AM - 9:00 AM"\},\
\{ name:"
\f1 \uc0\u55358 \u56792 
\f0  Yoga Session", trainer:"Priya", time:"5:00 PM - 6:00 PM"\}\
];\
\
function show(id)\{\
\
document.querySelectorAll(".container > div").forEach(div=>\{\
div.classList.add("hidden");\
\});\
\
document.getElementById(id).classList.remove("hidden");\
\
\}\
\
function register()\{\
\
let u = document.getElementById("regUser").value;\
let p = document.getElementById("regPass").value;\
\
users.push(\{username:u,password:p\});\
\
localStorage.setItem("users",JSON.stringify(users));\
\
alert("User Registered");\
\
show("userLogin");\
\
\}\
\
function login()\{\
\
let u = document.getElementById("loginUser").value;\
let p = document.getElementById("loginPass").value;\
\
let user = users.find(x=>x.username==u && x.password==p);\
\
if(user)\{\
\
show("dashboard");\
loadSessions();\
\
\}else\{\
\
alert("Invalid Login");\
\
\}\
\
\}\
\
function adminLogin()\{\
\
let pass = document.getElementById("adminPass").value;\
\
if(pass==="admin123")\{\
\
show("adminDash");\
loadAdminSessions();\
\
\}else\{\
\
alert("Wrong password");\
\
\}\
\
\}\
\
function loadSessions()\{\
\
let box = document.getElementById("sessions");\
\
box.innerHTML="";\
\
sessions.forEach((s,i)=>\{\
\
box.innerHTML += `\
<div class="card">\
<h3>$\{s.name\}</h3>\
<p>Trainer: $\{s.trainer\}</p>\
<p>Time: $\{s.time\}</p>\
<button onclick="book($\{i\})">Book</button>\
</div>\
`;\
\
\});\
\
\}\
\
function book(i)\{\
\
let s = sessions[i];\
\
document.getElementById("popupText").innerHTML =\
s.name + "<br>" + s.time;\
\
document.getElementById("popup").classList.remove("hidden");\
\
\}\
\
function closePopup()\{\
\
document.getElementById("popup").classList.add("hidden");\
\
\}\
\
function addSession()\{\
\
let name=document.getElementById("sessionName").value;\
let trainer=document.getElementById("trainerName").value;\
let time=document.getElementById("sessionTime").value;\
\
sessions.push(\{name,trainer,time\});\
\
localStorage.setItem("sessions",JSON.stringify(sessions));\
\
loadAdminSessions();\
\
\}\
\
function loadAdminSessions()\{\
\
let box=document.getElementById("adminSessions");\
\
box.innerHTML="";\
\
sessions.forEach(s=>\{\
\
box.innerHTML+=`\
<div class="card">\
<h3>$\{s.name\}</h3>\
<p>$\{s.trainer\}</p>\
<p>$\{s.time\}</p>\
</div>\
`;\
\
\});\
\
\}\
\
function logout()\{\
\
show("home");\
\
\}}