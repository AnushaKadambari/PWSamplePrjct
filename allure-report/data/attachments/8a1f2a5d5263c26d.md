# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: toolTip.spec.ts >> Autocomplete Tests
- Location: tests\toolTip.spec.ts:13:5

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('.demo-frame').contentFrame().locator('ul#ui-id-l li')
Expected: 4
Received: 0
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" with timeout 5000ms
  - waiting for locator('.demo-frame').contentFrame().locator('ul#ui-id-l li')
    8 × locator resolved to 0 elements
      - unexpected value "0"

```

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  locator('.demo-frame').contentFrame().locator('#tags')
Expected: "JavaScript"
Received: "as"
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" with timeout 5000ms
  - waiting for locator('.demo-frame').contentFrame().locator('#tags')
    8 × locator resolved to <input id="tags" autocomplete="off" class="ui-autocomplete-input"/>
      - unexpected value "as"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - navigation [ref=e4]:
      - generic:
        - list [ref=e5]:
          - listitem [ref=e6] [cursor=pointer]:
            - link "jQuery" [ref=e7]:
              - /url: https://jquery.com/
          - listitem [ref=e8] [cursor=pointer]:
            - link "jQuery UI" [ref=e9]:
              - /url: https://jqueryui.com/
          - listitem [ref=e10] [cursor=pointer]:
            - link "jQuery Mobile" [ref=e11]:
              - /url: https://jquerymobile.com/
          - listitem [ref=e12] [cursor=pointer]:
            - link "Sizzle" [ref=e13]:
              - /url: https://sizzlejs.com/
          - listitem [ref=e14] [cursor=pointer]:
            - link "QUnit" [ref=e15]:
              - /url: https://qunitjs.com/
        - list [ref=e16]:
          - listitem [ref=e17] [cursor=pointer]:
            - link "Plugins" [ref=e18]:
              - /url: https://plugins.jquery.com/
          - listitem [ref=e19] [cursor=pointer]:
            - link "Contribute" [ref=e20]:
              - /url: https://contribute.jquery.org/
          - listitem [ref=e21] [cursor=pointer]:
            - link "Events" [ref=e22]:
              - /url: https://events.jquery.org/
          - listitem [ref=e23] [cursor=pointer]:
            - link "Support" [ref=e24]:
              - /url: https://jquery.com/support/
          - listitem [ref=e25] [cursor=pointer]:
            - link "OpenJS Foundation" [ref=e26]:
              - /url: https://openjsf.org/
  - generic [ref=e27]:
    - heading "jQuery UI" [level=2] [ref=e29]:
      - link "jQuery UI" [ref=e30] [cursor=pointer]:
        - /url: /
    - navigation [ref=e31]:
      - menu "Navigation" [ref=e32]:
        - listitem [ref=e33]:
          - link "Demos" [ref=e34] [cursor=pointer]:
            - /url: https://jqueryui.com/demos/
        - listitem [ref=e35]:
          - link "Download" [ref=e36] [cursor=pointer]:
            - /url: https://jqueryui.com/download/
        - listitem [ref=e37]:
          - link "API Documentation" [ref=e38] [cursor=pointer]:
            - /url: https://api.jqueryui.com/
        - listitem [ref=e39]:
          - link "Themes" [ref=e40] [cursor=pointer]:
            - /url: https://jqueryui.com/themeroller/
        - listitem [ref=e41]:
          - link "Development" [ref=e42] [cursor=pointer]:
            - /url: https://jqueryui.com/development/
        - listitem [ref=e43]:
          - link "Support" [ref=e44] [cursor=pointer]:
            - /url: https://jqueryui.com/support/
        - listitem [ref=e45]:
          - link "Blog" [ref=e46] [cursor=pointer]:
            - /url: https://blog.jqueryui.com/
        - listitem [ref=e47]:
          - link "About" [ref=e48] [cursor=pointer]:
            - /url: https://jqueryui.com/about/
      - search [ref=e49]:
        - searchbox "Search jQuery UI" [ref=e50]
        - button [ref=e51] [cursor=pointer]
        - text: /
    - generic [ref=e53]:
      - generic [ref=e54]:
        - heading "Autocomplete" [level=1] [ref=e55]
        - separator [ref=e56]
        - paragraph [ref=e57]: Enables users to quickly find and select from a pre-populated list of values as they type, leveraging searching and filtering.
        - generic [ref=e58]:
          - heading "Examples" [level=2] [ref=e59]
          - list [ref=e60]:
            - listitem [ref=e61]:
              - link "Default functionality" [ref=e62] [cursor=pointer]:
                - /url: /resources/demos/autocomplete/default.html
            - listitem [ref=e63]:
              - link "Accent folding" [ref=e64] [cursor=pointer]:
                - /url: /resources/demos/autocomplete/folding.html
            - listitem [ref=e65]:
              - link "Categories" [ref=e66] [cursor=pointer]:
                - /url: /resources/demos/autocomplete/categories.html
            - listitem [ref=e67]:
              - link "Combobox" [ref=e68] [cursor=pointer]:
                - /url: /resources/demos/autocomplete/combobox.html
            - listitem [ref=e69]:
              - link "Custom data and display" [ref=e70] [cursor=pointer]:
                - /url: /resources/demos/autocomplete/custom-data.html
            - listitem [ref=e71]:
              - link "Multiple values" [ref=e72] [cursor=pointer]:
                - /url: /resources/demos/autocomplete/multiple.html
            - listitem [ref=e73]:
              - link "Multiple, remote" [ref=e74] [cursor=pointer]:
                - /url: /resources/demos/autocomplete/multiple-remote.html
            - listitem [ref=e75]:
              - link "Remote datasource" [ref=e76] [cursor=pointer]:
                - /url: /resources/demos/autocomplete/remote.html
            - listitem [ref=e77]:
              - link "Remote JSONP datasource" [ref=e78] [cursor=pointer]:
                - /url: /resources/demos/autocomplete/remote-jsonp.html
            - listitem [ref=e79]:
              - link "Remote with caching" [ref=e80] [cursor=pointer]:
                - /url: /resources/demos/autocomplete/remote-with-cache.html
            - listitem [ref=e81]:
              - link "Scrollable results" [ref=e82] [cursor=pointer]:
                - /url: /resources/demos/autocomplete/maxheight.html
            - listitem [ref=e83]:
              - link "XML data parsed once" [ref=e84] [cursor=pointer]:
                - /url: /resources/demos/autocomplete/xml.html
        - iframe [active] [ref=e85]:
          - generic [ref=f1e1]:
            - generic [ref=f1e2]:
              - text: "Tags:"
              - textbox "Tags:" [active] [ref=f1e3]: as
            - list [ref=f1e4]:
              - listitem [ref=f1e5] [cursor=pointer]:
                - generic [ref=f1e6]: Asp
              - listitem [ref=f1e7] [cursor=pointer]:
                - generic [ref=f1e8]: BASIC
              - listitem [ref=f1e9] [cursor=pointer]:
                - generic [ref=f1e10]: Haskell
              - listitem [ref=f1e11] [cursor=pointer]:
                - generic [ref=f1e12]: JavaScript
            - status [ref=f1e13]:
              - generic [ref=f1e14]: 4 results are available, use up and down arrow keys to navigate.
        - generic [ref=e86]:
          - paragraph [ref=e87]: The Autocomplete widgets provides suggestions while you type into the field. Here the suggestions are tags for programming languages, give "ja" (for Java or JavaScript) a try.
          - paragraph [ref=e88]: The datasource is a simple JavaScript array, provided to the widget using the source-option.
        - generic [ref=e90] [cursor=pointer]:
          - generic [ref=e91]: 
          - text: view source
        - paragraph [ref=e92]:
          - text: Want to learn more about the autocomplete widget? Check out the
          - link "API documentation" [ref=e93] [cursor=pointer]:
            - /url: https://api.jqueryui.com/autocomplete/
          - text: .
      - complementary [ref=e94]:
        - complementary [ref=e95]:
          - heading "Interactions" [level=3] [ref=e96]
          - list [ref=e97]:
            - listitem [ref=e98]:
              - link "Draggable" [ref=e99] [cursor=pointer]:
                - /url: https://jqueryui.com/draggable/
            - listitem [ref=e100]:
              - link "Droppable" [ref=e101] [cursor=pointer]:
                - /url: https://jqueryui.com/droppable/
            - listitem [ref=e102]:
              - link "Resizable" [ref=e103] [cursor=pointer]:
                - /url: https://jqueryui.com/resizable/
            - listitem [ref=e104]:
              - link "Selectable" [ref=e105] [cursor=pointer]:
                - /url: https://jqueryui.com/selectable/
            - listitem [ref=e106]:
              - link "Sortable" [ref=e107] [cursor=pointer]:
                - /url: https://jqueryui.com/sortable/
        - complementary [ref=e108]:
          - heading "Widgets" [level=3] [ref=e109]
          - list [ref=e110]:
            - listitem [ref=e111]:
              - link "Accordion" [ref=e112] [cursor=pointer]:
                - /url: https://jqueryui.com/accordion/
            - listitem [ref=e113]:
              - link "Autocomplete" [ref=e114] [cursor=pointer]:
                - /url: https://jqueryui.com/autocomplete/
            - listitem [ref=e115]:
              - link "Button" [ref=e116] [cursor=pointer]:
                - /url: https://jqueryui.com/button/
            - listitem [ref=e117]:
              - link "Checkboxradio" [ref=e118] [cursor=pointer]:
                - /url: https://jqueryui.com/checkboxradio/
            - listitem [ref=e119]:
              - link "Controlgroup" [ref=e120] [cursor=pointer]:
                - /url: https://jqueryui.com/controlgroup/
            - listitem [ref=e121]:
              - link "Datepicker" [ref=e122] [cursor=pointer]:
                - /url: https://jqueryui.com/datepicker/
            - listitem [ref=e123]:
              - link "Dialog" [ref=e124] [cursor=pointer]:
                - /url: https://jqueryui.com/dialog/
            - listitem [ref=e125]:
              - link "Menu" [ref=e126] [cursor=pointer]:
                - /url: https://jqueryui.com/menu/
            - listitem [ref=e127]:
              - link "Progressbar" [ref=e128] [cursor=pointer]:
                - /url: https://jqueryui.com/progressbar/
            - listitem [ref=e129]:
              - link "Selectmenu" [ref=e130] [cursor=pointer]:
                - /url: https://jqueryui.com/selectmenu/
            - listitem [ref=e131]:
              - link "Slider" [ref=e132] [cursor=pointer]:
                - /url: https://jqueryui.com/slider/
            - listitem [ref=e133]:
              - link "Spinner" [ref=e134] [cursor=pointer]:
                - /url: https://jqueryui.com/spinner/
            - listitem [ref=e135]:
              - link "Tabs" [ref=e136] [cursor=pointer]:
                - /url: https://jqueryui.com/tabs/
            - listitem [ref=e137]:
              - link "Tooltip" [ref=e138] [cursor=pointer]:
                - /url: https://jqueryui.com/tooltip/
        - complementary [ref=e139]:
          - heading "Effects" [level=3] [ref=e140]
          - list [ref=e141]:
            - listitem [ref=e142]:
              - link "Add Class" [ref=e143] [cursor=pointer]:
                - /url: https://jqueryui.com/addClass/
            - listitem [ref=e144]:
              - link "Color Animation" [ref=e145] [cursor=pointer]:
                - /url: https://jqueryui.com/animate/
            - listitem [ref=e146]:
              - link "Easing" [ref=e147] [cursor=pointer]:
                - /url: https://jqueryui.com/easing/
            - listitem [ref=e148]:
              - link "Effect" [ref=e149] [cursor=pointer]:
                - /url: https://jqueryui.com/effect/
            - listitem [ref=e150]:
              - link "Hide" [ref=e151] [cursor=pointer]:
                - /url: https://jqueryui.com/hide/
            - listitem [ref=e152]:
              - link "Remove Class" [ref=e153] [cursor=pointer]:
                - /url: https://jqueryui.com/removeClass/
            - listitem [ref=e154]:
              - link "Show" [ref=e155] [cursor=pointer]:
                - /url: https://jqueryui.com/show/
            - listitem [ref=e156]:
              - link "Switch Class" [ref=e157] [cursor=pointer]:
                - /url: https://jqueryui.com/switchClass/
            - listitem [ref=e158]:
              - link "Toggle" [ref=e159] [cursor=pointer]:
                - /url: https://jqueryui.com/toggle/
            - listitem [ref=e160]:
              - link "Toggle Class" [ref=e161] [cursor=pointer]:
                - /url: https://jqueryui.com/toggleClass/
        - complementary [ref=e162]:
          - heading "Utilities" [level=3] [ref=e163]
          - list [ref=e164]:
            - listitem [ref=e165]:
              - link "Position" [ref=e166] [cursor=pointer]:
                - /url: https://jqueryui.com/position/
            - listitem [ref=e167]:
              - link "Widget Factory" [ref=e168] [cursor=pointer]:
                - /url: https://jqueryui.com/widget/
        - complementary [ref=e169]:
          - heading "Meta" [level=3] [ref=e170]
          - list [ref=e171]:
            - listitem [ref=e172]:
              - link "About jQuery UI" [ref=e173] [cursor=pointer]:
                - /url: https://jqueryui.com/about/
            - listitem [ref=e174]:
              - link "Browser Support" [ref=e175] [cursor=pointer]:
                - /url: https://jqueryui.com/browser-support/
            - listitem [ref=e176]:
              - link "Development Center" [ref=e177] [cursor=pointer]:
                - /url: https://jqueryui.com/development/
            - listitem [ref=e178]:
              - link "jQuery UI Changelogs" [ref=e179] [cursor=pointer]:
                - /url: https://jqueryui.com/changelog/
            - listitem [ref=e180]:
              - link "jQuery UI Upgrade Guides" [ref=e181] [cursor=pointer]:
                - /url: https://jqueryui.com/upgrade-guide/
            - listitem [ref=e182]:
              - link "Support Center" [ref=e183] [cursor=pointer]:
                - /url: https://jqueryui.com/support/
  - contentinfo [ref=e184]:
    - generic [ref=e185]:
      - generic [ref=e187]:
        - heading "Books" [level=3] [ref=e188]:
          - generic [ref=e189]: Books
        - list [ref=e190]:
          - listitem [ref=e191]:
            - link "jQuery UI in Action by TJ VanToll jQuery UI in Action TJ VanToll" [ref=e192] [cursor=pointer]:
              - /url: https://www.manning.com/books/jquery-ui-in-action
              - img "jQuery UI in Action by TJ VanToll" [ref=e194]
              - strong [ref=e195]: jQuery UI in Action
              - generic [ref=e196]: TJ VanToll
          - listitem [ref=e197]:
            - link "jQuery UI Themes by Adam Boduch jQuery UI Themes Adam Boduch" [ref=e198] [cursor=pointer]:
              - /url: https://www.packtpub.com/web-development/jquery-ui-themes-beginners-guide
              - img "jQuery UI Themes by Adam Boduch" [ref=e199]
              - text: jQuery UI Themes
              - generic [ref=e200]: Adam Boduch
          - listitem [ref=e201]:
            - link "jQuery UI Cookbook by Adam Boduch jQuery UI Cookbook Adam Boduch" [ref=e202] [cursor=pointer]:
              - /url: https://www.packtpub.com/web-development/jquery-ui-cookbook
              - img "jQuery UI Cookbook by Adam Boduch" [ref=e203]
              - text: jQuery UI Cookbook
              - generic [ref=e204]: Adam Boduch
      - generic [ref=e205]:
        - list [ref=e206]:
          - listitem [ref=e207]:
            - link " Learning Center" [ref=e208] [cursor=pointer]:
              - /url: https://learn.jquery.com/
          - listitem [ref=e209]:
            - link " Chat" [ref=e210] [cursor=pointer]:
              - /url: https://jquery.com/support/
          - listitem [ref=e211]:
            - link " Twitter" [ref=e212] [cursor=pointer]:
              - /url: https://twitter.com/jqueryui
          - listitem [ref=e213]:
            - link " GitHub" [ref=e214] [cursor=pointer]:
              - /url: https://github.com/jquery
        - paragraph [ref=e215]:
          - text: Copyright 2026
          - link "OpenJS Foundation" [ref=e216] [cursor=pointer]:
            - /url: https://openjsf.org/
          - text: and jQuery contributors. All rights reserved. See
          - link "jQuery License" [ref=e217] [cursor=pointer]:
            - /url: https://jquery.com/license/
          - text: for more information. The
          - link "OpenJS Foundation" [ref=e218] [cursor=pointer]:
            - /url: https://openjsf.org/
          - text: has registered trademarks and uses trademarks. For a list of trademarks of the
          - link "OpenJS Foundation" [ref=e219] [cursor=pointer]:
            - /url: https://openjsf.org/
          - text: ", please see our"
          - link "Trademark Policy" [ref=e220] [cursor=pointer]:
            - /url: https://trademark-policy.openjsf.org/
          - text: and
          - link "Trademark List" [ref=e221] [cursor=pointer]:
            - /url: https://trademark-list.openjsf.org/
          - text: . Trademarks and logos not indicated on the
          - link "list of OpenJS Foundation trademarks" [ref=e222] [cursor=pointer]:
            - /url: https://trademark-list.openjsf.org/
          - text: are trademarks™ or registered® trademarks of their respective holders. Use of them does not imply any affiliation with or endorsement by them. OpenJS Foundation
          - link "Terms of Use" [ref=e223] [cursor=pointer]:
            - /url: https://terms-of-use.openjsf.org/
          - text: ","
          - link "Privacy" [ref=e224] [cursor=pointer]:
            - /url: https://privacy-policy.openjsf.org/
          - text: ","
          - link "Code of Conduct" [ref=e225] [cursor=pointer]:
            - /url: https://code-of-conduct.openjsf.org/
          - text: ", and"
          - link "Cookie" [ref=e226] [cursor=pointer]:
            - /url: https://www.linuxfoundation.org/cookies
          - text: Policies also apply.
        - paragraph [ref=e227]:
          - link "Web hosting by Digital Ocean" [ref=e228] [cursor=pointer]:
            - /url: https://www.digitalocean.com
          - text: "|"
          - link "CDN by Fastly" [ref=e229] [cursor=pointer]:
            - /url: https://www.fastly.com/
          - text: "|"
          - link "Powered by WordPress" [ref=e230] [cursor=pointer]:
            - /url: https://wordpress.org/
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | 
  3  | test('Iframe and toolTip Tests', async({page}) => {
  4  |     await page.goto('https://jqueryui.com/tooltip/')
  5  |     const frameOne = page.frameLocator('.demo-frame')
  6  |     const ageInp = frameOne.locator('age')
  7  |     await ageInp.hover()
  8  |     const toolTip = frameOne.getByRole('tooltip')
  9  |     console.log(await toolTip.textContent())
  10 |     expect(await toolTip.textContent()).toContain('We ask for your age only for statistical purposes.')
  11 | })
  12 | 
  13 | test('Autocomplete Tests', async({page}) => {
  14 |     const expText = "JavaScript"
  15 |     await page.goto('https://jqueryui.com/autocomplete/')
  16 |     const frameOne = page.frameLocator('.demo-frame')
  17 |     const autoInp = frameOne.locator('#tags')
  18 |     await autoInp.fill('as')
  19 |     const suggesList = frameOne.locator('ul#ui-id-l li')
  20 |     await page.waitForTimeout(2000)
  21 |     expect(suggesList).toHaveCount(4)
  22 |     const suggesCount = await suggesList.count()
  23 |     console.log(' Suggestion Count: ', suggesCount)
  24 | 
  25 |     for( let i=0; i<suggesCount; i++){
  26 |         const suggesText = await suggesList.nth(i).textContent()
  27 |         if(suggesText?.trim() === expText){
  28 |             await suggesList.nth(i).click()
  29 |             break
  30 |         }
  31 |     }
  32 | 
> 33 |     await expect(autoInp).toHaveValue(expText)
     |                           ^ Error: expect(locator).toHaveValue(expected) failed
  34 | })
```