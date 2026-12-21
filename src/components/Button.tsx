import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: "primary" | "secondary";
	size?: "md" | "sm";
};

const BASE =
	"rounded-[14px] border font-semibold transition-transform duration-100 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claro";

const VARIANTS = {
	primary: "border-claro/50 bg-principal text-white",
	secondary: "border-borda bg-transparent text-texto",
};

const SIZES = {
	md: "h-[54px] px-5 text-base",
	sm: "h-11 px-4 text-sm",
};

export function Button({
	variant = "primary",
	size = "md",
	type = "button",
	className = "",
	...rest
}: Props) {
	return (
		<button
			type={type}
			className={`${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
			{...rest}
		/>
	);
}
