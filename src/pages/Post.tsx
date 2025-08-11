import { useParams } from 'react-router-dom';
import { posts } from '../Lib/posts';

const Post = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((p) => p.slug === slug);

  return (
    <div>
      <h1>{post?.title || 'Post not found'}</h1>
      <p>{post?.content || 'The content for this post does not exist.'}</p>
    </div>
  );
};

export default Post;