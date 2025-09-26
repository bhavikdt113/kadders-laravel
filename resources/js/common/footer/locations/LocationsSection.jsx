import { useArrayTranslation } from '../../../useArrayTranslation';
import LocationCard from './LocationCard';

const LocationsSection = () => {
    const locations = useArrayTranslation("locations");

    return (
        <div className="w-full self-stretch bg-gray-800 inline-flex flex-col justify-start items-start overflow-hidden">
            <div className='bg-slate-900 w-full'>
                <img src="/assets/images/location-map-bg.png" alt="Locations Background" className="self-stretch w-full" />
            </div>

            <div className='w-full relative top-[-25rem] left-[23rem]'>
                <div className="w-20 h-28 left-0 top-0 absolute">
                    <div data-svg-wrapper className="left-0 top-0 absolute">
                        <svg width="87" height="111" viewBox="0 0 87 111" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M43.0195 0C66.7783 0.000150498 86.0381 19.2607 86.0381 43.0195C86.038 58.0651 78.3141 71.3055 66.6152 78.9936C57.8432 84.7583 49.0653 91.8853 46.4951 102.062C45.1087 107.551 44.4154 110.297 43.0195 110.297C41.6235 110.297 40.9305 107.552 39.5439 102.062C36.9732 91.8852 28.1949 84.7582 19.4227 78.9933C7.72397 71.3052 9.53162e-05 58.0649 0 43.0195C0 19.2607 19.2607 0 43.0195 0Z" fill="white" />
                        </svg>
                    </div>

                    <div className="size-19 p-3 left-[5.38px] top-[5.38px] absolute bg-slate-900 rounded-full inline-flex flex-col justify-center items-center gap-4">
                        <div data-svg-wrapper>
                            <svg width="52" height="46" viewBox="0 0 52 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.1572 12.8709H0.924683L12.1572 0.994141V12.8709Z" fill="#58BFFF" />
                                <path d="M34.1506 23.1689L13.0828 45.3436V0.994141L34.1506 23.1689Z" fill="#0392EA" />
                                <path d="M32.6808 20.2565L20.1599 7.00975L26.121 0.658558L51.5257 0.522461L32.6808 20.2565Z" fill="#58BFFF" />
                                <path d="M33.0073 25.7822L20.4501 39.0381L26.4111 45.3893L51.8159 45.5163L33.0073 25.7822Z" fill="#58BFFF" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <div className='w-full relative top-[-22rem] left-[72rem]'>
                <div className="w-20 h-28 left-0 top-0 absolute">
                    <div data-svg-wrapper className="left-0 top-0 absolute">
                        <svg width="87" height="111" viewBox="0 0 87 111" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M43.0195 0C66.7783 0.000150498 86.0381 19.2607 86.0381 43.0195C86.038 58.0651 78.3141 71.3055 66.6152 78.9936C57.8432 84.7583 49.0653 91.8853 46.4951 102.062C45.1087 107.551 44.4154 110.297 43.0195 110.297C41.6235 110.297 40.9305 107.552 39.5439 102.062C36.9732 91.8852 28.1949 84.7582 19.4227 78.9933C7.72397 71.3052 9.53162e-05 58.0649 0 43.0195C0 19.2607 19.2607 0 43.0195 0Z" fill="white" />
                        </svg>
                    </div>

                    <div className="size-19 p-3 left-[5.38px] top-[5.38px] absolute bg-slate-900 rounded-full inline-flex flex-col justify-center items-center gap-4">
                        <div data-svg-wrapper>
                            <svg width="52" height="46" viewBox="0 0 52 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.1572 12.8709H0.924683L12.1572 0.994141V12.8709Z" fill="#58BFFF" />
                                <path d="M34.1506 23.1689L13.0828 45.3436V0.994141L34.1506 23.1689Z" fill="#0392EA" />
                                <path d="M32.6808 20.2565L20.1599 7.00975L26.121 0.658558L51.5257 0.522461L32.6808 20.2565Z" fill="#58BFFF" />
                                <path d="M33.0073 25.7822L20.4501 39.0381L26.4111 45.3893L51.8159 45.5163L33.0073 25.7822Z" fill="#58BFFF" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full self-stretch px-44 py-10 bg-slate-900 inline-flex justify-between items-center overflow-hidden">
                {locations.map((location, index) => (
                    <LocationCard
                        key={location.country}
                        country={location.country}
                        flagSrc={location.flagSrc}
                        address={location.address}
                        phone={location.phone}
                        salesEmail={location.salesEmail}
                        isLast={index === locations.length - 1}
                    />
                ))}
            </div>
        </div>
    );
};

export default LocationsSection;
