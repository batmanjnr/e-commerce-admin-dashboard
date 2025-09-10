myUser = JSON.parse(localStorage.getItem('myuser')) || []
const signup = () => {
    if (firstname.value.trim() == "" || lastname.value.trim() === "" || password.value.trim() === "" || email.value.trim() === "") {
        alert("Kindly Input Your Details")
    } else {
        const firstName = document.getElementById("firstname").value.trim().toUpperCase();
        const lastName = document.getElementById("lastname").value.trim().toUpperCase();
        const passWord = document.getElementById("password").value.trim();
        const mail = document.getElementById("email").value.trim();
        const userObj = { firstName, lastName, passWord, mail }

        const find = myUser.find(user => user.mail === email.value)
        console.log(find);
        if (find == undefined) {
            myUser.push(userObj)
            localStorage.setItem('myuser', JSON.stringify(myUser))
            console.log(find);
            setTimeout(() => {
                window.location.href = "signin.html"
            }, 1000)

        } else {
            alert("already a user")
            setTimeout(() => {
                window.location.href = "signin.html"
            }, 2000)

        }




    }
}