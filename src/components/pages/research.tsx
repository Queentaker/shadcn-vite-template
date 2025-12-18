import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card.tsx"
import { Badge } from "@/components/ui/badge.tsx"

export function Research() {
	return (
		<div className="gap-2 md:grid md:grid-cols-2 lg:grid-cols-2">
			{DesignSpace}

			{FinValidate}
		</div>
	)
}

const hyperlinkIcon = <svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 122.88 122.88">
	<path d="M60.54,34.07A7.65,7.65,0,0,1,49.72,23.25l13-12.95a35.38,35.38,0,0,1,49.91,0l.07.08a35.37,35.37,0,0,1-.07,49.83l-13,12.95A7.65,7.65,0,0,1,88.81,62.34l13-13a20.08,20.08,0,0,0,0-28.23l-.11-.11a20.08,20.08,0,0,0-28.2.07l-12.95,13Zm14,3.16A7.65,7.65,0,0,1,85.31,48.05L48.05,85.31A7.65,7.65,0,0,1,37.23,74.5L74.5,37.23ZM62.1,89.05A7.65,7.65,0,0,1,72.91,99.87l-12.7,12.71a35.37,35.37,0,0,1-49.76.14l-.28-.27a35.38,35.38,0,0,1,.13-49.78L23,50A7.65,7.65,0,1,1,33.83,60.78L21.12,73.49a20.09,20.09,0,0,0,0,28.25l0,0a20.07,20.07,0,0,0,28.27,0L62.1,89.05Z"/></svg>
const DesignSpace = (
	<Card
		className="shadow
"
	>
		<CardHeader>
			<CardTitle>
				<div className="flex items-center space-x-1">
					<span>LLM Validation VA Design Space</span>
					<a
						href="https://doi.org/10.2312/eurova.20251101"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center text-inherit"
					>
						<span className="ml-2 size-4 accent-primary">{hyperlinkIcon}</span>
					</a>
					<Badge className="bg-amber-400" variant="secondary">
						{" "}
						Best Paper Award{" "}
					</Badge>
				</div>
			</CardTitle>

		</CardHeader>

		<CardContent className="space-x-2">
			<img src={"src/assets/projects/eurova25.png"}  alt={"Design Space"}/>
			<Badge className="bg-blue-400" variant="secondary">
				{" "}
				Paper{" "}
			</Badge>

			<CardDescription>
				<p> LLMs are awesome</p>
			</CardDescription>
		</CardContent>
		<CardFooter>
			<Badge className="bg-amber-400" variant="secondary">
				{" "}
				Best Paper Award{" "}
			</Badge>
			<Badge className="bg-blue-400" variant="secondary">
				{" "}
				Paper{" "}
			</Badge>
		</CardFooter>
	</Card>
)

const FinValidate = (
	<Card>
		<CardHeader>
			<CardTitle>
				<div className="flex items-center space-x-1"> FinValidate
				<a
					href="https://seafile.ifi.uzh.ch/f/b34ebe8af8974e51862a/"
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center text-inherit"
				>
					<span className="ml-2 size-4">{hyperlinkIcon}</span>
				</a>
				</div>
			</CardTitle>
		</CardHeader>
		<CardContent>
			<img src={"src/assets/projects/ba_thesis_overview.png"}  alt={"Screenshot of FinValidate"}/>
		</CardContent>
	</Card>
)
