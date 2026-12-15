function capNhat() {
  const now = new Date();
  const gio = now.getHours();
  const phut = now.getMinutes();
  const giay = now.getSeconds();

  const hChuc = Math.floor(gio / 10);
  const hDonVi = gio % 10;
  const mChuc = Math.floor(phut / 10);
  const mDonVi = phut % 10;
  const sChuc = Math.floor(giay / 10);
  const sDonVi = giay % 10;

  document.getElementById("h1").src = `images/0${hChuc}.gif`;
  document.getElementById("h2").src = `images/0${hDonVi}.gif`;
  document.getElementById("m1").src = `images/0${mChuc}.gif`;
  document.getElementById("m2").src = `images/0${mDonVi}.gif`;
  document.getElementById("s1").src = `images/0${sChuc}.gif`;
  document.getElementById("s2").src = `images/0${sDonVi}.gif`;

  const loiChaoEl = document.getElementById("loi-chao");
  if (gio < 12) {
    loiChaoEl.textContent = "Chào buổi sáng";
  } else if (gio < 18) {
    loiChaoEl.textContent = "Chào buổi chiều";
  } else {
    loiChaoEl.textContent = "Chào buổi tối";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  capNhat();
  setInterval(capNhat, 1000);
});
