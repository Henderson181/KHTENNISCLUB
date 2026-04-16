'use client'
import { useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://qvortclnomhtkhaadhlk.supabase.co",
  "sb_publishable_IhHBCpJhMp2psEg2nBVZrw_jKGRQOVx"
);

export default function Page() {
  const [mode, setMode] = useState("gate");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    location: "",
    reason: "",
  });

  const email = useMemo(() => form.email || "name@example.com", [form.email]);

  async function submitApplication() {
    setLoading(true);

    const reference = `KHTC-${Math.floor(1000 + Math.random() * 9000)}`;

    const { error } = await supabase.from("applications").insert([
      {
        reference_code: reference,
        full_name: form.fullName,
        email: form.email,
        location: form.location,
        reason_for_applying: form.reason,
        status: "submitted",
        submitted_at: new Date().toISOString(),
      },
    ]);

    setLoading(false);

    if (!error) {
      setStep(3);
    } else {
      alert("Submission failed. Try again.");
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {mode === "gate" && (
        <div className="text-center max-w-lg">
          <h1>Membership is considered by application.</h1>
          <button onClick={() => setMode("apply")}>
            Apply for Membership
          </button>
        </div>
      )}

      {mode === "apply" && (
        <div className="max-w-md w-full">
          {step === 1 && (
            <div>
              <input placeholder="Full name" onChange={(e)=>setForm({...form, fullName:e.target.value})}/>
              <input placeholder="Email" onChange={(e)=>setForm({...form, email:e.target.value})}/>
              <input placeholder="Location" onChange={(e)=>setForm({...form, location:e.target.value})}/>
              <textarea placeholder="What are you seeking" onChange={(e)=>setForm({...form, reason:e.target.value})}/>
              <button onClick={()=>setStep(2)}>Continue</button>
            </div>
          )}

          {step === 2 && (
            <button onClick={submitApplication}>
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          )}

          {step === 3 && (
            <div>
              <p>We will contact you at {email}</p>
              <button onClick={()=>{setMode("gate"); setStep(1);}}>Done</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
