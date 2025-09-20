export default function App() {
  return (
    <>
      <div>
        <title>FinditParts: Online Supplier for Semi Truck Parts &amp; Heavy Duty Commercial Vehicle Accessories</title>
        <meta name="description" content="As America's online supplier for heavy duty parts, FinditParts helps keep your trucks running with a vast selection of the parts you need, when you need them." />
        <meta name="keywords" content="Heavy Duty Truck Parts Automotive Medium Duty Light Duty Off Road Agriculture Online" />
        <meta charSet="utf-8" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="google-site-verification" content="x1JQ2CD6p5jOX_pUHZVyISnlZQlnpQn-kOsrNNF7Au0" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="turbo-cache-control" content="no-cache" />
        <meta property="asset-host" content="d2jocyn8o0ggnq.cloudfront.net" />
        <meta property="is-bot" content="true" />
        <meta property="is-mobile" content="false" />
        <meta property="bot-cache-version" content="v1" />
        <link rel="canonical" href="https://www.finditparts.com/" />
        {/* DNS prefetching */}
        <link rel="preconnect" href="https://d2jocyn8o0ggnq.cloudfront.net" crossOrigin />
        <link rel="preload" as="image" href="https://d2jocyn8o0ggnq.cloudfront.net/homepage/v3/hero-1.webp" />
        <link rel="dns-prefetch" href="https://d2jocyn8o0ggnq.cloudfront.net" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://translate.google.com" />
        <link rel="dns-prefetch" href="https://cdn.sweettooth.io" />
        <link rel="dns-prefetch" href="https://web-analytics.smile.io" />
        <link rel="dns-prefetch" href="https://d1stxfv94hrhia.cloudfront.net" />
        <link rel="icon" type="image/x-icon" href="//d2jocyn8o0ggnq.cloudfront.net/static-assets/favicon-1fa43079a4acf30e8a0685c11b738c89f12456930935d4089bdcd80038b79d1d.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="//d2jocyn8o0ggnq.cloudfront.net/apple-touch-icon.png" />
        <meta name="csrf-param" content="authenticity_token" />
        <meta name="csrf-token" content="x_Hr2Kw54QAfXsQMLB4V5yyvowSqVh1oaaf4N41MUPwF6PxZN_-GqzgH93qRiHEmzCrhctcrHZPpHkL1V6Hryw" />
        <link rel="stylesheet" href="//d2jocyn8o0ggnq.cloudfront.net/static-assets/homepage-slim.tailwind-d30fbb6bbc0e17cab67722ac3655c157c739396aaca0367587b91b02ff07ddd6.css" media="all" className="tailwind-css-asset" />
        <link rel="preconnect" href="https://d2jocyn8o0ggnq.cloudfront.net" crossOrigin />
        <link rel="preload" href="//d2jocyn8o0ggnq.cloudfront.net/static-assets/frontend/finditparts_logo_large-6b924bd65f6921c676abbb116a76133c65e373c410cce6bcdfeb5fa3ad10b164.svg" as="image" />
        {/* Top Nav */}
        <nav className="fip_header sticky top-0 bg-white shadow-[rgba(0,0,0,0.15)_0px_0.5px_4px_0px] z-[100]">
          <div className="max-w-7xl mx-auto px-0 md:px-12 xl:px-6 justify-between flex w-full min-h-16 items-center py-2">
            <label htmlFor="sidebar-drawer" className="daisy-btn daisy-btn-circle daisy-btn-ghost px-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </label>
            <a href="/" className="fip_header__fip_logo" aria-label="FinditParts Home">
              <button className="daisy-btn daisy-btn-link px-1 mr-1 no-animation" aria-label="FinditParts Home">
                <h1>Fair Track Price</h1>
                {/* <img alt="FinditParts Logo" className="h-10 md:block hidden" src="//d2jocyn8o0ggnq.cloudfront.net/static-assets/frontend/finditparts_logo_large-6b924bd65f6921c676abbb116a76133c65e373c410cce6bcdfeb5fa3ad10b164.svg" /> */}
                {/* <img alt="FinditParts Logo" className="h-10 md:hidden block min-w-[46px]" src="//d2jocyn8o0ggnq.cloudfront.net/static-assets/frontend/finditparts_logo_small-7ea5ebcbd8a83f863d1835ed8a7f8dc2169f652509ef7f2cd30b8b3a093ddf2b.svg" /> */}
              </button>
            </a>
            <div className="fip_header__search flex-grow min-w-0 py-[2px]">
              <form className="simple_form fip_header__search_form  daisy-input daisy-input-bordered daisy-input-accent flex items-center gap-2 rounded-full w-full" data-turbo-action="advance" role="search" onsubmit="window.fip.search.closeAutoSuggest();" action="/search" acceptCharset="UTF-8" method="get"><input name="utf8" type="hidden" defaultValue="✓" autoComplete="off" />
                <input name="s" className="fip_header__search_input flex-grow overflow-hidden border-none focus:ring-0 max-w-full w-full" placeholder="Enter a Part # or Keyword(s)" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck="false" aria-label="Search" onfocus="var tempValue=this.value; this.value=''; this.value=tempValue;" type="search" id="searcher_s" />
                <input type="hidden" name="page" id="page" defaultValue={1} className="search_param_hidden_field" autoComplete="off" />
                <input type="hidden" name="aggs" id="aggs" defaultValue={1} autoComplete="off" />
                <input type="hidden" name="ioos" id="ioos" defaultValue={1} autoComplete="off" />
                <input type="hidden" name="strict_phrase" id="strict_phrase" defaultValue={1} autoComplete="off" />
                <button name="button" type="submit" className="fip_header__search_form_button" aria-label="Perform Search">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 flex-shrink-0">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z">
                    </path>
                  </svg>
                </button></form>            <div className="fip_header__search_results max-w-7xl !mx-auto justify-self-center align-self-center overflow-y-hidden" id="autosuggest" />
            </div>
            <a aria-label="Login" id="account_button" href="/login">
              <button className="daisy-btn daisy-btn-ghost font-bold text-base hover:text-primary hover:bg-transparent px-2 no-animation" aria-label="Your Account">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z">
                  </path>
                </svg>
                <span className="lg:inline hidden">Login</span>
              </button>
            </a>        <a href="tel:8883128812" id="call_button" aria-label="Call FinditParts">
              <button className="daisy-btn daisy-btn-ghost font-bold text-base hover:text-primary hover:bg-transparent px-2 no-animation" aria-label="Call FinditParts">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z">
                  </path>
                </svg>
                <span className="lg:inline hidden">(888) 312-8812</span>
              </button>
            </a>
            <a aria-label="Cart" href="/cart">
              <button className="fip_header__cart_button daisy-btn daisy-btn-circle daisy-btn-ghost px-2 relative no-animation max-h-min" aria-label="Your Cart">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z">
                  </path>
                </svg>
                <span className="fip_header__cart_count absolute top-1 right-0 bg-red-500 text-white text-xs rounded-full px-1.5">
                </span>
              </button>
            </a>
          </div>
        </nav>
        {/* Sidebar/Drawer */}
        <div className="fip_header__menu_container daisy-drawer z-[100]">
          <input id="sidebar-drawer" type="checkbox" className="daisy-drawer-toggle" />
          <div className="daisy-drawer-side">
            <label htmlFor="sidebar-drawer" aria-label="close sidebar" className="daisy-drawer-overlay" />
            <div id="main-menu" className="daisy-menu p-4 w-80 min-h-full bg-base-200 text-lg space-y-2">
              <a href="/" aria-label="FinditParts Home" className="pb-2">
                <button className="daisy-btn daisy-btn-link px-2 w-full no-animation">
                  <img alt="FinditParts Logo" className="w-2/3" src="//d2jocyn8o0ggnq.cloudfront.net/static-assets/frontend/finditparts_logo_large-6b924bd65f6921c676abbb116a76133c65e373c410cce6bcdfeb5fa3ad10b164.svg" />
                </button>
              </a>
              <button type="button" onclick="window.fip.headerV2.openSearch();">
                <span className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2">
                  <span>Find a Part</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                  </svg>
                </span>
              </button>
              <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/t/2/manufacturer/">
                <span>Shop by Manufacturer</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </a>            <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/categories/">
                <span>Shop by Category</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </a>                <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/fits/">
                <span>Shop by Truck</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </a>            <div className="daisy-divider" />
              <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/orders/lookup">
                <span>Track/Return Order</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </a>            <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/contact">
                <span>Contact Us</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </a>            <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/about">
                <span>About FinditParts</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </a>
              <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/pro">
                <span>Join FinditParts Pro</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </a>
              <a href="#" id="news-toggle" className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2">
                Industry News &amp; Insights
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </a>
              <div className="daisy-divider" />
              <p className="px-4">Need help? We're here!</p>
              <a href="tel:888-312-8812" className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2">
                (888) 312-8812
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z">
                  </path>
                </svg>
              </a>
              <div className="daisy-divider" />
              <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/login">
                <span>Login</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </a>                <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/signup">
                <span>Signup</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </a>      </div>
            <div id="news-submenu" className="hidden daisy-menu p-4 w-80 min-h-full bg-base-200 text-lg space-y-2">
              <a href="#" id="back-to-main" className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 19.5-7.5-7.5 7.5-7.5" />
                </svg>
                Back to Main Menu
              </a>
              <div className="daisy-divider" />
              <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/blog/average-truck-driver-salary">Average Truck Driver Salaries</a>
              <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/blog/are-truck-stops-safe">Truck Stop Safety</a>
              <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/blog/dangerous-truck-roads">Dangerous Truck Roads</a>
              <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/blog/safe-driving-around-semi-trucks">Safe Driving Around Semi Trucks</a>
              <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/blog/truck-accident-statistics">Truck Accident Statistics</a>
              <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/blog/categories/semi-truck-repair-maintenance">Semi Truck Repair &amp; Maintenance</a>
              <a className="flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2" href="/blog/categories/trucking-business-tips">Trucking Business Tips</a>
              <a className="font-semibold flex items-center justify-between text-primary hover:bg-neutral-content rounded px-4 py-2 fip_header__menu_item__all_articles" href="/blog">View All Articles →</a>
            </div>
          </div>
        </div>
        {/* Categories */}
        <div className="bg-fip-gray fip_secondary_header categories">
          <div className="fip_secondary_header__container w-full md:max-w-7xl mx-auto flex py-2 px-0 md:px-8 text-base font-semibold overflow-x-auto items-center justify-between relative h-full">
            <a className="ml-4 hover:text-primary whitespace-nowrap px-3 top_seller_category_link" data-target-top-seller-permalink="electrical-lighting" data-turbo="false" href="/top-sellers/electrical-lighting">Electrical &amp; Lighting</a>
            <a className=" hover:text-primary whitespace-nowrap px-3 top_seller_category_link" data-target-top-seller-permalink="engine-drivetrain" data-turbo="false" href="/top-sellers/engine-drivetrain">Engine &amp; Drivetrain</a>
            <a className=" hover:text-primary whitespace-nowrap px-3 top_seller_category_link" data-target-top-seller-permalink="brakes-suspension-steering" data-turbo="false" href="/top-sellers/brakes-suspension-steering">Brakes, Suspension, &amp; Steering</a>
            <a className=" hover:text-primary whitespace-nowrap px-3 top_seller_category_link" data-target-top-seller-permalink="body" data-turbo="false" href="/top-sellers/body">Body</a>
            <a className=" hover:text-primary whitespace-nowrap px-3 top_seller_category_link" data-target-top-seller-permalink="tire-wheel" data-turbo="false" href="/top-sellers/tire-wheel">Tire &amp; Wheel</a>
            <a className=" hover:text-primary whitespace-nowrap px-3 top_seller_category_link" data-target-top-seller-permalink="other-parts-supplies" data-turbo="false" href="/top-sellers/other-parts-supplies">Other Parts &amp; Supplies</a>
            <a className="mr-4 hover:text-primary whitespace-nowrap px-3 top_seller_category_link" data-target-top-seller-permalink="demand-driven" data-turbo="false" href="/d">Top Searches</a>
          </div>
          <div className="top_seller_sub_categories z-50" data-top-seller-permalink="electrical-lighting" style={{ display: 'none' }}>
            <div className="container">
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/electrical-lighting-and-body/">Electrical, Lighting and Body</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Air Bag System" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/air-bag-system/">
                      <span>Air Bag System</span>
                    </a>                </li>
                  <li>
                    <a data-category="Anti-Theft System" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/anti-theft-system/">
                      <span>Anti-Theft System</span>
                    </a>                </li>
                  <li>
                    <a data-category="Assortments" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/assortments/">
                      <span>Assortments</span>
                    </a>                </li>
                  <li>
                    <a data-category="Body Actuators and Motors" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/body-actuators-and-motors/">
                      <span>Body Actuators and Motors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Body Wiring Harness and Components" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/body-wiring-harness-and-components/">
                      <span>Body Wiring Harness and Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Brackets, Flanges and Hangers" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/brackets-flanges-and-hangers/">
                      <span>Brackets, Flanges and Hangers</span>
                    </a>                </li>
                  <li>
                    <a data-category="Control Modules" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/control-modules/">
                      <span>Control Modules</span>
                    </a>                </li>
                  <li>
                    <a data-category="Electrical Connectors" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/electrical-connectors/">
                      <span>Electrical Connectors</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Electrical Sockets" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/electrical-sockets/">
                      <span>Electrical Sockets</span>
                    </a>                </li>
                  <li>
                    <a data-category="Flasher Units, Fuses, and Circuit Breakers" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/flasher-units-fuses-and-circuit-breakers/">
                      <span>Flasher Units, Fuses, and Circuit Breakers</span>
                    </a>                </li>
                  <li>
                    <a data-category="Gaskets and Sealing Systems" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/gaskets-and-sealing-systems/">
                      <span>Gaskets and Sealing Systems</span>
                    </a>                </li>
                  <li>
                    <a data-category="Glass, Windows and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/glass-windows-and-related-components/">
                      <span>Glass, Windows and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Lighting - Exterior" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/lighting-exterior/">
                      <span>Lighting - Exterior</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Lighting - Instrumentation" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/lighting-instrumentation/">
                      <span>Lighting - Instrumentation</span>
                    </a>                </li>
                  <li>
                    <a data-category="Lighting - Interior" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/lighting-interior/">
                      <span>Lighting - Interior</span>
                    </a>                </li>
                  <li>
                    <a data-category="Mobile Multi-Media" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/mobile-multi-media/">
                      <span>Mobile Multi-Media</span>
                    </a>                </li>
                  <li>
                    <a data-category="Power Outlets" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/power-outlets/">
                      <span>Power Outlets</span>
                    </a>                </li>
                  <li>
                    <a data-category="Relays" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/relays/">
                      <span>Relays</span>
                    </a>                </li>
                  <li>
                    <a data-category="Sensors" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/sensors/">
                      <span>Sensors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Steering Wheel" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/steering-wheel/">
                      <span>Steering Wheel</span>
                    </a>                </li>
                  <li>
                    <a data-category="Switches, Solenoids and Actuators" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/switches-solenoids-and-actuators/">
                      <span>Switches, Solenoids and Actuators</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Towing" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/towing/">
                      <span>Towing</span>
                    </a>                </li>
                  <li>
                    <a data-category="Trunk Lid and Compartment" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/trunk-lid-and-compartment/">
                      <span>Trunk Lid and Compartment</span>
                    </a>                </li>
                  <li>
                    <a data-category="Warning Buzzers" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/warning-buzzers/">
                      <span>Warning Buzzers</span>
                    </a>                </li>
                  <li>
                    <a data-category="Wire, Cable and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-lighting-and-body/wire-cable-and-related-components/">
                      <span>Wire, Cable and Related Components</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/electrical-charging-and-starting/">Electrical, Charging and Starting</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Alternator / Generator and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-charging-and-starting/alternator-generator-and-related-components/">
                      <span>Alternator / Generator and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Battery and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-charging-and-starting/battery-and-related-components/">
                      <span>Battery and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Bearings" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-charging-and-starting/bearings/">
                      <span>Bearings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Brackets, Flanges and Hangers" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-charging-and-starting/brackets-flanges-and-hangers/">
                      <span>Brackets, Flanges and Hangers</span>
                    </a>                </li>
                  <li>
                    <a data-category="Electrical Connectors" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-charging-and-starting/electrical-connectors/">
                      <span>Electrical Connectors</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-charging-and-starting/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Relays" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-charging-and-starting/relays/">
                      <span>Relays</span>
                    </a>                </li>
                  <li>
                    <a data-category="Starter and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-charging-and-starting/starter-and-related-components/">
                      <span>Starter and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Switches, Solenoids and Actuators" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-charging-and-starting/switches-solenoids-and-actuators/">
                      <span>Switches, Solenoids and Actuators</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Voltage Regulator" data-turbo="false" className="text-primary hover:underline" href="/categories/electrical-charging-and-starting/voltage-regulator/">
                      <span>Voltage Regulator</span>
                    </a>                </li>
                </ul>
              </section>
              <button className="close_categories_button daisy-btn daisy-btn-primary w-full no-animation" onclick="window.fip.headerV2.closeTopSellers();">Close</button>
            </div>
          </div>
          <div className="top_seller_sub_categories z-50" data-top-seller-permalink="engine-drivetrain" style={{ display: 'none' }}>
            <div className="container">
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/engine/">Engine</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Engine Kits" data-turbo="false" className="text-primary hover:underline" href="/pai-engine-kits/">
                      <span>PAI Engine Kits</span>
                    </a>
                  </li>
                  <li>
                    <a data-category="Cylinder Block Components" data-turbo="false" className="text-primary hover:underline" href="/categories/engine/cylinder-block-components/">
                      <span>Cylinder Block Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Filters" data-turbo="false" className="text-primary hover:underline" href="/categories/engine/filters/">
                      <span>Filters</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Gaskets and Sealing Systems" data-turbo="false" className="text-primary hover:underline" href="/categories/engine/gaskets-and-sealing-systems/">
                      <span>Gaskets and Sealing Systems</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/engine/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Valve Train Components" data-turbo="false" className="text-primary hover:underline" href="/categories/engine/valve-train-components/">
                      <span>Valve Train Components</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/driveline-and-axles/">Driveline and Axles</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Axle Shaft" data-turbo="false" className="text-primary hover:underline" href="/categories/driveline-and-axles/axle-shaft/">
                      <span>Axle Shaft</span>
                    </a>                </li>
                  <li>
                    <a data-category="Bearings" data-turbo="false" className="text-primary hover:underline" href="/categories/driveline-and-axles/bearings/">
                      <span>Bearings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Differential" data-turbo="false" className="text-primary hover:underline" href="/categories/driveline-and-axles/differential/">
                      <span>Differential</span>
                    </a>                </li>
                  <li>
                    <a data-category="Drive Shaft" data-turbo="false" className="text-primary hover:underline" href="/categories/driveline-and-axles/drive-shaft/">
                      <span>Drive Shaft</span>
                    </a>                </li>
                  <li>
                    <a data-category="Gaskets and Sealing Systems" data-turbo="false" className="text-primary hover:underline" href="/categories/driveline-and-axles/gaskets-and-sealing-systems/">
                      <span>Gaskets and Sealing Systems</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/driveline-and-axles/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hubs and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/driveline-and-axles/hubs-and-related-components/">
                      <span>Hubs and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Power Take Off (PTO) and Components" data-turbo="false" className="text-primary hover:underline" href="/categories/driveline-and-axles/power-take-off-pto-and-components/">
                      <span>Power Take Off (PTO) and Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Service Kits" data-turbo="false" className="text-primary hover:underline" href="/categories/driveline-and-axles/service-kits/">
                      <span>Service Kits</span>
                    </a>                </li>
                  <li>
                    <a data-category="Switches, Solenoids and Actuators" data-turbo="false" className="text-primary hover:underline" href="/categories/driveline-and-axles/switches-solenoids-and-actuators/">
                      <span>Switches, Solenoids and Actuators</span>
                    </a>                </li>
                  <li>
                    <a data-category="Wheel Bearings, Seals, and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/driveline-and-axles/wheel-bearings-seals-and-related-components/">
                      <span>Wheel Bearings, Seals, and Related Components</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/air-and-fuel-delivery/">Air and Fuel Delivery</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Carburetion" data-turbo="false" className="text-primary hover:underline" href="/categories/air-and-fuel-delivery/carburetion/">
                      <span>Carburetion</span>
                    </a>                </li>
                  <li>
                    <a data-category="Filters" data-turbo="false" className="text-primary hover:underline" href="/categories/air-and-fuel-delivery/filters/">
                      <span>Filters</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Fuel Injection System and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/air-and-fuel-delivery/fuel-injection-system-and-related-components/">
                      <span>Fuel Injection System and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Fuel Pumps and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/air-and-fuel-delivery/fuel-pumps-and-related-components/">
                      <span>Fuel Pumps and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Fuel Storage" data-turbo="false" className="text-primary hover:underline" href="/categories/air-and-fuel-delivery/fuel-storage/">
                      <span>Fuel Storage</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/air-and-fuel-delivery/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Wire, Cable and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/air-and-fuel-delivery/wire-cable-and-related-components/">
                      <span>Wire, Cable and Related Components</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/transmission/">Transmission</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/transmission/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Manual Transmission Components" data-turbo="false" className="text-primary hover:underline" href="/categories/transmission/manual-transmission-components/">
                      <span>Manual Transmission Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Transmission Components" data-turbo="false" className="text-primary hover:underline" href="/categories/transmission/transmission-components/">
                      <span>Transmission Components</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/exhaust/">Exhaust</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Exhaust and Tail Pipes" data-turbo="false" className="text-primary hover:underline" href="/categories/exhaust/exhaust-and-tail-pipes/">
                      <span>Exhaust and Tail Pipes</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/ignition/">Ignition</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Secondary Ignition" data-turbo="false" className="text-primary hover:underline" href="/categories/ignition/secondary-ignition/">
                      <span>Secondary Ignition</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/emission-control/">Emission Control</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Emission Components" data-turbo="false" className="text-primary hover:underline" href="/categories/emission-control/emission-components/">
                      <span>Emission Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Sensors" data-turbo="false" className="text-primary hover:underline" href="/categories/emission-control/sensors/">
                      <span>Sensors</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/belts-and-cooling/">Belts and Cooling</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Accessory Drive Belt System Components" data-turbo="false" className="text-primary hover:underline" href="/categories/belts-and-cooling/accessory-drive-belt-system-components/">
                      <span>Accessory Drive Belt System Components</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Cooling Fan, Clutch and Motor" data-turbo="false" className="text-primary hover:underline" href="/categories/belts-and-cooling/cooling-fan-clutch-and-motor/">
                      <span>Cooling Fan, Clutch and Motor</span>
                    </a>                </li>
                  <li>
                    <a data-category="Gaskets and Sealing Systems" data-turbo="false" className="text-primary hover:underline" href="/categories/belts-and-cooling/gaskets-and-sealing-systems/">
                      <span>Gaskets and Sealing Systems</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hoses and Pipes" data-turbo="false" className="text-primary hover:underline" href="/categories/belts-and-cooling/hoses-and-pipes/">
                      <span>Hoses and Pipes</span>
                    </a>                </li>
                  <li>
                    <a data-category="Radiators, Coolers and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/belts-and-cooling/radiators-coolers-and-related-components/">
                      <span>Radiators, Coolers and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Sensors" data-turbo="false" className="text-primary hover:underline" href="/categories/belts-and-cooling/sensors/">
                      <span>Sensors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Thermostat and Housing" data-turbo="false" className="text-primary hover:underline" href="/categories/belts-and-cooling/thermostat-and-housing/">
                      <span>Thermostat and Housing</span>
                    </a>                </li>
                  <li>
                    <a data-category="Water Pump and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/belts-and-cooling/water-pump-and-related-components/">
                      <span>Water Pump and Related Components</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/hvac/">HVAC</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="A/C Accumulator / Receiver Drier" data-turbo="false" className="text-primary hover:underline" href="/categories/hvac/a-c-accumulator-receiver-drier/">
                      <span>A/C Accumulator / Receiver Drier</span>
                    </a>                </li>
                  <li>
                    <a data-category="A/C Clutch and Compressor" data-turbo="false" className="text-primary hover:underline" href="/categories/hvac/a-c-clutch-and-compressor/">
                      <span>A/C Clutch and Compressor</span>
                    </a>                </li>
                  <li>
                    <a data-category="A/C Condenser and Evaporator" data-turbo="false" className="text-primary hover:underline" href="/categories/hvac/a-c-condenser-and-evaporator/">
                      <span>A/C Condenser and Evaporator</span>
                    </a>                </li>
                  <li>
                    <a data-category="A/C Flow Restrictors" data-turbo="false" className="text-primary hover:underline" href="/categories/hvac/a-c-flow-restrictors/">
                      <span>A/C Flow Restrictors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Air Heater Components" data-turbo="false" className="text-primary hover:underline" href="/categories/hvac/air-heater-components/">
                      <span>Air Heater Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Filters" data-turbo="false" className="text-primary hover:underline" href="/categories/hvac/filters/">
                      <span>Filters</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/hvac/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hoses and Pipes" data-turbo="false" className="text-primary hover:underline" href="/categories/hvac/hoses-and-pipes/">
                      <span>Hoses and Pipes</span>
                    </a>                </li>
                  <li>
                    <a data-category="Motors, Core, Case and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/hvac/motors-core-case-and-related-components/">
                      <span>Motors, Core, Case and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Switches, Solenoids and Actuators" data-turbo="false" className="text-primary hover:underline" href="/categories/hvac/switches-solenoids-and-actuators/">
                      <span>Switches, Solenoids and Actuators</span>
                    </a>                </li>
                </ul>
              </section>
              <button className="close_categories_button daisy-btn daisy-btn-primary w-full no-animation" onclick="window.fip.headerV2.closeTopSellers();">Close</button>
            </div>
          </div>
          <div className="top_seller_sub_categories z-50" data-top-seller-permalink="brakes-suspension-steering" style={{ display: 'none' }}>
            <div className="container">
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/suspension/">Suspension</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Air Bag System" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/air-bag-system/">
                      <span>Air Bag System</span>
                    </a>                </li>
                  <li>
                    <a data-category="Alignment" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/alignment/">
                      <span>Alignment</span>
                    </a>                </li>
                  <li>
                    <a data-category="Brackets, Flanges and Hangers" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/brackets-flanges-and-hangers/">
                      <span>Brackets, Flanges and Hangers</span>
                    </a>                </li>
                  <li>
                    <a data-category="Bushings" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/bushings/">
                      <span>Bushings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Control Modules" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/control-modules/">
                      <span>Control Modules</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hoses and Pipes" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/hoses-and-pipes/">
                      <span>Hoses and Pipes</span>
                    </a>                </li>
                  <li>
                    <a data-category="Instrument Panel" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/instrument-panel/">
                      <span>Instrument Panel</span>
                    </a>                </li>
                  <li>
                    <a data-category="Sensors" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/sensors/">
                      <span>Sensors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Shocks and Struts" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/shocks-and-struts/">
                      <span>Shocks and Struts</span>
                    </a>                </li>
                  <li>
                    <a data-category="Steering, Gear and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/steering-gear-and-related-components/">
                      <span>Steering, Gear and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Suspension, Springs and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/suspension-springs-and-related-components/">
                      <span>Suspension, Springs and Related Components</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Switches, Solenoids and Actuators" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/switches-solenoids-and-actuators/">
                      <span>Switches, Solenoids and Actuators</span>
                    </a>                </li>
                  <li>
                    <a data-category="Valves" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/valves/">
                      <span>Valves</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Wire, Cable and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/suspension/wire-cable-and-related-components/">
                      <span>Wire, Cable and Related Components</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/steering/">Steering</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Brackets, Flanges and Hangers" data-turbo="false" className="text-primary hover:underline" href="/categories/steering/brackets-flanges-and-hangers/">
                      <span>Brackets, Flanges and Hangers</span>
                    </a>                </li>
                  <li>
                    <a data-category="Clamps" data-turbo="false" className="text-primary hover:underline" href="/categories/steering/clamps/">
                      <span>Clamps</span>
                    </a>                </li>
                  <li>
                    <a data-category="Filters" data-turbo="false" className="text-primary hover:underline" href="/categories/steering/filters/">
                      <span>Filters</span>
                    </a>                </li>
                  <li>
                    <a data-category="Gaskets and Sealing Systems" data-turbo="false" className="text-primary hover:underline" href="/categories/steering/gaskets-and-sealing-systems/">
                      <span>Gaskets and Sealing Systems</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/steering/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Power Steering Hoses, Pumps, and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/steering/power-steering-hoses-pumps-and-related-components/">
                      <span>Power Steering Hoses, Pumps, and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Sensors" data-turbo="false" className="text-primary hover:underline" href="/categories/steering/sensors/">
                      <span>Sensors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Steering Column" data-turbo="false" className="text-primary hover:underline" href="/categories/steering/steering-column/">
                      <span>Steering Column</span>
                    </a>                </li>
                  <li>
                    <a data-category="Steering, Gear and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/steering/steering-gear-and-related-components/">
                      <span>Steering, Gear and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Switches, Solenoids and Actuators" data-turbo="false" className="text-primary hover:underline" href="/categories/steering/switches-solenoids-and-actuators/">
                      <span>Switches, Solenoids and Actuators</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/brake/">Brake</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="ABS Components" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/abs-components/">
                      <span>ABS Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Assortments" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/assortments/">
                      <span>Assortments</span>
                    </a>                </li>
                  <li>
                    <a data-category="Body Wiring Harness and Components" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/body-wiring-harness-and-components/">
                      <span>Body Wiring Harness and Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Brackets, Flanges and Hangers" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/brackets-flanges-and-hangers/">
                      <span>Brackets, Flanges and Hangers</span>
                    </a>                </li>
                  <li>
                    <a data-category="Brake Hydraulics" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/brake-hydraulics/">
                      <span>Brake Hydraulics</span>
                    </a>                </li>
                  <li>
                    <a data-category="Brake System Service" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/brake-system-service/">
                      <span>Brake System Service</span>
                    </a>                </li>
                  <li>
                    <a data-category="Bushings" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/bushings/">
                      <span>Bushings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Control Cables" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/control-cables/">
                      <span>Control Cables</span>
                    </a>                </li>
                  <li>
                    <a data-category="Control Modules" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/control-modules/">
                      <span>Control Modules</span>
                    </a>                </li>
                  <li>
                    <a data-category="Disc Pads and Brake Shoes" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/disc-pads-and-brake-shoes/">
                      <span>Disc Pads and Brake Shoes</span>
                    </a>                </li>
                  <li>
                    <a data-category="Drums and Rotors" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/drums-and-rotors/">
                      <span>Drums and Rotors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Electrical Connectors" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/electrical-connectors/">
                      <span>Electrical Connectors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Filters" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/filters/">
                      <span>Filters</span>
                    </a>                </li>
                  <li>
                    <a data-category="Gaskets and Sealing Systems" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/gaskets-and-sealing-systems/">
                      <span>Gaskets and Sealing Systems</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hoses and Pipes" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/hoses-and-pipes/">
                      <span>Hoses and Pipes</span>
                    </a>                </li>
                  <li>
                    <a data-category="Relays" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/relays/">
                      <span>Relays</span>
                    </a>                </li>
                  <li>
                    <a data-category="Sensors" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/sensors/">
                      <span>Sensors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Service Kits" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/service-kits/">
                      <span>Service Kits</span>
                    </a>                </li>
                  <li>
                    <a data-category="Switches, Solenoids and Actuators" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/switches-solenoids-and-actuators/">
                      <span>Switches, Solenoids and Actuators</span>
                    </a>                </li>
                  <li>
                    <a data-category="Valves" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/valves/">
                      <span>Valves</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Wire, Cable and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/brake/wire-cable-and-related-components/">
                      <span>Wire, Cable and Related Components</span>
                    </a>                </li>
                </ul>
              </section>
              <button className="close_categories_button daisy-btn daisy-btn-primary w-full no-animation" onclick="window.fip.headerV2.closeTopSellers();">Close</button>
            </div>
          </div>
          <div className="top_seller_sub_categories z-50" data-top-seller-permalink="body" style={{ display: 'none' }}>
            <div className="container">
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/body/">Body</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Appearance Products" data-turbo="false" className="text-primary hover:underline" href="/categories/body/appearance-products/">
                      <span>Appearance Products</span>
                    </a>                </li>
                  <li>
                    <a data-category="Brackets, Flanges and Hangers" data-turbo="false" className="text-primary hover:underline" href="/categories/body/brackets-flanges-and-hangers/">
                      <span>Brackets, Flanges and Hangers</span>
                    </a>                </li>
                  <li>
                    <a data-category="Bumper" data-turbo="false" className="text-primary hover:underline" href="/categories/body/bumper/">
                      <span>Bumper</span>
                    </a>                </li>
                  <li>
                    <a data-category="Bushings" data-turbo="false" className="text-primary hover:underline" href="/categories/body/bushings/">
                      <span>Bushings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Console" data-turbo="false" className="text-primary hover:underline" href="/categories/body/console/">
                      <span>Console</span>
                    </a>                </li>
                  <li>
                    <a data-category="Control Cables" data-turbo="false" className="text-primary hover:underline" href="/categories/body/control-cables/">
                      <span>Control Cables</span>
                    </a>                </li>
                  <li>
                    <a data-category="Control Modules" data-turbo="false" className="text-primary hover:underline" href="/categories/body/control-modules/">
                      <span>Control Modules</span>
                    </a>                </li>
                  <li>
                    <a data-category="Cowl" data-turbo="false" className="text-primary hover:underline" href="/categories/body/cowl/">
                      <span>Cowl</span>
                    </a>                </li>
                  <li>
                    <a data-category="Dashboard" data-turbo="false" className="text-primary hover:underline" href="/categories/body/dashboard/">
                      <span>Dashboard</span>
                    </a>                </li>
                  <li>
                    <a data-category="Doors" data-turbo="false" className="text-primary hover:underline" href="/categories/body/doors/">
                      <span>Doors</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Fenders" data-turbo="false" className="text-primary hover:underline" href="/categories/body/fenders/">
                      <span>Fenders</span>
                    </a>                </li>
                  <li>
                    <a data-category="Floor" data-turbo="false" className="text-primary hover:underline" href="/categories/body/floor/">
                      <span>Floor</span>
                    </a>                </li>
                  <li>
                    <a data-category="Frame" data-turbo="false" className="text-primary hover:underline" href="/categories/body/frame/">
                      <span>Frame</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Gaskets and Sealing Systems" data-turbo="false" className="text-primary hover:underline" href="/categories/body/gaskets-and-sealing-systems/">
                      <span>Gaskets and Sealing Systems</span>
                    </a>                </li>
                  <li>
                    <a data-category="Glass, Windows and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/body/glass-windows-and-related-components/">
                      <span>Glass, Windows and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Glove Box" data-turbo="false" className="text-primary hover:underline" href="/categories/body/glove-box/">
                      <span>Glove Box</span>
                    </a>                </li>
                  <li>
                    <a data-category="Grille" data-turbo="false" className="text-primary hover:underline" href="/categories/body/grille/">
                      <span>Grille</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/body/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hood" data-turbo="false" className="text-primary hover:underline" href="/categories/body/hood/">
                      <span>Hood</span>
                    </a>                </li>
                  <li>
                    <a data-category="Horns" data-turbo="false" className="text-primary hover:underline" href="/categories/body/horns/">
                      <span>Horns</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hoses and Pipes" data-turbo="false" className="text-primary hover:underline" href="/categories/body/hoses-and-pipes/">
                      <span>Hoses and Pipes</span>
                    </a>                </li>
                  <li>
                    <a data-category="Instrument Panel" data-turbo="false" className="text-primary hover:underline" href="/categories/body/instrument-panel/">
                      <span>Instrument Panel</span>
                    </a>                </li>
                  <li>
                    <a data-category="Mirrors" data-turbo="false" className="text-primary hover:underline" href="/categories/body/mirrors/">
                      <span>Mirrors</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Pumps" data-turbo="false" className="text-primary hover:underline" href="/categories/body/pumps/">
                      <span>Pumps</span>
                    </a>                </li>
                  <li>
                    <a data-category="Rear Body" data-turbo="false" className="text-primary hover:underline" href="/categories/body/rear-body/">
                      <span>Rear Body</span>
                    </a>                </li>
                  <li>
                    <a data-category="Rocker Panel" data-turbo="false" className="text-primary hover:underline" href="/categories/body/rocker-panel/">
                      <span>Rocker Panel</span>
                    </a>                </li>
                  <li>
                    <a data-category="Roof" data-turbo="false" className="text-primary hover:underline" href="/categories/body/roof/">
                      <span>Roof</span>
                    </a>                </li>
                  <li>
                    <a data-category="Seats" data-turbo="false" className="text-primary hover:underline" href="/categories/body/seats/">
                      <span>Seats</span>
                    </a>                </li>
                  <li>
                    <a data-category="Sensors" data-turbo="false" className="text-primary hover:underline" href="/categories/body/sensors/">
                      <span>Sensors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Service Kits" data-turbo="false" className="text-primary hover:underline" href="/categories/body/service-kits/">
                      <span>Service Kits</span>
                    </a>                </li>
                  <li>
                    <a data-category="Side Body" data-turbo="false" className="text-primary hover:underline" href="/categories/body/side-body/">
                      <span>Side Body</span>
                    </a>                </li>
                  <li>
                    <a data-category="Sleeper Cab" data-turbo="false" className="text-primary hover:underline" href="/categories/body/sleeper-cab/">
                      <span>Sleeper Cab</span>
                    </a>                </li>
                  <li>
                    <a data-category="Steering Wheel" data-turbo="false" className="text-primary hover:underline" href="/categories/body/steering-wheel/">
                      <span>Steering Wheel</span>
                    </a>                </li>
                  <li>
                    <a data-category="Switches, Solenoids and Actuators" data-turbo="false" className="text-primary hover:underline" href="/categories/body/switches-solenoids-and-actuators/">
                      <span>Switches, Solenoids and Actuators</span>
                    </a>                </li>
                  <li>
                    <a data-category="Tailgate and Midgate" data-turbo="false" className="text-primary hover:underline" href="/categories/body/tailgate-and-midgate/">
                      <span>Tailgate and Midgate</span>
                    </a>                </li>
                  <li>
                    <a data-category="Truck Box" data-turbo="false" className="text-primary hover:underline" href="/categories/body/truck-box/">
                      <span>Truck Box</span>
                    </a>                </li>
                  <li>
                    <a data-category="Truck Cab" data-turbo="false" className="text-primary hover:underline" href="/categories/body/truck-cab/">
                      <span>Truck Cab</span>
                    </a>                </li>
                  <li>
                    <a data-category="Trunk Lid and Compartment" data-turbo="false" className="text-primary hover:underline" href="/categories/body/trunk-lid-and-compartment/">
                      <span>Trunk Lid and Compartment</span>
                    </a>                </li>
                  <li>
                    <a data-category="Universal" data-turbo="false" className="text-primary hover:underline" href="/categories/body/universal/">
                      <span>Universal</span>
                    </a>                </li>
                  <li>
                    <a data-category="Vacuum Power System" data-turbo="false" className="text-primary hover:underline" href="/categories/body/vacuum-power-system/">
                      <span>Vacuum Power System</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/wiper-and-washer/">Wiper and Washer</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Control Modules" data-turbo="false" className="text-primary hover:underline" href="/categories/wiper-and-washer/control-modules/">
                      <span>Control Modules</span>
                    </a>                </li>
                  <li>
                    <a data-category="Door Wiper Arm, Blade, and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/wiper-and-washer/door-wiper-arm-blade-and-related-components/">
                      <span>Door Wiper Arm, Blade, and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/wiper-and-washer/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Motors" data-turbo="false" className="text-primary hover:underline" href="/categories/wiper-and-washer/motors/">
                      <span>Motors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Switches, Solenoids and Actuators" data-turbo="false" className="text-primary hover:underline" href="/categories/wiper-and-washer/switches-solenoids-and-actuators/">
                      <span>Switches, Solenoids and Actuators</span>
                    </a>                </li>
                  <li>
                    <a data-category="Windshield Washer and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/wiper-and-washer/windshield-washer-and-related-components/">
                      <span>Windshield Washer and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Windshield Wiper Arm, Blade, and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/wiper-and-washer/windshield-wiper-arm-blade-and-related-components/">
                      <span>Windshield Wiper Arm, Blade, and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Windshield Wiper Motor" data-turbo="false" className="text-primary hover:underline" href="/categories/wiper-and-washer/windshield-wiper-motor/">
                      <span>Windshield Wiper Motor</span>
                    </a>                </li>
                </ul>
              </section>
              <button className="close_categories_button daisy-btn daisy-btn-primary w-full no-animation" onclick="window.fip.headerV2.closeTopSellers();">Close</button>
            </div>
          </div>
          <div className="top_seller_sub_categories z-50" data-top-seller-permalink="tire-wheel" style={{ display: 'none' }}>
            <div className="container">
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/tire-and-wheel/">Tire and Wheel</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Brackets, Flanges and Hangers" data-turbo="false" className="text-primary hover:underline" href="/categories/tire-and-wheel/brackets-flanges-and-hangers/">
                      <span>Brackets, Flanges and Hangers</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Electrical Connectors" data-turbo="false" className="text-primary hover:underline" href="/categories/tire-and-wheel/electrical-connectors/">
                      <span>Electrical Connectors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Gaskets and Sealing Systems" data-turbo="false" className="text-primary hover:underline" href="/categories/tire-and-wheel/gaskets-and-sealing-systems/">
                      <span>Gaskets and Sealing Systems</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/tire-and-wheel/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hoses and Pipes" data-turbo="false" className="text-primary hover:underline" href="/categories/tire-and-wheel/hoses-and-pipes/">
                      <span>Hoses and Pipes</span>
                    </a>                </li>
                  <li>
                    <a data-category="Sensors" data-turbo="false" className="text-primary hover:underline" href="/categories/tire-and-wheel/sensors/">
                      <span>Sensors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Tire" data-turbo="false" className="text-primary hover:underline" href="/categories/tire-and-wheel/tire/tire/">
                      <span>Tire</span>
                    </a>                </li>
                  <li>
                    <a data-category="Tire Service" data-turbo="false" className="text-primary hover:underline" href="/categories/tire-and-wheel/tire-service/">
                      <span>Tire Service</span>
                    </a>                </li>
                  <li>
                    <a data-category="Wheel" data-turbo="false" className="text-primary hover:underline" href="/categories/tire-and-wheel/wheel/">
                      <span>Wheel</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                </ul>
              </section>
              <button className="close_categories_button daisy-btn daisy-btn-primary w-full no-animation" onclick="window.fip.headerV2.closeTopSellers();">Close</button>
            </div>
          </div>
          <div className="top_seller_sub_categories z-50" data-top-seller-permalink="other-parts-supplies" style={{ display: 'none' }}>
            <div className="container">
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/hardware-and-service-supplies/">Hardware and Service Supplies</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Assortments" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/assortments/">
                      <span>Assortments</span>
                    </a>                </li>
                  <li>
                    <a data-category="Bearings" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/bearings/">
                      <span>Bearings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Brackets, Flanges and Hangers" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/brackets-flanges-and-hangers/">
                      <span>Brackets, Flanges and Hangers</span>
                    </a>                </li>
                  <li>
                    <a data-category="Bushings" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/bushings/">
                      <span>Bushings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Control Cables" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/control-cables/">
                      <span>Control Cables</span>
                    </a>                </li>
                  <li>
                    <a data-category="Electrical Connectors" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/electrical-connectors/">
                      <span>Electrical Connectors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Gaskets and Sealing Systems" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/gaskets-and-sealing-systems/">
                      <span>Gaskets and Sealing Systems</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hoses and Pipes" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/hoses-and-pipes/">
                      <span>Hoses and Pipes</span>
                    </a>                </li>
                  <li>
                    <a data-category="Tubing" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/tubing/">
                      <span>Tubing</span>
                    </a>                </li>
                  <li>
                    <a data-category="Valves" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/valves/">
                      <span>Valves</span>
                    </a>                </li>
                  <li>
                    <a data-category="Water System Service" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/water-system-service/">
                      <span>Water System Service</span>
                    </a>                </li>
                  <li>
                    <a data-category="Wire, Cable and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/hardware-and-service-supplies/wire-cable-and-related-components/">
                      <span>Wire, Cable and Related Components</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/">Vehicles, Equipment, Tools, and Supplies</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="A/C Service" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/a-c-service/">
                      <span>A/C Service</span>
                    </a>                </li>
                  <li>
                    <a data-category="Brake System Service" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/brake-system-service/">
                      <span>Brake System Service</span>
                    </a>                </li>
                  <li>
                    <a data-category="Cleaning Tools, Equipment and Supplies" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/cleaning-tools-equipment-and-supplies/">
                      <span>Cleaning Tools, Equipment and Supplies</span>
                    </a>                </li>
                  <li>
                    <a data-category="Differential Service" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/differential-service/">
                      <span>Differential Service</span>
                    </a>                </li>
                  <li>
                    <a data-category="Disc Pads and Brake Shoes" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/disc-pads-and-brake-shoes/">
                      <span>Disc Pads and Brake Shoes</span>
                    </a>                </li>
                  <li>
                    <a data-category="Engine Service" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/engine-service/">
                      <span>Engine Service</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hand Tools" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/hand-tools/">
                      <span>Hand Tools</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hubs and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/hubs-and-related-components/">
                      <span>Hubs and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Hydraulic System Service" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/hydraulic-system-service/">
                      <span>Hydraulic System Service</span>
                    </a>                </li>
                  <li>
                    <a data-category="Lawn and Garden Equipment, Tools and Accessories" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/lawn-and-garden-equipment-tools-and-accessories/">
                      <span>Lawn and Garden Equipment, Tools and Accessories</span>
                    </a>                </li>
                  <li>
                    <a data-category="Paint Equipment, Tools and Accessories" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/paint-equipment-tools-and-accessories/">
                      <span>Paint Equipment, Tools and Accessories</span>
                    </a>                </li>
                  <li>
                    <a data-category="Paint and Coatings" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/paint-and-coatings/">
                      <span>Paint and Coatings</span>
                    </a>                </li>
                  <li>
                    <a data-category="Power, Air, and Hand Tools and Accessories" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/power-air-and-hand-tools-and-accessories/">
                      <span>Power, Air, and Hand Tools and Accessories</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Safety Equipment, Tools and Accessories" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/safety-equipment-tools-and-accessories/">
                      <span>Safety Equipment, Tools and Accessories</span>
                    </a>                </li>
                  <li>
                    <a data-category="Shop Equipment, Tools and Accessories" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/shop-equipment-tools-and-accessories/">
                      <span>Shop Equipment, Tools and Accessories</span>
                    </a>                </li>
                  <li>
                    <a data-category="Suspension, Springs and Related Components" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/suspension-springs-and-related-components/">
                      <span>Suspension, Springs and Related Components</span>
                    </a>                </li>
                  <li>
                    <a data-category="Tire Service" data-turbo="false" className="text-primary hover:underline" href="/categories/vehicles-equipment-tools-and-supplies/tire-service/">
                      <span>Tire Service</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/oil-fluids-and-chemicals/">Oil, Fluids and Chemicals</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Adhesives, Sealants and Tape" data-turbo="false" className="text-primary hover:underline" href="/categories/oil-fluids-and-chemicals/adhesives-sealants-and-tape/">
                      <span>Adhesives, Sealants and Tape</span>
                    </a>                </li>
                  <li>
                    <a data-category="Cleaners and Removers" data-turbo="false" className="text-primary hover:underline" href="/categories/oil-fluids-and-chemicals/cleaners-and-removers/">
                      <span>Cleaners and Removers</span>
                    </a>                </li>
                  <li>
                    <a data-category="Functional Fluid, Lubricant, Grease (including Additives)" data-turbo="false" className="text-primary hover:underline" href="/categories/oil-fluids-and-chemicals/functional-fluid-lubricant-grease-including-additives/">
                      <span>Functional Fluid, Lubricant, Grease (including Additives)</span>
                    </a>                </li>
                  <li>
                    <a data-category="Paint and Coatings" data-turbo="false" className="text-primary hover:underline" href="/categories/oil-fluids-and-chemicals/paint-and-coatings/">
                      <span>Paint and Coatings</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/multifunction-terms/">Multifunction Terms</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Hardware, Fasteners and Fittings" data-turbo="false" className="text-primary hover:underline" href="/categories/multifunction-terms/hardware-fasteners-and-fittings/">
                      <span>Hardware, Fasteners and Fittings</span>
                      <span className="font-bold bg-yellow-400 p-0.5 text-black text-xs">TOP SELLER</span>
                    </a>                </li>
                  <li>
                    <a data-category="Motors" data-turbo="false" className="text-primary hover:underline" href="/categories/multifunction-terms/motors/">
                      <span>Motors</span>
                    </a>                </li>
                  <li>
                    <a data-category="Undercar" data-turbo="false" className="text-primary hover:underline" href="/categories/multifunction-terms/undercar/">
                      <span>Undercar</span>
                    </a>                </li>
                  <li>
                    <a data-category="Underhood" data-turbo="false" className="text-primary hover:underline" href="/categories/multifunction-terms/underhood/">
                      <span>Underhood</span>
                    </a>                </li>
                </ul>
              </section>
              <section>
                <a data-turbo="false" className="sub-category-link text-primary hover:underline" href="/categories/accessories/">Accessories</a>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Appearance Products" data-turbo="false" className="text-primary hover:underline" href="/categories/accessories/appearance-products/">
                      <span>Appearance Products</span>
                    </a>                </li>
                  <li>
                    <a data-category="Brackets, Flanges and Hangers" data-turbo="false" className="text-primary hover:underline" href="/categories/accessories/brackets-flanges-and-hangers/">
                      <span>Brackets, Flanges and Hangers</span>
                    </a>                </li>
                  <li>
                    <a data-category="Decals and Emblems" data-turbo="false" className="text-primary hover:underline" href="/categories/accessories/decals-and-emblems/">
                      <span>Decals and Emblems</span>
                    </a>                </li>
                  <li>
                    <a data-category="Exterior Accessories" data-turbo="false" className="text-primary hover:underline" href="/categories/accessories/exterior-accessories/">
                      <span>Exterior Accessories</span>
                    </a>                </li>
                  <li>
                    <a data-category="Filters" data-turbo="false" className="text-primary hover:underline" href="/categories/accessories/filters/">
                      <span>Filters</span>
                    </a>                </li>
                  <li>
                    <a data-category="Information Labels" data-turbo="false" className="text-primary hover:underline" href="/categories/accessories/information-labels/">
                      <span>Information Labels</span>
                    </a>                </li>
                  <li>
                    <a data-category="Interior Accessories" data-turbo="false" className="text-primary hover:underline" href="/categories/accessories/interior-accessories/">
                      <span>Interior Accessories</span>
                    </a>                </li>
                  <li>
                    <a data-category="Miscellaneous Merchandise" data-turbo="false" className="text-primary hover:underline" href="/categories/accessories/miscellaneous-merchandise/">
                      <span>Miscellaneous Merchandise</span>
                    </a>                </li>
                  <li>
                    <a data-category="RV and Marine Accessories" data-turbo="false" className="text-primary hover:underline" href="/categories/accessories/rv-and-marine-accessories/">
                      <span>RV and Marine Accessories</span>
                    </a>                </li>
                </ul>
              </section>
              <button className="close_categories_button daisy-btn daisy-btn-primary w-full no-animation" onclick="window.fip.headerV2.closeTopSellers();">Close</button>
            </div>
          </div>
          <div className="top_seller_sub_categories z-50" data-top-seller-permalink="demand-driven" style={{ display: 'none' }}>
            <div className="container">
              <section>
                <ul className="list-unstyled">
                  <li>
                    <a data-category="Air Brake" data-turbo="false" className="text-primary hover:underline" href="/d/air-brake/">
                      <span>Air Brake</span>
                    </a>            </li>
                  <li>
                    <a data-category="Automatic Slack Adjuster" data-turbo="false" className="text-primary hover:underline" href="/d/automatic-slack-adjuster/">
                      <span>Automatic Slack Adjuster</span>
                    </a>            </li>
                  <li>
                    <a data-category="Bumper Bracket" data-turbo="false" className="text-primary hover:underline" href="/d/bumper-bracket/">
                      <span>Bumper Bracket</span>
                    </a>            </li>
                  <li>
                    <a data-category="Bumper Cover" data-turbo="false" className="text-primary hover:underline" href="/d/bumper-cover/">
                      <span>Bumper Cover</span>
                    </a>            </li>
                  <li>
                    <a data-category="Bumper Guard" data-turbo="false" className="text-primary hover:underline" href="/d/bumper-guard/">
                      <span>Bumper Guard</span>
                    </a>            </li>
                  <li>
                    <a data-category="Bumper Parts" data-turbo="false" className="text-primary hover:underline" href="/d/bumper-parts/">
                      <span>Bumper Parts</span>
                    </a>            </li>
                  <li>
                    <a data-category="Bumper Plate" data-turbo="false" className="text-primary hover:underline" href="/d/bumper-plate/">
                      <span>Bumper Plate</span>
                    </a>            </li>
                  <li>
                    <a data-category="Bumper Step" data-turbo="false" className="text-primary hover:underline" href="/d/bumper-step/">
                      <span>Bumper Step</span>
                    </a>            </li>
                  <li>
                    <a data-category="Console Cover" data-turbo="false" className="text-primary hover:underline" href="/d/console-cover/">
                      <span>Console Cover</span>
                    </a>            </li>
                  <li>
                    <a data-category="Console Cup Holder" data-turbo="false" className="text-primary hover:underline" href="/d/console-cup-holder/">
                      <span>Console Cup Holder</span>
                    </a>            </li>
                  <li>
                    <a data-category="Cowl Cover" data-turbo="false" className="text-primary hover:underline" href="/d/cowl-cover/">
                      <span>Cowl Cover</span>
                    </a>            </li>
                  <li>
                    <a data-category="Cowl Panel" data-turbo="false" className="text-primary hover:underline" href="/d/cowl-panel/">
                      <span>Cowl Panel</span>
                    </a>            </li>
                  <li>
                    <a data-category="Disc Brake Rotor" data-turbo="false" className="text-primary hover:underline" href="/d/disc-brake-rotor/">
                      <span>Disc Brake Rotor</span>
                    </a>            </li>
                  <li>
                    <a data-category="Door Hinge" data-turbo="false" className="text-primary hover:underline" href="/d/door-hinge/">
                      <span>Door Hinge</span>
                    </a>            </li>
                  <li>
                    <a data-category="Door Latch Striker Plate" data-turbo="false" className="text-primary hover:underline" href="/d/door-latch-striker-plate/">
                      <span>Door Latch Striker Plate</span>
                    </a>            </li>
                  <li>
                    <a data-category="Door Lock Actuator" data-turbo="false" className="text-primary hover:underline" href="/d/door-lock-actuator/">
                      <span>Door Lock Actuator</span>
                    </a>            </li>
                  <li>
                    <a data-category="Door Lock Kit" data-turbo="false" className="text-primary hover:underline" href="/d/door-lock-kit/">
                      <span>Door Lock Kit</span>
                    </a>            </li>
                  <li>
                    <a data-category="Door Lock Striker" data-turbo="false" className="text-primary hover:underline" href="/d/door-lock-striker/">
                      <span>Door Lock Striker</span>
                    </a>            </li>
                  <li>
                    <a data-category="Door Sill Plate" data-turbo="false" className="text-primary hover:underline" href="/d/door-sill-plate/">
                      <span>Door Sill Plate</span>
                    </a>            </li>
                  <li>
                    <a data-category="Fender" data-turbo="false" className="text-primary hover:underline" href="/d/fender/">
                      <span>Fender</span>
                    </a>            </li>
                  <li>
                    <a data-category="Fender Brace" data-turbo="false" className="text-primary hover:underline" href="/d/fender-brace/">
                      <span>Fender Brace</span>
                    </a>            </li>
                  <li>
                    <a data-category="Fender Bracket" data-turbo="false" className="text-primary hover:underline" href="/d/fender-bracket/">
                      <span>Fender Bracket</span>
                    </a>            </li>
                  <li>
                    <a data-category="Fender Cover" data-turbo="false" className="text-primary hover:underline" href="/d/fender-cover/">
                      <span>Fender Cover</span>
                    </a>            </li>
                  <li>
                    <a data-category="Fender Flare" data-turbo="false" className="text-primary hover:underline" href="/d/fender-flare/">
                      <span>Fender Flare</span>
                    </a>            </li>
                  <li>
                    <a data-category="Fender Liner" data-turbo="false" className="text-primary hover:underline" href="/d/fender-liner/">
                      <span>Fender Liner</span>
                    </a>            </li>
                  <li>
                    <a data-category="Fender Parts" data-turbo="false" className="text-primary hover:underline" href="/d/fender-parts/">
                      <span>Fender Parts</span>
                    </a>            </li>
                  <li>
                    <a data-category="Fender Support" data-turbo="false" className="text-primary hover:underline" href="/d/fender-support/">
                      <span>Fender Support</span>
                    </a>            </li>
                  <li>
                    <a data-category="Fender Trim" data-turbo="false" className="text-primary hover:underline" href="/d/fender-trim/">
                      <span>Fender Trim</span>
                    </a>            </li>
                  <li>
                    <a data-category="Hood Support" data-turbo="false" className="text-primary hover:underline" href="/d/hood-support/">
                      <span>Hood Support</span>
                    </a>            </li>
                  <li>
                    <a data-category="License Plate Bracket" data-turbo="false" className="text-primary hover:underline" href="/d/license-plate-bracket/">
                      <span>License Plate Bracket</span>
                    </a>            </li>
                  <li>
                    <a data-category="Manual Slack Adjusters" data-turbo="false" className="text-primary hover:underline" href="/d/manual-slack-adjusters/">
                      <span>Manual Slack Adjusters</span>
                    </a>            </li>
                  <li>
                    <a data-category="Rear View Mirror Bracket" data-turbo="false" className="text-primary hover:underline" href="/d/rear-view-mirror-bracket/">
                      <span>Rear View Mirror Bracket</span>
                    </a>            </li>
                  <li>
                    <a data-category="Side Skirt" data-turbo="false" className="text-primary hover:underline" href="/d/side-skirt/">
                      <span>Side Skirt</span>
                    </a>            </li>
                  <li>
                    <a data-category="Slack Adjuster" data-turbo="false" className="text-primary hover:underline" href="/d/slack-adjuster/">
                      <span>Slack Adjuster</span>
                    </a>            </li>
                  <li>
                    <a data-category="Steering Wheel Parts" data-turbo="false" className="text-primary hover:underline" href="/d/steering-wheel-parts/">
                      <span>Steering Wheel Parts</span>
                    </a>            </li>
                  <li>
                    <a data-category="Tow Hook Cover" data-turbo="false" className="text-primary hover:underline" href="/d/tow-hook-cover/">
                      <span>Tow Hook Cover</span>
                    </a>            </li>
                  <li>
                    <a data-category="Trailer Hitch Cover" data-turbo="false" className="text-primary hover:underline" href="/d/trailer-hitch-cover/">
                      <span>Trailer Hitch Cover</span>
                    </a>            </li>
                  <li>
                    <a data-category="Trailer Tow Hitch" data-turbo="false" className="text-primary hover:underline" href="/d/trailer-tow-hitch/">
                      <span>Trailer Tow Hitch</span>
                    </a>            </li>
                  <li>
                    <a data-category="Truck Bed Parts" data-turbo="false" className="text-primary hover:underline" href="/d/truck-bed-parts/">
                      <span>Truck Bed Parts</span>
                    </a>            </li>
                  <li>
                    <a data-category="Valance Panel" data-turbo="false" className="text-primary hover:underline" href="/d/valance-panel/">
                      <span>Valance Panel</span>
                    </a>            </li>
                  <li>
                    <a data-category="Window Crank Handle" data-turbo="false" className="text-primary hover:underline" href="/d/window-crank-handle/">
                      <span>Window Crank Handle</span>
                    </a>            </li>
                </ul>
              </section>
              <button className="close_categories_button daisy-btn daisy-btn-primary w-full" onclick="window.fip.headerV2.closeTopSellers();">Close</button>
            </div>
          </div>
        </div>
        {/* Statistics Banner Mobile */}
        <div className="w-full block xl:hidden bg-accent">
          <div className="max-w-7xl mx-auto flex justify-center">
            <div id="stats-container" className="max-w-max space-x-2 flex items-center py-2 px-4 text-white transition-opacity duration-1000">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <p id="stats-text" className="text-sm">
                <b>262,075</b>
                parts found in the last 7 days
              </p>
            </div>
          </div>
        </div>
        {/* Statistics Banner Desktop */}
        <div className="relative w-full hidden xl:block">
          {/* Background colors */}
          <div className="absolute inset-0 flex">
            <div className="w-1/2 bg-accent" />
            <div className="w-1/2 bg-black" />
          </div>
          {/* Text content */}
          <div className="relative max-w-7xl mx-auto flex justify-center">
            <div className="max-w-max space-x-2 flex items-center py-2 px-4 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <p className="text-sm">
                <b>262,075</b>
                parts found in the last 7 days</p>
            </div>
            <div className="max-w-max text-white flex py-2 px-4 space-x-3.5 bg-black">
              <p className="text-sm"><b className="text-[#E97C3A]">7.2m+</b> parts available to sell</p>
              <p className="text-sm"><b className="text-[#E97C3A]">4000+</b> manufacturers to choose from</p>
              <p className="text-sm"><b className="text-[#E97C3A]">1,000+</b> customers served daily</p>
            </div>
          </div>
        </div>
        {/* Hero */}
        <div className="relative w-full">
          <div className="daisy-carousel w-full">
            <div id="hero2" className="daisy-carousel-item block w-full bg-[#101827]">
              <div className="bg-[#101827]">
                <div className="relative">
                  <div className="mx-auto max-w-7xl">
                    <div className="relative z-10 lg:w-full lg:max-w-2xl lg:min-h-[428px]">
                      <svg className="absolute inset-y-0 right-8 hidden h-full w-80 translate-x-1/2 fill-[#101827] transform lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                        <polygon points="0,0 90,0 50,100 0,100" />
                      </svg>
                      <div className="relative px-6 py-8 sm:py-20 lg:px-8 lg:py-14 lg:pr-0">
                        <div className="space-y-7 min-h-[232px]">
                          <div className="space-y-3">
                            <h1 className="transition-opacity duration-500 ease-in-out text-white font-bold text-3xl lg:text-6xl lg:text-left text-center">Brake Safety Starts<br /> with <span className="text-accent">Euclid</span></h1>
                          </div>
                          <p className="text-white text-lg text-center lg:text-start">
                            <b>6% off top selling brake parts</b><br />
                            with code: <b>EUCLID6</b>
                          </p>
                          <div className="flex justify-center lg:justify-start">
                            <div className="relative inline-flex group">
                              <a href="https://www.finditparts.com/t/225/manufacturer/euclid/" title="Shop For Brake Safety Week" className="relative inline-flex items-center justify-center px-6 py-3 lg:px-8 lg:py-4 text-base lg:text-lg font-bold text-white transition-all duration-200 bg-accent hover:bg-[#c75016] rounded-xl focus:ring-2 focus:ring-primary" role="button">Shop For Brake Safety Week →
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#101827] lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <picture>
                      {/* <source media="(min-width: 768px)" srcSet="https://d2jocyn8o0ggnq.cloudfront.net/homepage/v3/euclid.webp" /> */}
                      <img loading="lazy" decoding="async" className="transition-opacity duration-500 ease-in-out aspect-[3/2] object-cover lg:aspect-auto lg:h-full w-full" src="/assets/euclid.webp" alt="Euclid Brake Safety Week" />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
            <div id="hero3" className="daisy-carousel-item block w-full bg-[#101827]">
              <div className="bg-[#101827]">
                <div className="relative">
                  <div className="mx-auto max-w-7xl">
                    <div className="relative z-10 lg:w-full lg:max-w-2xl lg:min-h-[428px]">
                      <svg className="absolute inset-y-0 right-8 hidden h-full w-80 translate-x-1/2 fill-[#101827] transform lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                        <polygon points="0,0 90,0 50,100 0,100" />
                      </svg>
                      <div className="relative px-6 py-8 sm:py-20 lg:px-8 lg:pr-0">
                        <div className="space-y-7 min-h-[232px]">
                          <div className="space-y-3">
                            <h1 className="transition-opacity duration-500 ease-in-out text-white font-bold text-3xl lg:text-6xl lg:text-left text-center"><span className="text-accent">Grote</span> BACK-TO-SCHOOL SALE</h1>
                          </div>
                          <p className="text-white text-lg text-center lg:text-start">
                            <b>8% off select GROTE safety kits</b>
                          </p>
                          <div className="flex justify-center lg:justify-start">
                            <div className="relative inline-flex group">
                              <a href="https://www.finditparts.com/featured/grote-back-to-school-sale" title="Shop GROTE Safety Kits" className="relative inline-flex items-center justify-center px-6 py-3 lg:px-8 lg:py-4 text-base lg:text-lg font-bold text-white transition-all duration-200 bg-accent hover:bg-[#c75016] rounded-xl focus:ring-2 focus:ring-primary" role="button">Shop GROTE Safety Kits →
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#101827] lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <picture>
                      <source media="(min-width: 768px)" srcSet="https://d2jocyn8o0ggnq.cloudfront.net/homepage/v3/grote.webp" />
                      <img loading="lazy" decoding="async" className="transition-opacity duration-500 ease-in-out aspect-[3/2] object-cover lg:aspect-auto lg:h-full w-full" src="/assets/grote.webp" alt="Grote Back-to-School Safety Sale" />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
            <div id="hero4" className="daisy-carousel-item block w-full bg-[#101827]">
              <div className="bg-[#101827]">
                <div className="relative">
                  <div className="mx-auto max-w-7xl">
                    <div className="relative z-10 lg:w-full lg:max-w-2xl lg:min-h-[428px]">
                      <svg className="absolute inset-y-0 right-8 hidden h-full w-80 translate-x-1/2 fill-[#101827] transform lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                        <polygon points="0,0 90,0 50,100 0,100" />
                      </svg>
                      <div className="relative px-6 py-8 sm:py-20 lg:px-8 lg:pr-0">
                        <div className="space-y-7 min-h-[232px]">
                          <div className="space-y-3">
                            <div className="flex space-x-3 items-center lg:justify-start justify-center">
                              <h2 className="transition-opacity duration-500 ease-in-out text-accent font-bold text-2xl lg:text-3xl">America's Largest Source for</h2>
                            </div>
                            <h1 className="transition-opacity duration-500 ease-in-out text-white font-bold text-3xl lg:text-6xl lg:text-left text-center">Heavy Duty Truck <br />&amp; Trailer Parts</h1>
                          </div>
                          <div className="flex justify-center lg:justify-start">
                            <div className="relative inline-flex group">
                              <button onclick="window.fip.headerV2.openSearch();" title="Find Parts Now" className="relative inline-flex items-center justify-center px-3 py-3 lg:px-8 lg:py-4 text-base lg:text-lg font-bold text-white transition-all duration-200 bg-accent hover:bg-[#c75016] rounded-xl focus:ring-2 focus:ring-primary" role="button">Find Parts Now →
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#101827] lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <picture>
                      <source media="(min-width: 768px)" srcSet="https://d2jocyn8o0ggnq.cloudfront.net/homepage/v3/hero-1.webp" />
                      <img fetchpriority="high" decoding="async" width={1920} height={1280} className="transition-opacity duration-500 ease-in-out aspect-[3/2] object-cover lg:aspect-auto lg:h-full w-full 2xl:object-top" src="/assets/hero-1-mobile.webp" alt="FinditParts Hero Image" />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
            <div id="hero5" className="daisy-carousel-item block w-full bg-[#101827]">
              <div className="bg-[#101827]">
                <div className="relative">
                  <div className="mx-auto max-w-7xl">
                    <div className="relative z-10 lg:w-full lg:max-w-2xl">
                      <svg className="absolute inset-y-0 right-8 hidden h-full w-80 translate-x-1/2 fill-[#101827] transform lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                        <polygon points="0,0 90,0 50,100 0,100" />
                      </svg>
                      <div className="relative px-6 py-8 sm:py-20 lg:px-8 lg:py-14 lg:pr-0">
                        <div className="space-y-7 min-h-[232px]">
                          <div className="space-y-3">
                            <div className="flex space-x-3 items-center lg:justify-start justify-center">
                              <div className="daisy-badge daisy-badge-accent daisy-badge-outline daisy-badge-md lg:daisy-badge-lg">New!</div>
                              <h2 className="transition-opacity duration-500 ease-in-out text-white font-bold text-2xl lg:text-3xl">FinditParts Pro</h2>
                            </div>
                            <h1 className="transition-opacity duration-500 ease-in-out text-white font-bold text-3xl lg:text-6xl lg:text-left text-center">Enterprise Grade<br /> Parts Procurement, <br /><span className="text-accent">Simplified</span>.</h1>
                          </div>
                          <div className="flex justify-center lg:justify-start">
                            <div className="relative inline-flex group">
                              <a href="/pro" title="Learn More about FinditParts Pro" className="relative inline-flex items-center justify-center px-6 py-3 lg:px-8 lg:py-4 text-base lg:text-lg font-bold text-white transition-all duration-200 bg-accent hover:bg-[#c75016] rounded-xl focus:ring-2 focus:ring-primary" role="button">Learn About FinditParts Pro →
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#101827] lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <picture>
                      <source media="(min-width: 768px)" srcSet="https://d2jocyn8o0ggnq.cloudfront.net/homepage/v3/trucker-computer.webp" />
                      <img loading="lazy" decoding="async" className="transition-opacity duration-500 ease-in-out aspect-[3/2] object-cover lg:aspect-auto lg:h-full w-full" src="/assets/trucker-computer-mobile.webp" alt="FinditParts Hero Image" />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
            <div id="hero6" className="daisy-carousel-item block w-full bg-[#101827]">
              <div className="bg-[#101827]">
                <div className="relative">
                  <div className="mx-auto max-w-7xl">
                    <div className="relative z-10 lg:w-full lg:max-w-2xl lg:min-h-[428px]">
                      <svg className="absolute inset-y-0 right-8 hidden h-full w-80 translate-x-1/2 fill-[#101827] transform lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                        <polygon points="0,0 90,0 50,100 0,100" />
                      </svg>
                      <div className="relative px-6 py-8 sm:py-20 lg:px-8 lg:pr-0">
                        <div className="space-y-7 min-h-[232px]">
                          <h1 className="transition-opacity duration-500 ease-in-out text-accent font-bold text-3xl lg:text-6xl lg:text-left text-center"><span className="text-white font-bold text-2xl lg:text-3xl">Purchase with </span><br /><span className="font-extrabold">Confidence</span></h1>
                          <p className="text-white text-lg text-center lg:text-start">Genuine Quality OEM and Aftermarket Parts From <b>America's Top Suppliers</b>.</p>
                          <div className="flex justify-center lg:justify-start">
                            <div className="relative inline-flex group">
                              <button onclick="window.fip.headerV2.openSearch();" title="Find Parts Now" className="relative inline-flex items-center justify-center px-3 py-3 lg:px-8 lg:py-4 text-base lg:text-lg font-bold text-white transition-all duration-200 bg-accent hover:bg-[#c75016] rounded-xl focus:ring-2 focus:ring-primary" role="button">Find Parts Now →
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#101827] lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <img loading="lazy" decoding="async" className="transition-opacity duration-500 ease-in-out aspect-[3/2] object-cover lg:aspect-auto lg:h-full w-full" src="/assets/confidence_hero.webp" alt="FinditParts Hero Image" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 flex w-full gap-2 justify-center mb-2 z-20">
            <a href="#hero2" title="Carousel Item 2" className="p-2">
              <button id="hero2btn" className="hero-btn rounded-md w-6 h-6 bg-gray-200 transition border-white border" data-hero="hero2" aria-label="Go to hero slide 2" />
            </a>
            <a href="#hero3" title="Carousel Item 3" className="p-2">
              <button id="hero3btn" className="hero-btn rounded-md w-6 h-6 bg-gray-200 transition border-white border" data-hero="hero3" aria-label="Go to hero slide 3" />
            </a>
            <a href="#hero4" title="Carousel Item 4" className="p-2">
              <button id="hero4btn" className="hero-btn rounded-md w-6 h-6 bg-gray-200 transition border-white border" data-hero="hero4" aria-label="Go to hero slide 4" />
            </a>
            <a href="#hero5" title="Carousel Item 5" className="p-2">
              <button id="hero5btn" className="hero-btn rounded-md w-6 h-6 bg-gray-200 transition border-white border" data-hero="hero5" aria-label="Go to hero slide 5" />
            </a>
            <a href="#hero6" title="Carousel Item 6" className="p-2">
              <button id="hero6btn" className="hero-btn rounded-md w-6 h-6 bg-gray-200 transition border-white border" data-hero="hero6" aria-label="Go to hero slide 6" />
            </a>
          </div>
        </div>
        {/* Informational Block */}
        <div className="bg-primary-content">
          <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6 py-8 md:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Left Side - Original Content */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="font-bold text-3xl lg:text-4xl text-left">Finding the Right Part Doesn't Have to Be Hard</h2>
                  <p className="text-lg text-left">FinditParts offers a vast selection of OEM and aftermarket parts for semi trucks and other commercial vehicles, ensuring you get the right parts as quickly as possible.</p>
                </div>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <svg width={44} height={44} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 mt-1">
                      <path d="M3.6665 3.6665H6.06114C6.51217 3.6665 6.73769 3.6665 6.91917 3.74944C7.0791 3.82253 7.21464 3.94008 7.30961 4.08807C7.41738 4.256 7.44928 4.47926 7.51306 4.92575L8.38079 10.9998M8.38079 10.9998L10.3093 25.1741C10.554 26.9728 10.6763 27.8722 11.1064 28.5491C11.4853 29.1457 12.0285 29.62 12.6707 29.915C13.3994 30.2498 14.3071 30.2498 16.1224 30.2498H31.8118C33.5398 30.2498 34.4038 30.2498 35.1099 29.9389C35.7325 29.6648 36.2666 29.2229 36.6523 28.6626C37.0899 28.0271 37.2515 27.1784 37.5749 25.4809L40.0015 12.7409C40.1153 12.1435 40.1722 11.8448 40.0898 11.6113C40.0174 11.4064 39.8747 11.2339 39.687 11.1245C39.4731 10.9998 39.169 10.9998 38.5608 10.9998H8.38079ZM18.3332 38.4998C18.3332 39.5124 17.5124 40.3332 16.4998 40.3332C15.4873 40.3332 14.6665 39.5124 14.6665 38.4998C14.6665 37.4873 15.4873 36.6665 16.4998 36.6665C17.5124 36.6665 18.3332 37.4873 18.3332 38.4998ZM32.9998 38.4998C32.9998 39.5124 32.179 40.3332 31.1665 40.3332C30.154 40.3332 29.3332 39.5124 29.3332 38.4998C29.3332 37.4873 30.154 36.6665 31.1665 36.6665C32.179 36.6665 32.9998 37.4873 32.9998 38.4998Z" stroke="#D86018" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div>
                      <h3 className="text-xl font-semibold text-left">Every Part You Need</h3>
                      <p className="text-base text-left">1000s of manufacturers with real-time inventory.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <svg width={44} height={44} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 mt-1">
                      <path d="M1.25732 14.7342V7.8558C1.25849 7.13417 1.50472 6.44248 1.94209 5.93221C2.37947 5.42193 2.97234 5.13466 3.59088 5.1333H33.366C33.9849 5.1333 34.5785 5.42014 35.0161 5.9307C35.4537 6.44127 35.6996 7.13375 35.6996 7.8558V10.0833" stroke="#D86018" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M35.6996 25.2529V31.4404C35.7002 31.7981 35.6402 32.1525 35.5231 32.4831C35.4061 32.8137 35.2342 33.1141 35.0174 33.367C34.8006 33.62 34.5431 33.8205 34.2597 33.9571C33.9763 34.0936 33.6726 34.1636 33.366 34.1629H3.5953C2.9764 34.1629 2.38285 33.8761 1.94522 33.3655C1.50759 32.855 1.26172 32.1625 1.26172 31.4404V14.4248" stroke="#D86018" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M13.7339 34.1787V38.1336" stroke="#D86018" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M23.2183 34.1787V38.1336" stroke="#D86018" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M25.9501 38.1333H11.0073" stroke="#D86018" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M32.4444 25.179L28.8215 28.5942V25.185H27.7017C26.9922 25.185 26.3117 24.8517 25.8099 24.2584C25.3082 23.6651 25.0264 22.8604 25.0264 22.0214V13.711C25.0264 12.8719 25.3082 12.0672 25.8099 11.474C26.3117 10.8807 26.9922 10.5474 27.7017 10.5474H40.0296C40.3811 10.5466 40.7293 10.6279 41.0542 10.7866C41.3791 10.9453 41.6743 11.1783 41.9228 11.4722C42.1714 11.7661 42.3684 12.1152 42.5026 12.4994C42.6369 12.8835 42.7056 13.2953 42.7049 13.711V22.0154C42.7056 22.4311 42.6369 22.8428 42.5026 23.227C42.3684 23.6112 42.1714 23.9602 41.9228 24.2541C41.6743 24.5481 41.3791 24.7811 41.0542 24.9398C40.7293 25.0985 40.3811 25.1798 40.0296 25.179H32.4444Z" stroke="#D86018" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M16.0286 19.8001C16.0286 19.8001 16.0286 16.8495 18.2286 16.1362C16.0286 15.4228 16.0286 12.4668 16.0286 12.4668C16.0286 12.4668 16.0286 15.4174 13.8286 16.1308C16.0286 16.8495 16.0286 19.8001 16.0286 19.8001Z" stroke="#D86018" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M10.6836 25.6665C10.6836 25.6665 10.6836 23.3025 12.5717 22.7358C10.6836 22.1637 10.6836 19.7998 10.6836 19.7998C10.6836 19.7998 10.6836 22.1637 8.80029 22.7358C10.6836 23.3025 10.6836 25.6665 10.6836 25.6665Z" stroke="#D86018" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div>
                      <h3 className="text-xl font-semibold text-left">Virtual Parts Counter</h3>
                      <p className="text-base text-left">Your questions answered by parts experts.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <svg width={44} height={44} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 mt-1">
                      <path d="M35.5039 11.8359H8.49609C7.56384 11.8359 6.80811 12.5917 6.80811 13.5239V35.4678C6.80811 36.4 7.56384 37.1558 8.49609 37.1558H35.5039C36.4362 37.1558 37.1919 36.4 37.1919 35.4678V13.5239C37.1919 12.5917 36.4362 11.8359 35.5039 11.8359Z" stroke="#D86018" strokeWidth={4} strokeLinejoin="round" />
                      <path d="M6.80811 12.6797L12.7161 5.92773H31.2839L37.1919 12.6797" stroke="#D86018" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                      <path fillRule="evenodd" clipRule="evenodd" d="M21.4054 17.7443C21.0831 17.7443 20.7739 17.8702 20.546 18.0943C20.3181 18.3185 20.1901 18.6225 20.1901 18.9395C20.1901 19.2565 20.3181 19.5605 20.546 19.7846C20.7739 20.0088 21.0831 20.1347 21.4054 20.1347H24.7207C25.56 20.1508 26.3594 20.49 26.9472 21.0794C27.5349 21.6689 27.8642 22.4615 27.8642 23.2871C27.8642 24.1127 27.5349 24.9054 26.9472 25.4948C26.3594 26.0843 25.56 26.4235 24.7207 26.4396H19.3054V24.3742C19.3053 24.1378 19.234 23.9068 19.1005 23.7103C18.9669 23.5138 18.7771 23.3606 18.5551 23.2702C18.3331 23.1797 18.0888 23.1561 17.8531 23.2022C17.6173 23.2483 17.4008 23.3621 17.2309 23.5292L13.918 26.7874C13.7479 26.9545 13.6317 27.1673 13.5842 27.399C13.5366 27.6308 13.5597 27.8713 13.6506 28.0902C13.7102 28.2324 13.7977 28.3651 13.9156 28.481L17.2309 31.7416C17.4008 31.9087 17.6173 32.0225 17.8531 32.0686C18.0888 32.1147 18.3331 32.091 18.5551 32.0006C18.7771 31.9101 18.9669 31.757 19.1005 31.5605C19.234 31.364 19.3053 31.1329 19.3054 30.8966V28.83H24.7207C25.4678 28.8408 26.2096 28.7054 26.903 28.4317C27.5963 28.158 28.2275 27.7514 28.7597 27.2356C29.2919 26.7199 29.7145 26.1052 30.0029 25.4273C30.2914 24.7495 30.4399 24.022 30.4399 23.2871C30.4399 22.5523 30.2914 21.8248 30.0029 21.1469C29.7145 20.4691 29.2919 19.8544 28.7597 19.3386C28.2275 18.8229 27.5963 18.4163 26.903 18.1426C26.2096 17.8689 25.4678 17.7335 24.7207 17.7443H21.4054Z" fill="#D86018" />
                    </svg>
                    <div>
                      <h3 className="text-xl font-semibold text-left">Hassle-Free Returns</h3>
                      <p className="text-base text-left">30-day policy backed by manufacturer warranties.</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Right Side - Promotion Carousel */}
              <div className="relative">
                <div className="promotion-carousel overflow-hidden rounded-lg">
                  <div className="carousel-container flex transition-transform duration-300 ease-in-out" id="promotionCarousel">
                    <div className="carousel-slide w-full flex-shrink-0">
                      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                        {/* Top Image Section */}
                        <div className="h-64 flex items-center justify-center">
                          <div className="text-gray-400 text-center">
                            <picture>
                              <source media="(min-width: 768px)" srcSet="https://tlimagazine.com/wp-content/uploads/sites/9/2024/12/American-truckers-800x445.png" />
                              <img className="max-w-full max-h-full object-contain" alt="Grote | Back-to-School Safety Sale" fetchpriority="high" decoding="async" src="/assets/3-original-GROTEPROMO_%281%29_%281%29.webp" />
                              {/* https://tlimagazine.com/wp-content/uploads/sites/9/2024/12/American-truckers-800x445.png */}
                              {/* https://d2jocyn8o0ggnq.cloudfront.net/assets/promotions/3-original-GROTEPROMO_%281%29_%281%29.webp */}
                            </picture>
                          </div>
                        </div>
                        {/* Content Section */}
                        <div className="bg-gray-200 p-8 text-center relative">
                          <h2 className="text-4xl font-bold text-gray-800 mb-4">Grote | Back-to-School Safety Sale</h2>
                          <div className="text-lg text-gray-700 mb-6">
                            <p className="mb-0">8% off select Grote safety items</p>
                          </div>
                          <a href="https://www.finditparts.com/featured/grote-back-to-school-sale" className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded transition duration-300">
                            Shop Safety Kits
                          </a>
                          {/* Navigation Buttons */}
                          <button className="carousel-prev bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all duration-200" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} onclick="prevSlide()">
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <button className="carousel-next bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all duration-200" style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)' }} onclick="nextSlide()">
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-slide w-full flex-shrink-0">
                      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                        {/* Top Image Section */}
                        <div className="h-64 flex items-center justify-center">
                          <div className="text-gray-400 text-center">
                            <picture>
                              <source media="(min-width: 768px)" srcSet="https://d2jocyn8o0ggnq.cloudfront.net/assets/promotions/4-original-EuclidPROMO_%284%29.webp" />
                              <img className="max-w-full max-h-full object-contain" alt="Euclid | Brake Safety Sale " fetchpriority="high" decoding="async" src="/assets/4-original-EuclidPROMO_%284%29.webp" />
                            </picture>
                          </div>
                        </div>
                        {/* Content Section */}
                        <div className="bg-gray-200 p-8 text-center relative">
                          <h2 className="text-4xl font-bold text-gray-800 mb-4">Euclid | Brake Safety Sale </h2>
                          <div className="text-lg text-gray-700 mb-6">
                            <p className="mb-0">6% OFF Top-Selling Brake Parts
                              <br />with code: EUCLID6</p>
                          </div>
                          <a href="https://www.finditparts.com/t/225/manufacturer/euclid/" className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded transition duration-300">
                            Shop Brake Parts
                          </a>
                          {/* Navigation Buttons */}
                          <button className="carousel-prev bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all duration-200" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} onclick="prevSlide()">
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <button className="carousel-next bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all duration-200" style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)' }} onclick="nextSlide()">
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Dots Indicator */}
                <div className="flex justify-center mt-4 space-x-2">
                  <button className="carousel-dot w-3 h-3 rounded-full bg-gray-300 hover:bg-gray-400 transition-colors duration-200 bg-orange-600" onclick="goToSlide(0)" data-slide={0} />
                  <button className="carousel-dot w-3 h-3 rounded-full bg-gray-300 hover:bg-gray-400 transition-colors duration-200 " onclick="goToSlide(1)" data-slide={1} />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Brand Wall */}
        <div className="bg-black">
          <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6 py-8 md:py-10 lg:py-20">
            <div className="space-y-9">
              <div className="flex items-center md:space-x-4 justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-11 w-11 shrink-0 text-accent">
                  <g fill="none">
                    <path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" />
                    <path fill="currentColor" d="M10.586 2.1a2 2 0 0 1 2.7-.116l.128.117L15.314 4H18a2 2 0 0 1 1.994 1.85L20 6v2.686l1.9 1.9a2 2 0 0 1 .116 2.701l-.117.127l-1.9 1.9V18a2 2 0 0 1-1.85 1.995L18 20h-2.685l-1.9 1.9a2 2 0 0 1-2.701.116l-.127-.116l-1.9-1.9H6a2 2 0 0 1-1.995-1.85L4 18v-2.686l-1.9-1.9a2 2 0 0 1-.116-2.701l.116-.127l1.9-1.9V6a2 2 0 0 1 1.85-1.994L6 4h2.686zM12 3.516l-1.9 1.9a2 2 0 0 1-1.238.577L8.686 6H6v2.686a2 2 0 0 1-.467 1.285l-.119.13l-1.9 1.9l1.9 1.899a2 2 0 0 1 .578 1.238l.008.176V18h2.686a2 2 0 0 1 1.285.467l.13.119l1.899 1.9l1.9-1.9a2 2 0 0 1 1.238-.578l.176-.008H18v-2.686a2 2 0 0 1 .467-1.285l.119-.13l1.9-1.899l-1.9-1.9a2 2 0 0 1-.578-1.238L18 8.686V6h-2.686a2 2 0 0 1-1.285-.467l-.13-.119l-1.9-1.9Zm3.08 5.468a1 1 0 0 1 1.497 1.32l-.084.094l-4.88 4.88a1.1 1.1 0 0 1-1.46.086l-.096-.085l-2.404-2.404a1 1 0 0 1 1.32-1.498l.094.083l1.768 1.768z" />
                  </g>
                </svg>
                <h2 className="font-bold text-2xl lg:text-3xl text-center text-white">Genuine Parts from Top-Selling Brands</h2>
              </div>
              <div className="grid grid-cols-3 lg:grid-cols-8 md:grid-cols-6 gap-4">
                <a href="/t/243/manufacturer/freightliner/"> {/* Freightliner */}
                  <div className="flex justify-center items-center">
                    <svg className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 brightness-150" width={429} height={76} viewBox="0 0 429 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <title>Freightliner</title>
                      <path d="M4.0625 61V15.9062H32.8125V22.6875H12.125V36.0312H31.0312V42.5938H12.125V61H4.0625ZM38.6875 61V15.9062H56.6875C59.8958 15.9062 62.6562 16.4792 64.9688 17.625C67.2812 18.75 69.0625 20.3646 70.3125 22.4688C71.5625 24.5729 72.1875 27.0729 72.1875 29.9688V30.0312C72.1875 33.0729 71.4167 35.7396 69.875 38.0312C68.3542 40.3229 66.2917 41.9479 63.6875 42.9062L73.5312 61H64.3438L55.4688 44.125C55.4062 44.125 55.3333 44.125 55.25 44.125C55.1875 44.125 55.125 44.125 55.0625 44.125H46.75V61H38.6875ZM46.75 37.75H55.8438C58.4062 37.75 60.3958 37.0833 61.8125 35.75C63.2292 34.3958 63.9375 32.5104 63.9375 30.0938V30.0312C63.9375 27.6771 63.1979 25.8229 61.7188 24.4688C60.2396 23.0938 58.2292 22.4062 55.6875 22.4062H46.75V37.75ZM78.6875 61V15.9062H107.875V22.6875H86.75V34.8438H106.719V41.3438H86.75V54.2188H107.875V61H78.6875ZM114.875 61V15.9062H122.938V61H114.875ZM150.688 61.7812C147.396 61.7812 144.438 61.25 141.812 60.1875C139.188 59.1042 136.948 57.5417 135.094 55.5C133.24 53.4583 131.812 50.9896 130.812 48.0938C129.833 45.1771 129.344 41.9062 129.344 38.2812V38.25C129.344 33.4583 130.208 29.3438 131.938 25.9062C133.667 22.4479 136.115 19.7917 139.281 17.9375C142.469 16.0625 146.219 15.125 150.531 15.125C154.094 15.125 157.219 15.7604 159.906 17.0312C162.594 18.2812 164.781 20 166.469 22.1875C168.177 24.3542 169.312 26.8229 169.875 29.5938L170 30.125H161.844L161.719 29.7812C160.865 27.3646 159.479 25.4792 157.562 24.125C155.667 22.7708 153.333 22.0938 150.562 22.0938C147.854 22.0938 145.531 22.7292 143.594 24C141.656 25.2708 140.167 27.1146 139.125 29.5312C138.083 31.9271 137.562 34.8125 137.562 38.1875V38.2188C137.562 40.8021 137.865 43.125 138.469 45.1875C139.073 47.2292 139.948 48.9688 141.094 50.4062C142.26 51.8229 143.656 52.9167 145.281 53.6875C146.906 54.4375 148.74 54.8125 150.781 54.8125C153.052 54.8125 155.052 54.375 156.781 53.5C158.531 52.625 159.896 51.3958 160.875 49.8125C161.875 48.2292 162.396 46.3854 162.438 44.2812L162.469 43.5938H151.281V37.3125H170.344V42.1875C170.344 45.2292 169.896 47.9583 169 50.375C168.125 52.7917 166.833 54.8542 165.125 56.5625C163.438 58.25 161.375 59.5417 158.938 60.4375C156.521 61.3333 153.771 61.7812 150.688 61.7812ZM176.938 61V15.9062H185V34.6562H206.938V15.9062H214.969V61H206.938V41.4375H185V61H176.938ZM233.969 61V22.6875H220.469V15.9062H255.469V22.6875H242V61H233.969ZM261 61V15.9062H269.062V54.2188H289.5V61H261ZM295.312 61V15.9062H303.375V61H295.312ZM311.312 61V15.9062H318.562L344.938 53.8438L337.312 47.5312H340.719V15.9062H348.719V61H341.531L315.125 22.9688L322.75 29.25H319.312V61H311.312ZM356.688 61V15.9062H385.875V22.6875H364.75V34.8438H384.719V41.3438H364.75V54.2188H385.875V61H356.688ZM392.875 61V15.9062H410.875C414.083 15.9062 416.844 16.4792 419.156 17.625C421.469 18.75 423.25 20.3646 424.5 22.4688C425.75 24.5729 426.375 27.0729 426.375 29.9688V30.0312C426.375 33.0729 425.604 35.7396 424.062 38.0312C422.542 40.3229 420.479 41.9479 417.875 42.9062L427.719 61H418.531L409.656 44.125C409.594 44.125 409.521 44.125 409.438 44.125C409.375 44.125 409.312 44.125 409.25 44.125H400.938V61H392.875ZM400.938 37.75H410.031C412.594 37.75 414.583 37.0833 416 35.75C417.417 34.3958 418.125 32.5104 418.125 30.0938V30.0312C418.125 27.6771 417.385 25.8229 415.906 24.4688C414.427 23.0938 412.417 22.4062 409.875 22.4062H400.938V37.75Z" fill="#CC2229" />
                    </svg>
                  </div>
                </a>
                <a href="/t/1252/manufacturer/acdelco/"> {/* ACDelco */}
                  <div className="flex justify-center items-center">
                    <svg className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 brightness-150" width={154} height={52} viewBox="0 0 154 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <title>ACDelco</title>
                      <g id="4a668935">
                        <g id="b6453d14">
                          <path id="2e3407dc" d="M7.56564 35.1832L145.996 35.2064V35.2543L4.0918 40.1507L7.56564 35.1832Z" fill="#D10602" />
                          <path id="e16fa07a" d="M118.478 25.9372C117.851 27.5767 117.126 28.0283 115.868 27.9959C115.18 27.9791 114.732 27.8018 114.527 27.3153C114.267 26.6994 114.491 26.1028 114.933 24.8865L115.821 22.3567C116.417 20.7341 116.879 19.9201 118.494 19.9201C119.083 19.9201 119.608 20.1091 119.829 20.5102C120.052 20.9139 119.958 21.469 119.581 22.5612H127.131C127.696 18.8992 125.978 16.557 119.887 16.557C112.755 16.557 109.537 18.0464 107.753 23.1292C105.96 28.2483 106.878 31.7407 114.313 31.7407C121.071 31.7407 124.349 30.6874 126.21 25.9372H118.478ZM46.6961 26.9831C44.6319 26.9831 43.9941 26.3918 44.8999 23.8672L46.861 18.47C47.455 16.8149 48.29 16.6519 49.8968 16.6519H56.0017L57.499 12.5047H48.8286C42.7274 12.5047 39.9378 12.9343 38.2615 17.8605L35.9949 24.1752C34.6317 27.973 33.8715 31.4966 39.9726 31.4966H51.595L53.2379 26.9831H46.6961ZM103.083 11.8491L96.0309 31.4984H103.695L110.598 11.8491H103.083ZM26.7977 16.1373H20.7996L10.1152 31.4983H19.0885L20.7854 28.5454H25.6032L25.0504 31.4983H33.8948L35.0648 12.6758H23.2078L26.7977 16.1373ZM27.9071 16.1373H27.9702L26.2989 24.908H22.8638L27.9071 16.1373ZM70.2772 18.6338L67.9064 25.3302C67.3626 26.7808 66.9889 27.3255 65.4195 27.3255H63.5202L67.3304 16.6837H68.7091C70.2785 16.6837 70.8223 17.1845 70.2772 18.6338ZM73.3039 12.6762H60.1778L66.2738 16.6799H58.8068L53.435 31.4986H67.6293C73.59 31.4986 74.8141 30.0882 76.5111 25.36L78.5199 19.6703C80.0583 15.369 79.2646 12.6762 73.3039 12.6762ZM133.692 27.3153C133.402 26.7123 133.657 26.1041 134.098 24.8865L134.986 22.3554C135.568 20.7742 136.013 19.9201 137.73 19.9201C138.318 19.9201 138.774 20.1103 138.994 20.5102C139.244 20.9605 139.099 21.5984 138.605 22.9597L137.584 25.7961C136.938 27.5508 136.323 27.9752 135.054 27.9752C134.366 27.9752 133.906 27.7617 133.692 27.3153ZM133.48 31.7407C140.61 31.7407 143.829 30.2514 145.612 25.1673C147.407 20.0482 146.488 16.557 139.052 16.557C131.922 16.557 128.702 18.0464 126.92 23.1292C125.125 28.2496 126.044 31.7407 133.48 31.7407ZM90.8153 22.3562C91.2907 21.0907 91.3088 19.9313 89.5151 19.9313C87.719 19.9313 87.0992 20.5511 86.3944 22.3562H90.8153ZM96.7695 26.4685C96.2141 28.0588 95.1679 29.4382 92.9568 30.595C91.2289 31.4983 88.6222 31.7402 84.8881 31.7402C77.4521 31.7402 76.5333 28.249 78.3282 23.13C80.1103 18.0459 83.329 16.5565 90.4609 16.5565C98.2925 16.5565 99.2473 19.5301 97.3648 24.8872H85.5066C85.1393 25.872 84.7605 26.7998 85.0711 27.4623C85.3429 28.042 85.9202 28.2089 86.6997 28.2089C88.1777 28.2089 88.8838 27.5283 89.3038 26.4685H96.7695Z" fill="#17389F" />
                          <path id="c34f61d9" d="M146.971 29.3132V28.4553H147.544C147.837 28.4553 148.149 28.5187 148.149 28.8616C148.149 29.2873 147.83 29.3132 147.473 29.3132H146.971ZM146.971 29.6703H147.455L148.186 30.8789H148.655L147.868 29.6522C148.275 29.6005 148.585 29.3831 148.585 28.8875C148.585 28.3401 148.262 28.0981 147.607 28.0981H146.555V30.8789H146.971V29.6703ZM147.48 31.8973C148.789 31.8973 149.909 30.8789 149.909 29.4788C149.909 28.0981 148.789 27.0811 147.48 27.0811C146.162 27.0811 145.046 28.0981 145.046 29.4788C145.046 30.8789 146.162 31.8973 147.48 31.8973ZM145.529 29.4788C145.529 28.3401 146.383 27.4796 147.48 27.4796C148.566 27.4796 149.426 28.3401 149.426 29.4788C149.426 30.6421 148.566 31.4987 147.48 31.4987C146.383 31.4987 145.529 30.6421 145.529 29.4788Z" fill="#17389F" />
                        </g>
                      </g>
                    </svg>
                  </div>
                </a>
                <a href="/t/338/manufacturer/peterbilt/"> {/* Peterbilt */}
                  <div className="flex justify-center items-center">
                    <svg className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 brightness-150" width={312} height={76} viewBox="0 0 312 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <title>Peterbilt</title>
                      <path d="M8.3125 46.0938V39.5938H19.6562C22.5729 39.5938 24.8229 38.8542 26.4062 37.375C28.0104 35.875 28.8125 33.7708 28.8125 31.0625V31C28.8125 28.2708 28.0104 26.1667 26.4062 24.6875C24.8229 23.2083 22.5729 22.4688 19.6562 22.4688H8.3125V15.9062H21.6562C24.6979 15.9062 27.3646 16.5312 29.6562 17.7812C31.9688 19.0312 33.7708 20.7917 35.0625 23.0625C36.3542 25.3125 37 27.9479 37 30.9688V31.0312C37 34.0312 36.3542 36.6667 35.0625 38.9375C33.7708 41.1875 31.9688 42.9479 29.6562 44.2188C27.3646 45.4688 24.6979 46.0938 21.6562 46.0938H8.3125ZM4.28125 61V15.9062H12.3438V61H4.28125ZM42.9062 61V15.9062H72.0938V22.6875H50.9688V34.8438H70.9375V41.3438H50.9688V54.2188H72.0938V61H42.9062ZM90.125 61V22.6875H76.625V15.9062H111.625V22.6875H98.1562V61H90.125ZM117.156 61V15.9062H146.344V22.6875H125.219V34.8438H145.188V41.3438H125.219V54.2188H146.344V61H117.156ZM153.344 61V15.9062H171.344C174.552 15.9062 177.312 16.4792 179.625 17.625C181.938 18.75 183.719 20.3646 184.969 22.4688C186.219 24.5729 186.844 27.0729 186.844 29.9688V30.0312C186.844 33.0729 186.073 35.7396 184.531 38.0312C183.01 40.3229 180.948 41.9479 178.344 42.9062L188.188 61H179L170.125 44.125C170.062 44.125 169.99 44.125 169.906 44.125C169.844 44.125 169.781 44.125 169.719 44.125H161.406V61H153.344ZM161.406 37.75H170.5C173.062 37.75 175.052 37.0833 176.469 35.75C177.885 34.3958 178.594 32.5104 178.594 30.0938V30.0312C178.594 27.6771 177.854 25.8229 176.375 24.4688C174.896 23.0938 172.885 22.4062 170.344 22.4062H161.406V37.75ZM197.375 61V54.75H210.406C213.365 54.75 215.615 54.1562 217.156 52.9688C218.719 51.7812 219.5 50.0521 219.5 47.7812V47.7188C219.5 46.1979 219.135 44.9271 218.406 43.9062C217.698 42.8646 216.635 42.0938 215.219 41.5938C213.802 41.0729 212.042 40.8125 209.938 40.8125H197.375V34.9688H208.656C211.573 34.9688 213.792 34.3958 215.312 33.25C216.833 32.1042 217.594 30.4583 217.594 28.3125V28.25C217.594 26.3125 216.927 24.8125 215.594 23.75C214.281 22.6875 212.427 22.1562 210.031 22.1562H197.375V15.9062H212.062C214.812 15.9062 217.188 16.375 219.188 17.3125C221.208 18.2292 222.771 19.5312 223.875 21.2188C225 22.9062 225.562 24.8958 225.562 27.1875V27.25C225.562 28.875 225.188 30.3958 224.438 31.8125C223.708 33.2083 222.698 34.3854 221.406 35.3438C220.115 36.2812 218.667 36.8646 217.062 37.0938V37.25C219.167 37.4375 221.021 38.0208 222.625 39C224.229 39.9792 225.479 41.2604 226.375 42.8438C227.271 44.4062 227.719 46.1875 227.719 48.1875V48.25C227.719 50.875 227.094 53.1458 225.844 55.0625C224.594 56.9583 222.812 58.4271 220.5 59.4688C218.208 60.4896 215.458 61 212.25 61H197.375ZM193.344 61V15.9062H201.406V61H193.344ZM233.469 61V15.9062H241.531V61H233.469ZM249.469 61V15.9062H257.531V54.2188H277.969V61H249.469ZM288.625 61V22.6875H275.125V15.9062H310.125V22.6875H296.656V61H288.625Z" fill="#CC2229" />
                    </svg>
                  </div>
                </a>
                <a href="/t/1299/manufacturer/wabco/"> {/* WABCO */}
                  <div className="flex justify-center items-center">
                    <svg className="w-[125px] h-[52px] filter grayscale opacity-100 hover:grayscale-0 brightness-150" height={431} viewBox=".133 .122 40.47 6.772" width={2500} xmlns="http://www.w3.org/2000/svg">
                      <title>WABCO</title>
                      <path d="m33.094 4.424c.03 1.112.082 2.445-2.158 2.46h-2.236c-2.275.01-2.09-1.66-2.162-2.553v-2.456c0-.958.398-1.753 2.173-1.743h2.07c1.944-.01 2.327.785 2.327 1.743v.472h-2.567c0-.594-.128-.964-.506-1.015h-.414c-.379-.005-.506.467-.506 1.061v1.528c.036.6.015 1.564.567 1.569h.297c.445.01.521-.467.547-1.072zm-27.047-1.819-.637 4.225h-3.837l-1.44-6.644h2.479l.8 4.785.998-4.785h3.26l.991 4.785.806-4.785h2.48l-1.439 6.644h-3.842zm10.132 3.269.253.959h2.713l-2.041-6.647h-3.694l-1.964 6.647h2.62l.232-.959zm-1.53-1.316.626-2.367.589 2.367zm9.629 2.27h-4.875v-6.64h5.499c.66-.026 1.176.357 1.171 1.236v.59s.041 1.096-.954 1.225c1.057.269 1.031 1.464 1.031 1.464l-.005.538c-.016 1.5-1.222 1.608-1.867 1.587m-1.362-1.412c.242.021.423-.201.423-.44v-.516a.445.445 0 0 0 -.439-.44h-.773v1.396zm-.039-2.657a.446.446 0 0 0 .439-.44v-.47a.446.446 0 0 0 -.439-.44h-.758v1.35zm12.843 4.125c-2.133-.005-2.128-1.604-2.164-2.553v-2.456c0-.958.783-1.743 1.739-1.743h3.57c.955 0 1.738.785 1.738 1.743v2.456c-.01.934-.026 2.549-2.173 2.553zm1.67-1.414c.558-.005.594-.963.594-1.548v-1.559c.015-.595-.17-1.067-.537-1.062h-.747c-.378-.005-.506.467-.506 1.062v1.557c.005.605.066 1.543.619 1.548z" fill="#0038a1" />
                    </svg>
                  </div>
                </a>
                <a href="/t/396/manufacturer/velvac/"> {/* Velvac */}
                  <div className="flex justify-center items-center">
                    <svg className="w-[125px] h-[52px] filter grayscale opacity-80 hover:opacity-100 hover:grayscale-0 brightness-125" width={929} height={221} viewBox="0 0 929 221" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <title>Velvac</title>
                      <g id="4923b2ec">
                        <path id="9c27b126" d="M218 23C235.82 23 253.64 23 272 23C276.5 34.2497 276.5 34.2497 277.932 38.98C278.257 40.0454 278.582 41.1108 278.916 42.2085C279.424 43.8958 279.424 43.8958 279.941 45.6172C280.306 46.8168 280.671 48.0165 281.046 49.2525C282.022 52.4648 282.993 55.6782 283.963 58.8921C284.967 62.214 285.976 65.5343 286.984 68.8547C288.389 73.4818 289.792 78.1092 291.193 82.7373C294.086 92.2907 296.998 101.838 299.92 111.383C300.825 114.343 301.73 117.303 302.635 120.263C303.423 122.842 304.212 125.421 305 128C306.877 125.184 307.604 123.344 308.49 120.141C308.768 119.144 309.047 118.147 309.334 117.119C309.632 116.031 309.931 114.942 310.238 113.82C310.556 112.68 310.873 111.539 311.2 110.364C311.885 107.902 312.568 105.439 313.249 102.976C314.855 97.1615 316.475 91.351 318.096 85.5407C318.463 84.2258 318.829 82.9109 319.196 81.596C324.649 62.021 330.333 42.5141 336 23C351.84 23 367.68 23 384 23C382.875 31.9992 382.875 31.9992 381.808 35.1289C381.569 35.8416 381.33 36.5544 381.084 37.2887C380.824 38.0391 380.565 38.7894 380.297 39.5625C380.023 40.3743 379.749 41.1861 379.467 42.0226C378.876 43.7709 378.282 45.5182 377.685 47.2643C376.075 51.9758 374.489 56.6957 372.898 61.4141C372.572 62.3814 372.245 63.3487 371.908 64.3454C368.929 73.1725 366.041 82.0275 363.177 90.8925C357.738 107.728 352.19 124.524 346.572 141.3C344.599 147.197 342.639 153.099 340.682 159.001C339.116 163.725 337.548 168.448 335.979 173.171C335.203 175.51 334.428 177.849 333.654 180.189C332.57 183.464 331.483 186.738 330.395 190.012C330.066 191.008 329.737 192.004 329.399 193.03C329.097 193.936 328.795 194.842 328.484 195.776C328.22 196.571 327.956 197.367 327.685 198.186C327 200 327 200 326 201C324.526 201.093 323.048 201.117 321.572 201.114C320.631 201.113 319.69 201.113 318.721 201.113C317.698 201.108 316.675 201.103 315.621 201.098C314.058 201.096 314.058 201.096 312.464 201.093C309.122 201.088 305.78 201.075 302.438 201.062C300.178 201.057 297.918 201.053 295.658 201.049C290.105 201.038 284.553 201.021 279 201C273.175 185.032 267.555 169 262 152.938C256.596 137.312 251.145 121.705 245.607 106.126C239.41 88.6898 233.248 71.2411 227.163 53.7655C226.351 51.4353 225.536 49.1059 224.72 46.7772C223.587 43.5462 222.462 40.3126 221.34 37.0781C221 36.1138 220.66 35.1495 220.31 34.156C220.004 33.2683 219.698 32.3805 219.383 31.4658C219.114 30.6957 218.846 29.9256 218.569 29.1321C218 27 218 27 218 23Z" fill="gray" />
                        <path id="6c3c0490" d="M691 23C704.53 23 718.06 23 732 23C734.661 28.9862 737.174 34.8985 739.449 41.0234C739.776 41.8949 740.102 42.7663 740.438 43.6641C741.524 46.5667 742.606 49.4707 743.688 52.375C744.458 54.4406 745.229 56.5061 746 58.5715C747.256 61.9384 748.512 65.3054 749.767 68.6729C752.83 76.8832 755.914 85.085 759.007 93.2836C761.028 98.6413 763.044 104.001 765.058 109.362C766.482 113.151 767.908 116.938 769.341 120.724C770.703 124.319 772.056 127.918 773.404 131.519C773.906 132.855 774.411 134.191 774.918 135.525C775.617 137.362 776.304 139.203 776.991 141.044C777.381 142.078 777.77 143.112 778.172 144.178C779 147 779 147 779 152C767.78 152 756.56 152 745 152C742.493 145.733 740.134 139.403 738 133C722.16 133 706.32 133 690 133C687.69 138.94 685.38 144.88 683 151C682 152 682 152 678.398 152.114C676.795 152.113 675.193 152.108 673.59 152.098C672.748 152.096 671.906 152.095 671.038 152.093C668.338 152.088 665.638 152.075 662.938 152.062C661.111 152.057 659.285 152.053 657.459 152.049C652.973 152.038 648.486 152.021 644 152C644.662 146.497 646.441 141.646 648.367 136.488C648.714 135.547 649.06 134.606 649.418 133.637C650.565 130.527 651.72 127.42 652.875 124.312C653.681 122.133 654.487 119.953 655.292 117.772C657.42 112.019 659.555 106.268 661.693 100.517C662.991 97.0248 664.288 93.5318 665.584 90.0386C679.694 52.0275 679.694 52.0275 686.492 34.1406C686.831 33.2471 687.17 32.3536 687.52 31.433C687.831 30.615 688.143 29.7969 688.464 28.9541C688.738 28.236 689.011 27.5178 689.293 26.7779C690 25 690 25 691 23ZM713 58C711.018 63.5845 709.043 69.1713 707.073 74.7603C706.403 76.66 705.731 78.5591 705.057 80.4575C704.087 83.1914 703.123 85.9275 702.16 88.6641C701.859 89.508 701.558 90.352 701.248 91.2216C700.827 92.4222 700.827 92.4222 700.399 93.647C700.029 94.6929 700.029 94.6929 699.652 95.7599C698.869 98.4497 698.461 101.237 698 104C707.9 104 717.8 104 728 104C726.684 97.4203 725.329 91.42 723.18 85.1484C722.916 84.3635 722.653 83.5786 722.381 82.7699C721.551 80.303 720.713 77.839 719.875 75.375C719.305 73.6864 718.736 71.9976 718.168 70.3086C716.785 66.2035 715.395 62.1011 714 58C713.67 58 713.34 58 713 58Z" fill="gray" />
                        <path id="549be505" d="M548 23.0002C561.2 23.0002 574.4 23.0002 588 23.0002C589.158 26.8223 590.315 30.6444 591.508 34.5823C592.449 37.6887 593.391 40.7951 594.333 43.9014C595.317 47.1478 596.301 50.3943 597.284 53.6411C601.77 68.4554 606.287 83.2563 611 98.0002C612.563 95.0795 613.612 92.2398 614.525 89.0583C614.809 88.0757 615.093 87.093 615.385 86.0805C615.687 85.0202 615.99 83.9599 616.301 82.8674C616.778 81.2086 616.778 81.2086 617.265 79.5164C618.285 75.9704 619.299 72.4228 620.312 68.8752C620.983 66.5405 621.655 64.2059 622.326 61.8713C625.994 49.1205 625.994 49.1205 629.56 36.341C629.792 35.4948 630.025 34.6485 630.264 33.7766C630.688 32.2253 631.109 30.6732 631.526 29.1201C632.892 24.1086 632.892 24.1086 634 23.0002C636.594 22.9117 639.16 22.885 641.754 22.9026C642.529 22.904 643.305 22.9054 644.104 22.9069C646.59 22.9125 649.076 22.925 651.562 22.9377C653.244 22.9427 654.926 22.9473 656.607 22.9514C660.738 22.9624 664.869 22.9797 669 23.0002C667.557 30.152 665.483 36.9312 663.141 43.8362C662.759 44.9727 662.378 46.1093 661.986 47.2802C661.168 49.7161 660.349 52.1513 659.528 54.5858C657.582 60.3551 655.648 66.1281 653.714 71.9014C653.279 73.2012 652.844 74.5009 652.408 75.8006C647.721 89.7844 643.15 103.805 638.63 117.843C634.933 129.296 631.009 140.653 627 152C615.45 152 603.9 152 592 152C589.318 145.296 586.76 138.635 584.418 131.817C584.087 130.86 583.756 129.903 583.415 128.916C582.705 126.865 581.997 124.813 581.29 122.76C579.786 118.399 578.278 114.039 576.77 109.679C575.994 107.435 575.218 105.192 574.442 102.948C570.943 92.8243 567.419 82.7093 563.888 72.5969C562.946 69.9009 562.007 67.2046 561.067 64.508C558.491 57.1179 555.91 49.7302 553.289 42.3557C552.904 41.266 552.518 40.1762 552.121 39.0535C551.446 37.1463 550.766 35.2408 550.08 33.3376C549.797 32.5366 549.514 31.7356 549.223 30.9104C548.983 30.2414 548.743 29.5725 548.496 28.8833C548 27.0002 548 27.0002 548 23.0002Z" fill="gray" />
                        <path id="8a966f39" d="M391 23C417.07 23 443.14 23 470 23C470 32.24 470 41.48 470 51C456.8 51.33 443.6 51.66 430 52C429.67 59.26 429.34 66.52 429 74C441.87 74 454.74 74 468 74C468 82.91 468 91.82 468 101C455.46 101.33 442.92 101.66 430 102C429.722 106.919 429.722 106.919 429.438 111.938C429.346 113.49 429.346 113.49 429.252 115.074C429.209 115.884 429.166 116.693 429.121 117.527C429.074 118.36 429.027 119.193 428.978 120.051C428.773 122.006 428.773 122.006 430 123C432.955 123.16 435.89 123.26 438.848 123.316C440.177 123.348 440.177 123.348 441.534 123.379C444.377 123.445 447.22 123.504 450.062 123.562C451.985 123.606 453.908 123.649 455.83 123.693C460.553 123.801 465.277 123.9 470 124C470 133.24 470 142.48 470 152C443.93 152 417.86 152 391 152C391 109.43 391 66.86 391 23Z" fill="gray" />
                        <path id="d3a3435c" d="M874 27.9999C874 40.5399 874 53.0799 874 65.9999C869.42 65.0837 868.329 64.7513 864.938 62.1249C856.828 56.5301 846.716 54.7888 837 55.9999C828.839 57.7775 823.01 61.2768 818 67.9999C813.116 76.6464 811.939 85.1273 813 94.9999C816.033 104.468 822.04 112.001 830.375 117.375C841.058 122.164 850.6 121.183 861.438 117.125C865.128 115.552 867.933 113.602 871 111C871.99 111 872.98 111 874 111C874 122.22 874 133.44 874 145C854.716 154.642 837.356 158.876 816.36 152.32C800.232 145.982 787.839 134.195 780.188 118.687C772.965 101.314 771.937 78.711 778.75 61.0565C784.192 47.8934 792.757 36.5856 805 28.9999C805.699 28.5513 806.398 28.1027 807.117 27.6405C826.836 16.3538 854.213 19.2056 874 27.9999Z" fill="gray" />
                        {/* */}<path id="b8a11152" d="M69.9452 20.7071C71.5676 20.7127 73.19 20.7169 74.8124 20.7199C79.0506 20.7313 83.2885 20.7607 87.5266 20.794C91.864 20.8249 96.2015 20.8385 100.539 20.8535C109.026 20.8856 117.513 20.9367 126 21C125.294 24.0482 124.398 26.2395 122.699 28.8789C122.223 29.6253 121.746 30.3717 121.256 31.1407C120.738 31.9399 120.221 32.7391 119.687 33.5625C118.587 35.2825 117.487 37.0025 116.387 38.7227C115.822 39.6007 115.258 40.4787 114.677 41.3833C112.097 45.4089 109.549 49.4548 107 53.5C106.001 55.0808 105.003 56.6616 104.004 58.2422C101.988 61.4333 99.9755 64.6262 97.9647 67.8203C96.9558 69.422 95.9467 71.0236 94.9374 72.625C94.2019 73.7921 94.2019 73.7921 93.4516 74.9827C89.5151 81.2148 85.5179 87.4064 81.4762 93.5708C80.8344 94.5548 80.8344 94.5548 80.1796 95.5586C79.8056 96.1289 79.4316 96.6993 79.0463 97.2869C77.9132 99.142 76.9464 101.044 75.9999 103C75.3399 103 74.6799 103 73.9999 103C73.6248 104.301 73.6248 104.301 73.2421 105.629C71.9324 109.183 70.2856 111.835 68.1249 114.938C65.2012 119.206 62.4764 123.46 59.9999 128C59.3399 128 58.6799 128 57.9999 128C57.9174 128.523 57.8349 129.047 57.7499 129.586C56.711 132.93 54.8696 135.696 52.9999 138.625C50.3608 142.733 50.3608 142.733 47.9999 147C47.3399 147 46.6799 147 45.9999 147C45.8968 147.578 45.7936 148.155 45.6874 148.75C44.902 151.321 43.6949 152.937 41.9999 155C40.3499 154.67 38.6999 154.34 36.9999 154C36.6699 153.01 36.3399 152.02 35.9999 151C35.3721 150.691 34.7443 150.381 34.0976 150.063C31.4992 148.746 30.8128 147.542 29.4374 145C29.0442 144.299 28.6511 143.598 28.246 142.875C23.7478 132.497 23.5257 122.684 23.5311 111.543C23.524 109.75 23.5163 107.957 23.5081 106.164C23.4947 102.418 23.493 98.6718 23.4989 94.9256C23.5048 90.158 23.4742 85.3914 23.4338 80.624C23.4078 76.9236 23.4051 73.2235 23.4087 69.523C23.407 67.7669 23.3975 66.0109 23.3795 64.2549C23.2805 53.3744 24.1134 44.9329 28.9999 35C29.6599 35 30.3199 35 30.9999 35C31.2371 34.4135 31.4743 33.827 31.7186 33.2227C33.2844 30.5065 34.9447 29.2448 37.4999 27.4375C38.691 26.5693 38.691 26.5693 39.9061 25.6836C49.5339 20.4443 59.2861 20.5981 69.9452 20.7071Z" fill="#E02638" />
                        <path id="f6adc168" d="M495.424 22.8612C496.182 22.8632 496.939 22.8653 497.719 22.8673C498.492 22.8664 499.265 22.8654 500.062 22.8644C501.699 22.8638 503.337 22.8656 504.975 22.8698C507.49 22.8751 510.005 22.8698 512.52 22.8634C514.107 22.8641 515.694 22.8654 517.282 22.8673C518.418 22.8643 518.418 22.8643 519.576 22.8612C524.885 22.8852 524.885 22.8852 526 24.0002C526.126 27.0129 526.187 30.0038 526.206 33.018C526.216 33.9642 526.226 34.9105 526.236 35.8854C526.267 39.0291 526.292 42.1728 526.317 45.3166C526.337 47.4899 526.358 49.6632 526.38 51.8366C526.435 57.5691 526.484 63.3017 526.533 69.0343C526.583 74.8791 526.638 80.7238 526.694 86.5685C526.801 98.0457 526.902 109.523 527 121C547.295 121.495 547.295 121.495 568 122C568 131.9 568 141.8 568 152C541.93 152 515.86 152 489 152C488.96 119.941 488.96 119.941 488.952 106.549C488.946 97.287 488.939 88.0251 488.925 78.7631C488.915 72.0189 488.909 65.2747 488.906 58.5305C488.905 54.9573 488.902 51.3841 488.895 47.811C488.887 43.8285 488.886 39.8461 488.887 35.8637C488.883 34.6704 488.88 33.4771 488.876 32.2476C488.877 31.1692 488.879 30.0908 488.88 28.9798C488.879 28.0368 488.878 27.0938 488.877 26.1222C489.124 21.8618 491.781 22.8777 495.424 22.8612Z" fill="gray" />
                        {/* */}<path id="8226e15d" d="M163 25C168.905 26.0464 172.025 28.5425 176 33C180.723 40.5237 183.305 48.028 183.275 56.9263C183.28 57.6979 183.285 58.4695 183.29 59.2646C183.304 61.8041 183.303 64.3433 183.301 66.8828C183.305 68.6615 183.309 70.4402 183.314 72.219C183.321 75.9461 183.321 79.6732 183.316 83.4004C183.31 88.1478 183.327 92.8947 183.35 97.642C183.365 101.317 183.366 104.993 183.363 108.668C183.363 110.417 183.368 112.165 183.378 113.914C183.505 138.73 183.505 138.73 176 148C175.572 148.557 175.144 149.114 174.703 149.688C173.531 151.176 172.271 152.595 171 154C170.34 154 169.68 154 169 154C169 154.66 169 155.32 169 156C162.337 159.537 156.491 160.643 149 161C150.504 145.093 152.045 129.189 153.604 113.288C153.869 110.589 154.133 107.89 154.396 105.191C156.973 78.7319 156.973 78.7319 158.526 65.9526C159.465 58.1224 160.284 50.2787 161.125 42.4375C161.309 40.7324 161.492 39.0273 161.676 37.3223C162.118 33.2149 162.559 29.1075 163 25Z" fill="#E12A3B" />
                        {/* */}<path id="6a9c68d0" d="M142 21C144.31 21 146.62 21 149 21C148.384 24.3055 147.606 27.4663 146.582 30.668C146.3 31.5519 146.019 32.4358 145.728 33.3464C145.426 34.284 145.124 35.2215 144.812 36.1875C144.499 37.1657 144.186 38.1438 143.864 39.1516C141.689 45.9208 139.455 52.6685 137.192 59.4082C135.491 64.4852 133.853 69.5788 132.25 74.6875C126.295 93.6653 120.194 112.601 113.854 131.454C111.935 137.175 110.032 142.9 108.125 148.625C107.336 150.992 106.547 153.359 105.758 155.727C105.178 157.467 104.598 159.207 104 161C99.05 161 94.1 161 89 161C89 157.981 89.4416 156.561 90.5742 153.824C90.9098 153.003 91.2453 152.181 91.5911 151.335C91.9529 150.461 92.3147 149.588 92.6875 148.688C95.5947 141.555 98.3629 134.416 100.895 127.141C103.568 119.547 106.553 112.09 109.562 104.625C113.519 94.7737 117.375 84.888 121.167 74.9722C123.384 69.1805 125.622 63.3976 127.898 57.6289C128.142 57.0113 128.386 56.3936 128.637 55.7572C129.807 52.7915 130.981 49.827 132.158 46.864C134.916 39.8868 137.508 32.8708 139.991 25.792C141 23 141 23 142 21Z" fill="#E43F4E" />
                        <path id={33145458} d="M910 21.0001C913.712 22.6411 915.938 24.4925 918 28.0001C919.08 33.4509 919.415 39.0986 916.926 44.2032C915.214 46.3216 913.436 47.7823 911 49.0001C900.191 50.0451 900.191 50.0451 895.879 47.9884C892.792 45.4246 890.259 42.5606 889.594 38.5469C889.424 33.4818 889.411 29.9436 892.75 25.9376C897.682 20.8445 903.115 19.7361 910 21.0001ZM899 27.0001C903.95 27.9901 903.95 27.9901 909 29.0001C908.938 30.2169 908.877 31.4338 908.813 32.6876C908.792 36.5776 909.628 38.8364 912 42.0001C913.646 40.9438 913.646 40.9438 915 39.0001C915.504 35.6604 915.733 33.219 913.946 30.2462C912.165 28.0596 910.542 26.2708 908 25.0001C902.97 24.4548 902.97 24.4548 899 27.0001ZM895.375 29.4376C893.545 32.8491 893.97 35.2104 894.383 38.9766C894.882 41.3793 894.882 41.3793 898 43.0001C898 38.0501 898 33.1001 898 28.0001C896.764 27.8896 896.764 27.8896 895.375 29.4376ZM903 31.0001C903 31.9901 903 32.9801 903 34.0001C903.66 34.0001 904.32 34.0001 905 34.0001C905 33.0101 905 32.0201 905 31.0001C904.34 31.0001 903.68 31.0001 903 31.0001ZM903 38.0001C903 39.6501 903 41.3001 903 43.0001C901.35 43.0001 899.7 43.0001 898 43.0001C899.057 44.6458 899.057 44.6458 901 46.0001C905.802 46.5915 905.802 46.5915 909.938 44.5001C910.288 44.0051 910.639 43.5101 911 43.0001C910.382 42.9176 909.763 42.8351 909.125 42.7501C907 42.0001 907 42.0001 905.75 39.9376C905.503 39.2982 905.255 38.6588 905 38.0001C904.34 38.0001 903.68 38.0001 903 38.0001Z" fill="gray" />
                        <path id="c01cc2e9" d="M163 25C165.438 25.375 165.438 25.375 168 26C168.33 26.66 168.66 27.32 169 28C167.68 27.67 166.36 27.34 165 27C164.67 28.98 164.34 30.96 164 33C163.67 33 163.34 33 163 33C163 30.36 163 27.72 163 25Z" fill="#EB737F" />
                      </g>
                    </svg>
                  </div>
                </a>
                <a href="/t/300/manufacturer/mack/"> {/* Mack */}
                  <div className="flex justify-center items-center">
                    <svg className="w-[125px] h-[52px] filter opacity-50 hover:opacity-100 fill-gray-400 hover:fill-white brightness-150" width={154} height={52} viewBox="0 0 154 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <title>Mack</title>
                      <g id="f1ca9b36" clipPath="url(#8551268c)">
                        <path id="957730be" d="M11.9766 43.5V9.67969H18.9609L29.3203 35.5312H29.4844L39.8438 9.67969H46.8281V43.5H41.3906V19.4297H38.6016L44.7656 10.6172L31.4531 43.5H27.3516L14.0391 10.6172L20.2031 19.4297H17.4141V43.5H11.9766ZM50.4609 43.5L62.5547 9.67969H67.6406V15.7031H65.8828L56.7891 43.5H50.4609ZM56.5781 34.7578L58.1953 30.0938H73.6875L75.3047 34.7578H56.5781ZM75.0938 43.5L66 15.7031V9.67969H69.3516L81.4219 43.5H75.0938ZM98.4141 44.0859C95.1797 44.0859 92.3672 43.375 89.9766 41.9531C87.6016 40.5312 85.7656 38.5156 84.4688 35.9062C83.1875 33.2812 82.5469 30.1719 82.5469 26.5781V26.5547C82.5469 22.9609 83.1953 19.8594 84.4922 17.25C85.7891 14.6406 87.625 12.6328 90 11.2266C92.375 9.80469 95.1797 9.09375 98.4141 9.09375C101.008 9.09375 103.328 9.59375 105.375 10.5938C107.438 11.5938 109.117 12.9766 110.414 14.7422C111.711 16.5078 112.508 18.5391 112.805 20.8359L112.828 21.0703H106.898L106.781 20.625C106.453 19.3281 105.914 18.2109 105.164 17.2734C104.414 16.3359 103.469 15.6094 102.328 15.0938C101.188 14.5781 99.8828 14.3203 98.4141 14.3203C96.4453 14.3203 94.7344 14.8203 93.2812 15.8203C91.8281 16.8203 90.7031 18.2344 89.9062 20.0625C89.1094 21.875 88.7109 24.0391 88.7109 26.5547V26.5781C88.7109 29.0781 89.1094 31.25 89.9062 33.0938C90.7031 34.9219 91.8281 36.3438 93.2812 37.3594C94.75 38.3594 96.4609 38.8594 98.4141 38.8594C99.8516 38.8594 101.133 38.6094 102.258 38.1094C103.398 37.5938 104.359 36.8516 105.141 35.8828C105.922 34.9141 106.492 33.7344 106.852 32.3438L106.922 32.1094H112.852L112.805 32.3672C112.523 34.6641 111.734 36.6953 110.438 38.4609C109.141 40.2266 107.461 41.6094 105.398 42.6094C103.336 43.5938 101.008 44.0859 98.4141 44.0859ZM123.164 32.9766V25.5703H123.633L136.758 9.67969H143.672L130.875 24.9609H129.938L123.164 32.9766ZM117.445 43.5V9.67969H123.492V43.5H117.445ZM137.344 43.5L125.977 27.4453L130.312 23.4141L144.68 43.5H137.344Z" />
                      </g>
                      <defs>
                        <clipPath id="8551268c">
                          <rect width={154} height={52} fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                </a>
                <a href="/t/1303/manufacturer/bendix/"> {/* Bendix */}
                  <div className="flex justify-center items-center">
                    <svg className="w-[125px] h-[52px] filter grayscale hover:grayscale-0" width={154} height={52} viewBox="0 0 154 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <title>Bendix</title>
                      <g id="a9ef2cd2">
                        <path id="18bc92ac" fillRule="evenodd" clipRule="evenodd" d="M31.5128 27.2937C34.5323 27.2937 35.2139 27.3901 35.2139 31.6077C35.2139 34.6748 35.3113 36.783 31.5128 36.3991V27.2937ZM24.5 40.7119H31.6102C39.1099 40.7119 42.3241 40.425 42.3241 32.1827C42.3241 28.349 41.8378 25.0896 37.259 25.0896V24.8022C41.3503 24.4188 42.3241 21.4476 42.3241 18.1889C42.3241 11.0964 37.5517 11 31.6102 11H24.5V40.7119ZM31.5128 15.2176C35.0192 15.0259 35.2139 16.2723 35.2139 19.1477C35.2139 23.6522 33.7526 22.8856 31.5128 23.0778V15.2176ZM50.7009 25.5688V22.2142C50.7009 21.3518 51.1878 20.7768 52.0648 20.7768C53.0387 20.7768 53.5256 21.3518 53.5256 22.2142V25.5688H50.7009ZM60.2462 29.4983V23.2683C60.2462 18.0924 56.3503 16.4634 52.0648 16.4634C46.9023 16.4634 43.9802 18.9555 43.9802 23.2683V34.6742C43.9802 39.0823 47.7788 41 52.0648 41C56.8372 41 60.2462 39.2739 60.2462 34.7694V31.2238H53.5256V34.3861C53.5256 35.8235 53.136 36.6872 52.0648 36.6872C51.1878 36.6872 50.7009 35.8235 50.7009 34.3861V29.4983H60.2462ZM68.8177 19.8179H68.9151C69.5974 17.7097 71.2529 16.5592 73.8828 16.5592C76.9023 16.5592 78.3631 18.5716 78.3631 22.022V40.7119H71.7398V24.1314C71.7398 23.0773 71.6424 21.9267 70.2785 21.9267C69.0125 21.9267 68.8177 23.0773 68.8177 24.1314V40.7125H62.1945V16.8467H68.8177V19.8179ZM87.2267 23.5558C87.2267 22.5017 87.8116 21.9267 88.5907 21.9267C89.4671 21.9267 90.0514 22.5017 90.0514 23.5558V33.9076C90.0514 34.9617 89.4665 35.5366 88.5907 35.5366C87.811 35.5366 87.2267 34.9611 87.2267 33.9076V23.5558ZM90.052 40.7119H96.6753V11H90.052V20.1054H89.9541C89.3704 17.9008 87.6169 16.5592 85.1817 16.5592C81.7733 16.5592 80.5073 18.7638 80.5073 21.8309V34.9617C80.5073 37.8371 81.5785 41 85.2797 41C87.7136 41 89.5657 40.0411 89.9541 37.6448H90.052V40.7119ZM98.7203 16.8467H105.442V40.7119H98.7203V16.8467ZM98.7203 11H105.442V15.217H98.7203V11ZM112.455 40.7119H106.513L110.603 28.2525L106.805 16.8467H113.721L115.765 26.0479H115.863L117.909 16.8467H123.947L119.954 28.2525L124.24 40.7119H117.227L114.889 30.5524H114.792L112.455 40.7119ZM128.233 18.4763L128.915 16.7508H129.5V19.0513H129.11V17.23L128.33 19.0513H128.039L127.357 17.23V19.0513H126.869V16.7508H127.552L128.233 18.4763ZM126.479 17.1342H125.798V19.0513H125.311V17.1342H124.629V16.7508H126.48L126.479 17.1342Z" fill="#1879BF" />
                      </g>
                    </svg>
                  </div>
                </a>
                <a href="/t/389/manufacturer/truck-lite/"> {/* Truck-Lite */}
                  <div className="flex justify-center items-center">
                    <svg className="w-[125px] h-[52px] filter grayscale opacity-80 hover:opacity-100 hover:grayscale-0 hover:fill-white brightness-150" width={500} height={128} viewBox="0 0 500 128" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <title>Truck-Lite</title>
                      <g id="48e6f22a">
                        <g id="2ea32c69">
                          <path id="0f431ea4" d="M28.1304 33.9219H120.093V54.9229H109.051C109.051 54.9229 83.8854 54.83 83.8854 78.1819V127.332H58.5444V54.9239H28.1304V33.9219Z" fill="#777777" />
                          <path id="c5dae952" d="M117.38 81.7123C112.541 81.7123 112.492 87.1439 112.492 87.1439V127.038H91.0654V78.2529C91.0654 60.8739 109.167 62.2709 109.167 62.2709H120.75V81.8499L117.38 81.7123Z" fill="#777777" />
                          <path id="1ec88724" d="M171.48 127.022C189.943 127.022 189.465 106.923 189.465 106.923V62.3887H167.745V100.955C167.745 100.955 168.217 105.839 164.007 105.839H149.688C145.479 105.839 145.954 100.955 145.954 100.955V62.3887H124.231V106.923C124.231 106.923 123.756 127.022 142.219 127.022H171.48Z" fill="#777777" />
                          <path id="843b7101" d="M194.18 103.502V109.474C194.18 127.945 214.272 127.462 214.272 127.462H247.943V105.742H220.248C220.248 105.742 215.36 106.22 215.36 102.007V87.6841C215.36 83.4811 220.248 83.9527 220.248 83.9527H247.943V62.2257H214.272C214.272 62.2257 194.18 61.751 194.18 80.2217V86.1903V103.502Z" fill="#777777" />
                          <path id="cf7546fd" d="M331.351 109.062C331.351 127.529 351.446 127.05 351.446 127.05H387.289V106.143H361.766C361.766 106.143 356.74 106.618 356.74 102.408L356.695 36.46H331.351L331.351 109.062Z" fill="#777777" />
                          <path id="23df4fe2" d="M430.74 69.6717C433.687 66.739 437.986 62.2506 444.316 62.2506H467.943C467.943 62.2506 491.838 60.6189 491.838 79.8986C491.838 91.5776 492.11 91.5776 492.11 91.5776L451.376 105.694H491.838V126.877H444.86C444.86 126.877 424.493 128.955 424.493 109.226V86.1496H417.843V127.015H394.085V83.9776H387.294V101.987H363.395V62.4296H394.085V40.9336H417.571V62.3856H430.741L430.74 69.6717ZM466.583 87.7707C469.43 87.7707 470.38 85.4682 470.38 82.6146C470.38 79.7646 469.43 77.4515 466.583 77.4515H451.376C448.529 77.4515 447.71 80.4425 447.71 83.2925C447.71 86.1394 448.529 87.7707 451.376 87.7707H466.583Z" fill="#777777" />
                          <path id="ac560979" d="M384.861 56.1118C387.001 57.8155 387.001 39.1418 384.861 40.8428C387.001 39.1422 363.409 39.1422 365.554 40.8428C363.409 39.1422 363.409 57.8158 365.554 56.1118C363.409 57.8155 387.002 57.8155 384.861 56.1118Z" fill="#777777" />
                          <path id="cc135181" d="M307.05 83.5714L322.25 62.3854H296.431L295.925 62.5161L278.308 86.9171V36.9961H254.409V127.104H278.308V100.899L296.682 127.018H322.388L322.116 126.791L298.472 95.5359L306.372 84.528L306.365 99.993H326.46V83.705L307.05 83.5714Z" fill="#777777" />
                        </g>
                        <path id="87d2f781" d="M117.51 29.6821C106.227 11.8411 86.3282 -0.00292969 63.6582 -0.00292969C28.4972 -0.00292969 -0.0078125 28.4981 -0.0078125 63.6631C-0.0078125 95.3651 23.4162 121.863 53.7722 126.75L53.7863 126.922V59.3085H23.3753V29.7095H117.6L117.51 29.6821Z" fill="#FF0000" />
                        <path id="e4224c83" d="M492.75 56.9622H493.545C494.45 56.9622 495.222 56.6354 495.222 55.7816C495.222 55.1758 494.784 54.5735 493.545 54.5735C493.191 54.5735 492.939 54.6018 492.75 54.6286V56.9622ZM492.75 60.7798H491.652V53.885C492.227 53.8059 492.777 53.7232 493.6 53.7232C494.643 53.7232 495.332 53.9436 495.745 54.2432C496.154 54.5459 496.371 55.014 496.371 55.6714C496.371 56.5803 495.769 57.1275 495.029 57.3479V57.403C495.631 57.5128 496.044 58.0604 496.182 59.0756C496.347 60.1495 496.509 60.5593 496.623 60.7797H495.466C495.304 60.5593 495.139 59.9294 494.998 59.024C494.839 58.143 494.395 57.8159 493.514 57.8159H492.75L492.75 60.7798ZM493.903 51.9644C491.184 51.9644 488.957 54.298 488.957 57.1827C488.957 60.1221 491.184 62.4285 493.927 62.4285C496.674 62.4568 498.873 60.1221 498.873 57.2103C498.873 54.2981 496.674 51.9645 493.927 51.9645L493.903 51.9644ZM493.928 51.0039C497.308 51.0039 499.996 53.7508 499.996 57.1827C499.996 60.6697 497.308 63.389 493.904 63.389C490.524 63.389 487.78 60.6697 487.78 57.1827C487.78 53.7508 490.524 51.0039 493.904 51.0039H493.928Z" fill="black" />
                      </g>
                    </svg>
                  </div>
                </a>
                <a href="/t/181/manufacturer/buyers-products/"> {/* Buyers Products */}
                  <div className="flex justify-center items-center">
                    <svg className="w-[125px] h-[52px] filter opacity-40 hover:opacity-100 pt-2" width={814} height={306} viewBox="0 0 814 306" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <title>Buyers Products</title>
                      <g id="5d5bcc43">
                        <path id="5b686c19" d="M26 27C40.248 26.9062 54.496 26.8361 68.7443 26.7928C75.3613 26.772 81.9781 26.7437 88.595 26.6983C94.9881 26.6546 101.381 26.6308 107.774 26.6205C110.206 26.6132 112.637 26.5988 115.069 26.5771C134.024 26.4148 150.579 27.397 165.195 41.0508C166.915 42.9683 168.475 44.925 170 47C170.686 47.8624 170.686 47.8624 171.387 48.7422C176.576 55.5049 179.04 62.4752 180.617 70.8125C180.752 71.5054 180.886 72.1983 181.025 72.9121C181.354 74.6073 181.678 76.3036 182 78C182.707 77.9956 183.415 77.9911 184.144 77.9866C190.809 77.9465 197.475 77.916 204.14 77.8964C207.567 77.886 210.994 77.8718 214.421 77.8491C218.36 77.8233 222.299 77.8135 226.238 77.8047C228.085 77.7892 228.085 77.7892 229.97 77.7734C231.681 77.7732 231.681 77.7732 233.427 77.773C234.433 77.7685 235.439 77.7641 236.475 77.7595C239 78 239 78 242 80C242.27 83.1451 242.346 86.0909 242.293 89.2356C242.289 90.1935 242.284 91.1513 242.28 92.1382C242.268 94.2232 242.25 96.3082 242.225 98.393C242.187 101.692 242.168 104.991 242.153 108.29C242.113 116.487 242.04 124.684 241.969 132.881C241.91 139.8 241.863 146.718 241.832 153.637C241.813 156.889 241.775 160.14 241.737 163.391C241.726 165.386 241.716 167.381 241.707 169.376C241.684 170.733 241.684 170.733 241.66 172.117C241.659 176.903 241.844 180.134 245 184C247.243 185.664 247.243 185.664 250 186C253.97 184.521 255.631 183.554 258 180C258.298 177.203 258.298 177.203 258.243 174C258.246 172.765 258.249 171.531 258.252 170.259C258.245 168.911 258.238 167.563 258.23 166.215C258.229 164.834 258.229 163.453 258.229 162.072C258.228 159.179 258.219 156.287 258.206 153.394C258.189 149.683 258.185 145.972 258.186 142.26C258.185 139.41 258.18 136.559 258.173 133.708C258.17 132.339 258.168 130.971 258.167 129.602C258.165 127.692 258.155 125.781 258.145 123.871C258.141 122.783 258.138 121.695 258.134 120.574C258.173 118.012 258.173 118.012 257 116C254.983 114.867 254.983 114.867 253 114C252.975 109.034 252.957 104.068 252.945 99.1013C252.94 97.4106 252.933 95.7198 252.925 94.0291C252.912 91.604 252.907 89.179 252.902 86.7539C252.897 85.9935 252.892 85.2331 252.887 84.4496C252.887 82.6327 252.938 80.8159 253 79C254.716 77.2839 256.972 77.8725 259.314 77.8706C260.449 77.8675 261.584 77.8643 262.753 77.8611C263.988 77.8631 265.223 77.8651 266.496 77.8672C267.755 77.8662 269.014 77.8653 270.311 77.8643C272.98 77.8636 275.649 77.865 278.319 77.8696C281.743 77.8753 285.167 77.8721 288.592 77.8661C291.852 77.8616 295.111 77.8647 298.371 77.8672C299.604 77.8652 300.838 77.8632 302.109 77.8611C303.815 77.8658 303.815 77.8658 305.556 77.8706C306.562 77.8714 307.567 77.8722 308.602 77.873C311 78 311 78 313 79C313.001 79.5478 313.003 80.0955 313.004 80.6599C313.042 93.9887 313.101 107.317 313.184 120.646C313.223 127.092 313.256 133.537 313.271 139.983C313.286 146.201 313.32 152.419 313.368 158.637C313.383 161.012 313.391 163.386 313.392 165.761C313.394 169.082 313.421 172.403 313.454 175.724C313.449 176.71 313.444 177.696 313.439 178.712C313.453 184.02 313.453 184.02 315.909 188.58C317.931 190.021 317.931 190.021 320 191C320.025 195.681 320.043 200.363 320.055 205.044C320.06 206.638 320.067 208.232 320.075 209.825C320.088 212.112 320.093 214.398 320.098 216.684C320.103 217.4 320.108 218.117 320.113 218.855C320.114 220.571 320.062 222.286 320 224C318.282 225.718 316.014 225.128 313.67 225.129C312.532 225.133 311.394 225.136 310.222 225.139C308.983 225.137 307.745 225.135 306.469 225.133C305.207 225.134 303.946 225.135 302.646 225.136C299.973 225.136 297.3 225.135 294.626 225.13C291.193 225.125 287.759 225.128 284.326 225.134C281.061 225.138 277.796 225.135 274.531 225.133C273.293 225.135 272.054 225.137 270.778 225.139C269.64 225.136 268.502 225.133 267.33 225.129C266.323 225.129 265.315 225.128 264.277 225.127C262 225 262 225 261 224C260.545 221.345 260.298 218.678 260 216C259.319 216.763 258.639 217.526 257.938 218.313C249.399 226.124 238.473 225.182 227.625 225.188C226.336 225.2 225.047 225.212 223.719 225.225C212.558 225.242 202.396 224.181 194 216C190.416 210.438 187.948 205.528 187.684 198.851C187.642 197.797 187.6 196.742 187.556 195.656C187.517 194.509 187.478 193.362 187.438 192.18C187.395 190.982 187.353 189.785 187.309 188.551C186.864 174.743 186.925 160.939 187 147.125C187.027 142.086 187.047 137.047 187.062 132.008C187.071 130.872 187.079 129.735 187.088 128.564C187.093 126.984 187.093 126.984 187.098 125.372C187.103 124.452 187.108 123.531 187.114 122.584C186.998 119.961 186.583 117.555 186 115C184.68 114.67 183.36 114.34 182 114C181.67 105.75 181.34 97.5 181 89C180.01 92.96 179.02 96.92 178 101C175.086 107.339 170.545 116.728 164 120C164.606 123.338 164.947 123.952 167.625 126.375C177.055 135.373 180.957 150.03 181.349 162.643C181.528 179.077 176.725 192.485 166.516 205.453C165.765 206.219 165.765 206.219 165 207C164.34 207 163.68 207 163 207C162.67 207.99 162.34 208.98 162 210C144.686 225.034 123.724 225.463 102.035 225.328C99.8632 225.325 97.6913 225.323 95.5194 225.322C91.0054 225.318 86.4917 225.304 81.9778 225.281C76.1805 225.253 70.3833 225.242 64.586 225.238C60.1192 225.233 55.6525 225.224 51.1857 225.212C49.0458 225.206 46.9058 225.201 44.7659 225.197C41.7958 225.191 38.8258 225.177 35.8557 225.161C34.9681 225.16 34.0804 225.159 33.1659 225.158C27.1147 225.115 27.1147 225.115 26 224C24.9105 216.605 24.8167 209.277 24.8125 201.813C24.7941 200.089 24.7941 200.089 24.7754 198.33C24.7735 197.217 24.7715 196.104 24.7695 194.957C24.7654 193.956 24.7613 192.956 24.7571 191.925C25.0379 188.544 25.4903 186.054 27 183C29.97 182.01 29.97 182.01 33 181C33 144.37 33 107.74 33 70C30.69 69.67 28.38 69.34 26 69C24.3694 65.7389 24.8583 62.1452 24.8672 58.5625C24.8662 57.7266 24.8653 56.8908 24.8643 56.0296C24.8636 54.2609 24.8655 52.4923 24.8696 50.7237C24.875 48.011 24.8697 45.2986 24.8633 42.586C24.8639 40.8698 24.8652 39.1537 24.8672 37.4375C24.8652 36.6229 24.8631 35.8083 24.8611 34.969C24.885 29.2299 24.885 29.2299 26 27ZM91 69C89.7994 72.6019 89.9781 75.7769 90.1211 79.5117C90.1447 80.24 90.1683 80.9682 90.1926 81.7185C90.2691 84.0417 90.3532 86.3646 90.4375 88.6875C90.4907 90.2637 90.5435 91.8398 90.5957 93.416C90.7247 97.2776 90.8606 101.139 91 105C93.3753 105.054 95.7494 105.094 98.125 105.125C99.1227 105.15 99.1227 105.15 100.141 105.176C104.497 105.219 108.002 104.748 112 103C116.572 98.2201 119.276 94.403 119.438 87.75C119.299 81.975 118.017 78.1872 114 74C107.127 68.03 99.7085 68.4426 91 69ZM90 144C89.9115 146.594 89.8847 149.16 89.9023 151.754C89.9038 152.529 89.9052 153.305 89.9066 154.104C89.9122 156.59 89.9248 159.076 89.9375 161.563C89.9425 163.244 89.9471 164.926 89.9512 166.607C89.9622 170.738 89.9795 174.869 90 179C92.7094 179.109 95.4144 179.188 98.125 179.25C98.8855 179.284 99.6461 179.317 100.43 179.352C105.803 179.444 108.705 178.513 113 175C117.186 170.933 119.137 167.155 119.375 161.313C119.318 155.762 117.637 152.146 114 148C111.662 146.047 111.662 146.047 109 145C108.154 144.608 107.309 144.216 106.438 143.813C102.536 142.89 93.0971 140.903 90 144Z" fill="#FDFDFD" />
                        <path id="20a2c39e" d="M325.238 77.7412C326.549 77.7349 327.861 77.7286 329.212 77.7221C330.651 77.7257 332.089 77.7298 333.527 77.7344C334.997 77.733 336.467 77.7311 337.936 77.7286C341.019 77.7256 344.102 77.7299 347.184 77.7393C351.137 77.7507 355.089 77.7441 359.041 77.7321C362.077 77.7249 365.113 77.7272 368.149 77.7324C369.606 77.7337 371.064 77.7321 372.521 77.7274C374.558 77.7223 376.595 77.7315 378.632 77.7412C380.372 77.7436 380.372 77.7436 382.147 77.746C385 78 385 78 388 80C387.67 80.99 387.34 81.98 387 83C386.848 85.3556 386.751 87.7148 386.683 90.0742C386.652 91.1 386.652 91.1 386.621 92.1465C386.555 94.3267 386.496 96.5071 386.437 98.6875C386.394 100.167 386.351 101.647 386.307 103.127C386.2 106.751 386.098 110.376 386 114C384.35 114.66 382.7 115.32 381 116C380.682 120.344 381.421 123.099 383.182 127.035C384.587 130.411 385.518 133.92 386.5 137.438C388.082 143.078 389.881 148.535 392 154C394.265 145.831 396.378 137.643 398.25 129.375C398.512 128.239 398.512 128.239 398.78 127.081C399.615 123.329 400.213 119.848 400 116C398.35 115.34 396.7 114.68 395 114C394.857 109.658 394.714 105.317 394.573 100.975C394.524 99.4989 394.476 98.0226 394.427 96.5464C394.357 94.4216 394.288 92.2967 394.219 90.1719C394.177 88.8941 394.135 87.6163 394.092 86.2998C394.024 83.8673 394 81.4335 394 79C400.004 77.6898 405.997 77.8381 412.109 77.832C413.272 77.8287 414.436 77.8254 415.634 77.822C418.085 77.8169 420.536 77.8145 422.987 77.8147C426.75 77.8125 430.514 77.7943 434.277 77.7754C436.659 77.7725 439.04 77.7705 441.422 77.7695C442.552 77.7624 443.682 77.7552 444.847 77.7478C445.888 77.7508 446.93 77.7539 448.003 77.7571C448.922 77.7557 449.841 77.7542 450.788 77.7528C453 78 453 78 455 80C455.243 82.7498 455.243 82.7498 455.23 86.2149C455.228 87.4582 455.227 88.7015 455.225 89.9824C455.212 91.2876 455.2 92.5928 455.187 93.9375C455.186 95.8895 455.186 95.8895 455.185 97.8809C455.14 107.579 455.14 107.579 454 111C454.66 111 455.32 111 456 111C456.062 109.701 456.124 108.401 456.187 107.063C456.795 101.553 458.997 97.5813 462 93C462.577 92.1131 463.155 91.2263 463.75 90.3125C473.045 80.7594 484.131 78.0798 497.097 77.7254C499.229 77.7057 501.36 77.6974 503.492 77.6992C505.215 77.6928 505.215 77.6928 506.972 77.6862C509.384 77.6805 511.796 77.68 514.207 77.6843C517.859 77.6875 521.509 77.664 525.16 77.6387C555.22 77.5564 555.22 77.5564 566 85C566 85.66 566 86.32 566 87C566.557 87.2063 567.114 87.4125 567.687 87.625C573.021 90.7964 576.914 96.9065 578.94 102.679C581.128 111.571 581.399 120.035 581.281 129.13C581.25 131.563 581.24 133.995 581.234 136.428C581.114 160.886 581.114 160.886 579 163C576.791 163.094 574.579 163.117 572.369 163.114C571.676 163.114 570.984 163.114 570.27 163.114C567.97 163.113 565.671 163.105 563.371 163.098C561.781 163.096 560.19 163.094 558.6 163.093C554.406 163.09 550.212 163.08 546.018 163.069C541.742 163.058 537.466 163.054 533.189 163.049C524.793 163.038 516.396 163.021 508 163C508 170.92 508 178.84 508 187C509.32 187.66 510.64 188.32 512 189C512 189.66 512 190.32 512 191C513.772 190.913 515.542 190.805 517.312 190.688C518.299 190.629 519.285 190.571 520.301 190.512C522.96 190.18 522.96 190.18 524.785 188.867C526.55 186.155 526.732 183.631 527.125 180.438C527.924 174.152 527.924 174.152 529 172C545.5 172 562 172 579 172C582.783 183.349 581.401 193.95 577 205C572.491 213.147 564.768 219.743 556.125 223.125C548.566 225.242 541.107 225.175 533.305 225.203C532.08 225.209 530.856 225.215 529.594 225.22C527.007 225.23 524.42 225.236 521.833 225.24C517.909 225.25 513.986 225.281 510.062 225.313C507.539 225.319 505.016 225.324 502.492 225.328C501.334 225.34 500.177 225.353 498.984 225.366C487.42 225.335 475.882 223.992 467 216C461.489 210.305 457.743 204.766 456 197C455.829 196.291 455.659 195.582 455.483 194.851C454.884 191.319 454.823 187.845 454.795 184.272C454.785 183.511 454.775 182.749 454.765 181.965C454.733 179.46 454.708 176.954 454.684 174.449C454.663 172.708 454.642 170.966 454.621 169.224C454.565 164.649 454.516 160.074 454.468 155.499C454.417 150.827 454.362 146.155 454.307 141.482C454.199 132.322 454.098 123.161 454 114C451.525 114.495 451.525 114.495 449 115C448.821 115.736 448.642 116.473 448.458 117.232C446.726 124.274 444.816 131.237 442.75 138.188C438.115 153.951 433.669 169.761 429.406 185.629C429.182 186.464 428.957 187.298 428.726 188.158C427.605 192.329 426.487 196.501 425.376 200.675C424.963 202.215 424.55 203.756 424.137 205.297C423.95 206.001 423.764 206.705 423.572 207.431C422.594 211.067 421.452 214.528 420 218C419.552 219.659 419.138 221.327 418.75 223C409.059 262.298 409.059 262.298 394.254 271.754C381.663 278.844 370.194 279.167 356 279.125C354.652 279.129 353.305 279.132 351.957 279.137C350.06 279.135 350.06 279.135 348.125 279.133C346.972 279.132 345.82 279.131 344.633 279.129C342 279 342 279 341 278C340.899 275.055 340.86 272.133 340.867 269.188C340.866 267.861 340.866 267.861 340.864 266.509C340.864 264.636 340.865 262.763 340.87 260.89C340.875 258.012 340.87 255.135 340.863 252.258C340.864 250.443 340.865 248.628 340.867 246.813C340.865 245.946 340.863 245.079 340.861 244.186C340.885 238.115 340.885 238.115 342 237C345.557 236.713 349.115 236.551 352.68 236.379C356.134 236.241 356.134 236.241 359 234C361.145 225.619 358.501 219.218 355.562 211.313C355.097 210.021 354.634 208.729 354.173 207.436C353.241 204.838 352.299 202.245 351.346 199.655C350.152 196.412 348.971 193.165 347.797 189.914C346.494 186.313 345.182 182.716 343.863 179.121C342.026 174.098 340.256 169.052 338.5 164C335.076 154.16 331.535 144.365 327.943 134.586C327.038 132.103 326.149 129.615 325.266 127.125C324.74 125.667 324.214 124.208 323.687 122.75C323.457 122.088 323.227 121.427 322.99 120.745C321.723 117.277 321.18 116.12 318 114C317.637 111.407 317.463 109.04 317.418 106.438C317.395 105.69 317.372 104.943 317.349 104.174C317.304 102.593 317.267 101.013 317.236 99.4326C317.188 97.0089 317.112 94.587 317.033 92.1641C316.993 90.6303 316.955 89.0964 316.918 87.5625C316.895 86.8354 316.872 86.1083 316.849 85.3591C316.821 83.5723 316.902 81.7844 317 80C319.763 77.2371 321.369 77.7465 325.238 77.7412ZM509.121 113.957C506.505 118.724 507.098 124.735 507 130C513.93 130 520.86 130 528 130C528.021 128.082 528.041 126.164 528.062 124.188C528.074 123.109 528.086 122.03 528.098 120.918C527.973 117.209 527.499 115.53 524.937 112.813C519.674 109.565 513.82 109.615 509.121 113.957Z" fill="#FDFDFD" />
                        <path id="1d31b952" d="M669 77C670.941 78.9409 670.399 82.4729 670.563 85.0625C670.646 86.3528 670.73 87.6432 670.816 88.9726C670.877 89.9716 670.938 90.9707 671 92C671.496 91.4689 671.993 90.9378 672.504 90.3906C681.016 81.5392 689.925 77.014 702.377 76.6118C704.75 76.5922 707.123 76.5896 709.496 76.6015C711.4 76.5972 711.4 76.5972 713.343 76.5928C716.015 76.5908 718.686 76.5947 721.358 76.6089C724.751 76.6259 728.144 76.6161 731.537 76.5981C734.815 76.5846 738.093 76.5941 741.371 76.6015C743.175 76.5924 743.175 76.5924 745.015 76.5831C758.367 76.6931 768.23 79.6918 778.039 88.9179C786.351 97.7776 788.177 107.043 788.063 118.812C788.058 119.696 788.054 120.58 788.049 121.49C788.037 123.66 788.019 125.83 788 128C780.613 128.025 773.225 128.043 765.838 128.055C763.323 128.06 760.808 128.067 758.292 128.075C754.686 128.087 751.079 128.093 747.473 128.098C745.774 128.105 745.774 128.105 744.042 128.113C742.48 128.113 742.48 128.113 740.887 128.113C739.505 128.117 739.505 128.117 738.094 128.12C736 128 736 128 735 127C734.895 125.418 734.816 123.834 734.75 122.25C734.394 118.48 734.071 117.105 731.875 113.875C728.228 111.497 726.277 111.3 722 112C719.358 113.224 719.358 113.224 718 116C717.679 119.361 717.769 122.636 718 126C722.624 127.915 727.337 129.545 732.063 131.187C732.937 131.493 733.811 131.798 734.711 132.113C739.251 133.698 743.793 135.274 748.34 136.84C757.35 139.951 766.303 143.077 775 147C775.71 147.317 776.421 147.634 777.152 147.961C781.8 150.574 785.94 156.719 787.565 161.749C788.598 167.099 788.229 172.696 788.25 178.125C788.281 180.047 788.281 180.047 788.313 182.008C788.354 192.239 787.366 200.705 781 209C780.196 210.207 780.196 210.207 779.375 211.437C770.641 220.861 759.738 224.787 747.107 225.365C741.409 225.52 735.714 225.517 730.014 225.467C726.442 225.438 722.871 225.446 719.299 225.459C690.901 225.434 690.901 225.434 678 217C678 216.34 678 215.68 678 215C677.412 214.75 676.824 214.5 676.219 214.242C669.636 210.557 665.774 202.788 663.648 195.812C662.227 187.454 662.23 178.446 663 170C664.654 168.346 666.596 168.873 668.871 168.871C669.909 168.867 670.947 168.864 672.016 168.861C673.71 168.864 673.71 168.864 675.438 168.867C677.163 168.866 677.163 168.866 678.924 168.864C681.362 168.864 683.799 168.865 686.237 168.87C689.984 168.875 693.73 168.87 697.477 168.863C699.839 168.864 702.201 168.865 704.563 168.867C705.692 168.865 706.821 168.863 707.984 168.861C709.541 168.866 709.541 168.866 711.129 168.871C712.047 168.871 712.966 168.872 713.912 168.873C716 169 716 169 717 170C717.204 173.581 717.347 177.156 717.43 180.742C717.476 181.871 717.476 181.871 717.523 183.023C717.543 183.714 717.563 184.404 717.584 185.115C718.124 187.561 719.038 188.48 721 190C723.742 190.363 723.742 190.363 726.688 190.187C728.178 190.147 728.178 190.147 729.699 190.105C730.459 190.071 731.218 190.036 732 190C733.827 185.749 734.417 182.667 734 178C732.57 174.843 731.639 173.327 728.523 171.734C727.484 171.41 726.446 171.085 725.375 170.75C724.132 170.341 722.89 169.933 721.609 169.512C720.893 169.28 720.177 169.049 719.439 168.81C713.364 166.792 707.362 164.555 701.344 162.373C696.611 160.658 691.88 158.948 687.113 157.332C677.738 154.103 670.306 150.837 665.563 141.75C663.448 137.01 662.902 133.22 663 128C655.857 129.214 650.497 130.238 645.988 136.184C644.149 139.564 643.876 142.782 643.887 146.585C643.887 147.486 643.887 148.386 643.887 149.314C643.892 150.278 643.897 151.241 643.902 152.234C643.905 153.724 643.905 153.724 643.907 155.244C643.912 158.413 643.925 161.581 643.938 164.75C643.943 166.9 643.947 169.049 643.951 171.199C643.962 176.466 643.979 181.733 644 187C644.949 186.938 645.898 186.876 646.875 186.812C647.906 186.874 648.938 186.936 650 187C652.491 190.736 652.258 192.725 652.266 197.187C652.268 197.886 652.269 198.585 652.271 199.305C652.273 200.781 652.269 202.257 652.261 203.733C652.25 205.992 652.261 208.249 652.273 210.508C652.272 211.943 652.27 213.378 652.266 214.812C652.263 216.118 652.261 217.424 652.259 218.77C652 222 652 222 650 225C647.216 225.361 647.216 225.361 643.623 225.341C642.969 225.341 642.315 225.341 641.641 225.342C639.477 225.34 637.313 225.316 635.148 225.293C633.649 225.287 632.15 225.283 630.651 225.28C626.702 225.269 622.753 225.239 618.804 225.206C614.776 225.175 610.747 225.162 606.719 225.146C598.812 225.114 590.906 225.063 583 225C581.509 222.018 581.837 218.962 581.832 215.691C581.829 214.969 581.825 214.246 581.822 213.502C581.817 211.973 581.815 210.444 581.815 208.915C581.813 206.575 581.794 204.236 581.775 201.896C581.773 200.411 581.771 198.926 581.77 197.441C581.762 196.741 581.755 196.041 581.748 195.32C581.765 191.649 581.905 190.142 584 187C585.65 187 587.3 187 589 187C589 163.57 589 140.14 589 116C587.35 116 585.7 116 584 116C581.548 112.322 581.727 109.555 581.77 105.305C581.77 104.557 581.77 103.809 581.771 103.038C581.774 101.459 581.782 99.8807 581.794 98.3022C581.813 95.8771 581.815 93.4524 581.814 91.0273C581.819 89.4948 581.825 87.9622 581.832 86.4297C581.833 85.7005 581.834 84.9714 581.835 84.2202C581.884 79.116 581.884 79.116 583 78C584.548 77.9015 586.101 77.872 587.652 77.8706C589.14 77.8658 589.14 77.8658 590.658 77.861C591.74 77.863 592.823 77.8651 593.938 77.8672C595.047 77.8662 596.156 77.8652 597.299 77.8643C599.656 77.8636 602.013 77.8654 604.371 77.8696C607.957 77.8749 611.543 77.8697 615.129 77.8633C617.419 77.8639 619.71 77.8652 622 77.8672C623.066 77.8651 624.132 77.8631 625.23 77.861C631.236 77.8796 637.044 78.2191 643 79C643.495 81.97 643.495 81.97 644 85C644.99 84.67 645.98 84.34 647 84C647.33 83.01 647.66 82.02 648 81C654.495 77.0041 661.527 76.1726 669 77Z" fill="#FCFCFC" />
                        <path id="75240d7b" d="M679 238C679.99 238.33 680.98 238.66 682 239C684.549 238.992 687.08 238.871 689.625 238.742C692 239 692 239 693.676 240.254C695.093 242.123 696.159 243.955 697.188 246.063C697.532 246.755 697.876 247.447 698.23 248.16C699 250 699 250 699 252C699.66 252 700.32 252 701 252C701.083 251.134 701.165 250.268 701.25 249.375C702.114 245.489 703.59 243.141 706 240C709.215 238.393 712.436 238.943 716 239C716.688 241.25 716.688 241.25 717 244C716.041 245.363 715.033 246.692 714 248C712.949 249.795 711.929 251.609 710.938 253.438C710.431 254.364 709.924 255.291 709.402 256.246C706.775 261.406 705.786 264.832 706 270.688C706.125 274.137 706.125 274.137 706 277C704 279 704 279 702.125 279.231C701.424 279.216 700.723 279.202 700 279.188C699.299 279.181 698.598 279.175 697.875 279.168C696 279 696 279 694 278C693.924 275.835 693.917 273.667 693.938 271.5C693.697 261.72 688.964 250.964 682 244C681.98 244.989 681.96 245.978 681.94 246.998C681.864 250.662 681.775 254.326 681.683 257.989C681.644 259.576 681.609 261.163 681.578 262.75C681.533 265.029 681.475 267.307 681.414 269.586C681.397 270.653 681.397 270.653 681.379 271.742C681.228 276.772 681.228 276.772 679 279C675.087 279.595 671.724 279.352 668 278C665.213 274.65 663.698 270.983 662 267C661.474 266.139 660.948 265.278 660.406 264.391C659.099 262.168 658.553 260.481 658 258C657.985 258.565 657.971 259.13 657.956 259.712C657.881 262.267 657.785 264.821 657.688 267.375C657.654 268.709 657.654 268.709 657.619 270.07C657.584 270.921 657.548 271.772 657.512 272.648C657.486 273.434 657.459 274.22 657.432 275.029C657 277 657 277 654 279C650.813 279.125 650.813 279.125 648 279C644.315 269.327 645.923 258.343 646.438 248.188C646.477 247.392 646.516 246.597 646.556 245.778C646.879 240.121 646.879 240.121 648 239C650.145 238.762 650.145 238.762 652.813 238.688C653.685 238.65 654.558 238.613 655.457 238.574C658.908 239.152 659.848 240.258 662 243C663.34 245.408 664.574 247.767 665.75 250.25C666.066 250.9 666.382 251.549 666.707 252.219C667.479 253.809 668.24 255.404 669 257C669.037 255.88 669.075 254.76 669.113 253.606C669.179 252.133 669.245 250.66 669.313 249.188C669.335 248.45 669.358 247.712 669.381 246.951C669.652 241.513 669.652 241.513 671.355 239.004C673.909 237.445 676.079 237.757 679 238Z" fill="#F9F9F9" />
                        <path id="c70dfe8a" d="M540.188 238.813C541.274 238.84 542.361 238.867 543.481 238.895C544.728 238.947 544.728 238.947 546 239C548.875 244.904 550.838 250.533 552 257C552.182 256.443 552.364 255.886 552.551 255.313C555.953 244.985 555.953 244.985 558 240C560.725 238.637 562.961 238.831 566 238.813C567.073 238.798 568.145 238.784 569.25 238.77C572 239 572 239 574 241C574.105 243.802 574.089 246.494 573.977 249.289C573.939 250.517 573.939 250.517 573.901 251.769C573.818 254.388 573.722 257.006 573.625 259.625C573.567 261.398 573.51 263.172 573.453 264.945C573.313 269.297 573.16 273.649 573 278C569.747 279.627 566.608 279.115 563 279C561.122 277.122 561.609 273.961 561.438 271.438C561.312 269.641 561.312 269.641 561.184 267.809C561.123 266.882 561.062 265.955 561 265C560.735 265.927 560.469 266.854 560.195 267.809C559.842 269.006 559.489 270.204 559.125 271.438C558.777 272.632 558.429 273.827 558.07 275.059C557 278 557 278 555 279C551.5 279.188 551.5 279.188 548 279C545.048 276.048 544.913 273.045 544 269C543.876 270.279 543.753 271.558 543.625 272.875C543.25 276.75 543.25 276.75 541 279C534.677 279.339 534.677 279.339 532 278C530.825 274.476 530.819 271.263 530.797 267.594C530.791 266.873 530.786 266.152 530.78 265.409C530.77 263.886 530.764 262.362 530.76 260.839C530.75 258.508 530.719 256.178 530.688 253.848C530.681 252.367 530.676 250.887 530.672 249.406C530.66 248.709 530.647 248.012 530.635 247.294C530.648 244.416 530.68 242.466 532.338 240.055C534.919 238.416 537.178 238.715 540.188 238.813Z" fill="#F6F6F6" />
                        <path id="5db227ba" d="M67.9434 238.678C68.849 238.681 69.7546 238.684 70.6876 238.688C71.5738 238.671 72.46 238.655 73.3731 238.639C79.0168 238.635 83.0354 239.254 88.0001 242C90.5617 245.442 91.2251 247.946 90.8126 252.125C90.0001 256 90.0001 256 88.8126 258.25C88.5444 258.828 88.2763 259.405 88.0001 260C88.4641 260.822 88.4641 260.822 88.9376 261.66C90.4084 264.899 90.2279 267.648 90.1876 271.188C90.1811 272.439 90.1747 273.691 90.168 274.98C90.0001 278 90.0001 278 89.0001 279C82.5385 279.359 82.5385 279.359 79.0001 277C78.5235 274.688 78.5235 274.688 78.3751 272C78.2123 268.362 78.2123 268.362 77.0001 265C74.6785 264.593 72.3432 264.256 70.0001 264C70.0001 268.62 70.0001 273.24 70.0001 278C66.9868 279.507 64.3172 279.178 61.0001 279C58.4544 276.454 58.7528 274.808 58.7222 271.336C58.7262 270.565 58.7303 269.794 58.7344 269C58.7325 268.209 58.7306 267.417 58.7286 266.602C58.7273 264.927 58.731 263.253 58.7393 261.578C58.75 259.01 58.7394 256.443 58.7266 253.875C58.7279 252.25 58.7305 250.625 58.7344 249C58.7304 248.229 58.7263 247.458 58.7222 246.664C58.7896 239.028 61.0727 238.734 67.9434 238.678ZM70.0001 248C70.0001 249.98 70.0001 251.96 70.0001 254C72.6401 254 75.2801 254 78.0001 254C78.3301 252.35 78.6601 250.7 79.0001 249C76.0434 247.522 73.2578 247.94 70.0001 248Z" fill="#F6F6F6" />
                        <path id="748a90a8" d="M158.086 239.789C162.443 241.685 165.958 243.709 167.984 248.164C170.283 255.554 170.451 261.517 167.75 268.813C165.249 273.367 161.817 276.102 157 278C152.726 278.856 148.667 279.135 144.312 279.125C143.195 279.128 142.077 279.13 140.926 279.133C138 279 138 279 135 278C135 265.46 135 252.92 135 240C140.87 237.065 151.802 238.182 158.086 239.789ZM146 248C146 254.93 146 261.86 146 269C152.162 269 152.908 268.975 157 265C159.144 260.713 158.452 255.446 157.062 251C154.392 248.002 154.392 248.002 146 248Z" fill="#F8F8F8" />
                        <path id="af50ea3f" d="M519.812 240.687C523.869 243.63 526.197 246.525 527.75 251.312C528.549 259.902 528.369 266.903 522.687 273.812C517.172 278.302 512.809 279.614 505.758 279.422C500.457 278.611 496.785 275.844 493.125 272.062C489.391 265.217 488.764 257.416 490.5 249.809C492.38 244.862 495.303 242.265 500.008 240.059C506.89 237.385 513.156 237.31 519.812 240.687ZM504.25 249C501.734 253.025 500.586 256.839 501.477 261.488C502.194 263.761 502.906 265.881 504 268C506.771 269.385 508.933 269.188 512 269C515.248 267.278 515.248 267.278 516 264C516.119 262.19 516.175 260.376 516.187 258.562C516.209 257.141 516.209 257.141 516.23 255.691C515.993 252.922 515.505 251.318 514 249C510.791 247.395 507.416 247.191 504.25 249Z" fill="#F7F7F7" />
                        <path id="6afdcbaa" d="M122.438 240.875C128.37 245.794 130.566 250.155 131.438 257.875C131.16 263.743 129.205 269.519 125.281 273.934C120.07 278.538 115.756 279.417 108.859 279.344C104.366 278.804 101.323 277.01 98.0001 274C92.5685 267.036 92.1318 260.613 93.0001 252C94.6192 246.954 96.9935 243.267 101.563 240.5C108.698 237.386 115.451 237.064 122.438 240.875ZM105 252C104.002 257.334 104.193 262.385 106.625 267.25C108.931 269.228 108.931 269.228 112.063 269.5C115.223 268.962 116.144 268.539 118 266C119.973 262.054 119.44 257.301 119 253C117.623 249.731 117.623 249.731 115 248C110.059 247.073 108.051 248.134 105 252Z" fill="#F7F7F7" />
                        <path id="e12650d9" d="M183 239C184.939 242.279 185.293 244.855 185.414 248.641C185.453 249.711 185.491 250.78 185.531 251.883C185.562 252.994 185.593 254.105 185.625 255.25C185.664 256.377 185.702 257.503 185.742 258.664C185.836 261.443 185.922 264.221 186 267C188.906 268.257 190.796 269 194 269C194.02 268.162 194.04 267.325 194.06 266.461C194.138 263.356 194.225 260.252 194.317 257.147C194.375 255.141 194.422 253.135 194.469 251.129C194.507 249.872 194.546 248.615 194.586 247.32C194.617 246.158 194.649 244.995 194.681 243.797C195 241 195 241 197 239C199.129 238.953 199.129 238.953 201.563 239.25C202.771 239.381 202.771 239.381 204.004 239.516C204.663 239.675 205.321 239.835 206 240C207.129 242.258 207.129 243.496 207.133 246C207.135 246.8 207.137 247.601 207.14 248.425C207.135 249.275 207.13 250.125 207.125 251C207.12 251.861 207.115 252.723 207.11 253.61C206.963 269.26 206.963 269.26 204.375 273.938C198.937 278.66 193.783 279.61 186.727 279.426C182.436 278.756 179.222 276.867 176 274C170.647 265.971 172.506 249.369 174 240C176.957 238.522 179.742 238.94 183 239Z" fill="#F9F9F9" />
                        <path id="efda421d" d="M304.109 239.793C306.775 241.515 308.238 243.357 310 246C310.188 248.625 310.188 248.625 310 251C308.411 252.589 306.753 252.208 304.562 252.25C303.759 252.276 302.956 252.302 302.129 252.328C301.426 252.22 300.724 252.112 300 252C299.34 251.01 298.68 250.02 298 249C296.039 248.176 296.039 248.176 294 248C293.01 248.495 293.01 248.495 292 249C292 249.66 292 250.32 292 251C292.641 251.17 293.281 251.34 293.941 251.516C306.583 255.058 306.583 255.058 310.438 259.75C311.589 264.356 311.633 268.362 309.938 272.75C306.566 276.665 303.387 278.688 298.309 279.352C292.067 279.538 287.289 279.044 282.531 274.641C280.249 272.181 279.053 270.488 278.688 267.125C278.791 266.424 278.894 265.723 279 265C286.321 263.78 286.321 263.78 289.312 264.75C291 266 291 266 292.438 267.688C293.211 268.337 293.211 268.337 294 269C296.655 268.77 296.655 268.77 299 268C298.67 267.01 298.34 266.02 298 265C295.118 263.667 295.118 263.667 291.688 262.563C286.431 260.779 282.571 259.142 280 254C279.425 246.98 279.425 246.98 281.688 243.125C287.394 237.881 296.936 237.096 304.109 239.793Z" fill="#F6F6F6" />
                        <path id="66b13223" d="M625.563 238.625C626.327 238.617 627.091 238.61 627.879 238.602C630.524 239.098 631.35 239.91 633 242C635.244 246.581 636.702 251.215 638.106 256.109C639.54 260.745 641.29 265.265 643.012 269.801C643.928 272.766 644.213 274.93 644 278C642.565 278.223 641.127 278.428 639.688 278.625C638.887 278.741 638.087 278.857 637.262 278.977C635 279 635 279 632 277C630.813 273.875 630.813 273.875 630 271C626.7 270.67 623.4 270.34 620 270C619.711 271.114 619.423 272.227 619.125 273.375C618 277 618 277 616 279C612.375 279.125 612.375 279.125 609 279C607.599 276.735 606.941 275.494 607.26 272.809C607.497 272.026 607.733 271.244 607.977 270.438C608.233 269.563 608.49 268.689 608.755 267.789C609.042 266.868 609.329 265.948 609.625 265C609.909 264.06 610.192 263.121 610.484 262.153C611.051 260.284 611.626 258.417 612.207 256.552C612.878 254.391 613.524 252.227 614.156 250.055C614.476 249.005 614.796 247.956 615.125 246.875C615.396 245.986 615.667 245.096 615.945 244.18C618.028 239.875 620.914 238.578 625.563 238.625ZM624 252C623.67 254.97 623.34 257.94 623 261C624.65 261 626.3 261 628 261C627.01 258.03 626.02 255.06 625 252C624.67 252 624.34 252 624 252Z" fill="#F7F7F7" />
                        <path id="1db7baf5" d="M481.375 240.125C484.997 242.712 486.209 244.916 488 249C487.67 250.32 487.34 251.64 487 253C484.03 253 481.06 253 478 253C477.34 251.68 476.68 250.36 476 249C472.7 249 469.4 249 466 249C465.305 255.512 464.681 261.551 466 268C471.709 268.591 471.709 268.591 476.5 266C480.094 263.125 482.489 263.694 487 264C487.75 265.563 487.75 265.563 488 268C485.828 273.288 483.558 276.071 478.274 278.34C472.505 280.015 467.104 279.808 461.625 277.313C457.223 274.805 454.613 271.838 453 267C451.729 250.675 451.729 250.675 456.645 244.41C463.73 237.039 472.095 237.032 481.375 240.125Z" fill="#F7F7F7" />
                        <path id="20b5b510" d="M241.625 242.187C244.456 245.54 244.916 247.655 245 252C243.421 253.579 241.806 253.245 239.625 253.312C237.141 253.301 237.141 253.301 235 253C233.375 251 233.375 251 232 249C228.458 248.417 228.458 248.417 225 249C222.699 252.451 222.73 253.872 222.75 257.937C222.745 258.978 222.74 260.018 222.734 261.09C222.997 263.963 223.415 265.614 225 268C227.204 269.276 227.204 269.276 230 269C231.815 267.822 233.46 266.495 235.152 265.148C238.05 263.347 240.702 263.664 244 264C244.964 267.069 245.187 268.549 243.937 271.562C240.537 275.841 236.272 278.593 230.801 279.273C224.243 279.541 219.975 278.376 215 274C213.125 271.5 213.125 271.5 212 269C211.412 267.917 211.412 267.917 210.812 266.812C208.803 259.856 209.494 253.42 212.738 246.977C215.432 242.757 218.601 240.631 223.187 238.562C229.56 237.622 236.282 238.299 241.625 242.187Z" fill="#F7F7F7" />
                        <path id="7632b11c" d="M589.688 238.75C591.036 238.719 591.036 238.719 592.412 238.687C598.589 238.651 602.906 239.439 607.813 243.5C610.699 247.146 610.331 251.589 610 256C609.058 259.391 607.029 261.292 604.063 263.184C599.607 264.947 594.73 264.79 590 265C590 269.29 590 273.58 590 278C588.371 278.186 586.741 278.371 585.063 278.562C583.688 278.719 583.688 278.719 582.285 278.879C581.531 278.919 580.777 278.959 580 279C578.157 277.157 578.871 274.57 578.861 272.119C578.863 271.296 578.865 270.473 578.867 269.625C578.866 268.785 578.865 267.946 578.864 267.081C578.864 265.302 578.866 263.523 578.87 261.744C578.875 259.012 578.87 256.279 578.863 253.547C578.864 251.823 578.865 250.099 578.867 248.375C578.865 247.552 578.863 246.729 578.861 245.881C578.897 237.194 582 238.793 589.688 238.75ZM590 248C590 250.64 590 253.28 590 256C594.19 256.347 594.19 256.347 597.938 254.75C599.215 253.036 599.215 253.036 598.813 250.875C598.157 248.81 598.157 248.81 596 248C594 247.96 592 247.956 590 248Z" fill="#F8F8F8" />
                        <path id="a4e3cd8f" d="M33.2325 238.678C34.0426 238.681 34.8528 238.684 35.6875 238.688C36.4784 238.671 37.2692 238.655 38.084 238.639C44.1612 238.634 48.9988 239.599 53.875 243.5C56.6551 247.207 56.3311 251.588 56 256C55.058 259.391 53.0293 261.292 50.0625 263.184C45.6293 264.938 40.7173 264.847 36 265C36.0116 265.927 36.0232 266.854 36.0352 267.809C36.0442 269.006 36.0532 270.204 36.0625 271.438C36.0741 272.632 36.0857 273.827 36.0977 275.059C36 278 36 278 35 279C32.9688 278.949 32.9688 278.949 30.5 278.688C29.6854 278.609 28.8707 278.53 28.0313 278.449C27.361 278.301 26.6907 278.153 26 278C24.4503 274.901 24.8371 271.621 24.8321 268.219C24.8287 267.449 24.8254 266.68 24.822 265.888C24.8169 264.26 24.8146 262.633 24.8147 261.005C24.8126 258.51 24.7944 256.015 24.7754 253.52C24.7725 251.94 24.7705 250.361 24.7696 248.781C24.7624 248.032 24.7552 247.283 24.7478 246.512C24.7787 239.545 26.3805 238.741 33.2325 238.678ZM36 248C36 250.31 36 252.62 36 255C38.3016 255.778 38.3016 255.778 41 256C43.3051 254.668 43.3051 254.668 45 253C44.6522 251.025 44.6522 251.025 44 249C41.2913 247.646 38.9907 247.935 36 248Z" fill="#F9F9F9" />
                        <path id="e322be98" d="M254.469 238.734C255.762 238.732 257.055 238.729 258.387 238.727C259.061 238.731 259.736 238.735 260.431 238.739C262.492 238.75 264.552 238.739 266.613 238.727C267.906 238.729 269.199 238.732 270.531 238.734C271.723 238.737 272.915 238.739 274.143 238.741C277 239 277 239 279 241C279.25 244 279.25 244 279 247C277 249 277 249 274.836 249.195C273.618 249.16 273.618 249.16 272.375 249.125C271.558 249.107 270.74 249.089 269.898 249.07C269.272 249.047 268.645 249.024 268 249C268.008 250.31 268.008 250.31 268.016 251.646C268.033 254.876 268.045 258.105 268.055 261.335C268.06 262.735 268.067 264.135 268.075 265.534C268.088 267.542 268.093 269.55 268.098 271.559C268.106 273.373 268.106 273.373 268.114 275.224C268 278 268 278 267 279C259.478 279.239 259.478 279.239 257 278C255.296 268.395 256.354 258.674 257 249C256.29 249.012 255.579 249.023 254.848 249.035C253.929 249.044 253.009 249.053 252.062 249.062C251.146 249.074 250.229 249.086 249.285 249.098C247 249 247 249 246 248C245.812 244.562 245.812 244.562 246 241C248.796 238.204 250.559 238.742 254.469 238.734Z" fill="#F9F9F9" />
                        <path id="5b4f94c1" d="M261 211C261.66 211 262.32 211 263 211C262.67 215.29 262.34 219.58 262 224C261.67 224 261.34 224 261 224C260.804 222.397 260.619 220.792 260.438 219.188C260.281 217.848 260.281 217.848 260.121 216.48C260 214 260 214 261 211Z" fill="#CCCCCC" />
                      </g>
                    </svg>
                  </div>
                </a>
                <a href="/t/398/manufacturer/volvo/"> {/* Volvo */}
                  <div className="flex justify-center items-center">
                    <svg className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 brightness-150" width={100} height={42} viewBox="0 0 100 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <title>Volvo</title>
                      <g id="f800ffa8">
                        <path id="58aa2b70" d="M16.2695 29.5L10.4102 12.5898H13.7031L17.9805 26.2305H18.0625L22.3398 12.5898H25.6445L19.7734 29.5H16.2695ZM34.8672 29.8164C33.2188 29.8164 31.793 29.4609 30.5898 28.75C29.3945 28.0312 28.4688 27.0195 27.8125 25.7148C27.1641 24.4023 26.8398 22.8477 26.8398 21.0508V21.0273C26.8398 19.2305 27.168 17.6797 27.8242 16.375C28.4805 15.0625 29.4062 14.0508 30.6016 13.3398C31.8047 12.6289 33.2266 12.2734 34.8672 12.2734C36.5078 12.2734 37.9258 12.6328 39.1211 13.3516C40.3242 14.0625 41.25 15.0703 41.8984 16.375C42.5547 17.6797 42.8828 19.2305 42.8828 21.0273V21.0508C42.8828 22.8477 42.5547 24.4023 41.8984 25.7148C41.25 27.0195 40.3281 28.0312 39.1328 28.75C37.9375 29.4609 36.5156 29.8164 34.8672 29.8164ZM34.8672 27.2031C35.8828 27.2031 36.7578 26.9492 37.4922 26.4414C38.2344 25.9336 38.8047 25.2227 39.2031 24.3086C39.6016 23.3867 39.8008 22.3008 39.8008 21.0508V21.0273C39.8008 19.7695 39.5977 18.6836 39.1914 17.7695C38.793 16.8477 38.2227 16.1367 37.4805 15.6367C36.7461 15.1367 35.875 14.8867 34.8672 14.8867C33.8594 14.8867 32.9844 15.1367 32.2422 15.6367C31.5 16.1367 30.9258 16.8438 30.5195 17.7578C30.1211 18.6719 29.9219 19.7617 29.9219 21.0273V21.0508C29.9219 22.3008 30.1211 23.3867 30.5195 24.3086C30.9258 25.2305 31.4961 25.9453 32.2305 26.4531C32.9727 26.9531 33.8516 27.2031 34.8672 27.2031ZM45.4961 29.5V12.5898H48.5078V26.957H56.1953V29.5H45.4961ZM61.7852 29.5L55.9258 12.5898H59.2188L63.4961 26.2305H63.5781L67.8555 12.5898H71.1602L65.2891 29.5H61.7852ZM80.3828 29.8164C78.7344 29.8164 77.3086 29.4609 76.1055 28.75C74.9102 28.0312 73.9844 27.0195 73.3281 25.7148C72.6797 24.4023 72.3555 22.8477 72.3555 21.0508V21.0273C72.3555 19.2305 72.6836 17.6797 73.3398 16.375C73.9961 15.0625 74.9219 14.0508 76.1172 13.3398C77.3203 12.6289 78.7422 12.2734 80.3828 12.2734C82.0234 12.2734 83.4414 12.6328 84.6367 13.3516C85.8398 14.0625 86.7656 15.0703 87.4141 16.375C88.0703 17.6797 88.3984 19.2305 88.3984 21.0273V21.0508C88.3984 22.8477 88.0703 24.4023 87.4141 25.7148C86.7656 27.0195 85.8438 28.0312 84.6484 28.75C83.4531 29.4609 82.0312 29.8164 80.3828 29.8164ZM80.3828 27.2031C81.3984 27.2031 82.2734 26.9492 83.0078 26.4414C83.75 25.9336 84.3203 25.2227 84.7188 24.3086C85.1172 23.3867 85.3164 22.3008 85.3164 21.0508V21.0273C85.3164 19.7695 85.1133 18.6836 84.707 17.7695C84.3086 16.8477 83.7383 16.1367 82.9961 15.6367C82.2617 15.1367 81.3906 14.8867 80.3828 14.8867C79.375 14.8867 78.5 15.1367 77.7578 15.6367C77.0156 16.1367 76.4414 16.8438 76.0352 17.7578C75.6367 18.6719 75.4375 19.7617 75.4375 21.0273V21.0508C75.4375 22.3008 75.6367 23.3867 76.0352 24.3086C76.4414 25.2305 77.0117 25.9453 77.7461 26.4531C78.4883 26.9531 79.3672 27.2031 80.3828 27.2031Z" fill="#2561AD" />
                      </g>
                    </svg>
                  </div>
                </a>
                <a href="/t/701/manufacturer/continental-ag/"> {/* Continental AG */}
                  <div className="flex justify-center items-center">
                    <svg className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 opacity-80 hover:opacity-100" viewBox="0 0 672.1 122.2" xmlns="http://www.w3.org/2000/svg">
                      <title>Continental AG</title>
                      <g fill="#faa21b">
                        <path d="m581.16 91.49h90.94v3h-90.94zm45.42-14.33 8.57-8.16 3.53 3.53-9.21 7.82a18.7 18.7 0 0 0 -1.77 3.35h-6.79c.37-2.51 3.9-5.68 5.67-6.51m-28.58-52.34c-.28.09-7.08 2-7.08 2a30.6 30.6 0 0 0 -4.54 2.15c-1.4.93-3 2.51-3.08 3.35l6.05 1.39a28 28 0 0 1 2.89-2.88l1.39-.65 5-5.12a.62.62 0 0 0 -.65-.19m41.14 16.66a106 106 0 0 1 -10.34-13c2.05-3.91 3.54-14.23 2.61-18.24-.37-1.21-3.72-5.68-4.28-6.33-.81-.91-3.51-3.99-4.81-3.99a1 1 0 0 0 -.65.18l.35 3.45c-3.63 2.33-8.38 5.5-12.66 8.66 0 1.21.1 3.07.19 3.72a6.77 6.77 0 0 0 2.23 1.31c1.68-.28 6.89-1.59 8.28-1.4l-5.04 7.72-5.87 4.19-7.35-2.32a1.16 1.16 0 0 0 -1.21.37l-5.4 5.86a1.47 1.47 0 0 0 -.46 1.21l-.19 6.61s-.09 1-.09 2.14c0 4.74 2.14 7 2.14 7l3.53-5.12a16.23 16.23 0 0 1 -1.48-3.72c0-.19.09-5.68.09-5.68l3.44-2.51 9.12 6.42a51.45 51.45 0 0 0 4.94 7.45c1.58 1.95 9.49 7.25 13.31 9.49a53.08 53.08 0 0 0 1.86 7.16l11.12 11.43-6.61 8.28c-2.33 1.49-4.56 4.19-4.38 6.7h7.64l.83-4.37 9.13-10.14c.46-.56.46-.84.18-1.68l-2.6-8.75c1.3-1.49 4.09-5.2 4.09-9.68 0-8.09-8.84-10.14-11.63-12.47m14.33 13.49a30.06 30.06 0 0 0 -2.05-5.77s.38-.38 1.12.09 5.45 3.74 5.45 3.74c2.42 3.53 3.91 18 4 23.26a29.4 29.4 0 0 1 -7.45-4.75z" />
                        <path d="m417.25 51.84c0-5.58-1.76-10-6.6-10s-6.8 4.37-6.8 10v36.76h5.68v5.87h-31.09v-5.87h5.77v-50.6h-5.77v-5.7h24.48v9.49h.28a17.66 17.66 0 0 1 16.38-10.7c9.13 0 14.71 5.58 16.47 12.93a54.91 54.91 0 0 1 .84 10v34.58h7.45v5.87h-27.09zm-125.55 0c0-5.58-1.77-10-6.61-10s-6.79 4.37-6.79 10v36.76h5.7v5.87h-31.11v-5.87h5.77v-50.6h-5.77v-5.7h24.47v9.49h.28a17.67 17.67 0 0 1 16.36-10.7c9.13 0 14.71 5.58 16.48 12.93a55.81 55.81 0 0 1 .84 10v34.58h7.45v5.87h-27.07zm178.98-13.84v46c0 3.17 2.05 3.91 4 3.91a12 12 0 0 0 3.63-.65v5.68s-3.72 2.32-12 2.32c-9.68 0-15.35-4.75-15.35-14.8v-42.46h-6.61v-4.21c7.35-5.87 15.92-12.57 22.71-18.25h3.63v16.76h9.49v5.7zm-387.94-38s15 15 21.88 22.71v5.86c-6.42-6.79-19.74-12.47-32.12-12.47-28 0-45.6 21.13-45.6 47.28s16.66 47.19 45.6 47.19a44.57 44.57 0 0 0 32.39-13.78v5.58c-8.75 12-24.75 19.83-44.67 19.83-35.65 0-60.22-25.87-60.22-58.82s27.27-58.73 60.22-58.73a67.42 67.42 0 0 1 22.52 3.73zm286.67 77.9c-2.79 3.26-7.16 5.77-13.68 5.77-5.68 0-14.43-3.17-14.8-17.59h33.23c.09-1.12.19-3.35.19-4.47 0-17.49-7.17-30.52-25.88-30.52s-28.39 14.43-28.39 32.38 9.59 32.12 28.39 32.12c12.1 0 19.74-5.68 24.2-14.61zm-28.48-17.9c0-16.38 1.3-22.52 6.89-22.52s6.8 6 7 22.52zm-274.38 3.2c0-19 1.77-27.37 8.19-27.37s8.19 8.38 8.19 27.37-1.77 27.36-8.19 27.36-8.19-8.38-8.19-27.36m-23.08.18c0 18.8 11.54 34.06 31.27 34.06s31.26-15.26 31.26-34.06-11.53-34.06-31.26-34.06-31.27 15.26-31.27 34.06m106.53-11.54c0-5.58-1.77-10-6.61-10s-6.8 4.37-6.8 10v36.76h5.68v5.87h-31.05v-5.87h5.78v-50.6h-5.78v-5.7h24.48v9.49h.3a17.67 17.67 0 0 1 16.38-10.7c9.12 0 14.71 5.58 16.48 12.93a55.75 55.75 0 0 1 .83 10v34.58h7.45v5.87h-27.14zm70.41-36c0 5.49 4.93 9.12 12 9.12s12-3.63 12-9.12-4.93-9.12-12-9.12-12 3.63-12 9.12m-16.95 22.16v46c0 3.17 2 3.91 4 3.91a12 12 0 0 0 3.63-.65v5.68s-3.72 2.32-12 2.32c-9.68 0-15.36-4.75-15.36-14.8v-42.46h-6.61v-4.21c7.36-5.87 15.92-12.57 22.71-18.25h3.63v16.76h7.63v5.7zm363.09 50.6h7.62v5.87h-27.26v-79.47h-6.79v-5.69h26.43zm-52.5-24.94c-.56-.56-1.76-1.3-4.28-1.3-5.86 0-7.17 5.77-7.17 11.73s1.78 10.61 6.8 10.61a6 6 0 0 0 4.65-1.87zm.84 23.34h-.28c-3.63 5.12-8.47 8.57-15.91 8.57-10.15 0-16.48-8.67-16.48-19 0-12.47 8.84-20.39 23-20.39a24.5 24.5 0 0 1 8.84 1.31v-3.88c0-7.54-4.65-11.54-11.45-11.54a18 18 0 0 0 -14.24 7.26l-3.44-4.19c6.24-9.68 15.82-14 24.76-14 15.08 0 24 8.93 24 22.52v35h6.31v5.87h-25.11zm-298.07 7.47v-5.87h5.68v-50.6h-5.68v-5.7h25.32v56.3h5.77v5.87z" />
                      </g>
                    </svg>
                  </div>
                </a>
                <a href="/t/1282/manufacturer/dana/"> {/* Dana */}
                  <div className="flex justify-center items-center">
                    <svg className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 brightness-75 hover:brightness-100" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 305.9 160.54">
                      <title>Dana</title>
                      <defs><style dangerouslySetInnerHTML={{ __html: ".cls-1{fill:#fff;}.cls-1,.cls-2,.cls-3{fill-rule:evenodd;}.cls-2{fill:#0085ca;}.cls-3{fill:#231f20;}" }} /></defs><g id="Layer_2" data-name="Layer 2"><g id="Layer_1-2" data-name="Layer 1"><polygon className="cls-1" points="152.6 0 305.9 80.23 152.83 160.54 0 80.23 152.6 0" /><path className="cls-2" d="M160.67,36.29c31.26,9.7,133.58,44,133.58,44h2.65L152.76,4.53,9,80.31h2.37S114,46.48,145.21,36.23a23.74,23.74,0,0,1,15.46.06Z" /><path className="cls-3" d="M145.41,124.37c-30.7-10.81-134-44.1-134-44.1L9,80.29,153,156.07,296.9,80.29h-2.58s-103,33.27-133.75,44.07a23,23,0,0,1-15.16,0Z" /><path className="cls-3" d="M95.79,64.73H78.7V97.08s11.75,0,17.09,0c6.44,0,11.23-2,14.21-5.68A16.41,16.41,0,0,0,113.31,81c0-2.71-.84-16.12-17.52-16.31ZM103.43,81a7,7,0,0,1-7.21,7.13H89.05V73.94h7.17a7.34,7.34,0,0,1,5.16,2.12,7,7,0,0,1,2.05,5Z" /><path className="cls-3" d="M135.82,64.74H124.23L110.56,97.1h11.07l1.61-3.68H137l1.49,3.68H150.2L135.82,64.74Zm-9.14,20.9,3.35-8.5,3.5,8.5Z" /><path className="cls-3" d="M214.18,64.74h-11.6L188.9,97.1H200l1.62-3.68h13.73l1.49,3.68h11.75L214.18,64.74ZM205,85.64l3.34-8.5,3.51,8.5Z" /><path className="cls-3" d="M176.39,64.74V82.16L162.55,64.74H151.34V97.1h10.94l0-17c1.67,2.06,13.86,17,13.86,17h11.26V64.74Z" /></g></g></svg>
                  </div>
                </a>
                <a href="/t/214/manufacturer/delco-remy/"> {/* Delco Remy */}
                  <div className="flex justify-center items-center">
                    <img loading="lazy" decoding="async" className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 opacity-80 hover:opacity-100 object-contain" alt="Delco Remy" title="Delco Remy" src="/assets/delco_remy.webp" />
                  </div>
                </a>
                <a href="/t/610/manufacturer/dorman/"> {/* Dorman */}
                  <div className="flex justify-center items-center">
                    <img loading="lazy" decoding="async" className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 opacity-80 hover:opacity-[110] object-contain" alt="Dorman" title="Dorman" src="/assets/dorman.webp" />
                  </div>
                </a>
                <a href="/t/237/manufacturer/fleetguard/"> {/* Fleetguard */}
                  <div className="flex justify-center items-center">
                    <img loading="lazy" decoding="async" className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 opacity-80 hover:opacity-[110] object-contain" alt="Fleetguard" title="Fleetguard" src="/assets/fleetguard.webp" />
                  </div>
                </a>
                <a href="/t/1257/manufacturer/haldex/"> {/* Haldex */}
                  <div className="flex justify-center items-center">
                    {/* <svg className="pt-1 w-[125px] h-[52px] filter grayscale hover:grayscale-0 opacity-75 hover:opacity-100" xmlns:svg="http://www.w3.org/2000/svg" xmlns="http://www.w3.org/2000/svg" version={1.0} id="svg2293" viewBox="17.72 17.68 708.66 375.32"> */}
                    <svg
                      className="pt-1 w-[125px] h-[52px] filter grayscale hover:grayscale-0 opacity-75 hover:opacity-100"
                      xmlns="http://www.w3.org/2000/svg"
                      version="1.0"
                      id="svg2293"
                      viewBox="17.72 17.68 708.66 375.32"
                    >
                      <title>Haldex</title>
                      <defs id="defs2295" />  <g transform="translate(-21.793162,-493.75497)" id="layer1">    <g transform="translate(17.716533,17.675656)" id="g2311">      <path d="M 728.7986,516.5437 C 728.7986,516.5437 618.14604,495.41095 376.1239,495.41095 C 134.171,495.41095 23.44914,516.5437 23.44914,516.5437 L 23.44914,846.21492 C 23.44914,846.21492 134.171,867.41696 376.1239,867.41696 C 618.14604,867.41696 728.7986,846.21492 728.7986,846.21492 L 728.7986,516.5437" style={{ fill: '#0e6cb0', fillRule: 'nonzero', stroke: 'none' }} id="path28" />      <path d="M 728.7986,516.5437 C 728.7986,516.5437 618.14604,495.41095 376.1239,495.41095 C 134.171,495.41095 23.44914,516.5437 23.44914,516.5437 L 23.44914,846.21492 C 23.44914,846.21492 134.171,867.41696 376.1239,867.41696 C 618.14604,867.41696 728.7986,846.21492 728.7986,846.21492 L 728.7986,516.5437 z " style={{ fill: 'none', stroke: '#ffffff', strokeWidth: '3.31195545', strokeLinecap: 'butt', strokeLinejoin: 'miter', strokeMiterlimit: 4, strokeDasharray: 'none' }} id="path30" />      <path d="M 346.46874,745.26265 C 346.46874,753.99288 339.40137,761.06025 330.67108,761.06025 C 321.94086,761.06025 314.87349,753.99288 314.87349,745.26265 L 314.87349,618.39675 C 314.87349,609.66646 321.94086,602.5991 330.67108,602.5991 C 339.40137,602.5991 346.46874,609.66646 346.46874,618.39675 L 346.46874,745.26265" style={{ fill: '#ffffff', fillRule: 'nonzero', stroke: 'none', strokeWidth: '0.47799999', strokeLinecap: 'butt', strokeLinejoin: 'miter', strokeMiterlimit: 4, strokeDasharray: 'none' }} id="path32" />      <path d="M 425.1796,643.40961 L 425.1796,618.18888 C 425.1796,609.45859 432.24697,602.39123 440.97725,602.39123 C 449.70748,602.39123 456.84414,609.45859 456.84414,618.18888 L 456.84414,742.83754 C 456.84414,751.56782 449.70748,758.63519 440.97725,758.63519 L 376.05461,758.63519 C 367.32432,758.63519 360.25696,751.56782 360.25696,742.83754 L 360.25696,659.27649 C 360.25696,650.54626 367.32432,643.40961 376.05461,643.40961 L 425.1796,643.40961 z M 425.1796,670.01609 L 396.84091,670.01609 C 393.6537,670.01609 391.09001,672.57979 391.09001,675.6977 L 391.09001,727.45568 C 391.09001,730.57365 393.6537,733.13729 396.84091,733.13729 L 419.49799,733.13729 C 422.61596,733.13729 425.1796,730.57365 425.1796,727.45568 L 425.1796,670.01609" style={{ fill: '#ffffff', fillRule: 'nonzero', stroke: 'none', strokeWidth: '0.47799999', strokeLinecap: 'butt', strokeLinejoin: 'miter', strokeMiterlimit: 4, strokeDasharray: 'none' }} id="path34" />      <path d="M 236.50902,715.33033 C 233.94538,715.33033 231.79742,717.47822 231.79742,720.04187 L 231.79742,730.01933 C 231.79742,732.65226 233.94538,734.73092 236.50902,734.73092 L 264.63985,734.80016 C 267.20349,734.80016 269.35144,732.72155 269.35144,730.15791 L 269.35144,675.28201 C 269.35144,672.64903 267.20349,670.57042 264.63985,670.57042 L 261.10619,670.57042 L 220.98853,670.57042 C 213.64406,670.57042 207.68529,664.61165 207.68529,657.26717 C 207.68529,649.99194 213.64406,644.03322 220.98853,644.03322 L 285.21833,644.03322 C 293.94856,644.03322 301.01592,651.10053 301.01592,659.83082 L 301.01592,743.39186 C 301.01592,752.12215 293.94856,759.18946 285.21833,759.18946 L 219.18709,759.18946 C 210.4568,759.18946 203.38944,752.12215 203.38944,743.39186 L 203.38944,705.49145 C 203.38944,696.76122 210.4568,689.62456 219.18709,689.62456 L 253.06881,689.69385 C 260.13612,689.69385 265.88702,695.37546 265.88702,702.51206 C 265.88702,709.64872 260.13612,715.39962 253.06881,715.39962 L 236.50902,715.33033" style={{ fill: '#ffffff', fillRule: 'nonzero', stroke: 'none', strokeWidth: '0.47799999', strokeLinecap: 'butt', strokeLinejoin: 'miter', strokeMiterlimit: 4, strokeDasharray: 'none' }} id="path36" />      <path d="M 534.93145,687.75377 C 537.56438,687.75377 539.64304,685.67516 539.64304,683.11152 L 539.64304,673.06477 C 539.64304,670.50113 537.56438,668.35323 534.93145,668.35323 L 506.80062,668.35323 C 504.23698,668.35323 502.15832,670.43184 502.15832,672.99548 L 502.15832,727.45568 C 502.15832,730.08862 504.23698,732.16722 506.80062,732.16722 L 510.40357,732.16722 L 550.52117,732.16722 C 557.79641,732.16722 563.75518,738.126 563.75518,745.47052 C 563.75518,752.74571 557.79641,758.70448 550.52117,758.70448 L 486.22214,758.70448 C 477.49191,758.70448 470.42454,751.63711 470.42454,742.90683 L 470.42454,659.34578 C 470.42454,650.61555 477.49191,643.54819 486.22214,643.54819 L 552.25338,643.54819 C 560.98366,643.54819 568.05097,650.61555 568.05097,659.34578 L 568.05097,697.66194 C 568.05097,706.39217 560.98366,713.45953 552.25338,713.45953 L 518.37165,713.45953 C 511.30429,713.45953 505.55344,707.70869 505.55344,700.64133 C 505.55344,693.50467 511.30429,687.75377 518.37165,687.75377 L 534.93145,687.75377" style={{ fill: '#ffffff', fillRule: 'nonzero', stroke: 'none', strokeWidth: '0.47799999', strokeLinecap: 'butt', strokeLinejoin: 'miter', strokeMiterlimit: 4, strokeDasharray: 'none' }} id="path38" />      <path d="M 173.87286,602.39123 C 165.14263,602.39123 158.07526,609.45859 158.07526,618.18888 L 158.07526,668.21465 L 114.56253,668.21465 L 114.56253,618.18888 C 114.56253,609.45859 107.49516,602.39123 98.76493,602.39123 C 90.03465,602.39123 82.96734,609.45859 82.96734,618.18888 L 82.96734,744.98549 C 82.96734,753.71572 90.03465,760.85237 98.76493,760.85237 C 107.49516,760.85237 114.56253,753.71572 114.56253,744.98549 L 114.56253,695.02901 L 158.07526,695.02901 L 158.07526,744.98549 C 158.07526,753.71572 165.14263,760.85237 173.87286,760.85237 C 182.60314,760.85237 189.67051,753.71572 189.67051,744.98549 L 189.67051,618.18888 C 189.67051,609.45859 182.60314,602.39123 173.87286,602.39123" style={{ fill: '#ffffff', fillRule: 'nonzero', stroke: 'none', strokeWidth: '0.47799999', strokeLinecap: 'butt', strokeLinejoin: 'miter', strokeMiterlimit: 4, strokeDasharray: 'none' }} id="path40" />      <path d="M 641.42674,700.29487 L 641.35745,700.43345 L 670.66616,664.61165 C 677.10997,656.50498 673.92271,648.88334 668.65684,644.37962 C 664.43028,640.70738 653.41352,643.06315 649.94915,647.15113 L 625.62915,676.73701 L 603.87278,647.84404 C 597.84472,639.73737 587.17441,639.94524 581.07711,644.1718 C 574.14833,648.95263 573.94045,658.72222 578.79063,665.58172 L 605.67428,702.65064 L 575.88054,740.13531 C 571.51539,746.09408 571.37681,754.68579 577.33558,759.05087 C 582.67074,762.93104 592.02458,763.34673 597.49832,756.41794 L 621.40258,726.55496 L 641.84248,755.03218 C 647.66267,763.20814 659.02584,763.34673 665.26171,759.18946 C 672.25979,754.6165 671.98268,744.77762 667.34038,737.84883 L 641.42674,700.29487" style={{ fill: '#ffffff', fillRule: 'nonzero', stroke: 'none', strokeWidth: '0.47799999', strokeLinecap: 'butt', strokeLinejoin: 'miter', strokeMiterlimit: 4, strokeDasharray: 'none' }} id="path42" />  </g></g></svg>
                  </div>
                </a>
                <a href="/t/266/manufacturer/hendrickson/"> {/* Hendrickson */}
                  <div className="flex justify-center items-center">
                    <img loading="lazy" decoding="async" className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 brightness-150 object-contain" alt="Hendrickson" title="Hendrickson" src="/assets/hendrickson.webp" />
                  </div>
                </a>
                <a href="/t/259/manufacturer/grote/"> {/* Grote */}
                  <div className="flex justify-center items-center">
                    <img loading="lazy" decoding="async" className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 brightness-150 object-contain" alt="Grote" title="Grote" src="/assets/grote.webp" />
                  </div>
                </a>
                <a href="/t/575/manufacturer/meritor/"> {/* Meritor */}
                  <div className="flex justify-center items-center">
                    <img loading="lazy" decoding="async" className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 brightness-150 object-contain" alt="Meritor" title="Meritor" src="/assets/meritor.webp" />
                  </div>
                </a>
                <a href="/t/1276/manufacturer/world-american/"> {/* World American */}
                  <div className="flex justify-center items-center">
                    <img loading="lazy" decoding="async" className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 brightness-75 hover:brightness-100 object-contain" alt="World American" title="World American" src="/assets/world-american.webp" />
                  </div>
                </a>
                <a href="/t/414/manufacturer/wix-filters/"> {/* WIX Filters */}
                  <div className="flex justify-center items-center">
                    <img loading="lazy" decoding="async" className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 opacity-80 hover:opacity-100 object-contain" alt="WIX Filters" title="WIX Filters" src="/assets/wix-filters.webp" />
                  </div>
                </a>
                <a href="/t/331/manufacturer/pai/"> {/* Pai */}
                  <div className="flex justify-center items-center">
                    <img loading="lazy" decoding="async" className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 brightness-150 object-contain" alt="PAI" title="PAI" src="/assets/pai.webp" />
                  </div>
                </a>
                <a href="/t/4283/manufacturer/lube-gard-products/"> {/* Lubegard */}
                  <div className="flex justify-center items-center">
                    <img loading="lazy" decoding="async" className="w-[125px] h-[52px] filter grayscale hover:grayscale-0 brightness-150 hover:brightness-100 object-contain" alt="Lubegard" title="Lubegard" src="/assets/lubegard.webp" />
                  </div>
                </a>
              </div>
              <div className="flex items-center justify-center">
                <div className="p-0.5 bg-gradient-to-r from-primary to-accent rounded-md inline-block">
                  <a className="daisy-btn daisy-btn-ghost hover:border-0 text-white text-base md:text-lg bg-black hover:bg-gradient-to-r hover:from-primary hover:to-accent rounded-md no-animation daisy-btn-md" href="/t/2/manufacturer/">View All Manufacturers →</a>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Try FiP Pro Block */}
        <div className="bg-[#292828]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6 py-12 md:py-24">
            <div className="grid grid-cols-1 sm:grid-cols-3 col-auto gap-2 lg:gap-0">
              <div className="col-span-2 space-y-4 text-center sm:text-start">
                <h2 className="font-bold text-2xl lg:text-3xl text-white">Are You A Parts Professional? Try <span className="text-accent">FinditParts Pro</span></h2>
                <p className="text-white text-lg">Qualify for exclusive benefits and a pro-level experience.</p>
              </div>
              <div className="col-span-1 flex items-center">
                <a href="/pro" className="w-full py-9 sm:py-0" title="Learn More about FinditParts Pro">
                  <button className="daisy-btn daisy-btn-ghost text-white text-base md:text-lg bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 rounded-md no-animation daisy-btn-md w-full">Learn About FinditParts Pro</button>
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* Need Help Block */}
        <style dangerouslySetInnerHTML={{ __html: "\n    .bg-gradient-half-black {\n        background: linear-gradient(to right, black 50%, #f0f0f0 50%);\n    }\n" }} />
        <div className="bg-gradient-half-black">
          <div className="max-w-7xl mx-auto ">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div>
                <picture>
                  {/* <source media="(min-width: 768px)" srcSet="https://d2jocyn8o0ggnq.cloudfront.net/homepage/v3/fip_call_v3.webp" /> */}
                  <img loading="lazy" src="/assets/fip_call_v3-mobile.webp.jpe" alt="Photo of a FinditParts Parts Expert" className="object-cover"  style={{ height: "500px" }} />
                </picture>
              </div>
              <div className="py-12 md:py-24 px-8 space-y-4 bg-primary-content md:bg-transparent">
                <h2 className="font-bold text-2xl lg:text-3xl text-black">Need Help With Your Part Search?</h2>
                <p className="text-base">Give us a call! Our expert support team is ready to assist you 7am - 7pm ET (Mon-Fri).</p>
                <div className="flex gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 text-accent">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                  <a href="tel:8883128812" className="text-accent font-bold text-2xl hover:underline">(888) 312-8812</a>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Popular Vehicles */}
        <div className="bg-accent relative">
          <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6 py-8 md:py-10 lg:py-20 relative">
            <div className="absolute inset-0 flex justify-center md:justify-start items-center brightness-80">
              <svg width={347} height={332} viewBox="0 0 347 332" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-1/2 md:h-2/3">
                <g id="621c39ab" opacity="0.15">
                  <g id="efbefa40">
                    <path id="94f7e4cb" d="M252.348 272.215L235.498 248.414L235.633 248.249L235.394 247.906C243.096 241.117 250.039 233.512 256.1 225.226H223.598C207.098 241.391 186.184 252.314 163.49 256.617C140.795 260.921 117.335 258.413 96.0623 249.41C74.79 240.407 56.6572 225.311 43.9472 206.024C31.2372 186.736 24.5183 164.118 24.6366 141.02C24.7549 117.921 31.7051 95.3737 44.6121 76.2171C57.519 57.0605 75.8056 42.1511 97.169 33.3665C118.532 24.5819 142.017 22.3147 164.667 26.8506C187.316 31.3865 208.117 42.5225 224.45 58.8564C225.945 60.3515 227.515 62.0259 228.935 63.6406V63.3864H259.748C245 41.1418 224.268 23.5157 199.941 12.5382C175.613 1.56072 148.68 -2.32154 122.243 1.33858C95.8053 4.9987 70.9396 16.0523 50.5097 33.2262C30.0797 50.4002 14.9165 72.9958 6.76661 98.4105C-1.38327 123.825 -2.1883 151.025 4.44423 176.877C11.0768 202.73 24.8771 226.182 44.2556 244.535C63.6341 262.887 87.8025 275.392 113.977 280.609C140.152 285.826 167.268 283.544 192.202 274.024C192.904 274.981 193.592 275.863 194.13 276.626L227.604 323.286C230.791 327.753 235.614 330.779 241.022 331.703C246.431 332.627 251.985 331.375 256.474 328.22L263.471 323.271C267.938 320.085 270.963 315.262 271.888 309.853C272.812 304.445 271.56 298.89 268.404 294.402L252.348 272.215Z" fill="white" />
                    <path id="fee9875a" d="M69.082 209.707L93.0626 79.7422H179.267L172.704 114.981H134.177L131.246 130.604H168.01L161.596 164.781H124.937L116.595 209.707H69.082Z" fill="white" />
                    <path id="0899835f" d="M267.044 185.263L262.558 209.722H215.345L239.266 79.7422H289.335C308.511 79.7422 322.879 83.2307 332.437 90.2076C341.995 97.1845 346.775 107.735 346.775 121.858C346.775 137.008 341.672 148.784 331.465 157.186C321.259 165.588 306.892 169.789 288.363 169.789H269.854L267.044 185.203M276.253 135.866H279.707C286.574 135.866 291.652 134.815 294.941 132.712C296.546 131.693 297.849 130.262 298.714 128.569C299.579 126.876 299.975 124.982 299.86 123.084C299.942 121.626 299.6 120.175 298.876 118.907C298.152 117.639 297.076 116.608 295.778 115.937C293.057 114.432 288.677 113.675 282.637 113.665H280.424L276.253 135.866Z" fill="white" />
                    <path id="25fea120" d="M165.605 209.035L180.377 129.827H220.474L205.613 209.035H165.605Z" fill="white" />
                    <path id="9a0725eb" d="M203.189 120.693C197.512 120.861 191.991 118.819 187.79 114.996C185.804 113.244 184.222 111.081 183.153 108.657C182.084 106.233 181.555 103.606 181.6 100.958C181.607 97.9904 182.268 95.061 183.537 92.3785C184.806 89.696 186.651 87.3266 188.941 85.4392C193.736 81.0939 200.008 78.7413 206.478 78.861C212.155 78.6738 217.687 80.6817 221.922 84.4674C223.906 86.2226 225.483 88.3892 226.545 90.8163C227.606 93.2434 228.125 95.8726 228.067 98.5209C228.066 101.499 227.409 104.439 226.143 107.135C224.876 109.83 223.032 112.213 220.741 114.114C215.942 118.463 209.664 120.816 203.189 120.693Z" fill="white" />
                  </g>
                </g>
              </svg>
            </div>
            <div className="space-y-9 relative z-10">
              <h2 className="font-bold text-2xl lg:text-3xl text-center text-white">Popular Vehicle Searches on FinditParts</h2>
              <div className="flex flex-wrap justify-center items-center">
                <a href="/fits/497-23428/freightliner-cascadia/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Freightliner Cascadia">Freightliner Cascadia</a>
                <a href="/fits/1388-30248/fleetwood-pace-arrow/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Fleetwood Pace Arrow">Fleetwood Pace Arrow</a>
                <a href="/fits/71-27395/international-mv607/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for International MV607">International MV607</a>
                <a href="/fits/497-16189/freightliner-m2-106/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Freightliner M2 106">Freightliner M2 106</a>
                <a href="/fits/497-21619/freightliner-mt45/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Freightliner MT45">Freightliner MT45</a>
                <a href="/fits/1273-22743/western-star-4900/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Western Star 4900">Western Star 4900</a>
                <a href="/fits/54-24910/1997-ford-l9000/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Ford L9000">Ford L9000</a>
                <a href="/fits/497-23424/freightliner-columbia/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Freightliner Columbia">Freightliner Columbia</a>
                <a href="/fits/559-24559/kenworth-t680/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Kenworth T680">Kenworth T680</a>
                <a href="/fits/560-24528/peterbilt-386/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Peterbilt 386">Peterbilt 386</a>
                <a href="/fits/71-26562/international-lt625/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for International LT625">International LT625</a>
                <a href="/fits/559-24316/kenworth-t800/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Kenworth T800">Kenworth T800</a>
                <a href="/fits/497-25182/freightliner-fld120/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Freightliner FLD120">Freightliner FLD120</a>
                <a href="/fits/560-24562/peterbilt-579/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Peterbilt 579">Peterbilt 579</a>
                <a href="/fits/71-28504/international-cv515/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for International CV515">International CV515</a>
                <a href="/fits/497-23421/freightliner-mt55/" className="daisy-btn daisy-btn-outline daisy-btn-sm rounded-full text-white m-2 no-animation" aria-label="View parts for Freightliner MT55">Freightliner MT55</a>
              </div>
            </div>
          </div>
        </div>
        {/* Seewack Block */}
        <div className="daisy-hero bg-[url('https://d2jocyn8o0ggnq.cloudfront.net/homepage/v3/truck_darkened-mobile.webp')] md:bg-[url('https://d2jocyn8o0ggnq.cloudfront.net/homepage/v3/truck_darkened.webp')]">
          <div className="grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto px-6 md:px-12 xl:px-6 pt-10 pb-0 md:pt-24">
            <div className="flex justify-center order-last md:order-first items-end">
              <img loading="lazy" decoding="async" className="max-h-96" src="/assets/seewack.AmInIQNe_24wuQv.webp.jpeg" alt="Photo of David Seewack" style={{ borderRadius: "6px" }}/>
            </div>
            <div className="text-white space-y-7 pb-5">
              <h2 className="font-bold text-4xl">Built by Heavy-Duty Parts Experts</h2>
              <p className="text-lg">Founded by industry veteran David Seewack, FinditParts connects you to America’s largest selection of heavy-duty parts.
                Backed by decades of expertise and a mission to streamline the nationwide supply chain, we offer seamless buying &amp; selling, expert support, and a commitment to getting trucks back on the road quickly and efficiently.</p>
              <div className="space-y-1">
                <img loading="lazy" decoding="async" src="/assets/dave_sig_v2.webp" alt="David Seewack" className="max-h-12" />
                <p className="text-sm"><span className="text-bold">David Seewack</span>, FinditParts CEO</p>
              </div>
              <div>
                <a href="/about" className="w-full py-9 sm:py-0" title="Learn More about FinditParts">
                  <button className="daisy-btn daisy-btn-ghost text-white text-base md:text-lg bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 rounded-md no-animation daisy-btn-md w-1/2">Learn About FinditParts</button>
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* Testimonial Block */}
        <div className="bg-primary-content">
          <div className="flex flex-col py-20">
            <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex flex-col border-t-8 border-orange-600 rounded-md p-4 md:p-5 bg-white drop-shadow-2xl">
                  <div className="justify-start mb-6"> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 29" className="max-h-7"><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={0}>
                    <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                    <defs>
                      <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#FFD600" />
                        <stop offset={1} stopColor="#FF9900" />
                      </linearGradient>
                    </defs>
                  </svg><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={30}>
                      <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                      <defs>
                        <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FFD600" />
                          <stop offset={1} stopColor="#FF9900" />
                        </linearGradient>
                      </defs>
                    </svg><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={60}>
                      <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                      <defs>
                        <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FFD600" />
                          <stop offset={1} stopColor="#FF9900" />
                        </linearGradient>
                      </defs>
                    </svg><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={90}>
                      <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                      <defs>
                        <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FFD600" />
                          <stop offset={1} stopColor="#FF9900" />
                        </linearGradient>
                      </defs>
                    </svg><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={120}>
                      <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                      <defs>
                        <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FFD600" />
                          <stop offset={1} stopColor="#FF9900" />
                        </linearGradient>
                      </defs>
                    </svg></svg> </div>
                  <p className="mb-auto text-black">
                    “It is a great tool. The website is awesome and is really easy to use. It has definitely
                    saved us on more than one occasion."
                  </p>
                  <div className="flex space-x-2 items-center mt-4"> <img loading="lazy" src="/assets/nick.B3w-kn0f_1vUkMl.webp" alt="Avatar of Nick Casper" className="inline-block w-12 rounded-lg" decoding="async" />
                    <div className="flex-col">
                      <div className="text-black text-base font-bold">Nick Casper</div>
                      <div className="flex-col justify-start items-start gap-1 flex">
                        <div className="text-zinc-700 text-xs italic">Director, Parts Inside Sales
                          Operations</div>
                        <div className="text-zinc-700 text-xs">Peterbilt of Atlanta</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col border-t-8 border-orange-600 rounded-md p-4 md:p-5 bg-white drop-shadow-2xl">
                  <div className="justify-start mb-6"> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 29" className="max-h-7"><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={0}>
                    <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                    <defs>
                      <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#FFD600" />
                        <stop offset={1} stopColor="#FF9900" />
                      </linearGradient>
                    </defs>
                  </svg><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={30}>
                      <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                      <defs>
                        <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FFD600" />
                          <stop offset={1} stopColor="#FF9900" />
                        </linearGradient>
                      </defs>
                    </svg><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={60}>
                      <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                      <defs>
                        <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FFD600" />
                          <stop offset={1} stopColor="#FF9900" />
                        </linearGradient>
                      </defs>
                    </svg><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={90}>
                      <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                      <defs>
                        <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FFD600" />
                          <stop offset={1} stopColor="#FF9900" />
                        </linearGradient>
                      </defs>
                    </svg><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={120}>
                      <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                      <defs>
                        <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FFD600" />
                          <stop offset={1} stopColor="#FF9900" />
                        </linearGradient>
                      </defs>
                    </svg></svg> </div>
                  <p className="mb-auto text-black">
                    "Being able to get parts quickly from FindItParts leads to better customer service
                    because we are getting our customers back on the road faster."
                  </p>
                  <div className="flex space-x-2 items-center mt-4"> <img loading="lazy" src="/assets/keith.CPkO4cQv_Z1q40Ds.webp" alt="Avatar of Keith Grube" className="inline-block w-12 rounded-lg" decoding="async" />
                    <div className="flex-col">
                      <div className="text-black text-base font-bold">Keith Grube</div>
                      <div className="flex-col justify-start items-start gap-1 flex">
                        <div className="text-zinc-700 text-xs italic">Manager Bus Parts Division</div>
                        <div className="text-zinc-700 text-xs">RWC Group</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col border-t-8 border-orange-600 rounded-md p-4 md:p-5 bg-white drop-shadow-2xl">
                  <div className="justify-start mb-6"> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 29" className="max-h-7"><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={0}>
                    <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                    <defs>
                      <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#FFD600" />
                        <stop offset={1} stopColor="#FF9900" />
                      </linearGradient>
                    </defs>
                  </svg><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={30}>
                      <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                      <defs>
                        <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FFD600" />
                          <stop offset={1} stopColor="#FF9900" />
                        </linearGradient>
                      </defs>
                    </svg><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={60}>
                      <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                      <defs>
                        <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FFD600" />
                          <stop offset={1} stopColor="#FF9900" />
                        </linearGradient>
                      </defs>
                    </svg><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={90}>
                      <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                      <defs>
                        <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FFD600" />
                          <stop offset={1} stopColor="#FF9900" />
                        </linearGradient>
                      </defs>
                    </svg><svg width={30} height={29} viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg" x={120}>
                      <path id="Vector" d="M9.87537 8.65366L1.16432 9.91663L1.01004 9.94803C0.776474 10.01 0.563553 10.1329 0.393014 10.3041C0.222476 10.4753 0.100431 10.6887 0.0393428 10.9225C-0.0217456 11.1563 -0.0196887 11.4022 0.0453033 11.6349C0.110295 11.8677 0.235894 12.079 0.409273 12.2473L6.72001 18.3901L5.23175 27.067L5.214 27.2172C5.19971 27.4588 5.24987 27.6998 5.35935 27.9156C5.46883 28.1314 5.6337 28.3142 5.83707 28.4454C6.04044 28.5765 6.27502 28.6512 6.51677 28.6619C6.75852 28.6726 6.99877 28.6188 7.2129 28.5061L15.0037 24.41L22.7767 28.5061L22.9133 28.5689C23.1386 28.6577 23.3836 28.6849 23.6229 28.6478C23.8623 28.6107 24.0875 28.5105 24.2754 28.3577C24.4632 28.2048 24.6071 28.0047 24.6921 27.7779C24.7772 27.5511 24.8003 27.3057 24.7593 27.067L23.2696 18.3901L29.5831 12.2459L29.6896 12.1299C29.8417 11.9425 29.9415 11.7182 29.9787 11.4797C30.0159 11.2412 29.9892 10.9972 29.9014 10.7723C29.8135 10.5475 29.6677 10.35 29.4786 10.2C29.2896 10.0499 29.0642 9.95259 28.8253 9.918L20.1143 8.65366L16.2202 0.761834C16.1076 0.533182 15.9331 0.340638 15.7167 0.205998C15.5002 0.0713588 15.2504 0 14.9955 0C14.7406 0 14.4908 0.0713588 14.2743 0.205998C14.0579 0.340638 13.8834 0.533182 13.7708 0.761834L9.87537 8.65366Z" fill="url(#paint0_linear_78_360)" />
                      <defs>
                        <linearGradient id="paint0_linear_78_360" x1="14.995" y1={0} x2="14.995" y2="28.6639" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FFD600" />
                          <stop offset={1} stopColor="#FF9900" />
                        </linearGradient>
                      </defs>
                    </svg></svg> </div>
                  <p className="mb-auto text-black">
                    "There's a certain comfort in knowing FinditParts has got our back. When local inventory
                    does not have what we need, they step in without missing a beat. It's like having a
                    sidekick. They are instrumental in our ability to provide good customer service."
                  </p>
                  <div className="flex space-x-2 items-center mt-4"> <img loading="lazy" src="/assets/james.Bbqw_5wR_1XE0LW.webp" alt="Avatar of James Young" className="inline-block w-12 rounded-lg" decoding="async" />
                    <div className="flex-col">
                      <div className="text-black text-base font-bold">James Young</div>
                      <div className="flex-col justify-start items-start gap-1 flex">
                        <div className="text-zinc-700 text-xs italic">Parts Manager</div>
                        <div className="text-zinc-700 text-xs">IC&amp;EE</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full md:max-w-7xl mx-auto pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
              <h3 className="text-black text-2xl font-semibold pb-3 lg:pb-0 text-center mx-4 md:mx-0">Trusted by <span className="text-accent">400,000+</span> customers and industry partners</h3>
              <div className="grid grid-cols-3 px-4 gap-4 md:px-0 md:gap-0 md:mx-auto lg:mx-0">
                <img loading="lazy" className="max-h-12 mx-auto place-self-center" src="/assets/smartway.webp" alt="SmartWay Logo" />
                <img loading="lazy" className="max-h-12 mx-auto" src="/assets/hda.webp" alt="HDA Logo" />
                <img loading="lazy" className="max-h-12 mx-auto" src="/assets/ooida-logo.webp" alt="OOIDA Logo" />
              </div>
            </div>
          </div>
        </div>
        {/* Alternate Informational FiP Pro */}
        <div className="w-full max-h-fit">
          <div className="bg-black">
            <div className="relative">
              <div className="mx-auto max-w-7xl">
                <div className="relative z-10 lg:w-full lg:max-w-2xl bg-black lg:py-16 pt-16 lg:px-8 px-12 pb-12">
                  <div className="text-white space-y-8">
                    <div className="space-y-3">
                      <h2 className="font-bold text-2xl lg:text-3xl">Unlock Exclusive Benefits With<br />FinditParts Pro
                      </h2>
                      <p className="text-lg">Built for parts professionals who mean business.</p>
                    </div>
                    <div className="text-lg">
                      <div className="flex items-center space-x-1">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="h-6 text-accent">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                        <p>Advanced Search and Cross Reference Matching</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="h-6 text-accent">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                        <p>Pro Support From Your Virtual Parts Counter</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="h-6 text-accent">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                        <p>Unified Order Tracking &amp; User Management</p>
                      </div>
                    </div>
                    <p className="text-lg">Fleets, OEM dealerships, retailers, repair shops and mobile mechanics trust
                      FinditParts Pro to get their customers' vehicles back on the road.</p>
                    <div>
                      <a href="/pro" className="w-full py-9 sm:py-0" title="Learn More about FinditParts Pro">
                        <button className="daisy-btn daisy-btn-ghost text-white text-base md:text-lg bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 rounded-md no-animation daisy-btn-md w-full">Learn
                          More about FinditParts Pro →</button>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="bg-black lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 lg:h-full">
                  <img className="w-full h-full object-cover" loading="lazy" src="/assets/fip_pro_ss_v3.webp" alt="Screenshots of FinditParts Pro" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* FAQ Block */}
        <div className="bg-primary-content relative overflow-hidden">
          {/* Top Right Circle */}
          <svg className="w-48 xl:w-96 absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 z-0" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" xmlSpace="preserve">
            <circle style={{ fill: 'none', stroke: '#D86018', strokeWidth: 2, strokeMiterlimit: 10 }} cx={16} cy={16} r={11} />
          </svg>
          {/* Bottom Left Circle */}
          <svg className="w-48 xl:w-96 absolute bottom-0 left-0 transform -translate-x-1/2 translate-y-1/2 z-0" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 32 32" xmlSpace="preserve">
            <circle style={{ fill: 'none', stroke: '#D86018', strokeWidth: 2, strokeMiterlimit: 10 }} cx={16} cy={16} r={11} />
          </svg>
          <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6 py-20 relative z-10">
            <div className="space-y-9">
              <h2 className="font-bold text-2xl lg:text-3xl text-center text-black">Frequently Asked Questions</h2>
              <div className="daisy-join daisy-join-vertical w-full">
                <div className="daisy-join-item border-2 overflow-hidden">
                  <details className="daisy-collapse daisy-collapse-plus rounded-none">
                    <summary className="daisy-collapse-title text-xl font-medium bg-white"><h3>Where is FinditParts located?</h3></summary>
                    <div className="daisy-collapse-content prose max-w-none border-t-4 border-accent p-4 bg-slate-100 text-[#252525]">
                      <p><b>FinditParts</b> is located in <b>Los Angeles, California</b>, which serves as its <b>headquarters</b> and primary operational hub.</p>
                      <p>This strategic location enables the company to efficiently coordinate shipping logistics across the United States. Situated in a major transportation and business center, FinditParts benefits from access to robust infrastructure and a skilled workforce. The Los Angeles base supports its mission to provide exceptional service and a comprehensive range of heavy-duty truck and trailer parts to its customers.</p>
                    </div>
                  </details>
                </div>
                <div className="daisy-join-item border-2 overflow-hidden">
                  <details className="daisy-collapse daisy-collapse-plus rounded-none">
                    <summary className="daisy-collapse-title text-xl font-medium bg-white"><h3>Where does FinditParts ship from?</h3></summary>
                    <div className="daisy-collapse-content prose max-w-none border-t-4 border-accent p-4 bg-slate-100 text-[#252525]">
                      <p><b>FinditParts</b> ships from multiple <b>strategically located warehouses</b> across the United States, ensuring efficient and timely delivery to customers nationwide.</p>
                      <p>By maintaining an <b>extensive network</b> of distribution centers, the company can minimize transit times and shipping costs, providing a seamless purchasing experience. This widespread logistical infrastructure allows FinditParts to access a vast inventory of heavy-duty truck and trailer parts, thereby meeting the urgent needs of its diverse customer base with speed and reliability.</p>
                    </div>
                  </details>
                </div>
                <div className="daisy-join-item border-2 overflow-hidden">
                  <details className="daisy-collapse daisy-collapse-plus rounded-none">
                    <summary className="daisy-collapse-title text-xl font-medium bg-white"><h3>Is FinditParts a reliable source for quality parts?</h3></summary>
                    <div className="daisy-collapse-content prose max-w-none border-t-4 border-accent p-4 bg-slate-100 text-[#252525]">
                      <p>Yes, <b>FinditParts</b> is a reliable source of <b>quality parts backed by manufacturer warranties</b>, offering a broad selection of OEM and aftermarket components for heavy-duty trucks and trailers.</p>
                      <p>The company is known for its <b>stringent quality control measures</b>, ensuring that each part meets or exceeds industry standards. With an extensive inventory from reputable manufacturers, customers can trust the durability and performance of the products. Additionally, FinditParts' commitment to exceptional customer service and efficient delivery further solidifies its reputation as a dependable provider of high-quality parts.</p>
                    </div>
                  </details>
                </div>
                <div className="daisy-join-item border-2 overflow-hidden">
                  <details className="daisy-collapse daisy-collapse-plus rounded-none">
                    <summary className="daisy-collapse-title text-xl font-medium bg-white"><h3>Why are truck parts hard to find?</h3></summary>
                    <div className="daisy-collapse-content prose max-w-none border-t-4 border-accent p-4 bg-slate-100 text-[#252525]">
                      <p>Truck parts are hard to find due to several factors, including the <b>wide variety of truck makes and models</b>, each with its unique specifications and requirements. Additionally, older or less common truck models may have discontinued parts, making sourcing even more challenging. <b>Supply chain disruptions, fluctuating demand, and regional availability</b> further complicate the situation. Moreover, specialized parts often require specific suppliers or manufacturers, limiting options and increasing lead times. These factors collectively contribute to the difficulty in locating the right truck parts.</p>
                      <p><b>FinditParts</b> simplifies this process by providing access to a vast inventory of OEM and aftermarket parts for a wide range of truck makes and models, including hard-to-find components. With its strategically located warehouses and strong partnerships with suppliers, they help minimize lead times and ensure customers have access to the parts they need, when they need them—no matter the challenge.</p>
                    </div>
                  </details>
                </div>
                <div className="daisy-join-item border-2 overflow-hidden">
                  <details className="daisy-collapse daisy-collapse-plus rounded-none">
                    <summary className="daisy-collapse-title text-xl font-medium bg-white"><h3>What are the major parts of a semi-truck?</h3></summary>
                    <div className="daisy-collapse-content prose max-w-none border-t-4 border-accent p-4 bg-slate-100 text-[#252525]">
                      <p>Semi-trucks are typically divided into two main sections: the tractor and the trailer. The <b>tractor</b>, which houses the engine and driver's cabin, contains key components like the engine, transmission, axles, and fifth-wheel coupling (which connects to the trailer). The <b>trailer</b>, responsible for carrying cargo, includes parts like the brakes, landing gear, and specialized features for different types of loads.</p>
                      <p>Both sections rely on three major systems: the <b>chassis</b> (which supports the weight and includes the frame, axles, and suspension), the <b>powertrain</b> (which generates and transmits power through the engine, drivetrain, and transmission), and the <b>body</b> (which serves the truck’s purpose, whether for cargo hauling or other tasks). Together, these systems ensure the truck’s functionality and performance.</p>
                    </div>
                  </details>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Bottom CTA */}
        <div className="daisy-hero bg-[url('https://d2jocyn8o0ggnq.cloudfront.net/homepage/v3/bottom_cta.webp')]">
          <div className="relative w-full h-full md:hidden bg-black bg-opacity-25" />
          <div className="relative grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto px-6 md:px-12 xl:px-6 pb-0">
            <div className="flex justify-center order-last md:order-first">
            </div>
            <div className="text-white space-y-7 py-16 md:py-24 lg:py-32">
              <h2 className="font-bold text-4xl">We Make Parts Searching Easy, So You Can Focus On What Truly Matters</h2>
              <p className="text-lg">With just a few clicks, find the parts you need and get back to doing what you do best.</p>
              <div className="w-full py-9 sm:py-0">
                <button onclick="window.fip.headerV2.openSearch();" className="daisy-btn daisy-btn-ghost text-white text-base md:text-lg bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 rounded-md no-animation daisy-btn-md w-full">Find Parts Now</button>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#f5f5f5]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6">
            <footer className="daisy-footer p-10 md:py-10 bg-[#f5f5f5] text-base-content md:flex md:justify-evenly place-self-center">
              <aside>
                <a href="./" aria-label="FinditParts Home">
                  <img alt="FinditParts Logo" className="h-12" src="//d2jocyn8o0ggnq.cloudfront.net/static-assets/frontend/finditparts_logo_small-7ea5ebcbd8a83f863d1835ed8a7f8dc2169f652509ef7f2cd30b8b3a093ddf2b.svg" />
                </a>
                <p>© 2010 - 2025 FinditParts Inc.<br />All Rights Reserved.</p>
                {/* <g:ratingbadge merchant_id={6766756} /> */}
              </aside>
              <nav>
                <h3 className="daisy-footer-title">Services</h3>
                <a href="/cores" className="daisy-link daisy-link-hover">Cores</a>
                <a href="/returns" className="daisy-link daisy-link-hover">Returns</a>
                <a href="/free_shipping_eligibility_rules" className="daisy-link daisy-link-hover">Shipping Information</a>
                <a href="/business-line-of-credit" className="daisy-link daisy-link-hover">Line of Credit</a>
                <a href="/pro" className="daisy-link daisy-link-hover">FinditParts Pro</a>
                <a href="/industry-links" className="daisy-link daisy-link-hover">Industry Links</a>
                <a href="/developers" className="daisy-link daisy-link-hover">Developers</a>
                <a href="/parts_directory" className="daisy-link daisy-link-hover">Parts Directory</a>
                <a href="/affirm" className="daisy-link daisy-link-hover">Buy Now Pay Later</a>
                <a href="/featured/gifts" className="daisy-link daisy-link-hover">Gifts for Truck Drivers</a>
              </nav>
              <nav>
                <h3 className="daisy-footer-title">Company</h3>
                <a href="/about" className="daisy-link daisy-link-hover">About Us</a>
                <a href="/blog" className="daisy-link daisy-link-hover">Blog</a>
                <a href="/careers" className="daisy-link daisy-link-hover">Careers</a>
                <a href="/faqs" className="daisy-link daisy-link-hover">FAQ</a>
                <a href="/press" className="daisy-link daisy-link-hover">Press</a>
                <a href="/contact" className="daisy-link daisy-link-hover">Contact Us</a>
              </nav>
              <nav>
                <h3 className="daisy-footer-title">Legal</h3>
                <a target="_blank" className="daisy-link daisy-link-hover" href="https://www.finditparts.com/terms-of-use">Terms of Use</a>
                <a target="_blank" className="daisy-link daisy-link-hover" href="/privacy">Privacy Policy</a>
                <a data-acsb-custom-trigger="true" className="daisy-link daisy-link-hover" href="/accessibility">Accessibility</a>
              </nav>
              <nav>
                <a href="/orders/lookup" className="daisy-link daisy-link-hover text-primary">Track or Return an Order</a>
                <a href="mailto:support@finditparts.com" target="_blank" className="daisy-link daisy-link-hover">support@finditparts.com</a>
                <a href="tel:8883128812" target="_blank" className="daisy-link daisy-link-hover">(888) 312-8812</a>
                <a href="tel:2139862140" target="_blank" className="daisy-link daisy-link-hover">Intl. +1 (213) 986-2140</a>
                <div className="flex space-x-1 items-center pt-4">
                  <svg version="1.1" baseProfile="full" width={42} height={26} xmlns="http://www.w3.org/2000/svg" data-optly-a6416455552443f49280c23fe809c29a>
                    <rect width="60%" height="7.6%" x="45%" fill="#9f312c" data-optly-a6416455552443f49280c23fe809c29a />
                    <rect width="60%" height="7.6%" x="45%" y="15.2%" fill="#9f312c" data-optly-a6416455552443f49280c23fe809c29a />
                    <rect width="60%" height="7.6%" x="45%" y="30.4%" fill="#9f312c" data-optly-a6416455552443f49280c23fe809c29a />
                    <rect width="60%" height="7.6%" x="45%" y="45.6%" fill="#9f312c" data-optly-a6416455552443f49280c23fe809c29a />
                    <rect width="100%" height="7.6%" y="60.8%" fill="#9f312c" data-optly-a6416455552443f49280c23fe809c29a />
                    <rect width="100%" height="7.6%" y="76%" fill="#9f312c" data-optly-a6416455552443f49280c23fe809c29a />
                    <rect width="100%" height="7.6%" y="91.2%" fill="#9f312c" data-optly-a6416455552443f49280c23fe809c29a />
                    <rect width="44%" height="53.4%" fill="#3a3968" data-optly-a6416455552443f49280c23fe809c29a />
                  </svg>
                  <span className="text-xs flex-wrap w-1/2">Headquartered in Los Angeles, CA.</span>
                </div>
              </nav>
            </footer>
            <footer className="daisy-footer daisy-footer-center px-10 pb-10 bg-[#f5f5f5] rounded">
              <div className="flex justify-center space-x-6 md:order-2">
                <a href="https://x.com/finditparts" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-200">
                  <span className="sr-only">X (formerly Twitter)</span>
                  <svg className="h-6 w-6" fill="currentColor" width={32} height={32} viewBox="0 0 32 32" aria-hidden="true">
                    <path d="M18.42,14.009L27.891,3h-2.244l-8.224,9.559L10.855,3H3.28l9.932,14.455L3.28,29h2.244l8.684-10.095,6.936,10.095h7.576l-10.301-14.991h0Zm-3.074,3.573l-1.006-1.439L6.333,4.69h3.447l6.462,9.243,1.006,1.439,8.4,12.015h-3.447l-6.854-9.804h0Z" />
                  </svg>
                </a>
                <a href="https://www.facebook.com/FinditParts/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-200">
                  <span className="sr-only">Facebook</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="https://www.instagram.com/finditparts/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-200">
                  <span className="sr-only">Instagram</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="https://www.youtube.com/user/finditparts" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-200">
                  <span className="sr-only">YouTube</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" width={32} height={32} viewBox="0 0 32 32"><path d="M31.331,8.248c-.368-1.386-1.452-2.477-2.829-2.848-2.496-.673-12.502-.673-12.502-.673,0,0-10.007,0-12.502,.673-1.377,.37-2.461,1.462-2.829,2.848-.669,2.512-.669,7.752-.669,7.752,0,0,0,5.241,.669,7.752,.368,1.386,1.452,2.477,2.829,2.847,2.496,.673,12.502,.673,12.502,.673,0,0,10.007,0,12.502-.673,1.377-.37,2.461-1.462,2.829-2.847,.669-2.512,.669-7.752,.669-7.752,0,0,0-5.24-.669-7.752ZM12.727,20.758V11.242l8.364,4.758-8.364,4.758Z" /></svg>
                </a>
                <a href="https://www.linkedin.com/company/finditparts" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-200">
                  <span className="sr-only">LinkedIn</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" width={24} height={24} viewBox="0 0 24 24"><path d="M19.58 2.25h-15.16a2.17 2.17 0 0 0-2.17 2.17v15.16a2.17 2.17 0 0 0 2.17 2.17h15.16a2.17 2.17 0 0 0 2.17-2.17v-15.16a2.17 2.17 0 0 0-2.17-2.17z m-11.43 16.79h-2.91v-9.39h2.91v9.39z m-1.47-10.62c-0.95 0-1.72-0.78-1.72-1.73s0.77-1.73 1.72-1.73 1.72 0.78 1.72 1.73-0.77 1.73-1.72 1.73z m12.36 10.62h-2.89v-4.93c0-1.35-0.51-2.11-1.58-2.1-1.16 0-1.77 0.79-1.78 2.1v4.93h-2.78v-9.39h2.78v1.27s0.84-1.55 2.83-1.55 3.42 1.22 3.42 3.73v5.94z" fillRule="evenodd" /></svg>
                </a>
              </div>
            </footer>
          </div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: "\n    #baguetteBox-overlay {\n      display: none;\n    }\n    " }} />
        <noscript>
          &lt;iframe src="//www.googletagmanager.com/ns.html?id=GTM-MH9RRJ" height="0" width="0" style="display:none;visibility:hidden"&gt;
          &lt;/iframe&gt;
        </noscript>
      </div>

    </>
  );
}
