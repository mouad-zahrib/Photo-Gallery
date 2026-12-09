function upDate(previewPic){
  console.log("upDate : " + previewPic.alt);
  var grande = document.getElementById("image");
  grande.style.backgroundImage = "url('" + previewPic.src + "')";
  grande.innerHTML = previewPic.alt;
}

function unDo(){
  console.log("unDo");
  var grande = document.getElementById("image");
  grande.style.backgroundImage = "url('')";
  grande.innerHTML = "Hover over an image below to display here.";
}

function addTabFocus(){
  console.log("onload: ajout des tabindex");
  var images = document.getElementsByClassName("preview");
  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
