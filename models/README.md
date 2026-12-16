# 3D 모델 (models/)
선생님이 Tripo 로 만든 모델을 줄여서 넣음(gltf-transform: 면 줄이기·그림 1024px·양자화).
| 파일 | 쓰는 곳 | 원본 → 넣은 것 |
|---|---|---|
| bigzombie.glb | 복도 좀비 앞 8마리(걷기 동작 5초 반복, 제자리 걷기판 walk-fixed) | 5.0MB·2.4만 면 → 0.74MB·약 9.5천 면 |
| ghost.glb | 복도 좀비 뒤 4마리(로봇 유령, 뼈대 + 「Menacing Ghost Hover」 동작) | 선생님이 줄여서 준 robotic-ghost-optimized 그대로(0.8MB·약 8.8천 면, 앞이 +Z) |
- 읽기: lib/GLTFLoader.js · lib/SkeletonUtils.js (three.js r128 examples, MIT).
- 마릿수·크기: play/corridor/index.html 의 `Z_N`(전체 수)·`Z_HULK`(큰 좀비 수, 나머지는 유령)·`Z_SIZE`.

| teacher.glb | 모든 게임의 체육 선생님(46차) — 걷기(Walk)·달리기(Run)·가만히(Idle) 동작 | 선생님이 준 pe-teacher-all.glb 그대로(1.05MB·약 1.1만 면) |
- 선생님 바꿔 끼우기: lib/teacher3d.js (`SE_T3D.wrap(g)`) — 상자 선생님을 숨기고 모델을 붙여 움직인 속도로 동작을 고름.
