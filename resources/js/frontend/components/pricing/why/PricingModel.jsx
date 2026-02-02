function PricingModel() {
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div className="flex flex-col justify-center items-center gap-2 w-full lg:w-[40%]">
            <img
                className="h-150 w-150"
                src={`${cdnUrl}/images/pricing-model.png`}
            />
        </div>
    );
}

export default PricingModel;
