const nutCheDo = document.getElementById('nut-che-do');
const trangThai = document.getElementById('trang-thai');
const body = document.body;

function capNhatTrangThai() {
    if (body.classList.contains('toi')) {
        trangThai.textContent = 'Đây là giao diện ở chế độ TỐI (đang bật).';
    } else {
        trangThai.textContent = 'Đây là giao diện ở chế độ SÁNG (đang bật).';
    }
}

nutCheDo.addEventListener('click', () => {
    body.classList.toggle('toi');
    capNhatTrangThai();
});

capNhatTrangThai();
