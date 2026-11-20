import { useState, useEffect } from 'react';
import PageLayout from '@/components/PageLayout';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import BlogCard from '@/components/BlogCard';
import { getAllPosts, type BlogPost } from '@/client/queries';

const Blog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAllPosts()
      .then(setPosts)
      .catch((err) => {
        console.error('Error fetching posts:', err);
        setError('Failed to load blog posts');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageLayout>
      <Section>
        <PageHeader
          title="Blog"
          intro="I write about things I find interesting to understand them better."
        />

        <div className="max-w-3xl">
          {loading ? (
            <p className="body-text">Loading posts...</p>
          ) : error ? (
            <p className="font-body text-base text-destructive">{error}</p>
          ) : posts.length > 0 ? (
            <div className="entry-list">
              {posts.map((post) => (
                <BlogCard
                  key={post._id}
                  slug={post.slug.current}
                  title={post.title}
                  excerpt={post.excerpt}
                  date={new Date(post.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                  })}
                />
              ))}
            </div>
          ) : (
            <p className="body-text">No posts yet. Check back soon!</p>
          )}
        </div>
      </Section>
    </PageLayout>
  );
};

export default Blog;
