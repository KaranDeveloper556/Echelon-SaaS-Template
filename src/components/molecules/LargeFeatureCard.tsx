type FeatureSectionProps = {
    title: string;
    description: string;
    features: string[];
    image: string;
    reverse?: boolean;
};

const LargeFeatureCard = ({
    title,
    description,
    features,
    image,
    reverse = false,
}:FeatureSectionProps) => {
  return (
   <div
            className={`flex flex-col lg:flex-row ${
                reverse ? "lg:flex-row-reverse" : ""
            } items-center gap-10`}
        >
            {/* Text */}
            <div className="flex-1 max-w-2xl">
                <h2 className="text-2xl font-semibold">{title}</h2>
                <p className="mt-3 text-gray-600">{description}</p>

                <ul className="mt-6 flex flex-col gap-3">
                    {features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-gray-700">
                            <span>✔️</span>
                            <span>{feat}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Image */}
            <div className="flex-1 w-full max-w-[30rem]">
                        <div className="overflow-hidden rounded-md">
                            <img
                                src={image}
                                alt={title}
                                className="w-full object-contain"
                            />
                        </div>
            </div>
        </div>
  )
}

export default LargeFeatureCard