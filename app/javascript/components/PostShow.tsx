import React, { useState, useEffect } from 'react';

interface Post {
  id: number;
  title: string;
  content: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

interface PostShowProps {
  postId: number;
}

const PostShow: React.FC<PostShowProps> = ({ postId }) => {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch(`/posts/${postId}.json`)
      .then(response => response.json())
      .then(data => {
        setPost(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching post:', error);
        setLoading(false);
      });
  }, [postId]);

  if (loading) return <div>Loading post...</div>;
  if (!post) return <div>Post not found</div>;

  return (
    <div className="post-detail">
      <h1>{post.title}</h1>
      <div className="post-meta">
        <p>Status: {post.published ? 'Published' : 'Draft'}</p>
        <p>Created: {new Date(post.created_at).toLocaleDateString()}</p>
        <p>Last updated: {new Date(post.updated_at).toLocaleDateString()}</p>
      </div>
      <div className="post-content">
        {post.content.split('\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <div className="post-actions">
        <a href={`/posts/${post.id}/edit`} className="btn btn-primary">Edit</a>
        <a href="/posts" className="btn btn-secondary">Back to Posts</a>
      </div>
    </div>
  );
};

export default PostShow;