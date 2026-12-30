// Articles at /articles/<slug>/, newest first. scripts/prerender.mjs builds the pages, the list at
// /articles/, the sitemap entries and the RSS feed of the Drupal articles (/articles/drupal.xml).
// Body blocks: h2, h3, p, list, steps (numbered), table, code, figure (an SVG from public/articles/img/).
// `image` is the 1200x630 picture for link previews; without it, a page uses og.png.
// Text accepts [label](url) and `code`.
// Every h2 has an id, so a section can be linked to directly.
export const articles = [
  {
    slug: 'quickbooks-web-connector-drupal',
    topic: 'Drupal',
    drupal: true,
    published: '2026-12-30',
    minutes: 10,
    image: { src: '/articles/img/quickbooks-web-connector-polling.png', alt: 'A courier knocks on a website’s door and asks for orders' },
    metaTitle: 'QuickBooks Web Connector and Drupal: Setup and Errors',
    metaDescription:
      'How the QuickBooks Web Connector talks to a Drupal store, what the Drupal side needs, and the errors I ran into: QBWC1039, 0x80040408, 0x80040400 and 3180.',
    eyebrow: 'QuickBooks integration notes',
    h1: 'QuickBooks Web Connector with Drupal: how it works and what goes wrong',
    lead:
      'Your website can’t call QuickBooks Desktop. It has to wait for QuickBooks to call, and the one making the call is a small Windows program named the Web Connector. In October 2026, I connected a food distributor’s Drupal store this way, and a month later I moved the connection to Drupal 11. Here’s how it works, plus the night it failed 262 times and the order that got stuck on an apostrophe.',
    body: [
      {
        type: 'figure',
        first: true,
        src: '/articles/img/quickbooks-web-connector-polling.svg',
        width: 800,
        height: 400,
        alt: 'Cartoon: a courier shaped like a small Windows program knocks on the door of a website and asks “Orders?” The website answers “No.” Tally marks by the door count the earlier visits.',
        caption: 'The Web Connector asks every three minutes. It has never taken the hint.',
      },
      { type: 'h2', id: 'short-version', text: 'The short version' },
      {
        type: 'list',
        items: [
          'The Web Connector runs on a Windows PC with QuickBooks Desktop. It calls your site on a schedule and asks for work.',
          'Drupal needs an HTTPS endpoint that answers eight SOAP calls, and a queue of jobs for QuickBooks.',
          'Before you add an order, look its number up in QuickBooks. Otherwise, a lost reply can turn into a duplicate order.',
          'Let only the live site write to QuickBooks. A staging copy should be able to read and nothing else.',
          'Many of the errors are fixed at the office PC, not in the code. Check whether QuickBooks opens before you start debugging.',
        ],
      },

      { type: 'h2', id: 'how-it-works', text: 'How the QuickBooks Web Connector works' },
      {
        type: 'p',
        text: 'QuickBooks Desktop keeps its data in a file on an office computer. Your site can’t reach that file, and you wouldn’t want it to. So the Web Connector sits next to QuickBooks and makes all the calls itself. Nobody has to [open a port in the firewall](https://developer.intuit.com/app/developer/qbdesktop/docs/get-started/get-started-with-quickbooks-web-connector).',
      },
      {
        type: 'p',
        text: 'Each visit is a short conversation in SOAP, with the actual requests written in Intuit’s own XML format, qbXML. Loosely translated, it goes like this:',
      },
      {
        type: 'table',
        head: ['Call', 'What it means'],
        rows: [
          ['authenticate', '“It’s me. Any work today?”'],
          ['sendRequestXML', '“What should I ask QuickBooks?”'],
          ['receiveResponseXML', '“Here’s what it said. Are we done?”'],
          ['connectionError', '“QuickBooks isn’t opening the door.”'],
          ['getLastError', '“So what went wrong?”'],
          ['closeConnection', '“Okay. See you in three minutes.”'],
        ],
      },
      {
        type: 'p',
        text: 'The other two, `serverVersion` and `clientVersion`, are the small talk at the beginning. If there’s a lot of work, the middle part repeats: a full read of this store’s 7,500 items takes a long string of requests, 100 items at a time.',
      },
      {
        type: 'p',
        text: 'It also means nothing is instant. Here’s one real order from the first week on Drupal 11. A store placed it at 12:18:48 p.m. The Web Connector picked it up at 12:23:21, and QuickBooks confirmed it at 12:23:25. That’s four and a half minutes of waiting and four seconds of work. If someone in the office says an order “didn’t go through,” ask them how long ago it was placed.',
      },
      {
        type: 'p',
        text: 'And yes, the interval was three minutes, not four and a half. Sometimes the Web Connector skips a turn. Its log explains this with “Object reference not set to an instance of an object,” which clears everything up.',
      },

      { type: 'h2', id: 'drupal-modules', text: 'Is there a Drupal module for this?' },
      {
        type: 'p',
        text: 'For QuickBooks Desktop and Drupal 11, I didn’t find one I could use. This is what drupal.org had when I checked in December 2026:',
      },
      {
        type: 'table',
        head: ['Module', 'State'],
        rows: [
          ['Quickbooks Webconnector (qbwc)', 'Drupal 7 only, releases marked unsupported'],
          ['Quickbooks XML (qbxml)', 'Drupal 7 only, releases marked unsupported'],
          ['Drupal Commerce Quickbooks Webconnect', 'Drupal 8 and 9, no supported stable release'],
        ],
      },
      {
        type: 'p',
        text: 'Newer modules exist, but the ones I found are for QuickBooks Online, which is a different product with a different API. So I wrote a custom module. If you’re on Drupal 8 or 9, [Quickbooks Webconnect](https://www.drupal.org/project/commerce_qb_webconnect) is still worth reading before you write your own.',
      },

      { type: 'h2', id: 'drupal-side', text: 'What the Drupal side needs' },
      {
        type: 'p',
        text: 'Less than it sounds. The endpoint is one route that accepts a POST and returns XML. I skipped PHP’s SOAP extension and the WSDL file and built the replies with DOMDocument. With eight known calls, that’s easier to debug.',
      },
      {
        type: 'p',
        text: 'The first real decision is what `authenticate` returns. It’s always two strings, a session ticket and an answer, and the answer decides what happens next:',
      },
      {
        type: 'code',
        label: 'What authenticate() can answer',
        code: `if (!$this->credentialsAreValid($name, $password)) {
  return ['', 'nvu'];            // not a valid user
}

$ticket = bin2hex(random_bytes(16));

if (!$this->queue->hasPendingJobs()) {
  return [$ticket, 'none'];      // no work, come back later
}

$this->openSession($ticket);

return [$ticket, $companyFile];  // start work in this company file`,
      },
      {
        type: 'p',
        text: 'Most visits end at “none.” QuickBooks isn’t even touched, so frequent checks cost next to nothing.',
      },
      {
        type: 'p',
        text: 'The second piece is the queue. Placing an order in Drupal only adds a job. When the Web Connector shows up, the job builds its qbXML from the order as it is at that moment, so a last-minute edit still makes it in. If the connection drops halfway, the job goes back into the queue and starts over.',
      },
      {
        type: 'p',
        text: 'The third is a log of every request and reply. You’ll need it for everything below. Just don’t keep it forever: reading the item list every hour adds up to about 100 MB of XML a day. I keep the full text for one day, and errors for thirty.',
      },

      { type: 'h2', id: 'staging', text: 'Keep staging away from the books' },
      {
        type: 'p',
        text: 'There’s usually no test QuickBooks. There’s the real company file, and your staging site can reach it just as well as the live one. A test order for 500 cases of cookies would land in the real books, where someone might ship it.',
      },
      {
        type: 'p',
        text: 'So the module checks each request before it leaves. Anything that changes data is refused unless the site is running on the live domain:',
      },
      {
        type: 'code',
        label: 'Refuse writes anywhere but the live site',
        code: `$isWrite = preg_match('/<\\w+(Add|Mod|Del|Void)Rq\\b/', $qbxml);

if ($isWrite && !$this->isLiveSite()) {
  return $this->refuse($job, 'This copy of the site is read-only.');
}`,
      },

      { type: 'h2', id: 'duplicates', text: 'Don’t send the same order twice' },
      {
        type: 'p',
        text: 'Say QuickBooks saves the order and then the connection drops before Drupal hears about it. As far as Drupal knows, the order was never sent. Send it again, and the store gets two pallets of the same thing.',
      },
      {
        type: 'p',
        text: 'The fix is to look before you add. In this store, the Drupal order ID is also the sales order number, so each job starts by asking QuickBooks for that number. If it’s already there, the job records it and stops.',
      },
      {
        type: 'p',
        text: 'There’s a catch. When I look up a sales order that doesn’t exist, QuickBooks replies with status code 500. On the web, that means the server fell over. Here, it’s good news: no such order, go ahead. Check the severity too. It says “Warn,” not “Error.”',
      },

      { type: 'h2', id: 'errors', text: 'QuickBooks Web Connector errors I ran into' },
      { type: 'h3', text: 'QBWC1039: Unable to add FileID' },
      {
        type: 'p',
        text: 'I wanted to be careful, so I marked the app as read-only in the `.qwc` file, the small XML file that adds your site to the Web Connector. The setup failed right there. When you add an app, the Web Connector writes an ID into the company file, and a read-only app isn’t allowed to write one. I took `IsReadOnly` out and kept the read-only check in Drupal.',
      },
      { type: 'h3', text: 'BeginSession must include the name of the data file' },
      {
        type: 'p',
        text: 'If `authenticate` returns an empty string for the company file, that means “use whatever is open.” It works all day, until someone closes QuickBooks and goes home. Return the full path to the file instead. QuickBooks reports it during a normal session, so the site can remember it. Intuit lists this one [under QBWC1039](https://quickbooks.intuit.com/learn-support/en-us/help-article/multi-user-mode/fix-error-qbwc1039/L2WqXx5LW_US_en_US) as well.',
      },
      { type: 'h3', text: '0x80040408: Could not start QuickBooks' },
      {
        type: 'figure',
        src: '/articles/img/quickbooks-asleep.svg',
        width: 800,
        height: 396,
        alt: 'Cartoon: an office computer sleeps at night under a crescent moon. The courier stands beside it with two orders in hand. A sign on the wall says “Try 262.”',
        caption: 'Try number 262. QuickBooks is still asleep.',
      },
      {
        type: 'p',
        text: 'Two days after the Drupal 11 launch, QuickBooks stopped answering at 4:29 in the afternoon. The Web Connector kept calling the site, got the job, tried to start QuickBooks, failed, and tried again. By 7:49 the next morning it had failed 262 times. I’ve never seen that kind of dedication from a Windows program.',
      },
      {
        type: 'p',
        text: 'Two orders were waiting. When someone opened QuickBooks, both went in at 8:11, with no code changed and nobody pressing “send again.” That’s what the queue is for.',
      },
      {
        type: 'p',
        text: 'If you see this error, go to the office PC, or call someone who sits near it. Open QuickBooks as the same Windows user that runs the Web Connector. Look for an update window waiting for a click, and for a colleague who has the file open in single-user mode. Then check that your app is allowed to log in when QuickBooks isn’t running.',
      },
      {
        type: 'p',
        text: 'One more lesson from that night: the status card on the site said “online” the whole time. Technically, it was right. The Web Connector was online. Show the time of the last reply from QuickBooks instead.',
      },
      { type: 'h3', text: '0x80040400: error when parsing the provided XML text stream' },
      {
        type: 'p',
        text: 'A customer asked for delivery on Tuesday, “if it’s possible.” QuickBooks refused the entire order.',
      },
      {
        type: 'p',
        text: 'The XML was valid. Orders with non-English letters in the notes had gone through without trouble. The difference was the apostrophe in “it’s.” The curly kind, which phones type by default. I swapped it for a straight one, and the same order went in on the next visit.',
      },
      {
        type: 'code',
        label: 'Plain punctuation for QuickBooks',
        code: `$plain = [
  "\\u{2018}" => "'", "\\u{2019}" => "'",
  "\\u{201C}" => '"', "\\u{201D}" => '"',
  "\\u{2013}" => '-', "\\u{2014}" => '-',
  "\\u{2026}" => '...', "\\u{00A0}" => ' ',
];

$note = htmlspecialchars(strtr($note, $plain), ENT_XML1 | ENT_QUOTES, 'UTF-8');`,
      },
      {
        type: 'p',
        text: 'The note on the site stays the way the customer typed it. Only the copy for QuickBooks gets the plain version.',
      },
      { type: 'h3', text: '3180: in use by another user' },
      {
        type: 'p',
        text: 'QuickBooks was open in multi-user mode, and someone in the office had the data locked at that moment. The first two times, the order had to be sent again by hand. Now the job tries again every three minutes, up to ten times, and only then asks for a human.',
      },
      { type: 'h3', text: 'Other codes' },
      {
        type: 'p',
        text: 'I haven’t run into these, but they come up a lot. The explanations are from [Intuit’s list of Web Connector errors](https://quickbooks.intuit.com/learn-support/en-us/help-article/open-programs/fix-common-web-connector-errors-quickbooks-desktop/L9slolvg0_US_en_US):',
      },
      {
        type: 'table',
        head: ['Code', 'What to check'],
        rows: [
          ['QBWC1012', 'The problem is on the website’s server. If the site is yours, so is the problem.'],
          ['QBWC1040, QBWC1041', 'The password in the Web Connector is wrong or missing.'],
          ['QBWC1048', 'The site’s certificate couldn’t be verified.'],
          ['QBWC1053', 'A dialog window is open in QuickBooks. Close it.'],
          ['QBWC1085', 'The Web Connector can’t write to its log. Rename QWCLOG.TXT to QWCLOGOLD.TXT and restart.'],
        ],
      },

      { type: 'h2', id: 'drupal-bugs', text: 'And two that were Drupal’s fault' },
      {
        type: 'p',
        text: 'Okay, mine. When an item is made inactive in QuickBooks, its product should disappear from the store. The sync log said it had: “status 1 → 0,” seventeen times. The client could still see the products. Here’s the line that did it:',
      },
      {
        type: 'code',
        label: 'This publishes the product',
        code: `$product->setPublished(FALSE);   // Drupal 11 ignores the argument
$product->setUnpublished();      // this is the one you want`,
      },
      {
        type: 'p',
        text: 'In Drupal 11, `setPublished()` takes no arguments. PHP doesn’t complain about the extra one. It just publishes the product and moves on with its day.',
      },
      {
        type: 'p',
        text: 'The other one was about names. I matched customers by the name they have in QuickBooks. Then a store got renamed, the sync decided the old customer was gone, blocked the account and created a new one. Every record in QuickBooks has a `ListID` that survives a rename. Match by that from the first day.',
      },

      { type: 'h2', id: 'not-a-bug', text: 'The fix nobody needed' },
      {
        type: 'p',
        text: 'My favorite bug report: orders were reaching QuickBooks without SKUs. I checked the reply from QuickBooks, and sure enough, no SKUs. So I wrote a step that filled them in line by line, put it live and tried it on a real order.',
      },
      {
        type: 'p',
        text: 'It had nothing to do. QuickBooks had filled in the SKU on all 34 lines by itself. The reply left them out because I hadn’t asked for custom fields, and the office didn’t see them because that column is a setting in the order template. I removed my fix the same day. If a field is missing in QuickBooks, look at the template before you look at the code.',
      },

      { type: 'h2', id: 'faq', text: 'Common questions' },
      { type: 'h3', text: 'Does QuickBooks have to be open for the Web Connector to work?' },
      {
        type: 'p',
        text: 'Not necessarily. If your app has permission to run while QuickBooks is closed and the site returns the path to the company file, the Web Connector can open it in the background. The PC does have to be on, with the right Windows user signed in. In practice, leaving QuickBooks open is the safest setup.',
      },
      { type: 'h3', text: 'Does the Web Connector work with QuickBooks Online?' },
      {
        type: 'p',
        text: 'No, it’s for QuickBooks Desktop. QuickBooks Online has its own API, which a website can call directly.',
      },
      { type: 'h3', text: 'Is QuickBooks Desktop still sold?' },
      {
        type: 'p',
        text: 'In the US, Intuit [stopped selling new Desktop Pro and Premier subscriptions](https://quickbooks.intuit.com/learn-support/en-us/help-article/new-subscriptions/us-quickbooks-desktop-sold-july-2024/L5lkQNq7L_US_en_US) after September 30, 2024. Existing subscribers can keep renewing, and Enterprise is still on sale. If your business already runs on Desktop, you can connect it. If you’re choosing today, look at Online first.',
      },
      { type: 'h3', text: 'Does this only work with Drupal?' },
      {
        type: 'p',
        text: 'No. The Web Connector doesn’t care what’s behind the URL, as long as it gets the right answers. The same approach works for WooCommerce or a custom site. I describe the options and prices on the [QuickBooks integration](/services/quickbooks-website-integration/) page. And if your store is moving to a new Drupal version, read how I [moved 19,000 orders from Drupal 7 to Drupal 11](/articles/drupal-commerce-order-migration/) first.',
      },
    ],
    cta: {
      title: 'Still retyping orders into QuickBooks?',
      text: 'Tell me what your site runs on and which version of QuickBooks you use. I’ll reply within one business day with questions or a quote.',
      label: 'Ask about your setup',
    },
  },
  {
    slug: 'drupal-commerce-order-migration',
    topic: 'Drupal',
    // Feeds that take only Drupal content (Planet Drupal) read this flag.
    drupal: true,
    published: '2026-12-28',
    updated: '2026-12-30',
    minutes: 10,
    image: { src: '/articles/img/drupal-7-to-11-moving-day.png', alt: 'A moving truck full of boxes between an old house marked 7 and a new house marked 11' },
    metaTitle: 'Drupal Commerce Migration: 19,000 Orders, Drupal 7 to 11',
    metaDescription:
      'How I moved 19,000 orders from Drupal 7 and Commerce 1 to Drupal 11 and Commerce 3: order IDs, line totals, a one-way sync, and a check of every total.',
    eyebrow: 'Drupal Commerce case study',
    h1: 'Drupal Commerce migration: moving 19,000 orders from Drupal 7 to Drupal 11',
    lead:
      'In November 2026, I moved a food distributor’s wholesale store from Drupal 7 and Commerce 1 to Drupal 11 and Commerce 3. About 19,000 orders came with it. Their totals were already in the client’s books, so “close enough” wasn’t going to work. Here’s how I moved them, including a one-cent product called “Order,” 48 cents that came out of nowhere, and a staging site that wouldn’t stop emailing me.',
    body: [
      {
        type: 'figure',
        first: true,
        src: '/articles/img/drupal-7-to-11-moving-day.svg',
        width: 800,
        height: 290,
        alt: 'Cartoon: a moving truck packed with boxes drives from a crooked old house marked 7 to a new house marked 11. A box labeled “1¢” rides on the roof. A few boxes stay on the curb under a “FREE” sign.',
        caption: 'Moving day: 19,000 orders on the truck, a one-cent product on the roof, 163,000 orphan line items on the curb.',
      },
      { type: 'h2', id: 'short-version', text: 'The short version' },
      {
        type: 'list',
        items: [
          'Keep the old order IDs, and give test orders on the new site their own ID range.',
          'Commerce 3 recalculates each line total when it saves an order item. Where Drupal 7 had a different total, store the difference as a locked adjustment.',
          'Import only the line items an order still references. In this store, that left out one in five.',
          'Sync one way, from the old site to the new one, until launch day. Handle deletions separately.',
          'Before the first sync, turn off email and accounting exports on the staging site.',
          'Compare every order total, not a sample.',
        ],
      },

      { type: 'h2', id: 'the-store', text: 'What had to move' },
      {
        type: 'p',
        text: 'The client is a Los Angeles distributor that sells European food to stores. The stores order by the case at their own prices, sales reps place orders for them, and each order goes to QuickBooks Desktop as a sales order. Payment happens offline, so there were no card transactions to move.',
      },
      {
        type: 'table',
        head: ['Data', 'In Drupal 7', 'Moved to Drupal 11'],
        rows: [
          ['Orders', 'About 19,000', 'All of them'],
          ['Line items', 'About 839,000', 'About 676,000'],
          ['Products (SKUs)', 'About 7,400', 'All of them'],
        ],
      },
      {
        type: 'p',
        text: 'Almost half of those SKUs no longer had a product page, but old orders still pointed to them. I imported each one with an unpublished product, so an order from years ago still shows what the store bought.',
      },
      {
        type: 'p',
        text: 'My favorite SKU was a product called “Order.” It cost one cent. Commerce 1 wouldn’t create an empty cart, and sales reps needed several carts open at once, so the old site dropped a one-cent “Order” into each new one. By number of orders, it was the best-selling product in the store’s history. The QuickBooks export knew to skip it, and I had to teach the new sales reports to do the same. Commerce 3 is fine with an empty cart, so “Order” has retired.',
      },
      {
        type: 'p',
        text: 'The usual starting point for a job like this is the [Commerce Migrate](https://www.drupal.org/project/commerce_migrate) module. When I checked in December 2026, its latest release was 4.0.1 from April 2024, and it listed Drupal 9 and 10, not 11. Its [documentation](https://www.drupal.org/docs/8/modules/commerce-migrate/orders) also warns that migrated orders may not be exact copies. Not what an accountant wants to hear. So I used core’s Migrate API with four small source plugins of my own: products, billing profiles, line items and orders. They read straight from the Drupal 7 database.',
      },

      { type: 'h2', id: 'order-ids', text: 'Keep the order IDs' },
      {
        type: 'p',
        text: 'The Drupal order ID was also the sales order number in QuickBooks, and it appeared in emails and links. With new IDs, staff would have struggled to match an old order to its paperwork. So orders, line items, SKUs, billing profiles and users all kept their Drupal 7 IDs.',
      },
      {
        type: 'code',
        label: 'Order items: the main part of the migration',
        code: `process:
  order_item_id: line_item_id
  type:
    plugin: default_value
    default_value: default
  order_id: order_id
  purchased_entity: product_id
  quantity: quantity
  unit_price:
    plugin: my_price          # cents to decimal
    source: unit_price
  overridden_unit_price:
    plugin: default_value
    default_value: true       # keep the price the customer paid
  adjustments:
    plugin: my_total_adjustment
    source: [unit_price, total_price, quantity]
destination:
  plugin: entity:commerce_order_item`,
      },
      {
        type: 'p',
        text: 'That works until you place a test order. While both sites are running, a test order on the new site takes the next free ID, and the next real order on the old site gets the same one. I avoided that by starting the new site’s own IDs far above anything Drupal 7 would reach:',
      },
      {
        type: 'code',
        label: 'Separate ID ranges for test data',
        code: `ALTER TABLE commerce_order AUTO_INCREMENT = 90000000;
ALTER TABLE commerce_order_item AUTO_INCREMENT = 90000000;`,
      },
      {
        type: 'p',
        text: 'Users, profiles, products and variations got ranges of their own too. It also made test orders easy to spot: a store with 19,000 orders doesn’t get to number 90,000,003 on its own. On launch day, I deleted every order above 90,000,000 and reset the counters, and the first new order got the number right after the last Drupal 7 one.',
      },

      { type: 'h2', id: 'order-states', text: 'Map the order states' },
      {
        type: 'p',
        text: 'In this store, a normal placed order had the status “pending.” Commerce 3’s default workflow has no such state: an order goes from draft straight to completed. I added a workflow with the states staff already knew (pending, processing, completed, canceled) and mapped `cart` and every `checkout_*` status to draft.',
      },
      {
        type: 'p',
        text: 'The dates weren’t what they looked like either. A rule on the old site set the order’s created date to the moment checkout was completed. That made `created` the right source for Commerce 3’s `placed` field. On another store, it could be the day the cart was opened.',
      },

      { type: 'h2', id: 'orphan-line-items', text: 'Leave the orphan line items behind' },
      {
        type: 'p',
        text: 'The old database had about 839,000 line items, but not all of them belonged to an order. Around 151,000 were left over from deleted carts, a small monument to things nobody bought. Another 12,000 had an order ID, but the order itself no longer listed them.',
      },
      {
        type: 'p',
        text: 'The second group is the dangerous one. If you select line items by `order_id` alone, products that were taken off an order come back, and its total changes. The order’s own reference field decides what’s really in it:',
      },
      {
        type: 'code',
        label: 'Only the line items an order still references',
        code: `SELECT li.*
FROM commerce_line_item li
INNER JOIN commerce_order o
  ON o.order_id = li.order_id
INNER JOIN field_data_commerce_line_items f
  ON f.commerce_line_items_line_item_id = li.line_item_id
  AND f.entity_type = 'commerce_order'
  AND f.entity_id = li.order_id
  AND f.deleted = 0`,
      },
      {
        type: 'p',
        text: 'With this many rows, I also joined the price and product fields into the same query instead of loading them one line item at a time.',
      },

      { type: 'h2', id: 'line-totals', text: 'When price times quantity isn’t the total' },
      {
        type: 'p',
        text: 'After the first import, some order totals were off. The culprit was an eighth of a case. Yes, a store can order an eighth of a case. Drupal 7 worked out the total from the exact quantity, then stored the quantity with two decimals:',
      },
      {
        type: 'table',
        head: ['Eighth of a $96.00 case', 'Quantity', 'Line total'],
        rows: [
          ['What the customer was charged', '0.125', '$12.00'],
          ['Stored in Drupal 7', '0.13', '$12.00'],
          ['Recalculated by Commerce 3', '0.13', '$12.48'],
        ],
      },
      {
        type: 'p',
        text: 'So 0.125 became 0.13, and the customer owed another 48 cents. Mapping the old `total_price` doesn’t help. In Commerce 3, `OrderItem::preSave()` multiplies the unit price by the quantity and overwrites whatever you imported. This affected 724 lines in 273 orders.',
      },
      {
        type: 'p',
        text: 'I kept the stored price and quantity and saved the difference as a locked adjustment on the order item. In the example above, that’s −$0.48. The order total then matches the old one to the cent, and the label shows where the difference came from.',
      },
      {
        type: 'code',
        label: 'Process plugin: keep the Drupal 7 total',
        code: `public function transform(
  $value,
  MigrateExecutableInterface $migrate_executable,
  Row $row,
  $destination_property
) {
  [$unit, $total, $quantity] = $value;
  if (!isset($unit['amount'], $total['amount'])) {
    return [];
  }

  // Commerce 1 stores amounts in cents.
  $diff = (int) $total['amount'] - (int) round($unit['amount'] * $quantity);
  if (!$diff) {
    return [];
  }

  return [new Adjustment([
    'type' => 'custom',
    'label' => 'Drupal 7 total',
    'amount' => new Price(
      bcdiv((string) $diff, '100', 2),
      $total['currency_code']
    ),
    'locked' => TRUE,
    'source_id' => 'd7_total',
  ])];
}`,
      },

      { type: 'h2', id: 'one-way-sync', text: 'Sync one way until launch' },
      {
        type: 'p',
        text: 'The old site kept taking orders while staff tested the new one. I ruled out a two-way sync: two sites that both accept orders and both write to QuickBooks will sooner or later create duplicates. Drupal 7 stayed in charge until launch day, and the new site only copied from it.',
      },
      {
        type: 'p',
        text: 'For the last week, the staging site synced every 30 minutes, reading the live database through a user that could only run `SELECT`. Each run did four things:',
      },
      {
        type: 'steps',
        items: [
          'Moved each migration’s high-water mark back five minutes. Migrate picks up rows changed after the last mark, so a row saved in that same second could be missed.',
          'Deleted what was gone from Drupal 7. A high-water import sees new and changed rows, not missing ones, so expired carts and removed line items would have stayed forever.',
          'Imported everything new or changed.',
          'Ran the full reconciliation and logged the result.',
        ],
      },
      {
        type: 'code',
        label: 'Re-read a five-minute overlap before each sync',
        code: `$store = \\Drupal::keyValue('migrate:high_water');
foreach ($store->getAll() as $id => $value) {
  if (str_starts_with($id, 'my_') && $value) {
    $store->set($id, $value - 300);
  }
}`,
      },
      {
        type: 'p',
        text: 'Deleted products needed extra care. When you delete a product, Commerce 3 deletes its variations as well, and old orders may still point to them. I detached the variations first.',
      },
      {
        type: 'p',
        text: 'The sync also checks for a marker file and refuses to run if it’s there. I created that file at launch, so nobody could overwrite live orders with old data by running the script again. By “nobody” I mostly mean me.',
      },

      { type: 'h2', id: 'staging-emails', text: 'The staging site sent emails about real orders' },
      {
        type: 'p',
        text: 'Soon after I turned on email on staging, I started getting “New order” messages. Real customers, real orders, wrong site. All staging mail was redirected to me, so at least I was the only one confused.',
      },
      {
        type: 'p',
        text: 'The cause was the sync. It would import a customer’s open cart as a draft. On a later run, the same order came in as pending. The State Machine module compares the old state with the new one, finds the matching transition and fires `commerce_order.place.post_transition`. It doesn’t care that a migration made the change. In the end, I stopped sending mail from staging at all and had Drupal collect the messages instead.',
      },
      {
        type: 'p',
        text: 'The QuickBooks export listens to the same event. It was read-only on staging. Otherwise, it would have queued those orders for QuickBooks a second time. Before you sync a store, list everything that reacts to a placed order and switch it off on the copy.',
      },

      { type: 'h2', id: 'reconciliation', text: 'Reconcile every order, not a sample' },
      {
        type: 'p',
        text: 'Spot checks would probably have missed the fractional cases: they were in fewer than 2% of orders. So a script compared the two databases in full after every sync.',
      },
      {
        type: 'table',
        head: ['What it compared', 'Rule'],
        rows: [
          ['Number of orders, SKUs, users and profiles', 'Exact match'],
          ['Every placed order’s total', 'Within one cent of its Drupal 7 line totals'],
          ['Quantities on every placed order', 'Exact match'],
          ['Price and stock of every SKU', 'Exact match'],
          ['Every customer’s balance', 'Exact match'],
        ],
      },
      {
        type: 'code',
        label: 'What each order should add up to, from Drupal 7',
        code: `SELECT li.order_id, SUM(t.commerce_total_amount) AS cents
FROM commerce_line_item li
INNER JOIN field_data_commerce_line_items f
  ON f.commerce_line_items_line_item_id = li.line_item_id
  AND f.entity_type = 'commerce_order'
  AND f.entity_id = li.order_id
INNER JOIN field_data_commerce_total t
  ON t.entity_id = li.line_item_id
  AND t.entity_type = 'commerce_line_item'
GROUP BY li.order_id`,
      },
      {
        type: 'p',
        text: 'I added up the lines instead of trusting the order total stored in Drupal 7. On a few orders, that stored total was out of date because lines had been removed after the order was placed. The script lists those separately, so they don’t look like migration errors.',
      },
      {
        type: 'p',
        text: 'It’s also worth comparing what leaves the site. I took 32 past orders, built their QuickBooks requests on the new site and compared them with the ones the old site had built. The dates were wrong: the new code used the day the cart was opened, not the day the order was sent. After the fix, all 32 matched byte for byte.',
      },

      { type: 'h2', id: 'launch-day', text: 'Launch day' },
      {
        type: 'p',
        text: 'Just before launch, the script flagged a leftover test profile and 11 orders. Each order had been synced as a cart and then placed on the old site. Drupal 7 kept bottle deposits as separate lines, while the new site stores them as adjustments, so the quantities differed. The totals matched to within a cent, so I went ahead.',
      },
      {
        type: 'p',
        text: 'The plan said Sunday. I launched on Saturday afternoon instead, two days after Thanksgiving. That left all of Sunday to check everything before people came back to work on Monday. I had two conditions: nobody on the site, and nothing waiting to go to QuickBooks.',
      },
      {
        type: 'steps',
        items: [
          'Backed up both databases and put the old site in maintenance mode.',
          'Ran the last sync. It took under three minutes because so little had changed.',
          'Checked that the number of orders and the highest order ID matched on both sites.',
          'Deleted the test orders, reset the ID counters and locked the sync.',
          'Pointed the domain at Drupal 11, placed test orders and confirmed that QuickBooks could connect.',
        ],
      },
      {
        type: 'p',
        text: 'The whole switch took about 15 minutes. The old site stayed in place in case I had to go back.',
      },
      {
        type: 'p',
        text: 'One thing the database checks couldn’t tell me: 899 product photos were listed in the new database but missing from its disk. I found that while preparing the launch and copied them over during the switch. Compare your files too, not just your tables.',
      },
      {
        type: 'p',
        text: 'The first fixes went out within the hour: category pages, order lists on phones, the footer. None of them touched an order total.',
      },
      {
        type: 'p',
        text: 'As for the client’s reaction to the new site, it was “Okay, I’ll take a look.” Where I come from, that’s a standing ovation.',
      },

      { type: 'h2', id: 'what-annoyed-me', text: 'What annoyed me most' },
      {
        type: 'p',
        text: 'Not the 48 cents. What annoyed me was having to rebuild a store that already worked.',
      },
      {
        type: 'p',
        text: 'A WordPress site can usually be updated in place, even after years. Drupal 7 had no such path. You could move the data, but the theme and every custom module had to be written again. I understand why: Drupal 8 was a different architecture. That doesn’t make it less annoying. A lot of human hours went into getting this store back to where it already was.',
      },

      { type: 'h2', id: 'faq', text: 'Common questions' },
      { type: 'h3', text: 'Can you upgrade Commerce 1 to Commerce 3 in place?' },
      {
        type: 'p',
        text: 'No. Commerce 1 runs only on Drupal 7, and Commerce 3 needs Drupal 10.3 or later. You build a new site and move the data into it. The theme and custom modules have to be rebuilt too, which is a large part of any [Drupal 7 to Drupal 11 migration](/services/drupal-7-migration/).',
      },
      { type: 'h3', text: 'Do you have to move every old order?' },
      {
        type: 'p',
        text: 'Not always. This store’s sales reports and reorder suggestions use the full history, so everything moved. If you only keep old orders for your records, a few recent years plus a read-only archive may be enough.',
      },
      { type: 'h3', text: 'Will customers have to reset their passwords?' },
      {
        type: 'p',
        text: 'They don’t have to. Drupal 11 can check Drupal 7 password hashes if you import them unchanged and turn on core’s Password Compatibility module. Customers will need to sign in again, because sessions don’t move.',
      },
    ],
    cta: {
      title: 'Is your store still on Drupal 7?',
      text: 'Tell me what it sells and what it connects to. I’ll reply within one business day with questions or a quote.',
      label: 'Ask about your store',
    },
  },
]

// What the list page and the feed need, without the article text.
export const summaryOf = ({ slug, topic, published, minutes, h1, metaDescription }) =>
  ({ slug, topic, published, minutes, h1, metaDescription })

export const findArticle = (slug) => articles.find((a) => a.slug === slug)
