import React from 'react';
import ReactDOM from 'react-dom';
import PostForm from '../components/PostForm';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('post-form-app');
  
  if (container) {
    const postId = parseInt(container.getAttribute('data-post-id') || '0', 10);
    const isNew = container.getAttribute('data-is-new') === 'true';
    
    ReactDOM.render(
      <PostForm postId={postId} isNew={isNew} />,
      container
    );
  }
});