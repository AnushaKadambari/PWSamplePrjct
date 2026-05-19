# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Visual\sampleVisual.spec.ts >> Visual Test
- Location: tests\Visual\sampleVisual.spec.ts:4:5

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  Expected an image 1280px by 720px, received 1100px by 900px. 4958 pixels (ratio 0.01 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 5000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - Expected an image 1280px by 720px, received 1100px by 900px. 4958 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - Expected an image 1280px by 720px, received 1100px by 900px. 4958 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - heading "Example Domain" [level=1] [ref=e3]
  - paragraph [ref=e4]: This domain is for use in documentation examples without needing permission. Avoid use in operations.
  - paragraph [ref=e5]:
    - link "Learn more" [ref=e6] [cursor=pointer]:
      - /url: https://iana.org/domains/example
```

# Test source

```ts
  1 | import { test, expect} from '@playwright/test'
  2 | 
  3 | test.use({ viewport: { width:1100, height:900}})
  4 | test('Visual Test', async({ page}) =>{
  5 | await page.goto ('https://example.com/')
> 6 | await expect(page).toHaveScreenshot()
    |                    ^ Error: expect(page).toHaveScreenshot(expected) failed
  7 | 
  8 | })
  9 | 
```