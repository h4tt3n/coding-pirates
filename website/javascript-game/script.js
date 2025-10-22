"use strict";

const canvas = document.getElementById("gameCanvas");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const context = canvas.getContext("2d");

// Tegn en blå cirkel
context.beginPath();
context.arc(100, 200, 50, 0, Math.PI * 2);
context.fillStyle = "rgb(96, 128, 255)"
context.fill();
context.closePath();

// Skriv tekst
context.fillStyle = "rgb(0, 255, 0)"
context.font = "50px Arial";
context.fillText("Hello World",10,80);

context.strokeStyle = "rgb(255, 0, 0)"
context.font = "50px Arial italic";
context.strokeText("Hello World",50,300);
