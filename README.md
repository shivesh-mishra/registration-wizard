# Registration Wizard – Multi-Step Onboarding

A modern, 3-step registration wizard built with React + TypeScript.  
It splits user input into small steps, keeps data safe when going back/forward, and validates everything in real-time.

---

## 🚀 Features

- **3 Easy Steps** – Personal Info → Account Details → Review & Submit  
- **State Persistence** – Data stays even if you go back and forth  
- **Live Validation** – Email format, password length (8+ chars), and confirm password match  
- **Smart Buttons** – "Next" stays disabled until all fields in the current step are valid  
- **Show/Hide Password** – Toggle visibility with an eye icon  
- **Progress Bar** – Shows "Step 1 of 3" at the top  
- **Enterprise Forms** – Uses `react-hook-form` + `zod` for better performance and type safety  

---

## 🛠️ Tech Stack

- React (Hooks)  
- TypeScript  
- react-hook-form  
- zod  
- CSS Modules / Tailwind (choose yours)  

---

## 📦 Installation & Setup

```bash
git clone https://github.com/shivesh-mishra/registration-wizard.git
cd registration-wizard
npm install
npm start

Open http://localhost:3000 to see it running.

📁 Project Structure

src/
├── components/
│   ├── Step1.tsx
│   ├── Step2.tsx
│   ├── Step3.tsx
│   └── ProgressBar.tsx
├── schemas/
│   └── validation.ts        // Zod schemas
├── App.tsx                  // Parent component with lifted state
└── index.tsx

## Development Notes

I built the entire UI, navigation logic, state lifting, and step management myself.

For the form handling and validation layer, I used AI assistance to quickly set up react-hook-form with zod (including the resolver, real-time validation triggers, and type-safe schemas). This helped me save time on boilerplate so I could focus on making the wizard smooth and production-ready. All AI-generated code was reviewed, tested, and fully integrated by me.