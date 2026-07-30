export default function HeroCentered({title, subtitle}){
    return <header
	className="relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden transition-colors duration-300"
>
	<div className="absolute inset-0 z-0">
		<img
			src="/public/person.png"
			alt="Imagen representativa de el negocio"
			className="h-full w-full object-cover"
			loading="eager"
		/>
		<div
			className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-colors duration-300"
		>
		</div>
	</div>

	<div className="relative z-10 mx-auto max-w-4xl px-6 py-20 text-center lg:px-8">
		<h1
			className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl leading-tight"
		>
			{title}
		</h1>

		<p
			className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl"
		>
			{subtitle}
		</p>

		<div
			className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
		>
			<a
				href="#services"
				className="inline-flex w-full sm:w-auto justify-center rounded-lg bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl hover:-translate-y-1"
			>
				Call to Action
			</a>
		</div>
	</div>
</header>
}
