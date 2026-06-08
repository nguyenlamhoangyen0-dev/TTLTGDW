let giohang = JSON.parse(localStorage.getItem("luugiohang")) || [];

function addCart(x) {

    //khởi tạo biến
    let ten = x.parentElement.parentElement.children[2].innerText;

    let hinh = x.parentElement.parentElement.children[0].src;

    let gia = x.parentElement.parentElement.children[3].children[1].innerText;

    // chuyển giá về số
    gia = parseInt(gia.replace(/[^\d]/g, ""));

    let soluong = 1;

    //tạo đối tượng
    let item = {
        name: ten,
        image: hinh,
        count: soluong,
        price: gia,
    }

    console.log(item);

    // Nếu giỏ hàng rỗng
    if (giohang.length == 0) {

        giohang.push(item);

    } else {

        var foundIndex = -1;

        for (var i = 0; i < giohang.length; i++) {

            if (giohang[i].name === ten) {
                foundIndex = i;
                break;
            }
        }

        // Nếu sản phẩm đã tồn tại
        if (foundIndex > -1) {

            giohang[foundIndex].count++;

        } else {

            giohang.push(item);
        }
    }

    // Lưu localStorage
    localStorage.setItem(
        'luugiohang',
        JSON.stringify(giohang)
    );

    viewcart()
}

viewcart()

console.log(giohang);

function viewcart() {

    var kq =
        `
        <thead>
        <tr>
            <th></th>
            <th>SẢN PHẨM</th>
            <th>GIÁ</th>
            <th>SỐ LƯỢNG</th>
            <th>TẠM TÍNH</th>
        </tr>
    </thead>
        `

    var tongtien = 0;

    for (let i = 0; i < giohang.length; i++) {

        let thanhtien =
            giohang[i].price * giohang[i].count;

        tongtien += thanhtien;

        kq += `
        <tr>
        <td>
            <button class="btn-close" onclick="xoa(this,${i})"></button>
        </td>

        <td>
            <div class="d-flex align-items-center gap-3">
                <img src="${giohang[i].image}" class="product-img">
                <span class="fw-semibold">
                    ${giohang[i].name}
                </span>
            </div>
        </td>

        <td>${giohang[i].price.toLocaleString()}đ</td>

        <td>
            ${giohang[i].count}                
        </td>

        <td>${thanhtien.toLocaleString()}đ</td>
    </tr>
       `;
    }

    document.getElementById('hienthigiohang').style.display = 'block';

    // document.getElementById('chuachonsanpham').style.display = 'none';

    document.getElementById('hienthigiohang').innerHTML = kq;

    // cập nhật tổng tiền
    document.getElementById("tamtinh").innerText =
        tongtien.toLocaleString() + "đ";

    document.getElementById("tong").innerText =
        tongtien.toLocaleString() + "đ";
}

function xoa(obj, i) {

    // Xóa khỏi mảng
    giohang.splice(i, 1);

    // Cập nhật giao diện
    viewcart();

    // Lưu lại localStorage
    localStorage.setItem(
        'luugiohang',
        JSON.stringify(giohang)
    );

    // Nếu cart rỗng
    if (giohang.length === 0) {

        document.getElementById('hienthigiohang').style.display = 'none';

        // document.getElementById('chuachonsanpham').style.display = 'block';
    }
}
