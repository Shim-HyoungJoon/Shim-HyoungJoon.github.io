# 심형준 · HyoungJoon Shim

[한국어 포트폴리오](https://shim-hyoungjoon.github.io/) · [English portfolio](https://shim-hyoungjoon.github.io/?lang=en) · [이력서 PDF](https://shim-hyoungjoon.github.io/HyoungJoon-Shim-Resume-KO.pdf)

Orbit의 테스트 자동화, CueCraft Studio의 오디오 편집, 악성코드 선별 모델을 설계한 과정을 소개합니다. 각 프로젝트에서 구현한 코드와 평가 자료를 확인할 수 있습니다.

## Development

The site uses React, TypeScript, Vite, Tailwind CSS and locally bundled Pretendard and JetBrains Mono fonts. Use Node 22 and the checked-in lock file.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

On Windows, use `npm.cmd` when PowerShell blocks the npm script. The GitHub Pages workflow deploys successful builds on pushes to `main`. It sets `VITE_BASE` and `VITE_SITE_URL` for the target.

## Updating the portfolio

- Edit bilingual project entries, personal commit links, measurements and sources in `src/content/projects.ts`. Keep existing IDs for shared links like [Orbit](https://shim-hyoungjoon.github.io/?project=orbit). The first three entries are featured.
- Update contact details in `src/content/site.ts`, skills in `src/content/capabilities.ts` and the course archive in `src/content/kdt.ts`.
- Keep the public Korean résumé in `public/HyoungJoon-Shim-Resume-KO.pdf` in sync with the case studies.
- CueCraft’s EQ comparison runs in the browser with a synthesized, non-musical test impact. It never calls an inference API.
- Verify both languages, direct project links, back navigation, the image viewer, audio and résumé access after a change.
