import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowRight,
  BookOpen,
  TrendingUp,
  Lightbulb
} from "lucide-react";
import analyticsImage from "@/assets/analytics-dashboard.jpg";

const BlogSection = () => {
  const featuredPost = {
    title: "Power BI vs Tableau: Which is Right for Your Business in 2024?",
    excerpt: "A comprehensive comparison of the two leading business intelligence platforms, tailored for African businesses and budget considerations.",
    author: "Data Edge Team",
    date: "March 10, 2024",
    readTime: "8 min read",
    category: "Business Intelligence",
    image: analyticsImage,
    featured: true
  };

  const blogPosts = [
    {
      title: "5 Essential SQL Skills Every Data Analyst Should Master",
      excerpt: "From basic queries to advanced joins, discover the SQL fundamentals that will boost your data analysis capabilities.",
      author: "James Mwanza",
      date: "March 8, 2024",
      readTime: "6 min read",
      category: "Programming",
      tags: ["SQL", "Data Analysis", "Tutorial"]
    },
    {
      title: "Digital Transformation in Zambian SMEs: A Complete Guide",
      excerpt: "How small and medium enterprises in Zambia can leverage technology to improve efficiency and compete globally.",
      author: "Sarah Phiri",
      date: "March 5, 2024",
      readTime: "10 min read",
      category: "Digital Transformation",
      tags: ["SME", "Technology", "Strategy"]
    },
    {
      title: "Excel Power Query: Automating Your Data Cleaning Process",
      excerpt: "Step-by-step guide to using Power Query for cleaning and transforming data, saving hours of manual work.",
      author: "Data Edge Team",
      date: "March 3, 2024",
      readTime: "7 min read",
      category: "Excel Training",
      tags: ["Excel", "Power Query", "Automation"]
    },
    {
      title: "Building Your First Dashboard: A Beginner's Guide to Data Visualization",
      excerpt: "Learn the principles of effective data visualization and create your first interactive dashboard from scratch.",
      author: "Grace Banda",
      date: "February 28, 2024",
      readTime: "9 min read",
      category: "Data Visualization",
      tags: ["Dashboard", "Visualization", "Beginner"]
    },
    {
      title: "API Integration Best Practices for African Businesses",
      excerpt: "Practical tips for integrating APIs in your business systems, with real-world examples from Zambian companies.",
      author: "Tech Team",
      date: "February 25, 2024",
      readTime: "5 min read",
      category: "Software Development",
      tags: ["API", "Integration", "Best Practices"]
    }
  ];

  const categories = [
    { name: "Business Intelligence", count: 12, color: "bg-primary/10 text-primary" },
    { name: "Data Analysis", count: 8, color: "bg-accent-green/10 text-accent-green" },
    { name: "Excel Training", count: 15, color: "bg-accent-orange/10 text-accent-orange" },
    { name: "Software Development", count: 6, color: "bg-purple-100 text-purple-600" },
    { name: "Digital Transformation", count: 4, color: "bg-blue-100 text-blue-600" }
  ];

  return (
    <section id="blog" className="py-20 bg-gradient-to-br from-background to-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <BookOpen size={16} />
            <span>Insights & Resources</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Latest <span className="text-gradient">Blog Posts</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay updated with the latest trends in data science, software development, and digital transformation. 
            Expert insights and practical tutorials from our team.
          </p>
        </div>

        {/* Featured Post */}
        <div className="mb-16">
          <Card className="overflow-hidden bg-background/80 backdrop-blur-sm shadow-custom-lg animate-fade-up">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-64 lg:h-auto">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"></div>
                <Badge className="absolute top-4 left-4 bg-accent-orange text-white">
                  Featured
                </Badge>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="mb-4">
                  <Badge variant="secondary" className="mb-3">
                    {featuredPost.category}
                  </Badge>
                  <h3 className="text-2xl lg:text-3xl font-bold mb-4 leading-tight">
                    {featuredPost.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <User size={14} />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  <Button variant="hero" className="group">
                    Read More
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Blog Grid */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Posts */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 gap-6">
              {blogPosts.map((post, index) => (
                <Card 
                  key={post.title} 
                  className={`card-hover bg-background/60 backdrop-blur-sm border-0 shadow-custom animate-fade-up group cursor-pointer`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="secondary" className="text-xs">
                        {post.category}
                      </Badge>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Clock size={12} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs px-2 py-0.5">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <User size={12} />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar size={12} />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="h-8 px-3 group">
                        Read
                        <ArrowRight size={12} className="ml-1 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Posts
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Categories */}
            <Card className="bg-background/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lightbulb size={20} />
                  <span>Categories</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <div key={category.name} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{category.name}</span>
                      <Badge variant="secondary" className={`text-xs ${category.color}`}>
                        {category.count}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Popular Posts */}
            <Card className="bg-background/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp size={20} />
                  <span>Popular This Month</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {blogPosts.slice(0, 3).map((post, index) => (
                    <div key={post.title} className="group cursor-pointer">
                      <h4 className="text-sm font-medium leading-tight group-hover:text-primary transition-colors mb-2">
                        {post.title}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Calendar size={10} />
                        <span>{post.date}</span>
                        <span>•</span>
                        <Clock size={10} />
                        <span>{post.readTime}</span>
                      </div>
                      {index < 2 && <div className="border-b border-border mt-4"></div>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="bg-gradient-to-br from-primary/5 to-accent-green/5">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-r from-primary to-accent-green flex items-center justify-center mb-4">
                  <BookOpen size={24} className="text-white" />
                </div>
                <h3 className="font-bold mb-2">Stay Updated</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get our latest insights and tutorials delivered to your inbox weekly.
                </p>
                <Button variant="hero" size="sm" className="w-full">
                  Subscribe to Newsletter
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;