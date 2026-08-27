<img width="1429" height="821" alt="image" src="https://github.com/user-attachments/assets/f66c1209-935a-42b1-ba40-57a1e9d1110a" />
# Vue Hands on 과제

PDF의 Hands on 과제를 따라 하면서 만든 프로젝트임 Axios로 날씨 API를 연결하고,
JSONPlaceholder로 CRUD를 연습한 다음 Element Plus를 적용해 화면을 구성했음 !

## 1. 실행 방법

프로젝트 폴더에서 아래 명령어 실행

```bash
npm install
npm run dev -- --port 3001
```

브라우저에서 `http://localhost:3001`로 접속하면 됨. Vite 기본 포트로 실행하면
`http://localhost:5173`으로 접속하면 룰루랄라

## 2. 구현 기능

### Axios 날씨 조회

- 도시 이름을 입력하면 OpenWeatherMap에서 현재 날씨를 조회~
- Axios `get()`으로 JSON 응답을 받아 화면에 표시하였습니당
- 기온, 체감 온도, 날씨 상태, 습도, 풍속을 슝슝
- 섭씨와 화씨 단위 전환도 같이 적용!

### JSONPlaceholder CRUD

- GET으로 게시글 목록 조회
- POST로 새 게시글 등록
- PUT으로 게시글 제목 수정
- DELETE로 게시글 삭제

### Element Plus 적용

- 이메일 형식을 확인하는 회원가입 폼 구성!
- 이용약관 동의 여부 확인
- 구매 수량과 별점 입력 기능 넣었쮸
- `ElMessage` 알림 적용!
- `ElMessageBox` 삭제 확인창 적용
- `el-progress`로 다운로드 진행률 표시
- OpenWeather 날씨 조회 화면에도 적용

### Pixel Globe 추가 기능(해당 부분은 전부 AI 로 제작, 제 생각대로 안나왔습니다 퀄리티 너무 떨어짐 ㅠ)

![Pixel Globe 실행 화면](./image.png)

- `/pixel-globe` 경로에 CSS 3D 효과를 적용한 픽셀풍 지구본 화면 추가하였습니다
- Seoul, Tokyo, London, New York, Paris, Toronto, Dubai, Singapore, Sydney, São Paulo 도시 핀을 선택할 수 있게 구성하였구요
- 도시 핀은 실제 위도·경도 값을 기준으로 지구본 위에 배치하고
- 도시를 선택하면 이중 웹 라인, 이동 잔상, 픽셀 거미 히어로, 도착 효과가 순서대로 보이도록 구현시켜보았어요
- 히어로는 비대칭 2단 포즈와 몸 흔들림 애니메이션을 사용해 이동 중 실제로 움직이는 것처럼 보이게 했음
- 양손 웹 슈터에서 여러 가닥의 거미줄이 발사되는 효과를 추가했음, 이게 너무 보잘 것없어요 ㅋㅋ...
- 지구본 내부 경도선과 대륙 레이어를 계속 움직이고, 대기권·레이더·위성 애니메이션을 추가
- 회전 일시정지 버튼을 넣어 애니메이션을 직접 제어할 수 있게 했는데, 뭐 의미가 없네요
- 별도 이미지 파일 없이 SVG와 CSS로 픽셀 그래픽을 구성했습니당

## 3. 확인할 화면

- `/axios-weather`: OpenWeatherMap 실시간 날씨 조회 할 수 있도록 하였구
- `/axios-json`: JSONPlaceholder CRUD
- `/ui-library`: Element Plus와 날씨 API를 같이 사용한 화면 !
- `/pixel-globe`: 도시 선택과 픽셀 히어로 이동 애니메이션을 확인하는 화면 !

## 4. API 키 설정

OpenWeatherMap API를 사용하려면 프로젝트 루트에 `.env.local` 파일을 만들고 아래처럼 작성하면 하면 끝 ~

```env
VITE_OPENWEATHER_API_KEY=발급받은_API_키
```

`.env.local`에는 API 키가 들어가기 때문에 커밋하지 않도록 `.gitignore`에 추가~

## 5. Postman 테스트 방법

Postman에서 `postman/Skala-Vue-Axios.postman_collection.json` 파일을 Import !
컬렉션 변수의 `openweather_api_key`에 발급받은 키를 입력한 뒤 OpenWeather 요청 실행하면 쨔라라 ~

JSONPlaceholder 요청은 별도 키 없이 GET, POST, PUT, DELETE 테스트 가능

## 6. 직접 개발한 범위

기존 프로젝트 구조를 확인하고 어떤 화면에 기능을 연결할지는 직접 판단했습니다
날씨 화면 구성, API 요청에 사용할 도시와 응답 항목, 화면 문구, Element Plus 컴포넌트 조합,
오류가 났을 때 보여줄 메시지도 직접 정리 !!

코드 따라쳐보면서 잘 되는지 구현되었고 오류가 떳을때, AI를 활용하는 식으로 진행하였습니다 !

API 응답을 직접 확인하고 결과에 맞게 코드를 수정하면서 화면이 동작하는지 확인!!
API 키 오류, 포트 문제, 컴포넌트 이벤트 전달 문제도 로그와 결과를 확인하면서 수정!!

## 7. 생성형 AI를 사용한 범위

