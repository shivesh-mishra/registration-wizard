import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Check, ChevronLeft } from "lucide-react";
import
{
  personalInfoSchema,
  accountDetailsSchema,
  type PersonalInfo,
type AccountDetails,
  type OnboardingPayload,
} from "./onboardingSchema";
import "./OnboardingWizard.css";
type Step = 1 | 2 | 3;
const STEP_LABELS = ["Personal info", "Account details", "Review"];
export default function OnboardingWizard() {
  const [step, setStep] = useState<Step>(1);
   const [submitted, setSubmitted] = useState(false);
  const [payload, setPayload] = useState<Partial<OnboardingPayload>>({});

  const goBack = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));
const handleStep1 = (data: PersonalInfo) => {
    setPayload((prev) => ({ ...prev, ...data }));
    setStep(2);
  };
  const handleStep2 = (data: AccountDetails) => {
    setPayload((prev) => ({ ...prev, ...data }));
    setStep(3);
  };
  const handleSubmit = () =>{
    const { confirmPassword, ...submissionPayload } = payload;
    console.log("Onboarding payload:", submissionPayload);
    setSubmitted(true);
  };
  return (
    <div className="ow">
      <div className="ow-card">
        <div className="ow-eyebrow">Account setup</div>
        <h1 className="ow-title">
          {submitted ? "You're set up" : "Open your account"}
        </h1>
        {submitted ? (
          <SuccessPanel
            onReset={() => {
              setPayload({});
              setStep(1);
              setSubmitted(false);
            }}
          />
        ) : (
          <>
            <ProgressBar step={step} />
            {step === 1 && (
              <PersonalInfoForm defaultValues={payload} onNext={handleStep1} />
            )}
            {step === 2 && (
              <AccountDetailsForm
                defaultValues={payload}
                onNext={handleStep2}
                onBack={goBack}
              />
            )}
            {step === 3 && (
              <ReviewStep
                payload={payload}
                onBack={goBack}
                onSubmit={handleSubmit}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
function ProgressBar({ step }: { step: Step }) {
  return (
    <div className="ow-progress">
      <div className="ow-progress-label">
        Step {step} of 3 — {STEP_LABELS[step - 1]}
      </div>
      <div className="ow-progress-track">
        {STEP_LABELS.map((label, i) => {
      const idx = i + 1;
          const done = idx < step;
          const active = idx === step;
          return (
            <div key={label} style={{ display: "contents" }}>
              <div
       className={`ow-stamp${done ? " done" : ""}${active ? " active" : ""}`}
              >
                {done ? <Check size={13} /> : idx}
              </div>
                 {idx < STEP_LABELS.length && (
                <div className={`ow-progress-fill${idx < step ? " done" : ""}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}function PersonalInfoForm({
  defaultValues,
  onNext,
}: {
  defaultValues: Partial<PersonalInfo>;
  onNext: (data: PersonalInfo) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<PersonalInfo>({
    resolver: zodResolver(personalInfoSchema),
    mode: "onChange", // validate as the user types, per Phase 2
    defaultValues: {
      firstName: defaultValues.firstName ?? "",
      lastName: defaultValues.lastName ?? "",
      dob: defaultValues.dob ?? "",
    },
  });
  return (
    <form onSubmit={handleSubmit(onNext)}>
      <div className="ow-field">
        <label className="ow-label" htmlFor="firstName">
          First name
        </label>
        <input
          id="firstName"
          className={`ow-input${errors.firstName ? " has-error" : ""}`}
      placeholder="Jordan"
          aria-invalid={!!errors.firstName}
           autoFocus
          {...register("firstName")}
        />
        <span className="ow-error">{errors.firstName?.message}</span>
      </div>
      <div className="ow-field">
        <label className="ow-label" htmlFor="lastName">
          Last name
        </label>
        <input
          id="lastName"
          className={`ow-input${errors.lastName ? " has-error" : ""}`}
          placeholder="Rivera"
          aria-invalid={!!errors.lastName}
          {...register("lastName")}
        />
        <span className="ow-error">{errors.lastName?.message}</span>
      </div>
      <div className="ow-field">
        <label className="ow-label" htmlFor="dob">
          Date of birth
        </label>
        <input
          id="dob"
          type="date"
          className={`ow-input${errors.dob ? " has-error" : ""}`}
          aria-invalid={!!errors.dob}
          {...register("dob")}
        />
        <span className="ow-error">{errors.dob?.message}</span>
      </div>
      <div className="ow-nav">
        <span />
        <button
          type="submit"
          className="ow-btn ow-btn-primary"
          disabled={!isValid}
        >
          Next
        </button>
      </div>
    </form>
  );
}function AccountDetailsForm({
  defaultValues,
 
  onNext,
  onBack,
}: {
  defaultValues: Partial<AccountDetails>;
  onNext: (data: AccountDetails) => void;
  onBack: () => void;
}) {
  const [showPassword, setShowPassword] = useState(false);
const [showConfirm, setShowConfirm] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<AccountDetails>({
    resolver: zodResolver(accountDetailsSchema),
    mode: "onChange",
    defaultValues: {
      email: defaultValues.email ?? "",
      password: defaultValues.password ?? "",
      confirmPassword: defaultValues.confirmPassword ?? "",
    },
  });
  return (
    <form onSubmit={handleSubmit(onNext)}>
      <div className="ow-field">
        <label className="ow-label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          className={`ow-input${errors.email ? " has-error" : ""}`}
          placeholder="jordan@company.com"
          aria-invalid={!!errors.email}
          autoFocus
          {...register("email")}
        />
        <span className="ow-error">{errors.email?.message}</span>
      </div>
      <div className="ow-field">
        <label className="ow-label" htmlFor="password">
          Password
        </label>
        <div className="ow-input-wrap">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            className={`ow-input with-toggle${errors.password ? " has-error" : ""}`}
            placeholder="At least 8 characters"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
          <button
            type="button"
            className="ow-toggle"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((v) => !v)}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        <span className="ow-error">{errors.password?.message}</span>
      </div>
      <div className="ow-field">
        <label className="ow-label" htmlFor="confirmPassword">
          Confirm password
        </label>
        <div className="ow-input-wrap">
          <input
            id="confirmPassword"
            type={showConfirm ? "text" : "password"}
             className={`ow-input with-toggle${errors.confirmPassword ? " has-error" : ""}`}
            placeholder="Re-enter your password"
            aria-invalid={!!errors.confirmPassword}
            {...register("confirmPassword")}
          />
          <button
            type="button"
         className="ow-toggle"
            aria-label={showConfirm ? "Hide password" : "Show password"}
            onClick={() => setShowConfirm((v) => !v)}
          >
            {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        <span className="ow-error">{errors.confirmPassword?.message}</span>
      </div>
      <div className="ow-nav">
        <button type="button" className="ow-btn ow-btn-ghost" onClick={onBack}>
          <ChevronLeft size={15} /> Back
        </button>
        <button
          type="submit"
          className="ow-btn ow-btn-primary"
          disabled={!isValid}
        >
          Next
        </button>
      </div>
    </form>
  );}
function ReviewStep({
  payload,
  onBack,
  onSubmit,
}: {
  payload: Partial<OnboardingPayload>;
  onBack: () => void;
  onSubmit: () => void;
}) {
  const rows: [string, string][] = [
    ["First name", payload.firstName ?? "—"],
    ["Last name", payload.lastName ?? "—"],
    ["Date of birth", payload.dob ?? "—"],
    ["Email", payload.email ?? "—"],
    ["Password", "•".repeat(payload.password?.length ?? 0) || "—"],
  ];
  return (
    <div>
      <div className="ow-review">
        {rows.map(([k, v]) => (
          <div className="ow-review-row" key={k}>     <span className="ow-review-key">{k}</span>
            <span className="ow-review-val">{v}</span>
          </div>
        ))}
      </div>
      <p className="ow-review-note">
        Submitting logs the finalized payload to the console — the password
        itself is masked in this preview.
      </p>
      <div className="ow-nav">
        <button type="button" className="ow-btn ow-btn-ghost" onClick={onBack}>
          <ChevronLeft size={15} /> Back
        </button>
        <button
          type="button"
          className="ow-btn ow-btn-primary"
          onClick={onSubmit}
        >
          Submit
        </button>
      </div>
    </div>
  );
}
function SuccessPanel({ onReset }: { onReset: () => void }) {
  return (
    <div>
      <div className="ow-success">
        <div className="ow-success-icon">
          <Check size={13} color="#fff" />
        </div>
        <span className="ow-success-text">
          Your profile was submitted. Check the console for the captured
          payload.
        </span>
      </div>
      <button type="button" className="ow-btn ow-btn-ghost" onClick={onReset}>
        Start over
            </button>
    </div>
  );
}