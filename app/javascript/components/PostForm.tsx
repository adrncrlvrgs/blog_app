import React, { useState, useEffect } from 'react';

interface PostFormProps {
  postId?: number;
  isNew: boolean;
}

interface PostInput {
  title: string;
  content: string;
  published: boolean;
}

const PostForm: React.FC<PostFormProps> = ({ postId, isNew }) => {
  const [post, setPost] = useState<PostInput>({
    title: '',
    content: '',
    published: false
  });
  const [loading, setLoading] = useState<boolean>(!isNew);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (!isNew && postId) {
      fetch(`/posts/${postId}.json`)
        .then(response => response.json())
        .then(data => {
          setPost({
            title: data.title,
            content: data.content,
            published: data.published
          });
          setLoading(false);
        })
        .catch(error => {
          console.error('Error fetching post:', error);
          setLoading(false);
        });
    }
  }, [postId, isNew]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      setPost({ ...post, [name]: target.checked });
    } else {
      setPost({ ...post, [name]: value });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const url = isNew ? '/posts' : `/posts/${postId}`;
    const method = isNew ? 'POST' : 'PATCH';
    
    fetch(url, {
      method,
      headers: {
        'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ post })
    })
    .then(response => {
      if (response.ok) {
        window.location.href = '/posts';
      } else {
        return response.json().then(data => {
          if (data.errors) {
            setErrors(data.errors);
          }
        });
      }
    })
    .catch(error => {
      console.error('Error submitting form:', error);
      setErrors(['An unexpected error occurred']);
    });
  };

  if (loading) return <div>Loading form...</div>;

  return (
    <div className="post-form-container">
      <h1>{isNew ? 'New Post' : 'Edit Post'}</h1>
      
      {errors.length > 0 && (
        <div className="errors">
          <ul>
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={post.title}
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            name="content"
            value={post.content}
            onChange={handleChange}
            required
            className="form-control"
            rows={5}
          />
        </div>
        
        <div className="form-check">
          <input
            type="checkbox"
            id="published"
            name="published"
            checked={post.published}
            onChange={handleChange}
            className="form-check-input"
          />
          <label htmlFor="published" className="form-check-label">Published</label>
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isNew ? 'Create Post' : 'Update Post'}
          </button>
          <a href="/posts" className="btn btn-secondary">Cancel</a>
        </div>
      </form>
    </div>
  );
};

export default PostForm;