export default function HeroSplit({title, subtitle}){
    return <header
	className="relative overflow-hidden bg-white py-16 md:py-24 lg:py-32 transition-colors duration-300"
>
	<div className="mx-auto max-w-7xl px-6 lg:px-8">
		<div
			className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-8"
		>
			<div className="max-w-2xl text-center lg:text-left">

				<h1
					className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl leading-tight transition-colors duration-300"
				>
					{title}
				</h1>
                <h1>
                    
                </h1>

				<p
					className="mt-6 text-lg leading-relaxed text-gray-600 md:text-xl transition-colors duration-300"
				>
					{subtitle}
				</p>

				<div
					className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
				>

					<a
						href="#services"
						className="w-full sm:w-auto inline-flex justify-center rounded-lg bg-blue-600 px-8 py-3.5 text-base font-bold text-white shadow-md transition-all hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5"
					>
						Call to Action
					</a>
					<a
						href='/'
						target="_blank"
						rel="noopener noreferrer"
						className="w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-lg border-2 border-gray-200 px-8 py-3.5 text-base font-bold text-gray-900 shadow-sm transition-all hover:border-gray-400 hover:bg-gray-50 hover:-translate-y-0.5"
					>
						Asesoría Rápida
					</a>
				</div>
			</div>

			<div
				className="relative w-full h-[350px] sm:h-[450px] lg:h-full min-h-[350px] group"
			>
				<img
					src="/public/person.png"
					alt="Imagen representativa de el negocio"
					className="absolute inset-0 h-full w-full object-cover rounded-2xl shadow-xl border border-gray-200 transition-transform duration-700 group-hover:scale-[1.02]"
					loading="eager"
				/>
				<div
					className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10"
				>
				</div>
			</div>
		</div>
	</div>
</header>
}
