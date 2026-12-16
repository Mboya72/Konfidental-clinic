export default function Logo({
  className,
  showClinic = true,
}: {
  className?: string;
  showClinic?: boolean;
}) {
  return (
    <span
      className={`inline-flex flex-col items-center leading-none ${className ?? ""}`}
      aria-label="Konfidental Clinic"
    >
      <span
        className="font-trajan text-[1.1rem] font-normal uppercase tracking-[0.04em] sm:text-[1.25rem]"
        style={{ color: "var(--logo-ink, #075874)" }}
      >
        Konfidental
      </span>

      {showClinic && (
        <>
          <span
            aria-hidden="true"
            className="my-[3px] block h-[1.5px] w-[90%]"
            style={{ backgroundColor: "var(--logo-underline, #99cccc)" }}
          />
          <span
            className="font-trajan text-[0.65rem] font-normal uppercase tracking-[0.35em] sm:text-[0.72rem]"
            style={{ color: "var(--logo-ink, #075874)" }}
          >
            Clinic
          </span>
        </>
      )}
    </span>
  );
}