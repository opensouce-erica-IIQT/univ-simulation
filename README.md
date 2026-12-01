프로젝트 설명 – 대학생 미래 시뮬레이터
-
“졸업할 때, 나는 어떤 사람이 되어 있을까?”

대학생은 재학 중 다양한 선택과 기회를 마주하지만, 자신의 선택이 졸업 이후의 미래에 어떠한 영향을 미칠지 구체적으로 파악하기 어렵다. 
이러한 대학생들의 진로에 대한 막연함을 줄이고, 자신의 미래를 보다 구체적으로 그려볼 수 있도록 대학생 미래 시뮬레이터를 제작하였다.
본 프로젝트는 메인 페이지, 선택 페이지, 결과 페이지, 저장 페이지로 구성된다. 
사용자는 게임 캐릭터를 생성하듯 자신의 기본 프로필을 설정하고, 아르바이트, 자격증, 대외활동, 복수전공, 휴학, 어학연수 등 다양한 대학생활 활동을 선택할 수 있다. 
이후 사용자의 선택을 바탕으로 예상 졸업 시기, 예상 수입, 미래 역량 밸런스 등을 시각적으로 제공한다.
특히 경제력, 직무스펙, 학업깊이, 글로벌 역량, 여유라는 다섯 가지 지표를 활용하여 사용자의 선택에 따른 미래 모습을 표현하였다. 
또한 시뮬레이션 결과의 저장 및 비교 기능을 통해 여러 대학생활 계획을 비교하고 자신에게 적합한 방향을 탐색할 수 있도록 구성하였다.
기존의 일정 관리 서비스와 달리 단기적인 목표 달성이나 시간 관리보다는 장기적인 대학생활 설계에 중점을 두었다. 
또한 게임 요소와 시각적인 결과 분석을 활용하여 진로 설계라는 다소 무거운 주제에 쉽고 재미있게 접근할 수 있도록 하였다.
궁극적으로 본 프로젝트는 단순히 언제 졸업하는지를 보여주는 것이 아니라, 어떠한 경험과 역량을 갖춘 사람으로 졸업하게 될 것인지를 탐색하는 데 목적이 있다. 
이를 통해 대학생들이 진로에 대한 막연함을 줄이고 자신의 대학생활과 미래를 주체적으로 설계할 수 있도록 돕고자 하였다.


페이지 설명 및 Repo
-
– 메인 페이지

해당 페이지는 대학생 미래 시뮬레이터에서 사용자의 기초적인 정보를 입력하는 시작 페이지이다. 
우측 기본 프로필 항목에는 닉네임, 전공, 학년, 학기, 나이, 성별을 입력하게 구성하였으며, 남성을 선택할 시 군 복무 여부에 따른 선택지를 마련하여 결과 페이지에 영향이 갈 수 있게 설계하였다. 
좌측 Player card에는 사용자가 가볍게 대학생 미래 시뮬레이터를 접근 할 수 있도록 게임 캐릭터를 생성하듯이 제작하였고 성별에 따라 달라지도록 하였다.
남성의 경우 병역 상태에 따른 이스터에그를 추가하여 재미를 더했다. 
시뮬레이션 시작 버튼을 누르면 게임 캐릭터를 생성하는 느낌을 사용자에게 주기 위해서 로딩창을 더해 몰입감을 높였다. 

– 선택 페이지

해당 페이지는 대학생 미래 시뮬레이터에서 사용자의 대학생활 방향을 결정하는 핵심 페이지이다. 
아르바이트, 자격증, 대외활동, 복수전공, 휴학, 어학연수 등 6개의 카테고리로 구성하였으며, 토글 스위치를 활용해 선택한 활동의 세부 항목만 표시되도록 구현하였다. 
화면 왼쪽에는 초기 화면에서 생성한 사용자 프로필을 배치하여 디자인의 일관성을 유지하였다. 
단기적인 일정 관리보다는 장기적인 대학생활 설계에 중점을 두었으며, 결과 페이지와 연계하여 예상 졸업 시기와 미래의 자신의 모습을 확인할 수 있도록 설계하였다.

– 결과 페이지

해당 페이지는 시뮬레이션의 선택 페이지에서 아르바이트, 자격증, 대외활동, 복수전공, 휴학 그리고 어학연수 등의 선택지 구성을 통해 분석한 대학생 미래 시뮬레이션의 결과를 정리한 페이지이다. 
결과 페이지에서 미래 역량 밸런스 그래프는 시뮬레이션 시나리오 비교를 위해 자체 설계한 0~100점 척도의 가중치 모델로 계산된다. 
아무 활동도 선택하지 않은 기본 초기값(경제력 40, 직무스펙 45, 학업깊이 55, 글 로벌 40, 여유 80)에서 출발해 일반 대학생 평균선과 비교할 수 있도록 구성했다. 
이후 사용자가 선택한 활동(아르바이트, 자격증·대외활동, 복수전공, 휴학, 어학연 수)의 특성에 따라 관련 역량 점수는 가산되고 학업·비용·시간 부담이 큰 항목은 여유나 경제력이 차감되도록 하였고, 
마지막으로 모든 항목의 점수를 최소 20점 에서 최대 100점 사이로 보정해 그래프 축이 균형 있게 표현되도록 했다. 
또한 사용자가 여러 진로 시나리오를 번거롭게 다시 입력하지 않고도 변화를 직 관적으로 체감할 수 있도록, 결과 페이지에 시나리오·이미지 저장 기능과 비교 기능을 구현하였다. 
플랜 저장을 통해 결과를 남기고, 표· 막대그래프와 갤러리로 저장된 결과들을 한눈에 나란히 비교할 수 있게 했다. 
이를 통해 자신의 선택이 졸업 시기, 예상 수입, 역량 밸런스에 미치는 차이를 쉽게 파악할 수 있도록 구성한 것이다. 


