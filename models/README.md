# 3D 모델 (models/)
선생님이 Tripo 로 만든 모델을 줄여서 넣음(gltf-transform: 면 줄이기·그림 1024px·양자화).
| 파일 | 쓰는 곳 | 원본 → 넣은 것 |
|---|---|---|
| bigzombie.glb | 복도 좀비 앞 4마리(걷기 동작 5초 반복, 제자리 걷기판 walk-fixed) | 5.0MB·2.4만 면 → 0.74MB·약 9.5천 면 |
| ghost.glb | 복도 좀비 뒤 2마리(로봇 유령, 둥둥 뜸) | 3.6MB·5만 면 → 1.1MB·약 1만 면 |
- 읽기: lib/GLTFLoader.js · lib/SkeletonUtils.js (three.js r128 examples, MIT).
- 마릿수·크기: play/corridor/index.html 의 `Z_HULK`(큰 좀비 수, 나머지는 유령)·`Z_SIZE`.
