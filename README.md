# SWIC Korea 홈페이지 (www.sukwoo21.com)

SWIC Korea 회사 홈페이지의 원본 파일이에요. **이 저장소가 유일한 원본**이에요.
여기에 올리면(커밋) 몇 분 안에 홈페이지에 자동으로 반영돼요. 진행 상황은 위쪽 **Actions** 탭에서 볼 수 있어요.

---

## 수정 안내서

### 0. 기본: GitHub에서 파일 고치는 법
1. 고칠 파일을 눌러 열고, 오른쪽 위 **연필 아이콘(Edit)**을 눌러요.
2. 내용을 고친 뒤 **Commit changes**를 누르면 끝이에요.
3. 2~3분 뒤 홈페이지에서 확인해요. 바로 안 바뀌면 `Ctrl + F5`로 새로고침해 보세요.

> 파일 안의 `<!-- ... -->`와 `/* ... */`는 설명(주석)이에요. 화면에는 보이지 않아요.

### 1. 글자 바꾸기
| 바꿀 것 | 파일 |
|---|---|
| 각 페이지 본문 글 | 해당 페이지 파일 (예: `marine.html`). `<!-- ===== 본문 시작 ===== -->` 아래를 찾아요 |
| 상단 메뉴, 하위 메뉴 이름 | `js/layout.js` (NAV, SUB 목록) |
| 바닥글 문구, 저작권 연도 | `js/layout.js` (맨 아래 foot 부분) |
| REFERENCES 표 | `data/references.js` (안의 설명을 참고) |
| 연락처, 이메일 | `contact.html` |

### 2. 사진 바꾸기 / 추가하기 (WebP는 자동이에요)
- **바꾸기:** 같은 폴더에 **같은 파일 이름**의 JPG를 올려서 덮어써요.
  예: `img/2_Fabrication/m01.jpg`
- **추가하기:** `img/` 아래 알맞은 폴더에 JPG를 올리고, 페이지 파일에 `<img src="img/폴더/파일.jpg" alt="" loading="lazy">`를 넣어요.
- **WebP 파일은 손대지 마세요.** 올리면 자동으로 WebP를 다시 만들어 페이지에 연결해요. 이건 `.github/workflows/site.yml`과 `tools/images.py`가 해요.
- **사진 크기 권장:** 가로 1300px 이하, 파일 1MB 이하. 데이터가 느린 나라를 위한 기준이에요.
- **절대 올리지 말 것:** 원본 고해상도 사진, PSD 파일. 구글 드라이브 "!. Claude" 폴더에 보관해요.

**GitHub에서 사진 올리는 법:** 해당 폴더로 들어가서 **Add file → Upload files** → 파일을 끌어다 놓고 → **Commit changes**를 눌러요.

### 3. 페이지 구조 한눈에 보기
페이지 주소는 **파일 이름에서 `.html`을 뺀 것**이에요. 예: `offshore.html` → `www.sukwoo21.com/offshore`

| 파일 | 홈페이지 주소 | 내용 |
|---|---|---|
| `index.html` | www.sukwoo21.com | 메인 |
| `about.html` | /about | SWIC KOREA - 회사 소개 |
| `ims-policy.html`, `esg-policy.html`, `human-rights.html`, `code-of-ethics.html` | /ims-policy 등 | 정책 4개 |
| `quality-certificate.html` | /quality-certificate | 인증서 |
| `offshore.html`, `marine.html`, `plant.html`, `pipe-spool.html` | /offshore 등 | FABRICATION |
| `engineering.html` | /engineering | ENGINEERING |
| `facilities.html`, `headquarters.html`, `factory-1.html`, `factory-2.html` | /facilities 등 | FACILITIES (개요, 본사, 1공장, 2공장) |
| `qhse.html` | /qhse | QHSE |
| `contact.html` | /contact | CONTACT US |
| `privacy-policy.html`, `terms.html` | /privacy-policy, /terms | 개인정보처리방침, 이용약관 |

- **페이지 안에서 다른 페이지로 링크할 때**는 `.html` 없이 써요. 예: `<a href="offshore">`
- 새 페이지를 만들면 `sitemap.xml`에도 주소를 한 줄 추가해요.
| `css/site.css` | 디자인 (맨 위 목차 참고) |
| `js/site.js` | 슬라이드, 영상, 표 같은 동작 |
| `img/`, `images/` | 사진 / 로고·배경 |

### 4. 이런 건 지우거나 바꾸지 마세요
- `_headers`, `tools/cloudflare-build.sh`: Cloudflare 시험 배포(www.swic-int.com)용. `_headers`에 sukwoo21.com을 넣으면 안 돼요
- `naver6d08f372d9ec4715df8eb26fdf06f0c8.html`: 네이버 검색 등록 확인용 (구글은 가비아 DNS로 확인해서 파일이 필요 없어요)
- `robots.txt` 맨 아래 `#DaumWebMasterTool:` 줄: 다음 검색 등록 확인용
- 페이지 파일 이름: 바꾸면 홈페이지 주소가 바뀌어서 예전 링크와 검색 결과가 깨져요
- `.github/`, `tools/`: 자동 배포와 사진 변환
- `CNAME`(있다면): 도메인 연결 설정

### 5. 문제가 생기면
- **Actions 탭에 빨간 ✗가 떠요:** 마지막 수정에 오류가 있다는 뜻이에요. 홈페이지는 그 전 상태로 유지돼요.
- **되돌리기:** 파일 화면의 **History**에서 이전 버전을 확인하고 되돌릴 수 있어요.
- Claude에게 "GitHub 최근 변경 확인하고 고쳐줘"라고 요청해도 돼요.
