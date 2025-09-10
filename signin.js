myUser = JSON.parse(localStorage.getItem('myuser')) || []
const signin = () => {
    if (password.value === "" || email.value === "") {
        alert("Kindly Input Your Details")
    } else {
        const passWord = document.getElementById("password").value;
        const mail = document.getElementById("email").value;
        const userObj = { passWord, mail }

        const find = myUser.find(user => user.mail === email.value && user.passWord === password.value)
        if (find == undefined) {
            alert("Invalid Credientials")


        } else {
            localStorage.setItem('signed', JSON.stringify(find))
            alert("welcome");


            window.location.href = "dashboard.html"
        }




    }
}