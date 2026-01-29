let bookName = prompt("Nhập tên sách");

let user = prompt("Nhập tên người mượn");

let bookStatus = prompt("Nhập trạng thái sách (có sẵn) - (đã mượn)");

let day = prompt("Nhập số ngày mượn");

let card = prompt("Bạn có thẻ thư viện không? (có / không)");

card = card.toLowerCase();

day = Number(day)

bookName = bookName.trim().toUpperCase();

user = user.trim().toUpperCase();

bookStatus = bookStatus.toLowerCase();




if(bookStatus === "có sẵn" && card === "có"){
    console.log("Chúc mừng, bạn có thể mượn sách này");   
}else if(bookStatus === "đã mượn" && day < 30){
    if(card === "có"){
        console.log("Sách đang được mượn , vui lòng đợi đến khi trả lại");
        
    }else{
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
        
    }

}else if(bookStatus === "đã mượn"){
    console.log("Sách này hiện tại không có sẵn trong thư viện bạn có thể đăng ký mượn sau");
    
}else{
    console.log("Thông tin khong hợp lệ, vui lòng nhập lại");
}


console.log("Tên sách: ", bookName);
console.log("Tên người mượn: ", user);
console.log("trạng thái thẻ: ",bookStatus);
console.log("Số ngày mượn: ",day);
console.log("Thẻ thư viện: ", card);




