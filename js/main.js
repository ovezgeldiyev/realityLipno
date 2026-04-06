// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
let header = document.getElementById("header");
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
  body.classList.remove("hidden");
  header.classList.toggle("dark");
  header.classList.remove("active");
};
window.onclick = function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
    body.classList.remove("hidden");
    header.classList.remove("dark");
    header.classList.remove("active");
  }
};
// menu end

// scroll start
function scrollFunc() {
  if (window.scrollY >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end
// drop start
const overlay = document.getElementById("overlay");
const dropBtn = document.querySelectorAll(".dropBtn");
const dropEvent = document.querySelectorAll(".dropEvent");
dropBtn.forEach((e) => {
  onDropClick(dropBtn, dropEvent, e);
});
function onDropClick(dropBtns, dropItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-drop");
    let currentDrop = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      if (currentDrop) {
        currentDrop.classList.remove("active");
        currentBtn.classList.remove("active");
        overlay.classList.remove("active");
        body.classList.remove("hidden");
        header.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      dropBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      dropItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentDrop.classList.add("active");
      overlay.classList.add("active");
      body.classList.add("hidden");
      header.classList.add("active");
    }
    window.addEventListener("click", (event) => {
      if (event.target == overlay) {
        body.classList.remove("hidden");
        header.classList.remove("active");
        overlay.classList.remove("active");
        currentBtn.classList.remove("active");
        currentDrop.classList.remove("active");
      }
    });
  });
}

const searchSec = document.getElementById("searchSec");
if (searchSec) {
  const selectFunc = () => {
    const selects = document.querySelectorAll(".searchItem");

    selects.forEach((select) => {
      const selected = select.querySelector(".searchItem__selected");
      const selectHead = select.querySelector(".searchItem__head");
      const selectOptions = select.querySelector(".searchItem__body");
      const listItems = selectOptions.querySelectorAll("li");
      const input = select.querySelector("input[type='hidden']");
      selectHead.onclick = () => {
        select.classList.toggle("active");
        eventHandler();
      };
      listItems.forEach((listItem) => {
        listItem.onclick = () => {
          selected.innerHTML = listItem.innerHTML;
          select.classList.remove("active");
          input.value = listItem.innerHTML;
          eventHandler();
        };
      });
      const eventHandler = () => {
        window.addEventListener("click", (e) => {
          if (!select.contains(e.target)) {
            select.classList.remove("active");
          }
        });
      };
    });
  };
  selectFunc();
}
