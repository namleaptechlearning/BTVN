document.getElementById("registerForm").addEventListener("submit", function(event){
    // Ngăn web reload khi bấm Sing Up
    event.preventDefault();

    const password = document.getElementById("password").value;
    const rePassword = document.getElementById("rePassword").value;

    if (password === rePassword && password !== "") {
        // mật khẩu trùng khớp
        alert("Rgistered successfully");
    }else{
        // không khớp mật khẩu
        alert("Resigtration failed please register again");
    }
});