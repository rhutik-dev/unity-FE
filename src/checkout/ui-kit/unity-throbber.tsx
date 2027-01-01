import { cn } from "@/lib/utils";

const PATH = "M12 9v12a8 8 0 0 0 16 0V9";

/** Loading indicator: a beam travelling along the Unity "U". */
export function UnityThrobber({ size = 40, className }: { size?: number; className?: string }) {
	return (
		<div className={cn("inline-flex items-center justify-center text-foreground", className)}>
			<svg
				width={size}
				height={size}
				viewBox="0 0 40 40"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				aria-label="Loading"
				role="progressbar"
			>
				<style>{`@keyframes unity-beam-move { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }`}</style>
				<path d={PATH} stroke="currentColor" strokeWidth={3} strokeLinecap="round" opacity={0.15} />
				<path
					d={PATH}
					pathLength={100}
					stroke="currentColor"
					strokeWidth={3}
					strokeLinecap="round"
					style={{ strokeDasharray: "25 75", animation: "unity-beam-move 1.1s linear infinite" }}
				/>
			</svg>
		</div>
	);
}
