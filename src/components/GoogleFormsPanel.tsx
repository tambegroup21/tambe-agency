import React, { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { ExternalLink, FileSpreadsheet, LogOut, Plus, RefreshCw } from 'lucide-react';
import { sanitizeGoogleFormId, sanitizeSafeExternalUrl } from '../utils/agencyLogic';
import type {
  GoogleFormMetadata,
  GoogleFormResponseSummary,
} from '../utils/googleFormsAuth';

export const GoogleFormsPanel: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [formIdInput, setFormIdInput] = useState('');
  const [activeForm, setActiveForm] = useState<GoogleFormMetadata | null>(null);
  const [responses, setResponses] = useState<GoogleFormResponseSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmCreateOpen, setConfirmCreateOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    void import('../utils/googleFormsAuth')
      .then(({ initGoogleFormsAuth }) => {
        if (cancelled) return;
        unsubscribe = initGoogleFormsAuth(
          (authedUser) => {
            setUser(authedUser);
            setNeedsAuth(false);
          },
          () => {
            setUser(null);
            setNeedsAuth(true);
          }
        );
      })
      .catch(() => {
        // Keep sign-in button ready if background module prefetch fails
      });

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, []);

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setIsLoggingIn(true);
    try {
      const { signInWithGoogleForms } = await import('../utils/googleFormsAuth');
      const result = await signInWithGoogleForms();
      if (result) {
        setUser(result.user);
        setNeedsAuth(false);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Google Sign-In did not complete.';
      setErrorMsg(message);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    const { signOutGoogleForms } = await import('../utils/googleFormsAuth');
    await signOutGoogleForms();
    setUser(null);
    setNeedsAuth(true);
    setActiveForm(null);
    setResponses([]);
  };

  const handleConfirmedCreateForm = async () => {
    setConfirmCreateOpen(false);
    const {
      getFormsAccessToken,
      createTambeEnquiryGoogleForm,
      fetchGoogleFormResponses,
    } = await import('../utils/googleFormsAuth');
    const token = getFormsAccessToken();
    if (!token) {
      setNeedsAuth(true);
      setErrorMsg('Please sign in with Google again to continue.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    try {
      const created = await createTambeEnquiryGoogleForm(token);
      setActiveForm(created);
      setFormIdInput(created.formId);
      const list = await fetchGoogleFormResponses(token, created.formId, created.questionMap);
      setResponses(list);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to create Google Form.');
    } finally {
      setLoading(false);
    }
  };

  const handleLoadForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const sanitizedFormId = sanitizeGoogleFormId(formIdInput);
    if (!sanitizedFormId || sanitizedFormId.length < 8) {
      setErrorMsg('Enter a valid Google Form ID to load its fields and responses.');
      return;
    }

    const {
      getFormsAccessToken,
      fetchGoogleFormDetails,
      fetchGoogleFormResponses,
    } = await import('../utils/googleFormsAuth');
    const token = getFormsAccessToken();
    if (!token) {
      setNeedsAuth(true);
      setErrorMsg('Please sign in with Google to access Google Forms.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    try {
      const details = await fetchGoogleFormDetails(token, sanitizedFormId);
      setActiveForm(details);
      const list = await fetchGoogleFormResponses(token, details.formId, details.questionMap);
      setResponses(list);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not load form.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-surface liquid-rim rounded-[2rem] p-6 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-1">
            <FileSpreadsheet className="w-4 h-4" />
            <span>Google Forms Sync</span>
          </div>
          <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
            Client Intake &amp; Responses
          </h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            Connect Google Forms to generate a live Tambe Agency intake form or inspect client responses directly here.
          </p>
        </div>
      </div>

      {needsAuth ? (
        <div className="pt-1 space-y-3">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isLoggingIn}
            className="gsi-material-button"
          >
            <div className="gsi-material-button-icon">
              <svg
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                style={{ display: 'block' }}
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                />
                <path fill="none" d="M0 0h48v48H0z" />
              </svg>
            </div>
            <span>{isLoggingIn ? 'Connecting…' : 'Sign in with Google'}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs">
            <span className="font-medium text-[var(--text-primary)] truncate">
              {user?.email ?? 'Google Account Connected'}
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[#2B4DFF] cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign out</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => setConfirmCreateOpen(true)}
              className="btn-blue inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Enquiry Google Form</span>
            </button>
          </div>

          <form onSubmit={handleLoadForm} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={formIdInput}
              onChange={(e) => setFormIdInput(e.target.value)}
              placeholder="Paste Google Form ID"
              aria-label="Google Form ID"
              className="flex-1 rounded-2xl px-3.5 py-2.5 text-xs bg-white/85 dark:bg-slate-900/75 border border-black/10 dark:border-white/15 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#2B4DFF]"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold border border-black/15 dark:border-white/15 text-[var(--text-primary)] hover:border-[#2B4DFF] cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Load Responses</span>
            </button>
          </form>

          {activeForm && (
            <div className="rounded-2xl border border-black/8 dark:border-white/10 bg-white/60 dark:bg-slate-900/50 p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    {activeForm.title}
                  </p>
                  <p className="font-mono-tabular text-[11px] text-[var(--text-secondary)]">
                    ID: {activeForm.formId}
                  </p>
                </div>
                {sanitizeSafeExternalUrl(activeForm.responderUri, ['docs.google.com', 'forms.gle']) && (
                  <a
                    href={sanitizeSafeExternalUrl(activeForm.responderUri, ['docs.google.com', 'forms.gle'])}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B4DFF] hover:underline whitespace-nowrap"
                  >
                    <span>Open Form</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <div className="text-xs text-[var(--text-secondary)]">
                {responses.length === 0 ? (
                  <p>No responses recorded yet for this form.</p>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {responses.map((resp) => (
                      <div
                        key={resp.responseId}
                        className="rounded-xl bg-[var(--bg-subtle)] p-3 space-y-1"
                      >
                        <div className="font-mono-tabular text-[10px] text-[var(--text-secondary)]">
                          {resp.lastSubmittedTime}
                        </div>
                        {resp.answers.map((ans, idx) => (
                          <div key={idx} className="text-xs">
                            <span className="font-semibold text-[var(--text-primary)]">
                              {ans.question}:
                            </span>{' '}
                            <span className="text-[var(--text-secondary)]">{ans.value}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {errorMsg && (
        <p className="text-xs font-medium text-red-600 dark:text-red-400">{errorMsg}</p>
      )}

      {/* Explicit Confirmation Dialog before creating/mutating Google Form */}
      {confirmCreateOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-create-form-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-md"
        >
          <div className="glass-surface-strong liquid-rim max-w-md w-full rounded-[2rem] p-6 space-y-4">
            <h4
              id="confirm-create-form-title"
              className="font-display text-xl font-bold text-[var(--text-primary)]"
            >
              Create a new Google Form?
            </h4>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              This will create a new form titled{' '}
              <strong className="text-[var(--text-primary)]">
                “Tambe Agency — Client Project Enquiry”
              </strong>{' '}
              inside your connected Google account with 6 client intake questions.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmCreateOpen(false)}
                className="px-4 py-2 rounded-full border border-black/15 dark:border-white/15 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmedCreateForm}
                className="btn-blue px-5 py-2 rounded-full text-sm font-semibold cursor-pointer"
              >
                Create Google Form
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
