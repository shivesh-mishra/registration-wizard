import React, { useState, useMemo } from "react";
import { Eye, EyeOff, Check, ChevronLeft } from "lucide-react";
const ink = "#1B2430";
const paper = "#F7F5EE";
const card = "#FFFFFF";
const line = "#DAD5C7";
const emerald = "#1F5C4C";
const emeraldDark = "#17493C";
const amber = "#C98A3C";
const coral = "#B4432F";
const muted = "#6B7280";



const mono = "'IBM Plex Mono', 'Courier New', monospace";
const sans = "'Inter', system-ui, -apple-system, sans-serif";
 const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validateStep1(d) {
  const errors = {};
  if (!d.firstName.trim()) errors.firstName = "First name is required.";
  if (!d.lastName.trim()) errors.lastName = "Last name is required.";
  if (!d.dob) {
    errors.dob = "Date of birth is required.";
  } else {
    const dobDate = new Date(d.dob);
    const today = new Date();
    if (dobDate > today) errors.dob = "Date of birth can't be in the future.";
  }
  return errors;
}
function validateStep2(d) {
  const errors = {};
  if (!d.email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_RE.test(d.email)) {
    errors.email = "Enter a valid email with an @ symbol.";
  }
  if (!d.password) {
    errors.password = "Password is required.";
  } else if (d.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }
  if (!d.confirmPassword) {
    errors.confirmPassword = "Confirm your password.";
  } else if (d.confirmPassword !== d.password) {
    errors.confirmPassword = "Passwords don't match.";
  }
  return errors;
}
function Field({ label, id, error, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label
        htmlFor={id}
        style={{
          display: "block",
        fontFamily: mono,
          fontSize: 11,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: muted,
          marginBottom: 6,
        }}
      >
        {label}
      </label>
      {children}
      <div style={{ minHeight: 16, marginTop: 4 }}>
        {error && (
            <span
            style={{
          fontSize: 12.5,
              color: coral,
              fontFamily: sans,
            }}
          >
            {error}
          </span>       )}
      </div>
    </div>
  );
}
const inputBase = {
  width: "100%",
  boxSizing: "border-box",
  padding: "10px 12px",
  fontSize: 14.5,
  fontFamily: sans,
  color: ink,
  background: paper,
   border: `1px solid ${line}`,
  borderRadius: 4,
  outline: "none",
};function TextInput({ id, error, style, ...props }) {
  return (
    <input
      id={id}
      {...props}
     style={{
        ...inputBase,
        borderColor: error ? coral : line,
        ...style,
      }}
      onFocus={(e) => (e.target.style.borderColor = error ? coral : emerald)}
       onBlur={(e) => (e.target.style.borderColor = error ? coral : line)}
    />
  );
}
function PasswordInput({ id, value, onChange, error, placeholder }) {
  const [visible, setVisible] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <TextInput
        id={id}
     type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        error={error}
        placeholder={placeholder}
        style={{ paddingRight: 40 }}
    />
      <button
        type="button"
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible((v) => !v)}
        style={{
          position: "absolute",
          right: 8,
          top: "50%",
          transform: "translateY(-50%)",
         background: "none",
          border: "none",
          cursor: "pointer",
          color: muted,
          display: "flex",
          padding: 4,
        }}
      >
        {visible ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
}
function ProgressLedger({ step, total, labels }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div
        style={{
          fontFamily: mono,
          fontSize: 11,
          letterSpacing: "0.08em",
       textTransform: "uppercase",
          color: muted,
          marginBottom: 12,
        }}
      >
        Step {step} of {total} — {labels[step - 1]}
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        {labels.map((label, i) => {
          const idx = i + 1;
           const done = idx < step;
          const active = idx === step;
          return (
            <React.Fragment key={label}>
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  flexShrink: 0,
                  display: "flex",
                   alignItems: "center",
                  justifyContent: "center",
                  fontFamily: mono,
                  fontSize: 12,
                  fontWeight: 600,
                  background: done ? emerald : "transparent",
                   color: done ? "#fff" : active ? amber : muted,
                  border: `2px solid ${done ? emerald : active ? amber : line}`,
                  boxSizing: "border-box",
                }}
              >
                {done ? <Check size={13} /> : idx}
              </div>
              {idx < total && (
                <div
                  style={{
                    flex: 1,
                    height: 2,
                    background: idx < step ? emerald : line,
                    margin: "0 6px",
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}function NavButtons({ step, total, canAdvance, onBack, onNext, onSubmit }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: 28,
        paddingTop: 20,
        borderTop: `1px solid ${line}`,
      }}
    >
      {step > 1 ? (
        <button
          type="button"
          onClick={onBack}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
             background: "none",
            border: `1px solid ${line}`,
            borderRadius: 4,
           padding: "9px 16px",
            fontFamily: sans,
            fontSize: 14,
            color: ink,
            cursor: "pointer",
          }}
        >
          <ChevronLeft size={15} /> Back
        </button>
      ) : (
        <span />
      )}
      <button
        type="button"
        disabled={!canAdvance}
        onClick={step === total ? onSubmit : onNext}
        style={{
          background: canAdvance ? emerald : line,
          color: canAdvance ? "#fff" : "#9a9689",
          border: "none",
          borderRadius: 4,
          padding: "9px 22px",
          fontFamily: sans,
          fontSize: 14,
          fontWeight: 600,
          cursor: canAdvance ? "pointer" : "not-allowed",
          transition: "background 120ms ease",
        }}
        onMouseEnter={(e) => {
          if (canAdvance) e.target.style.background = emeraldDark;
        }}
        onMouseLeave={(e) => {
          if (canAdvance) e.target.style.background = emerald;
        }}
      >
        {step === total ? "Submit" : "Next"}
      </button>
    </div>
  );
}
export default function OnboardingWizard() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const update = (field) => (e) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  const step1Errors = useMemo(() => validateStep1(formData), [formData]);
  const step2Errors = useMemo(() => validateStep2(formData), [formData]);
  const [touched, setTouched] = useState({});
  const touch = (field) => () => setTouched((t) => ({ ...t, [field]: true }));
  const step1Valid = Object.keys(step1Errors).length === 0;
  const step2Valid = Object.keys(step2Errors).length === 0;
   const labels = ["Personal info", "Account details", "Review"];
  const handleSubmit = () => {
    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      dob: formData.dob,
      email: formData.email,
      password: formData.password, 
    };
    console.log("Onboarding payload:", payload);
    setSubmitted(true);
  };
  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      dob: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setTouched({});
    setStep(1);
    setSubmitted(false);
  }
  return (
    <div
      style={{
        minHeight: "100%",
        background: paper,
        display: "flex",
        justifyContent: "center",
        padding: "40px 16px",
        fontFamily: sans,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 460,
          background: card,
          border: `1px solid ${line}`,
          borderRadius: 8,
          padding: "32px 32px 28px",
        }}
      >
        <div
          style={{
            fontFamily: mono,
            fontSize: 12,
            letterSpacing: "0.1em",
            color: emerald,
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Account setup
        </div>
        <h1
          style={{
            fontSize: 21,
            fontWeight: 600,
            color: ink,
            margin: "0 0 24px",
          }}
        >
          {submitted ? "You're set up" : "Open your account"}
        </h1>

        {submitted ? (
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "#EAF3EE",
                border: `1px solid ${emerald}`,
                borderRadius: 6,
                padding: "12px 14px",
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: emerald,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Check size={13} color="#fff" />
                </div>
              <span style={{ fontSize: 14, color: emeraldDark }}>
                Your profile was submitted. Check the console for the
                captured payload.
              </span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              style={{
                background: "none",
                border: `1px solid ${line}`,
                borderRadius: 4,
                padding: "9px 16px",
                fontFamily: sans,
                fontSize: 14,
                 color: ink,
                cursor: "pointer",
              }}
            >
              Start over
            </button>
          </div>
        ) : (
          <>
            <ProgressLedger step={step} total={3} labels={labels} />
            {step === 1 && (
              <div>
                <Field
                  label="First name"
                  id="firstName"
                  error={touched.firstName ? step1Errors.firstName : null}
                >
                  <TextInput
                    id="firstName"
                    value={formData.firstName}
                    onChange={update("firstName")}
                    onBlur={touch("firstName")}
                    error={touched.firstName && step1Errors.firstName}
                    placeholder="Jordan"
                  />
                </Field>
                <Field
             
             label="Last name"
                  id="lastName"
                  error={touched.lastName ? step1Errors.lastName : null}
                >
                  <TextInput
                    id="lastName"
                    value={formData.lastName}
                    onChange={update("lastName")}
                    onBlur={touch("lastName")}
                    error={touched.lastName && step1Errors.lastName}
                    placeholder="Rivera"
                  />
                </Field>
                <Field
                  label="Date of birth"
                  id="dob"
                  error={touched.dob ? step1Errors.dob : null}
                >
                  <TextInput
              id="dob"
                    type="date"
                    value={formData.dob}
                    onChange={update("dob")}
                    onBlur={touch("dob")}
                    error={touched.dob && step1Errors.dob}
                  />
                </Field>
              </div>
            )}

            {step === 2 && (
              <div>
                <Field
                  label="Email"
                  id="email"
                  error={touched.email ? step2Errors.email : null}
                >
                  <TextInput
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={update("email")}
                    onBlur={touch("email")}
                    error={touched.email && step2Errors.email}
                    placeholder="jordan@company.com"
                  />
                </Field>
                <Field
                  label="Password"
                  id="password"
                  error={touched.password ? step2Errors.password : null}
                >
                  <PasswordInput
                    id="password"
                    value={formData.password}
                    onChange={update("password")}
                    error={touched.password && step2Errors.password}
                    placeholder="At least 8 characters"
                  />
                </Field>
                <Field
                  label="Confirm password"
                  id="confirmPassword"
                  error={
                    touched.confirmPassword
                      ? step2Errors.confirmPassword
                      : null
                  }
                >
                  <PasswordInput
                    id="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={update("confirmPassword")}
                    error={
                      touched.confirmPassword && step2Errors.confirmPassword
                     }
                    placeholder="Re-enter your password"
                  />
                </Field>
              </div>
            )}

            {step === 3 && (
              <div>
                <div
                  style={{
                    border: `1px solid ${line}`,
                    borderRadius: 6,
                    overflow: "hidden",
                    marginBottom: 8,
                  }}
                >
                  {[
                    ["First name", formData.firstName],
                    ["Last name", formData.lastName],
                    ["Date of birth", formData.dob],
                    ["Email", formData.email],
                    ["Password", "•".repeat(formData.password.length)],
                  ].map(([k, v], i) => (
                    <div
                      key={k}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "10px 14px",
                        background: i % 2 === 0 ? paper : card,
                        fontSize: 13.5,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: mono,
                          color: muted,
                          textTransform: "uppercase",
                          fontSize: 11,
                          letterSpacing: "0.05em",
                          alignSelf: "center",
                        }}
                      >
                        {k}
                      </span>
                      <span style={{ color: ink, fontWeight: 500 }}>
                        {v || "—"}
                      </span>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: 12.5, color: muted, marginTop: 10 }}>
                  Submitting logs the finalized payload to the console — the
                  password itself is masked in this preview.
                </p>
              </div>
            )}

            <NavButtons
              step={step}
              total={3}
              canAdvance={
                step === 1 ? step1Valid : step === 2 ? step2Valid : true
              }
              onBack={() => setStep((s) => Math.max(1, s - 1))}
              onNext={() => {
                setTouched((t) => ({
                  ...t,
                  firstName: true,
                  lastName: true,
                  dob: true,
                  email: true,
                  password: true,
                  confirmPassword: true,
                }));
                setStep((s) => Math.min(3, s + 1));
              }}
              onSubmit={handleSubmit}
            />
          </>
        )}
      </div>
    </div>
  );
}
