import React from 'react';
import ReactDOM from 'react-dom';
import PostsList from '../components/PostsList';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('posts-app');
  
  if (container) {
    ReactDOM.render(
      <PostsList />,
      container
    );
  }
});