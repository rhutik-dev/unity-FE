import { cn } from "@/lib/utils";

/** φ⁻² × min(container width, height) — editorial image panel placeholder sizing. */
const EDITORIAL_SIZE_CLASS = "size-[calc(100cqmin/2.618)]";

/** Homepage editorial block placeholder (Unity mark, golden-ratio sized). */
export function UnitySignEditorialPlaceholder() {
	return (
		<div className="flex h-full w-full items-center justify-center @container">
			<UnitySign className={EDITORIAL_SIZE_CLASS} />
		</div>
	);
}

/** Unity mark for decorative placeholders. Same artwork as /public/unity-logo.svg. */
export function UnitySign({ className }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 23 23"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={cn("text-foreground", className)}
			aria-hidden
		>
			<rect width="23" height="23" rx="6.5" fill="currentColor" />
			<path
				d="M7 6v6a4.5 4.5 0 0 0 9 0V6"
				stroke="oklch(var(--background))"
				strokeWidth="2.8"
				strokeLinecap="round"
			/>
			<circle cx="11.5" cy="6.6" r="1.7" fill="oklch(var(--background))" />
		</svg>
	);
}
