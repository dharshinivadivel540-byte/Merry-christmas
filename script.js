let zoom=1;
let angle=0;
function zoomIn(){
	zoom+=0.1;
	updateImage();
}
function zoomOut(){
	zoom-=0.1;
	if(zoom<0.5){
		zoom=0.5;
	}
	updateImage();
}
function rotateImage(){
	angle+=90;
	updateImage();
}
function resetImage(){
	zoom=1;
	angle=0;
	updateImage();
}
function updateImage(){
	// var image=document.getElementById("myImage");
	// image.style.transform="scale("+ zoom +")";
	document.getElementById("myImage").style.transform="scale("+ zoom +")";
}
function change(){
	var input=document.getElementById("user-input");
	var list=document.getElementById("name-list");
	var item=document.createElement("li");
	item.textContent=input.value;
	input.value="";
	list.append(item);
}
