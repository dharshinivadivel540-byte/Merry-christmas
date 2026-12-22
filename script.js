function change(){
	var input=document.getElementById("user-input");
	var list=document.getElementById("name-list");
	var item=document.createElement("li");
	item.textContent=input.value;
	input.value="";
	list.append(item);
}
function zoomIn(){
	zoomlevel+=0.1;
	document.getElementById("button1").style.transform='scale(${zoomlevel})';
function zoomOut(){
	zoomlevel-=0.1;
		if(zommlevel<0.5){
			zoomlevel=0.5;
		}
	document.getElementById("button2").style.transform='scale(${zoomlevel})';
