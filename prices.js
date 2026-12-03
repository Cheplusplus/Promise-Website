/* ==========================================================================
   PULSE PROMOTIONS SA - PRICE LIST
   ==========================================================================
   This is the only file you need to edit to change the prices shown in the
   website's instant estimate calculator.

   HOW TO UPDATE PRICES
   --------------------
   1. Change a number below and save this file.
   2. Refresh the website. The calculator uses the new prices immediately.
   3. Keep the commas between entries.

   NOTES
   -----
   - All amounts are in South African Rand (ZAR).
   - "ratePerHour" is the client price per staff member, per hour.
   - Rates below exclude VAT. VAT is added using "vatPercent".
   - Set "vatPercent" to 0 if you do not want VAT shown.
   - Set "active: false" on a role to hide it from the calculator.
   - Roles appear in the calculator in the order listed below.
   - These rates power the instant estimate only. Custom or unusual briefs
     are quoted separately through the custom quote section.
   - IMPORTANT: Review the example rates below and replace them with your
     own rates before publishing.
   ========================================================================== */

window.PULSE_PRICING = {
  // General estimate settings
  currency: "R",
  vatPercent: 15,             // VAT added to the estimate (0 to disable)
  minimumHours: 4,            // minimum billable hours per staff member per day
  bookingFee: 350,            // once-off booking & coordination fee per booking
  weekendUpliftPercent: 15,   // extra % for weekends/public holidays (0 to disable)
  defaultHours: 6,            // hours pre-filled in the calculator
  defaultDays: 1,             // days pre-filled in the calculator
  defaultStaffPerRole: 5,     // staff pre-filled for the first role

  // Staff roles and their hourly rates
  roles: [
    { id: "promoter",              label: "Promoter",                 ratePerHour: 195 },
    { id: "brand-ambassador",      label: "Brand ambassador",         ratePerHour: 225 },
    { id: "product-demonstrator",  label: "Product demonstrator",     ratePerHour: 210 },
    { id: "sign-flipper",          label: "Sign flipper",             ratePerHour: 150 },
    { id: "flyer-team-lead",       label: "Street/flyer team leader", ratePerHour: 195 },
    { id: "usher",                 label: "Usher",                    ratePerHour: 165 },
    { id: "registration",          label: "Registration team",        ratePerHour: 175 },
    { id: "hostess",               label: "Hostess / hospitality",    ratePerHour: 210 },
    { id: "awards-lady",           label: "Awards lady",              ratePerHour: 235 },
    { id: "bartender",             label: "Bartender",                ratePerHour: 220 },
    { id: "waiter",                label: "Waiter",                   ratePerHour: 175 },
    { id: "bottle-girl",           label: "Bottle girl",              ratePerHour: 225 },
    { id: "model",                 label: "Model",                    ratePerHour: 350 },
    { id: "car-show-model",        label: "Car show model",           ratePerHour: 450 },
    { id: "mascot",                label: "Mascot",                   ratePerHour: 275 },
    { id: "event-coordinator",     label: "Event coordinator",        ratePerHour: 320 },
    { id: "onsite-supervisor",     label: "On-site supervisor",        ratePerHour: 265 },
    { id: "team-lead",             label: "Team lead",                ratePerHour: 210 }
  ]
};
