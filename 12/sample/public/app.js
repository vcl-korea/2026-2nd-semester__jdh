// 할 일 정리 — 할 일을 적고 「추가」를 누르면 목록 맨 위에 생긴다.
// 목록은 브라우저(localStorage)에 남아서, 새로고침해도 그대로 보인다.
// 주소 끝에 ?reset=1 을 붙여 열면 목록을 비우고 처음 상태로 시작한다.

// 시연: 아래를 true 로 바꾸고 저장하면, 빈칸으로 「추가」를 눌러도 빈 줄이 생기는 오류가 생긴다.
// 그러면 TC-04 가 실패하는 모습을 두 방법으로 보여 줄 수 있다. 보여 준 뒤 false 로 돌려 둔다.
const BUG = false;

const KEY = "todos";
const form = document.getElementById("form");
const input = document.getElementById("todo");
const list = document.getElementById("list");
const error = document.getElementById("error");
const empty = document.getElementById("empty");

if (new URLSearchParams(location.search).has("reset")) {
  localStorage.removeItem(KEY);
  history.replaceState(null, "", "/");
}

function load() {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

function show() {
  const todos = load();
  list.innerHTML = "";
  for (const t of todos) {
    const li = document.createElement("li");
    li.textContent = t;
    list.appendChild(li);
  }
  empty.hidden = todos.length > 0;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text && !BUG) {
    error.hidden = false;
    input.focus();
    return;
  }
  error.hidden = true;
  localStorage.setItem(KEY, JSON.stringify([text, ...load()]));
  input.value = "";
  show();
});

show();
