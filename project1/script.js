// 1. Chức năng sao chép đoạn code mẫu ở khung Hero
const copyCodeBtn = document.getElementById("copyCodeBtn");
const sampleCode = document.getElementById("sampleCode");

if (copyCodeBtn && sampleCode) {
    copyCodeBtn.addEventListener("click", function () {
        navigator.clipboard.writeText(sampleCode.innerText).then(function () {
            copyCodeBtn.textContent = "Đã chép!";
            setTimeout(function () {
                copyCodeBtn.textContent = "Sao chép";
            }, 2000);
        });
    });
}

// 2. Xử lý kiểm tra dữ liệu và hiển thị thông báo thành công khi gửi form
const registerForm = document.getElementById("registerForm");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const scheduleSelect = document.getElementById("schedule");
const consentCheckbox = document.getElementById("consent");

const fullnameError = document.getElementById("fullnameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const consentError = document.getElementById("consentError");
const formResult = document.getElementById("formResult");

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Xóa thông báo lỗi và trạng thái cũ
    fullnameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    consentError.textContent = "";
    fullnameInput.classList.remove("is-invalid");
    emailInput.classList.remove("is-invalid");
    phoneInput.classList.remove("is-invalid");
    formResult.hidden = true;

    let isValid = true;

    // Kiểm tra Họ và tên
    const fullnameValue = fullnameInput.value.trim();
    if (fullnameValue.length < 2) {
        fullnameError.textContent = "Vui lòng nhập họ và tên đầy đủ.";
        fullnameInput.classList.add("is-invalid");
        isValid = false;
    }

    // Kiểm tra định dạng Email
    const emailValue = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailValue)) {
        emailError.textContent = "Vui lòng nhập địa chỉ email hợp lệ.";
        emailInput.classList.add("is-invalid");
        isValid = false;
    }

    // Kiểm tra Số điện thoại (10 chữ số, bắt đầu bằng 0)
    const phoneValue = phoneInput.value.replace(/\s+/g, "");
    const phonePattern = /^0\d{9}$/;
    if (!phonePattern.test(phoneValue)) {
        phoneError.textContent = "Số điện thoại gồm 10 chữ số và bắt đầu bằng số 0.";
        phoneInput.classList.add("is-invalid");
        isValid = false;
    }

    // Kiểm tra Checkbox đồng ý
    if (!consentCheckbox.checked) {
        consentError.textContent = "Bạn cần tích đồng ý để trung tâm liên hệ tư vấn.";
        isValid = false;
    }

    // Hiển thị thông báo thành công khi dữ liệu hợp lệ
    if (isValid) {
        const selectedSchedule = scheduleSelect.value;
        formResult.innerHTML = `
            <strong>🎉 Đăng ký học thử thành công!</strong><br>
            Cảm ơn <b>${fullnameValue}</b>, hệ thống đã giữ chỗ cho bạn vào ca <b>${selectedSchedule}</b>. Chúng tôi sẽ gửi thông tin xác nhận qua email <b>${emailValue}</b> và số <b>${phoneValue}</b>.
        `;
        formResult.hidden = false;
        registerForm.reset();
    }
});