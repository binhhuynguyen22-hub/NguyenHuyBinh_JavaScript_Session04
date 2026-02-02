const USERNAME = "admin";
const PASSWORD = "12345";
const MAX_TRY = 3;

let loginCount = 0;
let isLogin = false;

while (loginCount < MAX_TRY) {
    let username = prompt("Nhập tài khoản:");
    let password = prompt("Nhập mật khẩu:");

    if (username !== USERNAME) {
        loginCount++;
        alert("Sai tài khoản. Còn " + (MAX_TRY - loginCount) + " lần thử");
    } else if (password !== PASSWORD) {
        loginCount++;
        alert("Sai mật khẩu. Còn " + (MAX_TRY - loginCount) + " lần thử");
    } else {
        alert("Đăng nhập thành công!");
        isLogin = true;
        break;
    }
}

if (!isLogin) {
    alert("Tài khoản đã bị khóa");
} else {
    let choice;

    do {
        choice = prompt(
            "===== MENU =====\n" +
            "1. Phân loại mã số sách\n" +
            "2. Thiết kế sơ đồ kho\n" +
            "3. Dự toán phí bảo trì\n" +
            "4. Tìm mã số sách may mắn\n" +
            "5. Thoát\n" +
            "Chọn chức năng (1-5):"
        );

        switch (choice) {
            case "1":
                let total = 0;
                let evenCount = 0;
                let oddCount = 0;

                while (true) {
                    let code = Number(prompt("Nhập mã sách (0 để kết thúc):"));

                    if (code === 0) break;

                    total++;

                    if (code % 2 === 0) {
                        evenCount++;
                    } else {
                        oddCount++;
                    }
                }

                console.log("Tổng số mã sách:", total);
                console.log("Sách khoa học (chẵn):", evenCount);
                console.log("Sách nghệ thuật (lẻ):", oddCount);
                break;

            case "2":
                let rows = Number(prompt("Nhập số hàng:"));
                let cols = Number(prompt("Nhập số cột:"));

                for (let i = 1; i <= rows; i++) {
                    for (let j = 1; j <= cols; j++) {
                        if (i === j) {
                            console.log("[" + i + "-" + j + "] (Kệ ưu tiên)");
                        } else {
                            console.log("[" + i + "-" + j + "]");
                        }
                    }
                }
                break;

            case "3":
                let bookCount = Number(prompt("Nhập số lượng sách:"));
                let baseCost = Number(prompt("Nhập phí bảo trì 1 cuốn:"));
                let years = Number(prompt("Nhập số năm dự toán:"));

                let cost = baseCost;

                for (let year = 1; year <= years; year++) {
                    let totalCost = bookCount * cost;
                    console.log(
                        "Năm " + year +
                        ": Đơn giá = " + cost.toFixed(2) +
                        ", Tổng phí = " + totalCost.toFixed(2)
                    );
                    cost = cost * 1.1;
                }
                break;

            case "4":
                let N = Number(prompt("Nhập số giới hạn N:"));
                let countLucky = 0;

                console.log("Các mã sách may mắn:");

                for (let i = 1; i <= N; i++) {
                    if (i % 3 === 0 && i % 5 !== 0) {
                        console.log(i);
                        countLucky++;
                    }
                }

                console.log("Tổng số mã may mắn:", countLucky);
                break;

            case "5":
                alert("Hệ thống đang đăng xuất...");
                break;

            default:
                alert("Lựa chọn không hợp lệ!");
        }

    } while (choice !== "5");
}
