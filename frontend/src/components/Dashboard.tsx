import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Post {
  id: string;
  media_url: string;
  caption: string;
}

interface Comment {
  id: string;
  text: string;
  like_count: number;
  reply_count: number;
  timestamp: string;
}

const Dashboard: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedPost, setSelectedPost] = useState<string>('');
  const [topComments, setTopComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    // Fetch user's posts when component mounts
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      // This would need to be implemented with Instagram Graph API
      const response = await axios.get('http://localhost:3001/api/posts');
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const analyzeComments = async (postId: string) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:3001/api/analyze-comments?postId=${postId}`);
      setTopComments(response.data);
    } catch (error) {
      console.error('Error analyzing comments:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <h1>Your Instagram Posts</h1>
      
      <div className="posts-grid">
        {posts.map((post) => (
          <div 
            key={post.id} 
            className={`post-card ${selectedPost === post.id ? 'selected' : ''}`}
            onClick={() => {
              setSelectedPost(post.id);
              analyzeComments(post.id);
            }}
          >
            <img src={post.media_url} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="loading">Analyzing comments...</div>
      ) : (
        <div className="comments-section">
          <h2>Top Comments</h2>
          {topComments.map((comment) => (
            <div key={comment.id} className="comment-card">
              <p>{comment.text}</p>
              <div className="comment-stats">
                <span>👍 {comment.like_count}</span>
                <span>💬 {comment.reply_count}</span>
                <span>🕒 {new Date(comment.timestamp).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
