function PhpImage() {
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div className="flex flex-col gap-2 lg:w-[40%]">
            <img
                src={`${cdnUrl}/images/php-why.png`}
                loading="lazy"
                alt=""
                class="dotted-line"
            />
        </div>
    );
}

export default PhpImage;
