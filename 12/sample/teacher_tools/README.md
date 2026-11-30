# 예비 완성본 (교사용 · 학생 ZIP에 들어가지 않음)

시연이 막힐 때 쓰는 완성본이다. `demo_requests.md`의 요청 1 · 2를 Codex(`codex exec`)로 실제로 돌려 나온 결과를 그대로 두었다(2026-12-01 Mac, 요청 2는 「동작마다 1초」 · 「HTML 보고서」 줄을 넣은 판).
샌드박스 밖에서 `npm test`로 5 passed(약 16초), `playwright-report/index.html` 생성을 확인했다. `public/app.js`의 `BUG = true`면 예외 흐름 TC가 실패한다. ego browser로도 TC 다섯이 예상대로 보였다.

- `test_cases.md`: 요청 1의 결과. `docs/`에 넣는다.
- `tests/todo.spec.js` · `playwright.config.js`: 요청 2의 결과. 프로젝트 맨 위에 넣는다. 설정은 Mac Chrome(`channel: 'chrome'`) · `headless: false` · `slowMo: 1000` · HTML 보고서(`open: 'never'`)다. Windows에서는 `channel`을 `'msedge'`로 바꾼다.
- `package.json`: `@playwright/test`와 `npm test`가 들어 있는 판. 프로젝트 맨 위 것과 바꾼 뒤 `npm install`.
- 보고서 열기: `npx playwright show-report`, 닫기: 터미널에서 `Ctrl+C`.
