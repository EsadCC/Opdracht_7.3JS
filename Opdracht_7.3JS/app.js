let getal = 0;

function increaseNumber() 
{
    getal++;
    document.getElementById("clicker").innerText = getal;

    if (getal >= 10) 
    {
        getal = -1;
    }
}