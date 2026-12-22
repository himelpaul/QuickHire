const TINTS = [
  "bg-[#ecebfc] text-[#322cb0]",
  "bg-[#fff0cf] text-[#7a4a00]",
  "bg-[#dcf3e8] text-[#115c3f]",
  "bg-[#fde6df] text-[#9a2f17]",
  "bg-[#dff0fb] text-[#0d5480]",
];

/** Two initials on a colour that always stays the same for one company. */
export default function CompanyMark({
  company,
  large = false,
}: {
  company: string;
  large?: boolean;
}) {
  const initials = company
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  const sum = [...company].reduce((total, char) => total + char.charCodeAt(0), 0);

  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-lg font-display font-bold ${
        large ? "size-16 text-2xl" : "size-12 text-lg"
      } ${TINTS[sum % TINTS.length]}`}
    >
      {initials}
    </span>
  );
}
