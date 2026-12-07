import BlogCard from "../../components/Blog";
import blogs from "../data/blogs"; ;
export default function BlogsPage() {
  return (
    <div>
      <main className=" px-12 sm:px-4 sm:mt-4 mb-18 ">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-4">
          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              image={blog.image}
              category={blog.category}
              title={blog.title}
              description={blog.description}
              date={blog.date}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
