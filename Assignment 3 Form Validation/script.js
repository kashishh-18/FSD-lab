function validateForm()
{

var name = document.getElementById("name").value;

var email = document.getElementById("email").value;

var password = document.getElementById("password").value;

var phone = document.getElementById("phone").value;


if(name == "")
{
document.getElementById("message").innerHTML =
"Name cannot be empty";

return false;
}


if(email.indexOf("@") == -1)
{
document.getElementById("message").innerHTML =
"Enter valid email";

return false;
}


if(password.length < 6)
{
document.getElementById("message").innerHTML =
"Password must be at least 6 characters";

return false;
}


if(phone.length != 10)
{
document.getElementById("message").innerHTML =
"Phone must be 10 digits";

return false;
}


document.getElementById("message").innerHTML =
"Form Submitted Successfully";

return false;

}