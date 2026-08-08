# AI Prompts & Notes

I built the UI, navigation, state lifting, and overall architecture myself.  
AI helped me speed up the complex enterprise-form setup.

---

## 🔧 Where I Used AI Help

### 1. `react-hook-form` + `zod` Integration
- **AI Helped With:** Setting up `zodResolver`, creating schemas per step, and passing `control` to child components.
- **I Did:** Integrated it into the parent component and customized the validation timing.

### 2. Real-Time Validation & Button Disabling
- **AI Helped With:** Using `watch` and `getFieldState` to check field validity on every keystroke.
- **I Did:** Created a custom `useStepValidation` hook to keep the logic clean and reusable.

### 3. Password Toggle & Progress Bar
- **AI Helped With:** Basic boilerplate for the show/hide toggle and progress bar width calculation.
- **I Did:** Styled everything, added smooth CSS transitions, and placed them in the UI.

### 4. State Persistence Across Steps
- **AI Helped With:** Using `shouldUnregister: false` and `getValues()` to keep data when going back/forward.
- **I Did:** Managed the parent state flow and tested all edge cases.

---

## ✅ Summary

AI helped me tackle the most complex parts of this project — integrating `react-hook-form` with `zod`, setting up type-safe validation schemas, and implementing real-time field validation with proper error handling.

This assistance saved me hours of digging through documentation and writing repetitive boilerplate code. It allowed me to focus my efforts on the **custom architecture, smooth navigation logic, state management, and polished user experience** — the parts that truly define the quality of the final product.

In short, AI was my **coding assistant for the heavy enterprise-form plumbing**, while I owned the design, architecture, and overall engineering decisions.