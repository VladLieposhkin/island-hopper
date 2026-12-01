import fs from 'node:fs';
import path from 'node:path';
import { expect, test as base, type TestInfo } from '@playwright/test';

// Where evidence goes: .verification/issue-<n>/ for tests/evidence/issue-<n>.spec.ts,
// and test-results/evidence-example/ for anything else (such as example.spec.ts).
function evidenceFolder(testInfo: TestInfo) {
  const root = path.dirname(testInfo.config.configFile ?? process.cwd());
  const match = /^issue-(\d+)\.spec\.ts$/.exec(path.basename(testInfo.file));
  return match
    ? path.join(root, '.verification', `issue-${match[1]}`)
    : path.join(root, 'test-results', 'evidence-example');
}

function slug(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

type Evidence = {
  /** Saves a full-page screenshot as screenshots/<name>-<desktop|small-screen>.png. */
  shot: (name: string) => Promise<void>;
  saveVideo: void;
};

export const test = base.extend<Evidence>({
  // Playwright's fixture callback is named `provide` here, not `use`, so the React hooks
  // lint rule doesn't mistake it for React's use().
  shot: async ({ page }, provide, testInfo) => {
    const folder = path.join(evidenceFolder(testInfo), 'screenshots');
    await provide(async (name) => {
      await page.screenshot({ path: path.join(folder, `${slug(name)}-${testInfo.project.name}.png`), fullPage: true });
    });
  },

  // Saves each walkthrough's video as video/<test title>-<desktop|small-screen>.webm.
  saveVideo: [
    async ({ page }, provide, testInfo) => {
      await provide();
      const video = page.video();
      if (!video) return;
      await page.context().close(); // the video is only complete once the page closes
      const folder = path.join(evidenceFolder(testInfo), 'video');
      fs.mkdirSync(folder, { recursive: true });
      await video.saveAs(path.join(folder, `${slug(testInfo.title)}-${testInfo.project.name}.webm`));
    },
    { auto: true },
  ],
});

export { expect };
