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
