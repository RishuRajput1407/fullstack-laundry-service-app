const BlogCard = ({ image, title, excerpt, date, author, category }) => {
  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded">
            {category}
          </span>
          <span className="text-sm text-gray-500">{date}</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
          {title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {excerpt}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <span className="text-sm text-gray-500">By {author}</span>
          <a 
            href="#" 
            className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
          >
            Read More →
          </a>
        </div>
      </div>
    </article>
  )
}

export default BlogCard
