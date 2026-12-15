document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formDangKy");
  const hoTen = document.getElementById("hoTen");
  const email = document.getElementById("email");
  const matKhau = document.getElementById("matKhau");
  const xacNhan = document.getElementById("xacNhan");

  const tbHoTen = document.getElementById("tbHoTen");
  const tbEmail = document.getElementById("tbEmail");
  const tbMatKhau = document.getElementById("tbMatKhau");
  const tbXacNhan = document.getElementById("tbXacNhan");

  function setHopLe(inputEl, tbEl) {
    inputEl.classList.remove("loi");
    inputEl.classList.add("ok");
    tbEl.className = "tb ok";
    tbEl.textContent = "✓ Hợp lệ";
    return true;
  }

  function setLoi(inputEl, tbEl, lyDo) {
    inputEl.classList.remove("ok");
    inputEl.classList.add("loi");
    tbEl.className = "tb loi";
    tbEl.textContent = `✗ ${lyDo}`;
    return false;
  }

  function kiemTraHoTen() {
    const val = hoTen.value.trim();
    if (!val) {
      return setLoi(hoTen, tbHoTen, "Họ và tên không được để trống");
    }
    if (val.length < 2) {
      return setLoi(hoTen, tbHoTen, "Họ và tên phải có tối thiểu 2 ký tự");
    }
    return setHopLe(hoTen, tbHoTen);
  }

  function kiemTraEmail() {
    const val = email.value.trim();
    if (!val) {
      return setLoi(email, tbEmail, "Email không được để trống");
    }
    if (val.includes("@") && val.split("@")[1] === "") {
      return setLoi(email, tbEmail, "Email không hợp lệ (thiếu tên miền)");
    }
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(val)) {
      return setLoi(email, tbEmail, "Email không hợp lệ (thiếu tên miền)");
    }
    return setHopLe(email, tbEmail);
  }

  function kiemTraMatKhau() {
    const val = matKhau.value;
    if (val.length < 6) {
      return setLoi(matKhau, tbMatKhau, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return setHopLe(matKhau, tbMatKhau);
  }

  function kiemTraXacNhan() {
    const val = xacNhan.value;
    if (!val) {
      return setLoi(xacNhan, tbXacNhan, "Vui lòng xác nhận mật khẩu");
    }
    if (val !== matKhau.value) {
      return setLoi(xacNhan, tbXacNhan, "Mật khẩu xác nhận không khớp");
    }
    return setHopLe(xacNhan, tbXacNhan);
  }

  hoTen.addEventListener("input", kiemTraHoTen);
  email.addEventListener("input", kiemTraEmail);
  matKhau.addEventListener("input", () => {
    kiemTraMatKhau();
    if (xacNhan.value.length > 0) {
      kiemTraXacNhan();
    }
  });
  xacNhan.addEventListener("input", kiemTraXacNhan);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok1 = kiemTraHoTen();
    const ok2 = kiemTraEmail();
    const ok3 = kiemTraMatKhau();
    const ok4 = kiemTraXacNhan();

    if (ok1 && ok2 && ok3 && ok4) {
      alert("Đăng ký tài khoản thành công!");
    }
  });
});
