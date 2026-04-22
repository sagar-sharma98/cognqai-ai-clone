import SectionPill from "./ui/SectionPill";

function InfoModal({ isOpen, title, message, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6">
      <button
        type="button"
        aria-label="Close modal overlay"
        className="absolute inset-0 bg-[#0f172a]/55 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative w-full max-w-[520px] overflow-hidden rounded-[24px] border border-[#E4E7FF] bg-white p-7 shadow-[0_24px_80px_rgba(28,36,130,0.24)] md:p-8">
        <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-[#DAD8FF]" />
        <div className="absolute -left-10 bottom-0 h-28 w-28 rounded-full bg-[#EEF0FF]" />

        <div className="relative flex flex-col gap-5">
          <SectionPill className="w-fit">Quick Note</SectionPill>

          <div className="flex flex-col gap-3">
            <h2 className="font-poppins text-[28px] font-bold leading-tight text-[#1C2482]">
              {title}
            </h2>
            <p className="font-inter text-[15px] font-medium leading-7 text-[#5F6475]">
              {message}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="flex items-center justify-center rounded-md bg-gradient-to-r from-[#1C2482] to-[#794CFA] px-6 py-3 font-inter text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
            >
              Keep Exploring Home
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex items-center justify-center rounded-md border border-[#1C2482] px-6 py-3 font-inter text-[14px] font-semibold text-[#1C2482] transition-colors hover:bg-[#F5F6FF]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InfoModal;
