import BlogCard from './BlogCard'

const BlogGrid = () => {
  const blogPosts = [
    {
      id: 1,
      image: 'https://th.bing.com/th/id/OIP.AyyYvybzQipUZ_SQiK7MogHaE4?w=251&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1',
      title: 'The Complete Guide to Delicate Fabric Care',
      excerpt: 'Learn the best practices for washing and caring for delicate fabrics like silk, wool, and lace to extend their lifespan.',
      date: 'Nov 20, 2024',
      author: 'Sarah Johnson',
      category: 'Care Tips'
    },
    {
      id: 2,
      image: 'https://th.bing.com/th/id/OIP.jmkhtCV_i7mfxMvbCWqqWgHaE7?w=277&h=185&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1',
      title: 'Eco-Friendly Laundry: Sustainable Practices',
      excerpt: 'Discover how to reduce your environmental impact while keeping your clothes clean with our eco-friendly laundry tips.',
      date: 'Nov 15, 2024',
      author: 'Mike Chen',
      category: 'Sustainability'
    },
    {
      id: 3,
      image: 'https://th.bing.com/th/id/OIP.cNb4EmsxdxVGwQy8uuJjMgHaFj?w=246&h=185&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1',
      title: 'Removing Tough Stains: A Complete Guide',
      excerpt: 'Master the art of stain removal with our comprehensive guide covering different types of stains and their solutions.',
      date: 'Nov 10, 2024',
      author: 'Emma Williams',
      category: 'Stain Removal'
    },
    {
      id: 4,
      image: 'https://th.bing.com/th/id/OIP.BdwCuCBCRHjZ-JhDx4b7dgHaEK?w=329&h=185&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1',
      title: 'Laundry Hacks That Save Time and Money',
      excerpt: 'Quick and easy laundry hacks that will revolutionize your routine and help you save both time and money.',
      date: 'Nov 5, 2024',
      author: 'David Kumar',
      category: 'Hacks'
    },
    {
      id: 5,
      image: 'https://th.bing.com/th/id/OIP.h4J3px1poFCDDfyL3ILcZgHaE8?w=249&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1',
      title: 'The Science Behind Fabric Softeners',
      excerpt: 'Understand what fabric softeners do and whether they are right for your clothes and washing machine.',
      date: 'Oct 30, 2024',
      author: 'Lisa Anderson',
      category: 'Education'
    },
    {
      id: 6,
      image: 'https://th.bing.com/th/id/OIP.xxgbTDz1XoXHKtvv-4MqfAHaE7?w=278&h=185&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1',
      title: 'Winter Clothing Care: Wool and Heavy Fabrics',
      excerpt: 'Special care tips for maintaining and storing your winter wardrobe to keep it looking fresh year after year.',
      date: 'Oct 25, 2024',
      author: 'Robert Smith',
      category: 'Seasonal'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogPosts.map((post) => (
        <BlogCard
          key={post.id}
          image={post.image}
          title={post.title}
          excerpt={post.excerpt}
          date={post.date}
          author={post.author}
          category={post.category}
        />
      ))}
    </div>
  )
}

export default BlogGrid
