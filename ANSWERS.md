# Assessment Answers

### 1. How to run

To install and run the project locally, execute the following commands at the project's root directory:To install and run the project locally, use the following commands from the project root: Click on the server link (usually localhost:5173).
Include your vercel/Netlify URL if you deployed it.If you deployed it also include your Vercel/Netlify URL.

### 2. Stack & design choices

Why I used React for this task: I opted to use React for this task since it required very responsive, real-time updates to the state, without needing to press a "Calculate" button. This is very similar to the declarative state of React: If the state of `bill`, `tip`, or `people` changes, the results are automatically re-derived and re-painted to the DOM instantaneously.
I split the UI into two halves: Input Section (left) and a prominent Summary Card Section (right), as shown in the Interaction Decision 1 (Split UI Layout). When creating the Summary Cards I used a dark color with high contrast to ensure that the end "Per Person" number is easily read, and it is clearly contrasted from the rest of the card.
The predefined tip percentage is set by clicking on a tip button and the custom input is cleared. I applied the `.active-tip` CSS class to the selected button in a conditional fashion, to give the user immediate visual clues as to which active percentage(s) is being added to their total.

### 3. Responsive & accessibility

Responsiveness: CSS Flexbox/Grid structure. The inputs are placed side by side with the summary cards so as to make good use of the horizontal space on a laptop with a 1440px screen width. On 360px mobile they are arranged vertically in one column. The summary cards are left pinned at the bottom so that the mobile keyboard doesn't obscure the user's view of the calculations.
Handled Accessibility Feature: Implemented semantic HTML input types (`type="number"`) as a way of prompting mobile browsers to display a numeric keypad rather than the standard text keyboard, resulting in reduced user friction. I have also made sure that all error states have conditional text tags directly under the failing fields so that it will be easy for people to read.
I knowingly omitted advanced ARIA live-regions (`aria-live="polite"`) for the text values that were calculated. If the screen reader is used on a rapid typist's machine, the changes may be announced rapidly again and again during the typing process, which can create auditory clutter. In production app, I would add debounced announcement listeners.

### 4. AI usage

- **Tool Used:** Gemini
  Prompt & Output: I gave my first component data and some simple logic to troubleshoot runtime rendering failures in my app. The AI noticed that I was using a `useState({})` hook inside of my App.jsx but I was calling a setErrors modifier and a state object called errors on my event handlers.
  The first piece of code the AI wrote was to set the state as a primitive variable, but failed to write the setErrors logic into the state. I modified this to use functional state updates, setErrors(prev => ({ ...prev, bill: validateBill(val) }))). It maintains error state of other fields during update of target field to avoid error state from being lost when typing rapidly.

### 5. The school has an Honest Gap & Rounding Policy.

I chose a policy with rounding up (toFixed(2) in JavaScript). If the bill amount is not divisible in an exact manner, it means an exact split of its amount will result in under-payment to the vendor by a few paisa (say ₹100 split 3 ways is ₹33.3333...), and in this case, rounding down will result in under-payment to the vendor. Rounding to two decimal places ensures that the total of all the individuals is equal to or exceeds the total of the billings, so the venue is paid the total amount.
If I had one more day, I would explicitly add a Debounce mechanism to the validation errors. As a user is typing the number `10`, the input is briefly recorded as `1` or the default, and for some reason they may get a flash of validation errors during this time, before they have finished typing the number. If the error checks could be debounced by 300ms, the interface would look much more refined and smoother.
