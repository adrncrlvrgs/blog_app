Rails.application.routes.draw do
  root "posts#index"  # Set the root path to the PostsController index action
  resources :posts
end
