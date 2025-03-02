import React from 'react';
import ReactDOM from 'react-dom';
import PostShow from '../components/PostShow';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('post-show-app');
  
  if (container) {
    const postId = parseInt(container.getAttribute('data-post-id') || '0', 10);
    
    ReactDOM.render(
      <PostShow postId={postId} />,
      container
    );
  }
});