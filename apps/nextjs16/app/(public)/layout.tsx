import Navbar from "@/components/navbar";

export default function PublicLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<>
			<Navbar />
			<main className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-24">
				{children}
			</main>

		</>
	)
}