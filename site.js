const ru = new URLSearchParams(location.search).get("lang") === "ru";
const $ = (q) => document.querySelector(q);
if (ru) {
  document.documentElement.lang = "ru";
  document
    .querySelectorAll("[data-ru]")
    .forEach((el) => (el.innerHTML = el.dataset.ru));
  $("#lang").href = "./";
  $("#lang").textContent = "EN";
}
const roles = ["dispatch", "driver", "tracking"];
const descriptions = ru
  ? [
      "Создайте доставку. Система предложит свободного водителя с кратчайшим маршрутом до точки выдачи.",
      "Подтвердите получение заказа, проследите за поездкой и отметьте доставку.",
      "Откройте ссылку в соседней вкладке, чтобы увидеть прибытие машины и подтверждение доставки.",
    ]
  : [
      "Create a delivery. The nearest available driver is suggested by road distance to pickup.",
      "Confirm pickup, follow the van and mark the order delivered at the destination.",
      "Open tracking in a second tab to see the van approach and the delivery status change.",
    ];
const buttons = document.querySelectorAll("#roleswitch button");
function select(i) {
  buttons.forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  $("#desc").textContent = descriptions[i];
  $("#screen img").src = roles[i] + ".jpg";
  $("#screen img").alt = buttons[i].textContent;
  $("#screen").href = $("#open").href = "demo.html#" + roles[i] + "/1048";
}
buttons.forEach((b, i) => (b.onclick = () => select(i)));
select(0);
const dialog = $("dialog"),
  film = $("video");
$("#watch").onclick = () => {
  dialog.showModal();
  film.play().catch(() => {});
};
$("#close").onclick = () => dialog.close();
dialog.onclose = () => film.pause();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
