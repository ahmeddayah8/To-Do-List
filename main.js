const form = document.querySelector("#form");
const write = document.querySelector("#write");
const list = document.querySelector("#list");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (write.value === "") {
    alert("fadlan qoraal sameyso");
  } else {
    const li = document.createElement("li");
    li.innerHTML = `<span>${write.value}</span> <button class="trash"><i class="fa-solid fa-trash"></i></button>`;
    li.addEventListener("click", function () {
      li.classList.toggle("completed");
    });

    list.appendChild(li);
     dataSave();
    li.querySelector(".trash").addEventListener("click", function () {
      li.remove();
    });
  }
  write.value = "";
});

list.addEventListener("click", function (event) {
  const trashBtn = event.target.closest(".trash");
  if (trashBtn) {
    trashBtn.closest("li").remove();
    dataSave();
    return;
  } else {
    const li = event.target.closest("li");
    if (li) {
      li.classList.toggle("completed");
      dataSave();
    }
  }
});

function dataSave() {
  localStorage.setItem("data", list.innerHTML);
}

function showTask() {
  list.innerHTML = localStorage.getItem("data") || "";
}
showTask();
