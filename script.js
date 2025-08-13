const address_btn = document.querySelector("#address-form");
const address_close = document.querySelector("#address-close");

// console.log(address_btn);

address_btn.addEventListener("click", function () {
  document.querySelector(".address-form").style.display = "flex";
});

address_close.addEventListener("click", function () {
  document.querySelector(".address-form").style.display = "none";
});
// slider------------
const right_btn = document.querySelector(".fa-chevron-right");
const left_btn = document.querySelector(".fa-chevron-left");
let index = 0;
const img_Number = document.querySelectorAll(".slider-content-left-top img");
// console.log(right_btn);
right_btn.addEventListener("click", function () {
  index = index + 1;
  if (index > img_Number.length - 1) {
    index = 0;
  }
  document.querySelector(".slider-content-left-top").style.right =
    index * 100 + "%";
});
left_btn.addEventListener("click", function () {
  index = index - 1;
  if (index < 0) {
    index = img_Number.length - 1;
  }
  document.querySelector(".slider-content-left-top").style.right =
    index * 100 + "%";
});
// Chuyển slide----------
const img_Num = document.querySelectorAll(".slider-content-left-bottom li");
img_Num.forEach(function (image, index) {
  // index chạy từ 0 đến 1, 2, 3, 4,5
  image.addEventListener("click", function () {
    remove_active();
    document.querySelector(".slider-content-left-top").style.right =
      index * 100 + "%";
    image.classList.add("active");
  });
});
function remove_active() {
  let img_active = document.querySelector(".active");
  img_active.classList.remove("active");
}
// slider 2
function img_auto(){
  index = index + 1
  if (index > img_Number.length - 1) {
    index = 0;
  }
  remove_active();
  document.querySelector(".slider-content-left-top").style.right = index * 100 + "%";
  img_Num[index].classList.add("active");
  // console.log(index)
}
setInterval(img_auto, 5000)
// -------slider product chuyen
const slider_right = document.querySelector(".fa-chevron-right-slider");
const slider_left = document.querySelector(".fa-chevron-left-slider");
const num_product = document.querySelectorAll(".slider-product-one-content-items");
// console.log(slider_right)
// console.log(slider_left)
slider_right.addEventListener("click", function () {
  index = index + 1;
  if (index > num_product.length - 1) {
    index = 0;
  }
  document.querySelector(".slider-product-one-content-items-content").style.right = index * 100 + "%";
});
slider_left.addEventListener("click", function () {
  index = index - 1;
  if (index < 0) {
    index = num_product.length - 1;
  }
  document.querySelector(".slider-product-one-content-items-content").style.right = index * 100 + "%";
});

// Chuyển slide product gallery
// -------slider product chuyen
const slider2_right = document.querySelector(".fa-chevron-right-slider2");
const slider2_left = document.querySelector(".fa-chevron-left-slider2");
const num2_product = document.querySelectorAll(".slider-product-one-content-items");
// console.log(slider2_right)
// console.log(slider2_left)
slider2_right.addEventListener("click", function () {
  index = index + 1;
  if (index > num2_product.length - 1) {
    index = 0;
  }
  document.querySelector(".product-gallery-two-content-left-bottom-product").style.right = index * 100 + "%";
});
slider2_left.addEventListener("click", function () {
  index = index - 1;
  if (index < 0) {
    index = num2_product.length - 1;
  }
  document.querySelector(".product-gallery-two-content-left-bottom-product").style.right = index * 100 + "%";
});
// chọn thẻ đổi màu
const btn_the = document.querySelector(".product-gallery-two-content-left-top");
// const num_li = document.querySelectorAll(".product-gallery-two-content-left-top li");
console.log(btn_the);
btn_the.addEventListener("click", function(e){
  const li = e.target.closest('li');
  if (!li || !btn_the.contains(li)) return; // click ngoài li thì bỏ
  const current = btn_the.querySelector('li.active2');
  if (current) current.classList.remove('active2');
  li.classList.add('active2');
});
