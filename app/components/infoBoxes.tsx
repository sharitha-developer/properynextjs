import InfoBox from "./infoBox";
export default function infoBoxes() {
    return (
        //    <!-- Renters and Owners -->
        <section>
            <div className="container-xl lg:container m-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg">
                    <InfoBox
                        heading="For Renters"
                        textColor=""
                        buttonInfo={{
                            text: 'Browse Properties',
                            Link: '/properties',
                            backgroundColor: 'bg-black'
                        }}
                        backgroundColor="">
                        Find your dream rental property. Bookmark properties and contact
                        owners.
                    </InfoBox>
                    <InfoBox
                        heading="For Property Owners"
                        textColor=""
                        buttonInfo={{
                            text: 'Add Property',
                            Link: '/properties',
                            backgroundColor: 'bg-blue-500'
                        }}
                        backgroundColor="bg-blue-100">
                        List your properties and reach potential tenants. Rent as an
                        airbnb or long term.
                    </InfoBox>
                </div>
            </div>
        </section>
    );
}