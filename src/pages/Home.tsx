import { Link } from 'react-router-dom';
import { posts } from '../Lib/posts';

const Home = () => (
  <div>
    <h1>Blog App</h1>
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          <Link to={`/post/${post.slug}`}>{post.title}</Link>
        </li>
      ))}
    </ul>
  </div>
);

export default Home;