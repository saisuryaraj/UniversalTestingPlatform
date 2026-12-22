export type CategoryId = 'forms' | 'actions' | 'dynamic' | 'data'

export type Exercise = {
  id: string
  title: string
  steps: string
  expected: string
}

export type Topic = {
  id: string
  category: CategoryId
  title: string
  instructions: string
  exercises: Exercise[]
}

export const CATEGORIES: {
  id: CategoryId | 'all'
  label: string
  hint?: string
}[] = [
  { id: 'all', label: 'All topics' },
  { id: 'forms', label: 'Forms and controls', hint: 'inputs' },
  { id: 'actions', label: 'Actions and navigation', hint: 'clicks' },
  { id: 'dynamic', label: 'Dynamic elements', hint: 'waits' },
  { id: 'data', label: 'Data and workflows', hint: 'tables' },
]

export const TOPICS: Topic[] = [
  {
    id: 'forms',
    category: 'forms',
    title: 'Form validation',
    instructions: 'Submit an empty form, then submit a valid name and email.',
    exercises: [
      {
        id: 'required-name',
        title: 'Required name',
        steps: 'Submit with a blank name; verify validation blocks submission.',
        expected: 'Name is invalid and no success message appears.',
      },
      {
        id: 'invalid-email',
        title: 'Invalid email',
        steps: 'Enter a name and a bad email; submit.',
        expected: 'Email is invalid and no success message appears.',
      },
      {
        id: 'valid-submission',
        title: 'Valid submission',
        steps: 'Enter a valid name and email; submit.',
        expected: 'A success message confirms the form was accepted.',
      },
      {
        id: 'numeric-boundaries',
        title: 'Numeric boundaries',
        steps: 'Use the age field with values outside 18–99.',
        expected: 'Out-of-range ages are rejected; 18 and 99 are accepted.',
      },
      {
        id: 'reset-form',
        title: 'Reset form',
        steps: 'Fill the form, then use Reset exercise.',
        expected: 'All fields and messages clear.',
      },
      {
        id: 'multi-step',
        title: 'Multi-step form',
        steps: 'Complete step 1, continue, then finish step 2.',
        expected: 'Both steps validate before the final success state.',
      },
      {
        id: 'section-forms',
        title: 'Section forms',
        steps: 'Fill Section 2 and submit only that section.',
        expected: 'Section 2 shows Saved with the entered value.',
      },
    ],
  },
  {
    id: 'dropdowns',
    category: 'forms',
    title: 'Dropdowns',
    instructions: 'Select single and multi values, and pick from a scrolling combo list.',
    exercises: [
      {
        id: 'single-select',
        title: 'Single select',
        steps: 'Choose a country from the dropdown.',
        expected: 'The selected country label appears below the control.',
      },
      {
        id: 'multi-select',
        title: 'Multi select',
        steps: 'Select two skills.',
        expected: 'Both skills are listed as selected.',
      },
      {
        id: 'combo',
        title: 'Scrolling combo',
        steps: 'Open the combo, scroll, and choose an item.',
        expected: 'The combo input shows the chosen item.',
      },
    ],
  },
  {
    id: 'controls',
    category: 'forms',
    title: 'Selection controls',
    instructions: 'Combine checkbox, radio, and switch selections.',
    exercises: [
      {
        id: 'mix-controls',
        title: 'Mixed controls',
        steps: 'Toggle newsletter, pick a plan, enable dark mode.',
        expected: 'Summary reflects every selected control.',
      },
    ],
  },
  {
    id: 'menus',
    category: 'forms',
    title: 'Nested menus',
    instructions: 'Open nested menu levels and pick a leaf item.',
    exercises: [
      {
        id: 'open-nested',
        title: 'Open nested menu',
        steps: 'Hover or click Products → Laptops → Ultrabooks.',
        expected: 'Ultrabooks is recorded as the chosen path.',
      },
    ],
  },
  {
    id: 'dates',
    category: 'forms',
    title: 'Date picker',
    instructions: 'Pick dates from the calendar in two formats and a start/end range.',
    exercises: [
      {
        id: 'format-us',
        title: 'Month-first date',
        steps: 'Open the mm/dd/yyyy calendar and choose a day, or type the date.',
        expected: 'The chosen date is shown in month-first format.',
      },
      {
        id: 'format-eu',
        title: 'Day-first date',
        steps: 'Open the dd/mm/yyyy calendar and choose a day, or type the date.',
        expected: 'The chosen date is shown in day-first format.',
      },
      {
        id: 'range',
        title: 'Date range',
        steps: 'Choose start before end, then try an inverted range.',
        expected: 'Valid range is shown; inverted range shows an error.',
      },
    ],
  },
  {
    id: 'accordion',
    category: 'forms',
    title: 'Accordion',
    instructions: 'Expand and collapse sections; only one open at a time.',
    exercises: [
      {
        id: 'exclusive',
        title: 'Exclusive panels',
        steps: 'Open Billing, then open Shipping.',
        expected: 'Billing closes when Shipping opens.',
      },
    ],
  },
  {
    id: 'login',
    category: 'forms',
    title: 'Practice login',
    instructions: 'Test invalid login, successful login, and logout using the demo account.',
    exercises: [
      {
        id: 'invalid-valid',
        title: 'Invalid and valid login',
        steps: 'Submit incorrect credentials, then retry with learner / practice123.',
        expected: 'Invalid credentials show an error. The demo credentials sign in as learner.',
      },
      {
        id: 'signed-in',
        title: 'Signed-in state',
        steps: 'Sign in and read the welcome banner.',
        expected: 'Banner shows Signed in as learner.',
      },
      {
        id: 'sign-out',
        title: 'Sign out',
        steps: 'Sign in, then sign out.',
        expected: 'Session clears and the login form returns.',
      },
      {
        id: 'session-expiry',
        title: 'Session expiry',
        steps: 'Sign in, then trigger Expire session.',
        expected: 'An expired-session message appears and the form returns.',
      },
      {
        id: 'roles',
        title: 'Role-based actions',
        steps: 'Sign in as learner; confirm admin-only action is disabled.',
        expected: 'Delete workspace stays disabled for learner.',
      },
    ],
  },
  {
    id: 'buttons',
    category: 'forms',
    title: 'Buttons and links',
    instructions: 'Click primary, secondary, disabled, and link targets.',
    exercises: [
      {
        id: 'click-types',
        title: 'Click types',
        steps: 'Click each enabled control once.',
        expected: 'Event log lists every successful activation.',
      },
    ],
  },
  {
    id: 'text-fields',
    category: 'forms',
    title: 'Text fields and text areas',
    instructions: 'Fill short and long text; respect max length.',
    exercises: [
      {
        id: 'lengths',
        title: 'Lengths',
        steps: 'Type past the max length on the short field.',
        expected: 'Input stops at the max length; counter updates.',
      },
    ],
  },
  {
    id: 'checkboxes',
    category: 'forms',
    title: 'Checkboxes and switches',
    instructions: 'Toggle options including a select-all control.',
    exercises: [
      {
        id: 'select-all',
        title: 'Select all',
        steps: 'Use Select all, then uncheck one item.',
        expected: 'Select all becomes indeterminate / unchecked.',
      },
    ],
  },
  {
    id: 'radio',
    category: 'forms',
    title: 'Radio buttons',
    instructions: 'Choose one option in a group.',
    exercises: [
      {
        id: 'exclusive-radio',
        title: 'Exclusive choice',
        steps: 'Select Standard, then Express.',
        expected: 'Only Express remains selected.',
      },
    ],
  },
  {
    id: 'ranges',
    category: 'forms',
    title: 'Sliders and range controls',
    instructions: 'Move a single slider and a dual price-range control.',
    exercises: [
      {
        id: 'slider-value',
        title: 'Slider value',
        steps: 'Set the volume slider to 75.',
        expected: 'Displayed value is 75.',
      },
      {
        id: 'price-range',
        title: 'Price range',
        steps: 'Set the low handle near 75 and the high handle near 300.',
        expected: 'The range label shows both values.',
      },
    ],
  },
  {
    id: 'complex-form',
    category: 'forms',
    title: 'Form with complex locators',
    instructions: 'Locate fields that share labels or sit in nested wrappers.',
    exercises: [
      {
        id: 'nested-labels',
        title: 'Nested labels',
        steps: 'Fill Billing Name inside the billing card only.',
        expected: 'Shipping Name stays empty.',
      },
    ],
  },
  {
    id: 'dom-relationships',
    category: 'forms',
    title: 'DOM relationships',
    instructions: 'Use parent/sibling relationships to target the right control.',
    exercises: [
      {
        id: 'sibling-target',
        title: 'Sibling target',
        steps: 'Click Delete next to Row B, not Row A.',
        expected: 'Only Row B is marked deleted.',
      },
    ],
  },
  {
    id: 'mouse',
    category: 'actions',
    title: 'Mouse actions',
    instructions: 'Practice click, double-click, right-click, hover menus, and copy-on-double-click.',
    exercises: [
      {
        id: 'mouse-events',
        title: 'Mouse events',
        steps: 'Perform each mouse action on the target.',
        expected: 'Event log records click, dblclick, contextmenu, and mouseenter.',
      },
      {
        id: 'hover-menu',
        title: 'Hover menu',
        steps: 'Hover the menu button and choose Laptops.',
        expected: 'The page records Laptops as the hovered choice.',
      },
      {
        id: 'double-copy',
        title: 'Double-click copy',
        steps: 'Double-click Copy text so Field 1 fills Field 2.',
        expected: 'Field 2 matches Field 1.',
      },
    ],
  },
  {
    id: 'keyboard',
    category: 'actions',
    title: 'Keyboard actions',
    instructions: 'Type and use shortcut keys in a focused field.',
    exercises: [
      {
        id: 'shortcuts',
        title: 'Shortcuts',
        steps: 'Focus the field and press Ctrl+S (or Meta+S).',
        expected: 'A saved indicator appears.',
      },
    ],
  },
  {
    id: 'drag',
    category: 'actions',
    title: 'Drag and drop',
    instructions: 'Drag items between lists and onto a drop target.',
    exercises: [
      {
        id: 'move-item',
        title: 'Move item',
        steps: 'Drag Alpha into the Done list.',
        expected: 'Done contains Alpha.',
      },
      {
        id: 'drop-target',
        title: 'Drop target',
        steps: 'Drag the token onto the drop zone.',
        expected: 'The drop zone reports the token landed.',
      },
    ],
  },
  {
    id: 'scroll',
    category: 'actions',
    title: 'Scrolling',
    instructions: 'Scroll to a footer marker inside a scroll container.',
    exercises: [
      {
        id: 'scroll-footer',
        title: 'Scroll to footer',
        steps: 'Scroll until the footer marker is visible.',
        expected: 'Footer marker reports visible.',
      },
    ],
  },
  {
    id: 'windows',
    category: 'actions',
    title: 'Tabs and windows',
    instructions: 'Open a new tab and a popup window, then switch back.',
    exercises: [
      {
        id: 'switch-panel',
        title: 'Switch panel',
        steps: 'Open the secondary panel, then return.',
        expected: 'Primary panel shows a return confirmation.',
      },
      {
        id: 'new-tab',
        title: 'New tab',
        steps: 'Open the helper page in a new tab.',
        expected: 'A second browsing context opens with UTP helper content.',
      },
      {
        id: 'popup',
        title: 'Popup window',
        steps: 'Open the popup window.',
        expected: 'A smaller popup window opens.',
      },
    ],
  },
  {
    id: 'frames',
    category: 'actions',
    title: 'Nested iframes',
    instructions: 'Reach controls in nested frames and in two sibling frames.',
    exercises: [
      {
        id: 'inner-frame',
        title: 'Inner frame button',
        steps: 'Click the button inside the nested iframe.',
        expected: 'Parent page shows Frame click received.',
      },
      {
        id: 'sibling-frames',
        title: 'Sibling frames',
        steps: 'Click the button in frame A, then the button in frame B.',
        expected: 'The parent records both frame clicks.',
      },
    ],
  },
  {
    id: 'alerts',
    category: 'actions',
    title: 'JavaScript dialogs',
    instructions: 'Handle alert, confirm, and prompt dialogs.',
    exercises: [
      {
        id: 'dialogs',
        title: 'Dialog trio',
        steps: 'Trigger each dialog and accept or dismiss as instructed.',
        expected: 'Results list shows alert seen, confirm accepted, prompt text.',
      },
    ],
  },
  {
    id: 'modal',
    category: 'actions',
    title: 'HTML modal',
    instructions: 'Open, interact with, and close a modal dialog.',
    exercises: [
      {
        id: 'modal-flow',
        title: 'Modal flow',
        steps: 'Open modal, type a note, confirm.',
        expected: 'Page shows the confirmed note; modal is closed.',
      },
    ],
  },
  {
    id: 'components',
    category: 'actions',
    title: 'Content tabs and tooltips',
    instructions: 'Switch tabs and reveal a tooltip on hover/focus.',
    exercises: [
      {
        id: 'tabs-tooltips',
        title: 'Tabs and tooltip',
        steps: 'Open the Details tab and reveal the help tooltip.',
        expected: 'Details content and tooltip text are visible.',
      },
    ],
  },
  {
    id: 'screenshots',
    category: 'actions',
    title: 'Screenshots',
    instructions: 'Use a stable target region for capture practice.',
    exercises: [
      {
        id: 'capture-target',
        title: 'Capture target',
        steps: 'Locate the badge with id screenshot-target.',
        expected: 'Badge text is Capture me.',
      },
    ],
  },
  {
    id: 'javascript',
    category: 'actions',
    title: 'JavaScript execution',
    instructions: 'Run a page helper that sets a data attribute.',
    exercises: [
      {
        id: 'run-helper',
        title: 'Run helper',
        steps: 'Click Run page script.',
        expected: 'Probe element data-ready becomes true.',
      },
    ],
  },
  {
    id: 'responsive',
    category: 'actions',
    title: 'Responsive and cross-browser UI',
    instructions: 'Resize and confirm layout breakpoints.',
    exercises: [
      {
        id: 'breakpoint',
        title: 'Breakpoint label',
        steps: 'Narrow the viewport under 720px.',
        expected: 'Layout label switches to compact.',
      },
    ],
  },
  {
    id: 'localization',
    category: 'actions',
    title: 'Localization and accessibility',
    instructions: 'Check visible labels, lang, and a labelled control.',
    exercises: [
      {
        id: 'a11y-basics',
        title: 'A11y basics',
        steps: 'Confirm the sample field has an accessible name.',
        expected: 'Field is reachable by label Preferred name.',
      },
    ],
  },
  {
    id: 'waits',
    category: 'dynamic',
    title: 'Explicit waits',
    instructions: 'Wait for a delayed element to appear, then interact.',
    exercises: [
      {
        id: 'appear',
        title: 'Wait for appear',
        steps: 'Start the delay, wait, then click the revealed button.',
        expected: 'Success only after the delayed button is clicked.',
      },
    ],
  },
  {
    id: 'hidden',
    category: 'dynamic',
    title: 'Hidden and disabled elements',
    instructions: 'Reveal hidden fields and wait for delayed AJAX content.',
    exercises: [
      {
        id: 'reveal',
        title: 'Reveal control',
        steps: 'Enable the toggle that reveals and enables the action.',
        expected: 'Action becomes visible and enabled.',
      },
      {
        id: 'ajax',
        title: 'AJAX load',
        steps: 'Click Load delayed content and wait until status is Ready.',
        expected: 'Status changes from Loading to Ready and content appears.',
      },
    ],
  },
  {
    id: 'dynamic',
    category: 'dynamic',
    title: 'Dynamic elements',
    instructions: 'Handle recreated nodes and a button whose label changes.',
    exercises: [
      {
        id: 'recreated',
        title: 'Recreated node',
        steps: 'Refresh the dynamic button, then click the new instance.',
        expected: 'Click count increments on the new node.',
      },
      {
        id: 'start-stop',
        title: 'Start and stop',
        steps: 'Click START, then click STOP.',
        expected: 'The button label toggles between START and STOP.',
      },
    ],
  },
  {
    id: 'suggest',
    category: 'dynamic',
    title: 'Autocomplete',
    instructions: 'Type and choose a suggestion from the list.',
    exercises: [
      {
        id: 'pick-suggestion',
        title: 'Pick suggestion',
        steps: 'Type “por” and choose Portugal.',
        expected: 'Input value becomes Portugal.',
      },
    ],
  },
  {
    id: 'toast',
    category: 'dynamic',
    title: 'Toast notification',
    instructions: 'Trigger a toast and assert its message before it disappears.',
    exercises: [
      {
        id: 'show-toast',
        title: 'Show toast',
        steps: 'Click Show toast and read the message.',
        expected: 'Toast text is Saved successfully.',
      },
    ],
  },
  {
    id: 'shadow',
    category: 'dynamic',
    title: 'Shadow DOM',
    instructions: 'Reach controls in an open shadow root, including a nested root.',
    exercises: [
      {
        id: 'shadow-click',
        title: 'Shadow click',
        steps: 'Click the button inside the shadow host.',
        expected: 'Host reports Shadow click ok.',
      },
      {
        id: 'nested-shadow',
        title: 'Nested shadow',
        steps: 'Type in the shadow input and click the nested shadow button.',
        expected: 'The host reports the typed value and the nested click.',
      },
    ],
  },
  {
    id: 'infinite',
    category: 'dynamic',
    title: 'Infinite scrolling',
    instructions: 'Scroll a list until more rows load.',
    exercises: [
      {
        id: 'load-more',
        title: 'Load more',
        steps: 'Scroll to the bottom twice.',
        expected: 'Row count grows beyond the initial page.',
      },
    ],
  },
  {
    id: 'failures',
    category: 'dynamic',
    title: 'Element interaction failures',
    instructions: 'Encounter intercepted and detached click targets.',
    exercises: [
      {
        id: 'overlay',
        title: 'Overlay intercept',
        steps: 'Try clicking the blocked button, then dismiss the overlay.',
        expected: 'Click succeeds only after the overlay is closed.',
      },
    ],
  },
  {
    id: 'progress',
    category: 'dynamic',
    title: 'Progress bars and loading states',
    instructions: 'Start a job and wait until progress reaches 100%.',
    exercises: [
      {
        id: 'complete',
        title: 'Complete progress',
        steps: 'Start the job and wait for completion.',
        expected: 'Status reads Complete at 100%.',
      },
    ],
  },
  {
    id: 'files',
    category: 'data',
    title: 'Upload and download',
    instructions: 'Upload a small file and download a generated sample.',
    exercises: [
      {
        id: 'round-trip',
        title: 'Upload then download',
        steps: 'Choose a file, then download the sample text.',
        expected: 'Uploaded name is shown; download link is enabled.',
      },
    ],
  },
  {
    id: 'table',
    category: 'data',
    title: 'Tables and sorting',
    instructions: 'Read a static table, sort columns, and watch a table whose values refresh.',
    exercises: [
      {
        id: 'sort-name',
        title: 'Sort by name',
        steps: 'Click the Name header to sort ascending.',
        expected: 'First row becomes Ada.',
      },
      {
        id: 'static-table',
        title: 'Static table',
        steps: 'Find the row whose subject is Selenium and read the price.',
        expected: 'The Selenium book price is 300.',
      },
      {
        id: 'live-table',
        title: 'Live table',
        steps: 'Read Chrome CPU and Firefox memory, wait, then read them again.',
        expected: 'Live values can change between reads.',
      },
    ],
  },
  {
    id: 'pages',
    category: 'data',
    title: 'Table pagination',
    instructions: 'Move between pages of a long table and select rows.',
    exercises: [
      {
        id: 'next-page',
        title: 'Next page',
        steps: 'Go to page 2 using Next or the page number.',
        expected: 'Page label shows 2 and row ids change.',
      },
      {
        id: 'select-row',
        title: 'Select row',
        steps: 'Check the box on the first visible product row.',
        expected: 'The selected count becomes 1.',
      },
    ],
  },
  {
    id: 'store',
    category: 'data',
    title: 'Shopping cart',
    instructions: 'Add products, change quantities, verify the total, and submit a demo order.',
    exercises: [
      {
        id: 'quantities',
        title: 'Change cart quantities',
        steps: 'Add two notebooks and one pen, verify ₹230, then remove a notebook and verify ₹130.',
        expected: 'The total changes from ₹230 to ₹130.',
      },
      {
        id: 'empty',
        title: 'Empty cart',
        steps: 'Clear the cart.',
        expected: 'Total is ₹0 and submit stays disabled.',
      },
      {
        id: 'submit',
        title: 'Submit order',
        steps: 'Add any item and submit the demo order.',
        expected: 'Order confirmed message appears.',
      },
    ],
  },
  {
    id: 'uploads',
    category: 'data',
    title: 'File uploads',
    instructions: 'Upload a single file or several files, with a type check.',
    exercises: [
      {
        id: 'type-check',
        title: 'Type check',
        steps: 'Try a disallowed extension, then a .txt file.',
        expected: 'Only .txt is accepted.',
      },
      {
        id: 'multi',
        title: 'Multiple files',
        steps: 'Choose two files in the multiple upload control.',
        expected: 'Both file names are listed.',
      },
    ],
  },
  {
    id: 'downloads',
    category: 'data',
    title: 'File downloads',
    instructions: 'Download a CSV, a generated text file, and a small PDF.',
    exercises: [
      {
        id: 'csv',
        title: 'CSV download',
        steps: 'Click Download CSV.',
        expected: 'Browser receives sample.csv.',
      },
      {
        id: 'text-pdf',
        title: 'Text and PDF',
        steps: 'Enter text, download the text file, then download the PDF.',
        expected: 'Both downloads start from the entered text.',
      },
    ],
  },
  {
    id: 'cookies',
    category: 'data',
    title: 'Cookies and session state',
    instructions: 'Set, read, and clear a demo cookie.',
    exercises: [
      {
        id: 'cookie-cycle',
        title: 'Cookie cycle',
        steps: 'Set theme=dark, read it, then clear.',
        expected: 'Read shows dark, then cleared.',
      },
    ],
  },
  {
    id: 'workflows',
    category: 'data',
    title: 'End-to-end workflows',
    instructions: 'Walk a mini checkout: profile → review → done.',
    exercises: [
      {
        id: 'checkout',
        title: 'Mini checkout',
        steps: 'Fill profile, continue, confirm review.',
        expected: 'Done step shows the profile name.',
      },
    ],
  },
  {
    id: 'http-checks',
    category: 'data',
    title: 'Broken links and images',
    instructions: 'Find broken versus healthy assets and follow status-code links.',
    exercises: [
      {
        id: 'find-broken',
        title: 'Find broken',
        steps: 'Identify the broken image and the healthy one.',
        expected: 'Broken image has data-status=broken.',
      },
      {
        id: 'status-links',
        title: 'Status links',
        steps: 'Open the 404 link and the healthy link.',
        expected: 'The 404 link returns HTTP 404; the healthy link returns 200.',
      },
    ],
  },
  {
    id: 'data-entry',
    category: 'forms',
    title: 'Data entry form',
    instructions: 'Fill a full profile form: text, gender, days, country, and lists.',
    exercises: [
      {
        id: 'fill-profile',
        title: 'Fill profile',
        steps: 'Enter name, email, phone, address, gender, two days, a country, a color, and a sorted-list animal.',
        expected: 'Submit shows a summary of the entered profile.',
      },
    ],
  },
  {
    id: 'list-box',
    category: 'forms',
    title: 'List box transfer',
    instructions: 'Move items between two list boxes.',
    exercises: [
      {
        id: 'transfer',
        title: 'Transfer items',
        steps: 'Move Alpha and Beta into the selected list.',
        expected: 'Selected list contains Alpha and Beta.',
      },
    ],
  },
  {
    id: 'search',
    category: 'actions',
    title: 'Search box',
    instructions: 'Type a query and open a matching result, including the encyclopedia search.',
    exercises: [
      {
        id: 'find-result',
        title: 'Find result',
        steps: 'Search for play and open Playwright from the results.',
        expected: 'The chosen result is Playwright.',
      },
      {
        id: 'wiki-search',
        title: 'Encyclopedia search',
        steps: 'Search articles for locator, wait until status is Ready, then open Locator.',
        expected: 'The Locator article body is visible.',
      },
    ],
  },
  {
    id: 'svg',
    category: 'actions',
    title: 'SVG elements',
    instructions: 'Click shapes drawn as SVG, using accessible names.',
    exercises: [
      {
        id: 'svg-click',
        title: 'SVG click',
        steps: 'Click the circle named Target circle.',
        expected: 'The result reports Target circle clicked.',
      },
    ],
  },
  {
    id: 'locators',
    category: 'actions',
    title: 'Locator playground',
    instructions:
      'Practice ID, name, class, tag, CSS, XPath, link text, role, label, placeholder, alt, title, and test id locators.',
    exercises: [
      {
        id: 'by-id',
        title: 'By ID',
        steps: 'Fill #loc-id-input and click #loc-id-button.',
        expected: 'The result shows the ID field value and ID button clicked.',
      },
      {
        id: 'by-name',
        title: 'By name',
        steps: 'Fill input[name="loc-name-input"] and click button[name="loc-name-button"].',
        expected: 'The result shows the name field value and Name button clicked.',
      },
      {
        id: 'by-class',
        title: 'By class name',
        steps: 'Fill .loc-unique-class and click .loc-unique-button.',
        expected: 'The result shows the class field value and Class button clicked.',
      },
      {
        id: 'by-css',
        title: 'By CSS selector',
        steps: 'Fill [data-qa="css-input"] and click [data-qa="css-button"].',
        expected: 'The result shows the CSS field value and CSS button clicked.',
      },
      {
        id: 'by-xpath',
        title: 'By XPath',
        steps: 'Click //button[contains(., "XPath contains target")] and the sibling button after XPath sibling label.',
        expected: 'The result lists XPath hits contains and sibling.',
      },
      {
        id: 'by-link-text',
        title: 'By link text',
        steps: 'Click the Exact Link Text link, then the partial link that contains Practice Target.',
        expected: 'The result shows the last opened link.',
      },
      {
        id: 'by-role',
        title: 'By role',
        steps: 'Click the button named Primary Action and check Accept terms.',
        expected: 'Primary Action ran and terms are accepted.',
      },
      {
        id: 'by-label',
        title: 'By label and placeholder',
        steps: 'Fill Email Address and the Full name placeholder field.',
        expected: 'Both fields contain the entered values.',
      },
      {
        id: 'by-testid',
        title: 'By test id and title',
        steps: 'Read Product A price and the Save button title.',
        expected: 'Product A is $19.99 and Save has title Save changes.',
      },
    ],
  },
  {
    id: 'labels-links',
    category: 'actions',
    title: 'Labels and links',
    instructions: 'Click mobile labels, laptop links, and check healthy versus broken links.',
    exercises: [
      {
        id: 'pick-label',
        title: 'Pick a label',
        steps: 'Click the Nova mobile label.',
        expected: 'The result reports Chose Nova.',
      },
      {
        id: 'laptop-link',
        title: 'Laptop link',
        steps: 'Open the Atlas laptop link.',
        expected: 'The result reports Chose Atlas.',
      },
      {
        id: 'broken-brand-links',
        title: 'Broken brand links',
        steps: 'Open Lenovo, then Apple.',
        expected: 'Lenovo returns 200; Apple returns 404.',
      },
    ],
  },
  {
    id: 'visitors',
    category: 'data',
    title: 'Visitor counter',
    instructions: 'Read a counter that increases each time the lab loads.',
    exercises: [
      {
        id: 'read-count',
        title: 'Read count',
        steps: 'Read the visitor count, reload the lab, then read it again.',
        expected: 'The second count is higher than the first.',
      },
    ],
  },
  {
    id: 'practice-links',
    category: 'actions',
    title: 'Practice links',
    instructions: 'Follow internal practice links to helper pages and other labs.',
    exercises: [
      {
        id: 'open-helper',
        title: 'Open helper',
        steps: 'Open the Helper page link.',
        expected: 'The helper page heading is UTP helper page.',
      },
      {
        id: 'open-notes',
        title: 'Open notes',
        steps: 'Open the Practice notes link.',
        expected: 'The notes page heading is Practice notes.',
      },
    ],
  },
]

export function exerciseCount(): number {
  return TOPICS.reduce((n, t) => n + t.exercises.length, 0)
}

export function getTopic(id: string | null): Topic | undefined {
  if (!id) return undefined
  return TOPICS.find((t) => t.id === id)
}
