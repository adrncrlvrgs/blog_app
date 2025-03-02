import React, { useState, useEffect } from 'react';

interface Post {
  id: number;
  title: string;
  content: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

const PostsList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch('/posts.json')
      .then(response => response.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching posts:', error);
        setLoading(false);
      });
  }, []);

  const deletePost = (id: number) => {
    if (confirm('Are you sure you want to delete this post?')) {
      fetch(`/posts/${id}`, {
        method: 'DELETE',
        headers: {
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
          'Content-Type': 'application/json'
        }
      })
      .then(response => {
        if (response.ok) {
          setPosts(posts.filter(post => post.id !== id));
        }
      })
      .catch(error => console.error('Error deleting post:', error));
    }
  };

  if (loading) return <div>Loading posts...</div>;

  return (
    <div className="posts-container">
      <h1>Blog Posts</h1>
      <a href="/posts/new" className="btn btn-primary">New Post</a>
      
      <div className="posts-list">
        {posts.length === 0 ? (
          <p>No posts found</p>
        ) : (
          posts.map(post => (
            <div key={post.id} className="post-card">
              <h2>{post.title}</h2>
              <p>{post.content.substring(0, 100)}...</p>
              <p>Status: {post.published ? 'Published' : 'Draft'}</p>
              <div className="post-actions">
                <a href={`/posts/${post.id}`}>View</a>
                <a href={`/posts/${post.id}/edit`}>Edit</a>
                <button onClick={() => deletePost(post.id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PostsList;