Repo
-
-index.html : 메인 초기 화면

-select2.html : 대학생 미래 시뮬레이션 선택 페이지

-result.html : 시뮬레이션 결과 확인 페이지

-history.html : 시뮬레이션 결과 히스토리 확인 페이지

-assets : 이미지, 디자인 리소스



개발자 
-
이병규-Bangbang-99 (<img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/b8834cd1-ee14-4c40-92cb-17afe802fa33" />
)

백세영-squaresquarep-sketch (<img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/d1e9d05a-1b58-4fd9-9fea-78c75090bf8a" />
)

이윤아-summer77-afk (<img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/bd34dead-66a7-4221-9f4b-ce509c86eb4f" />
)

한승희-han6793-lgtm (<img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/d872f825-5508-47b1-b42b-30c43bca4bbf" />
)

임현수-a01048901229-dev (<img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/353b20da-26fd-4201-8550-67579f5194e4" />
)



commit 기록 및 요약
-


<img width="1006" height="1128" alt="image" src="https://github.com/user-attachments/assets/706f3366-087f-460c-8873-9817045f1958" />


 
1~4 : 테스트 브랜치 생성 및 커밋 연습 (Bangbang-99 <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/b8834cd1-ee14-4c40-92cb-17afe802fa33" /> / squaresquarep-sketch <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/d1e9d05a-1b58-4fd9-9fea-78c75090bf8a" /> / a01048901229-dev <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/353b20da-26fd-4201-8550-67579f5194e4" />)

5~10 : 메인 페이지용 브랜치 생성 및 커밋 (Bangbang-99 <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/b8834cd1-ee14-4c40-92cb-17afe802fa33" />)

11~15 : 선택 페이지용 브랜치 생성 및 커밋 (squaresquarep-sketch <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/d1e9d05a-1b58-4fd9-9fea-78c75090bf8a" /> / han6793-lgtm <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/d872f825-5508-47b1-b42b-30c43bca4bbf" />)

16~19 : 결과 페이지용 브랜치 생성 및 커밋 (summer77-afk <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/bd34dead-66a7-4221-9f4b-ce509c86eb4f" />
)

20~21 : 선택 페이지 디자인 수정 커밋 (squaresquarep-sketch <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/d1e9d05a-1b58-4fd9-9fea-78c75090bf8a" />)

22~23 : 결과 저장용 브랜치 생성 및 커밋 ( a01048901229-dev <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/353b20da-26fd-4201-8550-67579f5194e4" />)

24 : 결과 페이지 디자인 수정 커밋 (summer77-afk <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/bd34dead-66a7-4221-9f4b-ce509c86eb4f" />)

25~30 : 결과 저장 수정 커밋 ( a01048901229-dev <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/353b20da-26fd-4201-8550-67579f5194e4" />)

31 : 최종파일 커밋 (Bangbang-99 <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/b8834cd1-ee14-4c40-92cb-17afe802fa33" />)

38: Issue 1 없애기 위해 파일 이름 변경 커밋 (squaresquarep-sketch <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/d1e9d05a-1b58-4fd9-9fea-78c75090bf8a" />)

32~40 : README파일 생성 및 수정 커밋 (squaresquarep-sketch <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/d1e9d05a-1b58-4fd9-9fea-78c75090bf8a" />)

41~47 : main 브랜치 정리로 다른 파일들 이동 커밋 (squaresquarep-sketch <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/d1e9d05a-1b58-4fd9-9fea-78c75090bf8a" />)

48~50 : README파일 생성 및 수정 커밋 (squaresquarep-sketch <img width="18" height="18" alt="image" src="https://github.com/user-attachments/assets/d1e9d05a-1b58-4fd9-9fea-78c75090bf8a" />)

Issues 및 PR
-

단독/직접 브랜치 작업 위주로 진행하여 별도의 Issue/PR은 생성하지 않았으며, 브랜치 병합 및 커밋 단위로 버전을 관리함

+) 최종파일 커밋 후 생긴 문제를 Issue에 기록함

Issue 1 : 최종파일 생성 후 돌아가기 - parallel-u.html을 index.html으로 변경하여 해결



참고하면 좋은 자료
-

프로젝트 공유 문서 : https://docs.google.com/document/d/1e42E2yWQJiR-dZHthsWmFDBefgrn6YU5xWUHDA4aNcg/edit?tab=t.0

프로토타입 1 (by Manus) : https://parallelu-hrphuqmb.manus.space/ 

프로토타입 2 (by CODEX) : https://parallel-u-campus-lab.adaptablepoppy2.chatgpt.site

그 외 초기 화면 구상안 (초기화면 프로토타입)은 프로젝트 공유 문서 "프로토타입>아이디어" 문서 확인


깃허브 및 사이트 링크
-

깃허브 : https://github.com/opensouce-erica-IIQT/univ-simulation/tree/main

사이트 : https://opensouce-erica-iiqt.github.io/univ-simulation/
