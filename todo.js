let ul = document.createElement("ul");
ul.classList.toggle("trueList")

let placer = document.querySelector(".terciro");
placer.appendChild(ul)

let addBtn = document.querySelector("#addBtn")
let input = document.querySelector("#addingTSK")

addBtn.addEventListener("click",()=>{
  let li = document.createElement("li");
  let deleteBtn = document.createElement("button");
  let editBtn =  document.createElement("button")

  editBtn.classList.add("editBtn");
  editBtn.textContent = "Edit"
  deleteBtn.classList.add("deleteBtn");
  deleteBtn.textContent="Delete";
  


  ul.appendChild(li);
  li.innerHTML = input.value;
  li.appendChild(editBtn)
  li.appendChild(deleteBtn);  
  // if(input.value = ""){
  //   console.warn("eneter");
    
  // }
  console.log(input.value)
  input.value =""

    deleteBtn.addEventListener("click",()=>{
    // li.textContent = ""
    li.remove();
  })

  
  // not working
    editBtn.addEventListener("click",()=>{
    
  })
    
})
