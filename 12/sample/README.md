# 12회 테스트 시연 프로젝트 · 할 일 정리

교과서 12 「서비스 테스트하기」에서 보여 주는 작은 프로젝트다. 처음에는 서비스와 사용자 흐름(`docs/user_flow.md`)만 들어 있다.
테스트 시나리오와 테스트 코드는 시연하면서 Codex가 만든다.

## 들어 있는 것

- `server.js` · `public/`: 할 일 정리 서비스. 할 일을 적고 「추가」를 누르면 목록 맨 위에 생긴다.
- `docs/user_flow.md`: 이 서비스의 사용자 흐름(대표 흐름 · 예외 흐름).
- `demo_requests.md`: Codex에게 차례로 보낼 요청문 세 개.

## 시연 순서

1. VS Code에서 이 폴더를 열고, 터미널에서 서비스를 켠다. 따로 설치할 것은 없다.

   ```
   npm run dev
   ```

   브라우저에서 `http://localhost:3000`이 열리면 된다. 끌 때는 터미널에서 `Ctrl+C`.
2. **테스트 시나리오:** `demo_requests.md`의 요청 1을 보낸다. `docs/test_cases.md`가 생기면 `Ctrl+Shift+V`로 읽는다.
3. **방법 1 · Playwright:** 요청 2를 보낸다. Codex가 Playwright를 설치하고 `tests/`에 테스트 코드를 만든 뒤, 샌드박스 밖 실행 승인 카드를 띄운다. 「한 번만 허용」을 누르면 브라우저 창이 열리고 TC가 1초에 한 동작씩 눌린다. 끝나면 `npx playwright show-report`로 HTML 보고서를 연다(닫기는 `Ctrl+C`).
4. **방법 2 · ego browser:** 요청 3을 보낸다. ego(lite) 설치와 Codex 「전체 권한」이 필요하다. 시연이 끝나면 권한을 「승인 요청」으로 돌린다.

## 실패도 보여 주기

`public/app.js` 위쪽의 `const BUG = false;`를 `true`로 바꾸고 저장하면, 빈칸으로 「추가」를 눌러도 빈 줄이 생긴다.
이 상태에서 방법 1 · 2를 다시 하면 예외 흐름 TC가 실패한다. 보여 준 뒤 `false`로 돌려 둔다.
