import PropertyCard from '../components/PropertyCard';
import Link from 'next/link';
import connectDB from '@/config/database';
import Property from '@/models/Property';


export default async function HomeProperties() {
    await connectDB();
    const recentProperties = await Property.find({}).sort({ "createdAt": - 1 }).limit(3).lean();
    //  const recentProperties = properties.slice(0, 3);
    return (
        <>
            <section className="px-4 py-6">
                <div className="container-xl lg:container m-auto px-4 py-6">
                    <h2 className="text-3xl font-bold text-blue-500 mb-6 text-center">Recent Properties</h2>
                    <div className="grid grid-cols-3 gap-6">
                        {
                            recentProperties.map((property) => {
                                return (
                                    <PropertyCard propertyBody={property} key={property._id} />
                                )
                            })
                        }
                    </div>
                </div>
            </section>
            <section className='m-auto max-w-lg my-10 px-6'>
                <Link
                    href='/property'
                    className='block bg-black text-white text-center py-4 px-6 rounded-xl hover:bg-gray-700'
                >
                    View All Properties
                </Link>
            </section>
        </>
    );
}