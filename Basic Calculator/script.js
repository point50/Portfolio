var a = 0;
var b = 0;
var op = "+";

var x = true;

function inp(num, wh)
{
    if(wh) {a = num;}
    else b = num;

    x = !x;

    upt();
}

function inpop(ino)
{
    op = ino;

    upt();
}

function upt()
{
    document.querySelector(".disnum .first").querySelector("p").textContent = a;
    document.querySelector(".disnum .operator").querySelector("p").textContent = op;
    document.querySelector(".disnum .second").querySelector("p").textContent = b;

    let fir = a - '0';
    let sec = b - '0';

    if(op == '+')
    {
        document.querySelector(".disnum .result").querySelector("p").textContent = fir + sec;
    }
    else if(op == '-')
    {
        document.querySelector(".disnum .result").querySelector("p").textContent = fir - sec;
    }
    else if(op == '*')
    {
        document.querySelector(".disnum .result").querySelector("p").textContent = fir * sec;
    }
    else if(op == '/')
    {
        document.querySelector(".disnum .result").querySelector("p").textContent = fir / sec;
    }
}

var arr = document.querySelectorAll(".numcontainer .box");

for(let i = 0; i < arr.length ; i++)
{
    arr[i].addEventListener("click", function()
{
    inp(arr[i].querySelector("p").textContent,x);
})
}

var zero = document.querySelector(".zero");

zero.addEventListener("click", function()
{
    inp(zero.querySelector("p").textContent,x);
})

var orr = document.querySelectorAll(".opcontainer .box");

for(let i = 0; i < orr.length ; i++)
{
    orr[i].addEventListener("click", function()
{
    inpop(orr[i].querySelector("p").textContent);
})
}