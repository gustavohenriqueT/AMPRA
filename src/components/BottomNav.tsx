export type Tab = "home" | "workouts" | "progress" | "profile";

const HOUSE =
	"M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z";
const BARBELL =
	"M248,120h-8V88a16,16,0,0,0-16-16H208V64a16,16,0,0,0-16-16H168a16,16,0,0,0-16,16v56H104V64A16,16,0,0,0,88,48H64A16,16,0,0,0,48,64v8H32A16,16,0,0,0,16,88v32H8a8,8,0,0,0,0,16h8v32a16,16,0,0,0,16,16H48v8a16,16,0,0,0,16,16H88a16,16,0,0,0,16-16V136h48v56a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16v-8h16a16,16,0,0,0,16-16V136h8a8,8,0,0,0,0-16ZM32,168V88H48v80Zm56,24H64V64H88V192Zm104,0H168V64h24V175.82c0,.06,0,.12,0,.18s0,.12,0,.18V192Zm32-24H208V88h16Z";
const CHART =
	"M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z";
const USER =
	"M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z";

const TABS: { id: Tab; label: string; icon: string }[] = [
	{ id: "home", label: "Início", icon: HOUSE },
	{ id: "workouts", label: "Treinos", icon: BARBELL },
	{ id: "progress", label: "Progresso", icon: CHART },
	{ id: "profile", label: "Perfil", icon: USER },
];

type Props = {
	current: Tab;
	onChange: (tab: Tab) => void;
};

export function BottomNav({ current, onChange }: Props) {
	return (
		<nav
			aria-label="Navegação principal"
			className="fixed inset-x-0 bottom-0 z-[5] flex border-t border-borda bg-escuro px-3 pb-3 pt-2 standalone:pb-8"
		>
			{TABS.map((tab) => {
				const active = tab.id === current;

				return (
					<button
						key={tab.id}
						type="button"
						aria-current={active ? "page" : undefined}
						onClick={() => onChange(tab.id)}
						className={`flex flex-1 flex-col items-center ${
							active ? "text-texto" : "text-claro opacity-75"
						}`}
					>
						<span
							className={`mb-1.5 h-[3px] w-6 rounded-sm ${
								active ? "bg-claro" : ""
							}`}
						/>
						<svg
							width="26"
							height="26"
							viewBox="0 0 256 256"
							fill="currentColor"
							aria-hidden="true"
						>
							<path d={tab.icon} />
						</svg>
						<span
							className={`mt-1 text-xs ${active ? "font-semibold" : "font-medium"}`}
						>
							{tab.label}
						</span>
					</button>
				);
			})}
		</nav>
	);
}
