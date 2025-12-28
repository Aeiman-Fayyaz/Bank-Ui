import React from "react";
import "./App.css";
import hero from "./assets/hero-section.png";
import income from "./assets/income-tracking.jpg";
import expense from "./assets/expense-tracking.jpg";
import monthly from "./assets/monthly-budget.jpg";
import savings from "./assets/savings-goals.jpg";
import reports from "./assets/reports-charts.jpg";
import notification from "./assets/reminder-notification.webp";
export default function Ui() {
  return (
    <>
      {/* NAVBAR SECTION*/}
      <nav className="bg-[#18162B] fixed w-full z-20 top-0 start-0 ">
        <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
          <a
            href="https://flowbite.com/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <span className="self-center text-white text-4xl text-heading font-semibold whitespace-nowrap">
              <span className="text-[#1C70ED]">B</span>ank
              <span className="text-[#1C70ED]">.</span>
            </span>
          </a>
          <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <button
              type="button"
              className="text-white bg-brand hover:bg-brand-strong rounded-2xl border-2
              border-white focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 
              rounded-base text-sm px-3 py-2 focus:outline-none hover:text-[#18162B] hover:bg-white"
            >
              Join Us
            </button>
            <button
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
              aria-controls="navbar-sticky"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-6 h-6"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-width="2"
                  d="M5 7h14M5 12h14M5 17h14"
                />
              </svg>
            </button>
          </div>
          <div
            className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1"
            id="navbar-sticky"
          >
            <ul
              className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-default rounded-base 
            bg-neutral-secondary-soft md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-neutral-primary 
            "
            >
              <li>
                <a
                  href="#"
                  className="block py-2 px-3 text-white bg-brand rounded-sm md:bg-transparent md:text-fg-brand md:p-0 
                  hover:text-[#1C70ED] hover:border-b hover:animate-pulse"
                  aria-current="page"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block py-2 px-3 text-white text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent 
                  md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent hover:text-[#1C70ED] hover:border-b hover:animate-pulse"
                >
                  Our App
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block py-2 px-3 text-white text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent
                  md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent hover:text-[#1C70ED] hover:border-b hover:animate-pulse"
                >
                  Team
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block py-2 px-3 text-white text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent
                  md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent hover:text-[#1C70ED] hover:border-b hover:animate-pulse"
                >
                  Contacts
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      {/* HERO SECTION */}
      <section className="body-font lg:mx-38">
        <div className="container mx-auto flex px-5 py-14 md:flex-row flex-col items-center mt-20">
          <div className="lg:grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <h1 className="title-font text-5xl lg:text-6xl mb-4 font-medium text-white hero">
              Banking Has Become
              <br className="hidden lg:inline-block" />
              <span className="text-[#1c70ee]"> easy</span>
            </h1>
            <p className="mb-8 leading-relaxed text-gray-400 text-start">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem
              impedit quia <br /> necessitatibus ab aspernatur fuga. Nemo,
              provident dolore repellat ab adipisci <br /> itaque necessitatibus
              officia neque! Odio mollitia maiores laboriosam sapiente.
            </p>
            <div className="flex justify-center">
              <button className="inline-flex text-white bg-[#1C70EE] border-0 py-4 px-6 focus:outline-none hover:bg-blue-800 rounded-2xl text-lg cursor-pointer">
                Let's Get Started
              </button>
            </div>
          </div>
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
            <img
              className="object-cover object-center rounded"
              alt="hero"
              src={hero}
            />
          </div>
        </div>
      </section>
      {/* MINI SECTION */}
      <section className="text-gray-600 body-font lg:mx-38">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-col text-center w-full mb-20">
            <h1 className="text-3xl lg:text-6xl font-medium title-font mb-4 text-white">
              Track <span className="text-[#1c70ee]">Your</span> Budget
            </h1>
            <p class="lg:w-2/3 mx-auto leading-relaxed text-base text-white">
              You can easily calculate your budget, <br />
              Keep track of income and expenses.
            </p>
          </div>
          <div className="flex flex-wrap -m-4">
            <div className="lg:w-1/3 sm:w-1/2 p-4">
              <div className="flex relative">
                <img
                  alt="Income Tracking"
                  className="absolute inset-0 w-full h-full object-cover object-center rounded-xl"
                  src={income}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 rounded-xl border-[#1C70EE] bg-gray-200 opacity-0 hover:opacity-100">
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Income Tracking
                  </h1>
                  <p className="leading-relaxed">
                    Income tracking allows users to record and monitor all
                    sources of income, such as salary or business earnings, in
                    one place. It helps users understand how much money they
                    receive regularly and plan their budget accordingly.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/3 sm:w-1/2 p-4">
              <div className="flex relative">
                <img
                  alt="Expense Tracking"
                  className="absolute inset-0 w-full h-full object-cover object-center rounded-xl"
                  src={expense}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 rounded-xl border-[#1C70EE] bg-gray-200 opacity-0 hover:opacity-100">
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Expense Tracking
                  </h1>
                  <p className="leading-relaxed">
                    Expense tracking allows users to monitor where their money
                    is being spent by recording and categorizing daily
                    transactions. It helps users understand spending patterns
                    and control unnecessary expenses.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/3 sm:w-1/2 p-4">
              <div className="flex relative">
                <img
                  alt="Monthly Budget Limits"
                  className="absolute inset-0 w-full h-full object-cover object-center rounded-xl"
                  src={monthly}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 rounded-xl border-[#1C70EE] bg-gray-200 opacity-0 hover:opacity-100">
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Monthly Budget Limits
                  </h1>
                  <p className="leading-relaxed">
                    Monthly Budget Limits allow users to set a fixed spending
                    amount for each expense category on a monthly basis. This
                    helps users manage their finances more effectively. The
                    system can notify users when they are close to or exceed
                    their set limits.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/3 sm:w-1/2 p-4">
              <div className="flex relative">
                <img
                  alt="Savings & Goals Tracking"
                  className="absolute inset-0 w-full h-full object-cover object-center rounded-xl"
                  src={savings}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 rounded-xl border-[#1C70EE] bg-gray-200 opacity-0 hover:opacity-100">
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Savings & Goals Tracking
                  </h1>
                  <p className="leading-relaxed">
                    Savings & Goals Tracking allows users to set financial goals
                    and monitor their progress over time. It shows how much has
                    been saved, how much remains, and helps users stay motivated
                    to achieve their targets efficiently.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/3 sm:w-1/2 p-4">
              <div className="flex relative">
                <img
                  alt="Visual Reports & Charts"
                  className="absolute inset-0 w-full h-full object-cover object-center rounded-xl"
                  src={reports}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 rounded-xl border-[#1C70EE] bg-gray-200 opacity-0 hover:opacity-100">
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Visual Reports & Charts
                  </h1>
                  <p className="leading-relaxed">
                    Visual Reports & Charts provide a clear graphical view of a
                    user’s spending and income. They use charts such as pie,
                    bar, and line graphs to show where money is spent and how
                    expenses change over time. This helps users understand their
                    financial habits.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/3 sm:w-1/2 p-4">
              <div className="flex relative">
                <img
                  alt="Spending Alerts & Notifications"
                  className="absolute inset-0 w-full h-full object-cover object-center rounded-xl"
                  src={notification}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 rounded-xl border-[#1C70EE] bg-gray-200 opacity-0 hover:opacity-100">
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Spending Alerts & Notifications
                  </h1>
                  <p className="leading-relaxed">
                    Spending Alerts & Notifications notify users when they are
                    close to or exceed their budget limits. They also alert
                    users about unusual or high-value transactions in real time.
                    This helps users control overspending and stay financially
                    disciplined.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Trusted Partners */}
      <section className="text-gray-600 body-font lg:mx-38">
        <div className="container px-5 py-24 mx-auto">
          <h1 className="sm:text-3xl text-2xl font-medium title-font text-center text-gray-900 mb-20">
            Raw Denim Heirloom Man Braid
            <br className="hidden sm:block" />
            Selfies Wayfarers
          </h1>
          <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4 md:space-y-0 space-y-6">
            <div className="p-4 md:w-1/3 flex">
              <div className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-4 shrink-0">
                <svg
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                </svg>
              </div>
              <div className="grow pl-6">
                <h2 className="text-gray-900 text-lg title-font font-medium mb-2">
                  Shooting Stars
                </h2>
                <p className="leading-relaxed text-base">
                  Blue bottle crucifix vinyl post-ironic four dollar toast vegan
                  taxidermy. Gastropub indxgo juice poutine, ramps microdosing
                  banh mi pug VHS try-hard ugh iceland kickstarter tumblr
                  live-edge tilde.
                </p>
                <a className="mt-3 text-indigo-500 inline-flex items-center">
                  Learn More
                  <svg
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    className="w-4 h-4 ml-2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </a>
              </div>
            </div>
            <div className="p-4 md:w-1/3 flex">
              <div className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-4 shrink-0">
                <svg
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                >
                  <circle cx="6" cy="6" r="3"></circle>
                  <circle cx="6" cy="18" r="3"></circle>
                  <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"></path>
                </svg>
              </div>
              <div className="grow pl-6">
                <h2 className="text-gray-900 text-lg title-font font-medium mb-2">
                  The Catalyzer
                </h2>
                <p className="leading-relaxed text-base">
                  Blue bottle crucifix vinyl post-ironic four dollar toast vegan
                  taxidermy. Gastropub indxgo juice poutine, ramps microdosing
                  banh mi pug VHS try-hard ugh iceland kickstarter tumblr
                  live-edge tilde.
                </p>
                <a className="mt-3 text-indigo-500 inline-flex items-center">
                  Learn More
                  <svg
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    className="w-4 h-4 ml-2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </a>
              </div>
            </div>
            <div className="p-4 md:w-1/3 flex">
              <div className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-4 shrink-0">
                <svg
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <div className="grow pl-6">
                <h2 className="text-gray-900 text-lg title-font font-medium mb-2">
                  Neptune
                </h2>
                <p className="leading-relaxed text-base">
                  Blue bottle crucifix vinyl post-ironic four dollar toast vegan
                  taxidermy. Gastropub indxgo juice poutine, ramps microdosing
                  banh mi pug VHS try-hard ugh iceland kickstarter tumblr
                  live-edge tilde.
                </p>
                <a className="mt-3 text-indigo-500 inline-flex items-center">
                  Learn More
                  <svg
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    class="w-4 h-4 ml-2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
