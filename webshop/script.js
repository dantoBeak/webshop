var c=document.getElementById("cookie");
c.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){c.hidden=true})});
var a=document.getElementById("add");
if(a)a.addEventListener("click",function(){document.getElementById("cart").textContent="LetUsCook Plus wurde dem Warenkorb hinzugefügt (Mock)."});
var f=document.getElementById("cf");
if(f)f.addEventListener("submit",function(e){e.preventDefault();var s=document.getElementById("cs");
s.textContent=f.checkValidity()?"Danke, deine Nachricht wurde gesendet (Mock).":"Bitte fülle alle Felder korrekt aus."});