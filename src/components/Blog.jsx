import Image from "next/image";


export default function BlogCard({ image, category, title, description, date }) {
  return (
    <div className="group w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-2 left-2 rounded-full bg-lime-600 px-3 py-1 text-xs font-medium text-white">
          {category}
        </span>
      </div>
      <div className="flex flex-col p-4">
        <h3 className="mb-2 line-clamp-2 text-lg font-bold text-gray-800 transition-colors group-hover:text-amber-900">
          {title}
        </h3>
        <p className="mb-4 line-clamp-2 text-sm leading-6 text-gray-500">
          {description}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-3">
          <span className="text-xs text-gray-500"> {date}</span>
        </div>
      </div>
    </div>
  );
};

