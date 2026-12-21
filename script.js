function change(){
	var input=document.getElementById("user-input");
	var list=document.getElementById("name-list");
	var item=document.createElement("li");
	item.textContent=input.value;
	input.value="";
	list.append(item);
}