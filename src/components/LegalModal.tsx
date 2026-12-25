import {useEffect} from 'react';
import {X} from 'lucide-react';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalModal({docType, onClose}: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-neutral-200 bg-[#FAF6EE] p-6 text-neutral-900 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="legal-modal-title"
            className="font-display text-3xl font-semibold tracking-tight text-neutral-950"
          >
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-300 text-neutral-700 transition-colors hover:bg-neutral-200/60 hover:text-neutral-950"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm font-medium leading-relaxed text-neutral-700">
          {isPrivacy
            ? "Suthar's Interior respects your privacy. Contact details and project notes shared through inquiry forms are used strictly to coordinate architectural consultations and walkthroughs."
            : "All spatial concepts, custom joinery specifications, and interactive architectural walkthrough visuals presented on this site are the property of Suthar's Interior. Project timelines and turnkey quotes are finalized following site assessment."}
        </p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] transition-colors hover:bg-neutral-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
