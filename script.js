//selecting popup-box popup-box-overlay button
var popupoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box")
var addpopupbutton=document.getElementById("add-popup-button")

addpopupbutton.addEventListener("click",function(){
   popupoverlay.style.display="block"
   popupbox.style.display="block"
})
//select cancel button
var cancelpopup =document.getElementById("cancel-popup")
cancelpopup.addEventListener("click",function(event){
  event.preventDefault()
  popupoverlay.style.display="none"
  popupbox.style.display="none"
})
//select container,add course,course-name-input,course-author-input,course-description-input
var container=document.querySelector(".container")
var addcourse=document.getElementById("add-course")
var coursenameinput=document.getElementById("course-name-input")
var courseauthorinput=document.getElementById("course-author-input")
var coursedescriptioninput=document.getElementById("course-description-input")
addcourse.addEventListener("click",function(event){
     event.preventDefault()
    // create to the add details stored
    var div=document.createElement("div")
    div.setAttribute("class","program-container")
    div.innerHTML=`<h2>${coursenameinput.value}</h2>
            <h5>${courseauthorinput.value}</h5>
            <p>${coursedescriptioninput.value}</p>
            <button onclick="deletecourse(event)">Delete</button>`
    container.append(div)
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})
function deletecourse(event){
   event.target.parentElement.remove()
}
