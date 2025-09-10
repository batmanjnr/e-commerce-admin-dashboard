const gottenUser = JSON.parse(localStorage.getItem('signed'))
display.innerHTML += ` ${gottenUser.firstName} ${gottenUser.lastName} `
myShop = []
let editIndex;
if (localStorage.myshop) {
    const retrive = JSON.parse(localStorage.getItem("myshop"))
    myShop = retrive
} else {
    myShop = []
}
show()
const add = () => {
    const product = document.getElementById("name").value.trim()
    const price = document.getElementById("price").value.trim()
    const description = document.getElementById("describe").value.trim()
    const productDetails = { name: product, price: price, description: description };

    if (product === "" || price === "" || description === "") {
        alert("Please fill all fields")
        return
    }
    document.getElementById("name").value = ""
    document.getElementById("price").value = ""
    document.getElementById("describe").value = ""
    myShop.push(productDetails)
    console.log(myShop);
    localStorage.setItem('myshop', JSON.stringify(myShop))
    show()



}
function show() {

    showpackage.innerHTML = ""

    for (let i = 0; i < myShop.length; i++) {
        showpackage.innerHTML += `<div class="card mb-3 p-3 shadow-sm">
            <div class="card-body">
                <h6 class="card-title">Product name: ${myShop[i].name}</h6>
                <p class="card-text mb-1">Price: <span class="badge bg-success">$${myShop[i].price}</span></p>
                <p class="card-text">Description: ${myShop[i].description}</p>
                <button onclick="deleteButton(${i})" class="btn btn-outline-danger btn-sm me-2 mb-1"><i class="bi bi-trash3-fill"></i></button>
                <button onclick="editButton(${i})" class="btn btn-primary btn-sm mb-1" data-bs-toggle="modal" data-bs-target="#exampleModal"><i class="bi bi-pencil-square"></i></button>
            </div>
        </div>`
    }
}

const deleteButton = (id) => {
    const confirmDel = confirm("Are You Sure?")
    if (confirmDel) {
        myShop.splice(id, 1)
        localStorage.setItem('myshop', JSON.stringify(myShop))
        show()

    }

}
function editButton(id) {
    editIndex = id
    document.getElementById("name1").value = myShop[id].name
    document.getElementById("price1").value = myShop[id].price
    document.getElementById("describe1").value = myShop[id].description

}
function save() {
    const name = document.getElementById("name1").value
    const price = document.getElementById("price1").value
    const description = document.getElementById("describe1").value
    const myEdit = { name, price, description }
    myShop.splice(editIndex, 1, myEdit)
    show()
    localStorage.setItem('myshop', JSON.stringify(myShop))

}
function clearProduct() {
    myShop.splice(0, myShop.length)
    localStorage.setItem('myshop', JSON.stringify(myShop))
    show()
}
function logout() {
    localStorage.removeItem('signed')
    setTimeout(()=>{
        window.location.href='signin.html'
    },1000)
    show().removeItem
}