솔직히 Vue가 처음이라 혼자서 어렵다고 판단되는 부분은 생성형 AI를 사용해서 작성했숩니다.

- Axios 인스턴스와 비동기 요청 코드 작성 방법을 도움받았음.
- `.env.local` 환경변수 연결 방법을 도움받았음.
- OpenWeatherMap 응답 구조를 확인하는 데 도움받았음.
- Element Plus 컴포넌트와 `ElMessage`, `ElMessageBox` 사용 방법을 도움받았음.
- API 로딩·성공·실패 상태를 나누는 방법을 도움받았음.
- Postman Collection JSON 형식 작성 방법을 도움받았음.
- 오류 원인 확인과 수정 방향을 도움받았음.

AI가 작성한 코드를 그대로 사용하지 않고 프로젝트에 맞게 경로와 문구를 바꾸고 직접 실행해
보면서 수정했습니다 그래도 Vue가 처음이라 구조를 이해하는 데 도움을 많이 받았음 !!!

## 8. OpenWeather API 401 오류 해결 과정

처음 API를 호출했을 때 `Invalid API key`라는 HTTP 401 오류가 발생했었는데요 주변 분들께 여쭤보니 코드와 요청 주소를
확인한 뒤 키가 아직 활성화되지 않은 문제로가 발생해서 시간이 지난 후 같은 요청을 다시 실행했고,
서울 데이터가 HTTP 200으로 정상 응답되는 것을 확인했음!

## 9. localhost 포트 문제

Vite 기본 포트는 5173인데 3001로 접속하려고 해서 연결되지 않는 경우가 있었음!
개발 서버를 종료한 뒤에는 localhost에 접속할 수 없다는 것도 확인했음. 아래처럼 실행하면
3001 포트를 사용할 수 있었습니다 ~

```bash
npm run dev -- --port 3001
```

## 10. 상세보기 이벤트 오류 수정 과정

날씨 카드의 상세보기 버튼에서 정의되지 않은 `city` 변수를 전달햄 카드 props에 있는
`props.city`를 전달하도록 수정해서 동적 라우트가 정상적으로 열리게 했음 !

## 11. Postman 실행 환경 문제

현재 개발 환경에는 Postman 실행 프로그램이 설치되어 있지 않았숩니다잉 대신 Postman에서 바로
Import할 수 있는 Collection 파일을 만들고, 같은 HTTP 요청을 명령어로 실행해 API 응답을 확인했습니당

## 12. Element Plus 번들 경고

Element Plus를 PDF 예제처럼 전역 등록했기 때문에 production build에서 번들 크기 경고가
표시 솨라락, 빌드 실패는 아니며, 실제 배포하게 되면 필요한 컴포넌트만 선택 등록하는 방식으로 줄일 수 있었습니당

## 13. 작업하면서 느낀 점

처음에는 화면에 데이터를 표시하는 것과 실제 API에서 데이터를 받아오는 것이 비슷할 거라고
생각했습니다 직접 해보니 로딩 중인지, 요청이 실패했는지, 응답 데이터가 어떤 구조인지까지 같이
처리해야 해서 생각보다 확인할 부분이 많았던것 같아요 ㅠ 그리고 API키가 바로 활섣화가 안되어서 조금 당황했음 !

이번 과제를 하면서 Vue 컴포넌트 안에서 상태를 관리하는 것뿐 아니라 외부 API와 UI 라이브러리를
연결하는 흐름도 조금 이해하게 되었슙니당 ~~~

### 확인 명령어

```bash
npm run lint
npm run build
```

## 14. Hands-on 진행 내용 (250~274페이지)

### 소스 코드 품질 관리

- ESLint에 엄격한 비교 연산자 사용 규칙(`eqeqeq`) 추가 !
- 개발 중 확인을 위한 `console.log`는 허용하도록 설정해보았습니다
- `npm run lint` 실행해서 현재 소스 코드의 오류와 경고가 없는 것 확인 !!

### Prettier 설정

- 프로젝트 루트에 `.prettierrc.json` 추가했습니당
- `npm run format`으로 `src` 아래 Vue, JavaScript 파일을 정리할 수 있게 해놓았습니다

### Vite 설정

- 앞서 사용하던 접속 주소를 유지하기 위해 Vite 개발 서버 포트를 3001번으로 설정했습니다, 수정중에 포트를 잘못건드렸더니 계속 오류가 뜨더라구요
- 개발 서버 실행 시 브라우저가 열리도록 `open: true` 설정~

### 환경 변수와 빌드

- `.env.staging`과 `.env.production`에 `VITE_API_URL`을 각각 작성했습니다 키가 유출되면 안되기때문에 ~
- `import.meta.env.VITE_API_URL` 값을 Axios 날씨 화면에서 확인할 수 있도록 로그를 추가 !
- 아래 명령어로 환경별 빌드를 실행할 수 있게 설정 !

```bash
npm run build:staging
npm run build:production
```

### Weather 배포 전 점검

- API 키는 `.env.local`에 두고 `.gitignore`로 Git에 올라가지 않도록 유지했습니다
- 배포 전에 `npm run lint`와 `npm run build`를 실행해서 코드 오류와 빌드 오류를 확인하는 흐름으로 정리!
- 빌드된 `dist` 폴더를 정적 호스팅 서버에 올릴 수 있는 형태까지 확인 완료 후 배포 진행 하였습니다
