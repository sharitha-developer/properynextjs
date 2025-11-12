import properties from '@/properties.json';
import { Property } from '@/utilTypes/Property';
import PropertyCard from '../components/PropertyCard';
const propertiesPage = () => {
    return (
        // < !--All Listings-- >
        <section className="px-4 py-6">

            <div className="container-xl lg:container m-auto px-4 py-6">
                <div className="grid grid-cols-3 gap-6">

                    {
                        (properties as Property[]).map((property) => {
                            return (
                                <PropertyCard propertyBody={property} key={property._id} />
                            )

                        })

                    }

                </div>
            </div>
        </section>
    )
}

export default propertiesPage;