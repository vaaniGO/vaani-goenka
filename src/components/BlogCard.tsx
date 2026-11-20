import { Link } from 'react-router-dom';

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt?: string;
  date?: string;
}

/** One row in the blog list. Uses the same ruled-list entry style as Research and Teaching. */
const BlogCard = ({ slug, title, excerpt, date }: BlogCardProps) => {
  return (
    <Link to={`/blog/${slug}`} className="entry group">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="item-title transition-colors group-hover:text-primary">{title}</h3>
        {date && <span className="meta-text whitespace-nowrap">{date}</span>}
      </div>
      {excerpt && <p className="meta-text mt-1 line-clamp-2">{excerpt}</p>}
    </Link>
  );
};

export default BlogCard;
