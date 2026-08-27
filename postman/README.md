# Postman 테스트

1. Postman에서 `Skala-Vue-Axios.postman_collection.json`을 Import합니다.
2. Collection Variables에서 `openweather_api_key`에 발급받은 키를 입력합니다.
3. `OpenWeather - Current Weather` 요청을 실행합니다.
4. JSONPlaceholder 요청은 키 없이 GET, POST, PUT, DELETE를 실행할 수 있습니다.

API 키는 컬렉션 파일에 저장하지 않습니다. Vue 앱은 프로젝트 루트의 `.env.local`에
`VITE_OPENWEATHER_API_KEY`로 저장하고, `.gitignore`에 의해 커밋되지 않도록 구성되어 있습니다.
