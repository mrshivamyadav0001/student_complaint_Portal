// REGISTER
function register(){
 let users = JSON.parse(localStorage.getItem("users")) || [];

 let user = {
   name: name.value,
   email: email.value,
   password: password.value,
   role: role.value
 };

 users.push(user);
 localStorage.setItem("users", JSON.stringify(users));

 alert("Registered Successfully");
 window.location.href="index.html";
}

// LOGIN
function login(){
 let users = JSON.parse(localStorage.getItem("users")) || [];

 let user = users.find(u =>
   u.email === loginEmail.value &&
   u.password === loginPassword.value
 );

 if(!user){
   alert("Invalid Login");
   return;
 }

 localStorage.setItem("currentUser", JSON.stringify(user));

 if(user.role === "student"){
   window.location.href="student.html";
 }else{
   window.location.href="faculty.html";
 }
}

// SUBMIT COMPLAINT
function submitComplaint(){
 let complaints = JSON.parse(localStorage.getItem("complaints")) || [];
 let currentUser = JSON.parse(localStorage.getItem("currentUser"));

 complaints.push({
   student: currentUser.name,
   complaint: complaint.value,
   suggestion: suggestion.value
 });

 localStorage.setItem("complaints", JSON.stringify(complaints));
 window.location.href="thankyou.html";
}

// FACULTY VIEW
function loadComplaints(){
 let complaints = JSON.parse(localStorage.getItem("complaints")) || [];
 let tbody = document.getElementById("data");

 complaints.forEach(c=>{
   tbody.innerHTML += `
    <tr>
      <td>${c.student}</td>
      <td>${c.complaint}</td>
      <td>${c.suggestion}</td>
    </tr>
   `;
 });
}
