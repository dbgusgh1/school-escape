/* Firebase 설정 — 30명 실시간 연결(방 번호·대기실·팀별 공간)에 씁니다.
   Firebase 콘솔 > 프로젝트 설정(톱니바퀴) > 일반 > 내 앱 > "SDK 설정 및 구성"에 나오는 firebaseConfig 를
   아래 null 자리에 붙여 넣으세요.  예) window.SE_FIREBASE={ apiKey:"...", authDomain:"...", databaseURL:"...", projectId:"...", appId:"..." };
   - databaseURL 줄이 꼭 있어야 합니다(Realtime Database 를 먼저 만들어야 생깁니다).
   - Authentication 에서 "익명" 로그인을 켜고, firebase-rules.json 의 내용을 Realtime Database > 규칙 탭에 붙여 넣어 게시해야 합니다.
   null 그대로 두면 서버 없이 "이 기기의 탭끼리만" 연결되는 연습 모드로 동작합니다. */
window.SE_FIREBASE={
  apiKey:"AIzaSyDLh4Wijvuh3TpTNE5z5LRSQ7X0TBZ_ebE",
  authDomain:"school-escape-3863d.firebaseapp.com",
  databaseURL:"https://school-escape-3863d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId:"school-escape-3863d",
  storageBucket:"school-escape-3863d.firebasestorage.app",
  messagingSenderId:"490393401313",
  appId:"1:490393401313:web:e10cb0cfe8f263c9c2c4a0"
};
