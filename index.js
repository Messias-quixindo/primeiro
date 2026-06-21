function verde(){
        var hora= new Date().getHours();
        var minuto= new Date().getMinutes();
        t="ligado as "+hora+"h "+minuto+"m";
        document.getElementById('text').innerHTML= t;
        document.body.style.backgroundColor = "blue";

}
function none(){
        var hora= new Date().getHours();
var minuto= new Date().getMinutes();
        t="desligado as "+hora+"h "+minuto+"m";
        document.getElementById('text').innerHTML=t;
        document.body.style.backgroundColor="black"

}
