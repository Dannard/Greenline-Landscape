import Link from "next/link";

export function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[color:var(--line)] bg-[color:var(--surface)]/95 p-3 backdrop-blur md:hidden">
      <div className="section-shell px-0">
        <Link href="/booking" className="btn-primary w-full">
          Book Consultation
        </Link>
      </div>
    </div>
  );
}
