"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Feather, Sparkles } from "lucide-react";
import type { SceneProps } from "./sceneTypes";

export function ContractScene({ visitor, onVisitorUpdate, onContinue }: SceneProps) {
  const [name, setName] = useState(visitor.name === "Guest" ? "" : visitor.name);
  const [error, setError] = useState("");
  const [signedName, setSignedName] = useState("");
  const [isSigning, setIsSigning] = useState(false);
  const timerRef = useRef<number | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  function signContract(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSigning) return;

    const normalizedName = name.trim().replace(/\s+/g, " ");
    if (!normalizedName) {
      setError("The contract needs a name before the ink can take.");
      nameInputRef.current?.focus();
      return;
    }
    if (normalizedName.length < 2) {
      setError("Use at least two characters so the house knows whom to employ.");
      nameInputRef.current?.focus();
      return;
    }

    setError("");
    setSignedName(normalizedName);
    setName(normalizedName);
    setIsSigning(true);
    onVisitorUpdate({ name: normalizedName, contractSigned: true });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timerRef.current = window.setTimeout(onContinue, reducedMotion ? 0 : 2100);
  }

  return (
    <section className="contract-scene" role="region" aria-labelledby="contract-heading" data-story-scene tabIndex={-1}>
      <div className="contract-atmosphere" aria-hidden="true">
        <span className="contract-moon" /><span className="contract-pines contract-pines-back" />
        <span className="contract-pines contract-pines-front" /><span className="contract-lantern-glow" />
        <span className="contract-ground-mist" />
      </div>

      <div className="contract-layout">
        <div className="contract-preamble">
          <p className="contract-eyebrow"><Sparkles size={15} aria-hidden="true" /> An offer from the proprietor</p>
          <h1 id="contract-heading">A way home, for a little work.</h1>
          <p className="contract-intro-copy">The witch unrolls a sheet of old parchment. Its edges curl like autumn leaves, and the ink rearranges itself while you watch.</p>
          <p className="contract-whisper">“Temporary employment,” she says. “A perfectly ordinary arrangement.”</p>
        </div>

        <form className={`contract-sheet${isSigning ? " is-signing" : ""}`} onSubmit={signContract} noValidate>
          <div className="contract-border" aria-hidden="true" />
          <header className="contract-heading">
            <p className="contract-house-mark">Bathhouse No. 8 <span>✦</span> Spirit District</p>
            <div className="contract-ornament" aria-hidden="true"><i /><span>❧</span><i /></div>
            <h2>Articles of Temporary Service</h2>
            <p className="contract-subheading">Bound by ink, witnessed by steam</p>
          </header>

          <p className="contract-preamble-text">Let it be known that the bearer of this agreement shall serve the bathhouse until one safe passage home has been earned.</p>

          <ol className="contract-clauses">
            <li><span className="clause-number">I</span><span>You shall not abandon your duties, even if they begin to glow.</span></li>
            <li><span className="clause-number">II</span><span>Payment shall be made in the form of one return ticket.</span></li>
            <li><span className="clause-number">III</span><span>Complaints about the clientele may be filed directly with the clientele.</span></li>
          </ol>

          <div className="contract-signing-area">
            <label className="contract-name-label" htmlFor="visitor-name">Name of the temporary employee</label>
            <div className="contract-name-row">
              <input
                ref={nameInputRef}
                id="visitor-name"
                className="contract-name-input"
                type="text"
                name="visitorName"
                value={name}
                readOnly={isSigning}
                onChange={(event) => { setName(event.target.value); setError(""); }}
                placeholder="Write your name here"
                autoComplete="off"
                maxLength={32}
                minLength={2}
                aria-invalid={Boolean(error)}
                aria-describedby="contract-name-hint contract-name-error"
              />
              <Feather className="contract-quill" size={49} strokeWidth={1.1} aria-hidden="true" />
            </div>
            <p className="contract-hint" id="contract-name-hint">Two or more characters. The house is particular about its paperwork.</p>
            <p className="contract-error" id="contract-name-error" role="alert">{error}</p>

            <div className="contract-signature-line" aria-live="polite">
              {isSigning && <span className="contract-signature">{signedName}</span>}
              <span className="signature-caption">Signature of the willing-ish party</span>
            </div>
            <button className="contract-sign-button" type="submit" disabled={isSigning}>
              {isSigning ? "The seal is setting…" : "Sign Contract"}
              {!isSigning && <ArrowRight size={17} aria-hidden="true" />}
            </button>
          </div>

          <div className={`contract-wax-seal${isSigning ? " is-sealed" : ""}`} aria-hidden="true">
            <span>湯</span>
          </div>
          <p className="contract-footnote">One copy for the house. One copy for the road.</p>
        </form>
      </div>
    </section>
  );
}
