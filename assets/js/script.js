let sidebar = document.getElementById("sidebar");
let content = document.querySelector("#content");
let toggle_sidebar = document.querySelector("#sidebar-toggle");

toggle_sidebar.addEventListener("click", () => {

let sidebarRight = window.getComputedStyle (sidebar).right;


if(window.innerWidth >767) {
   if(sidebarRight === "0px"){
    sidebar.style.right= "-250px"
    content.style.marginRight ="0px"
   }
    else{
          sidebar.style.right= "0px"
          content.style.marginRight ="250px"

    }


}

else {

    if(sidebarRight === "0px"){
      sidebar.style.right= "-250px"
    }
    else{
    sidebar.style.right= "0px"
    }
   
   
}

});




// قائمة الرسائل

let massagescontainer =document.getElementById('massages-container')
let massagesarea =document.getElementById('massages-area')

massagescontainer.addEventListener("click", function(){
  massagesarea.style.display=massagesarea.style.display === "block"? "none" : "block";
});







new DataTable('#example', {
    responsive:true ,
    buttons: [
        {
          extend:'copy',
          text:'نسخ'
        },{
         extend:'excel',
          text:'إكسل'
        },{
        extend:'pdf',
          text:'ملف'
        },{
         extend:'print',
          text:'طباعة'
        },


     
    ],
    layout: {
        topStart: 'buttons'
    }
});




