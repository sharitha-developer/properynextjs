import Image from "next/image";
export default function PropertyImages({ images }: { images: string[] }) {
    
  return (
    <section className="bg-blue-50 p-4">
      <div className="container mx-auto">
        {images.length === 1 ? (
          <Image
            src={images[0]}
            alt=""
            width="1800"
            height="400"
            priority={true}
            className="object-cover h-[400px] mx-auto  w-full rounded-xl cursor-pointer"
          />
        ) : (
          <div className="grid grid-cols-2 gap-4">
           
            {
            images.map((image, index) => (
              <div key={index} className={`${ index + 1 % 2 === 1 && images.length - 1 === index  ? 'col-span-1' : 'col-span-2'}`}>
                <Image
                  src={image}
                  alt=""
                  width="1800"
                  height="400"
                  priority={true}
                  className="object-cover h-[400px] w-full rounded-xl cursor-pointer"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
