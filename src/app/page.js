import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, UserPlus, UserCheck } from 'lucide-react';

const WildLifeSocial = () => {
  const [currentUser, setCurrentUser] = useState('leo_lion');
 
  const initialAnimals = [
    { id: 'leo_lion', name: 'Leo Lion', species: '🦁', bio: 'King of the savanna', followers: 342 },
    { id: 'ella_elephant', name: 'Ella Elephant', species: '🐘', bio: 'Never forgets a friend', followers: 289 },
    { id: 'gary_giraffe', name: 'Gary Giraffe', species: '🦒', bio: 'Head in the clouds', followers: 156 },
    { id: 'penelope_penguin', name: 'Penelope Penguin', species: '🐧', bio: 'Chillin in Antarctica', followers: 203 },
    { id: 'sammy_sloth', name: 'Sammy Sloth', species: '🦥', bio: 'Taking life slow', followers: 412 },
  ];

  const initialPosts = [
    { id: 1, author: 'leo_lion', content: 'Just caught my breakfast! Feeling powerful 💪', likes: 45, comments: 12, time: '2h ago' },
    { id: 2, author: 'ella_elephant', content: 'Pool party at the watering hole today! Who\'s coming?', likes: 67, comments: 23, time: '4h ago' },
    { id: 3, author: 'gary_giraffe', content: 'The view from up here is incredible 🌅', likes: 89, comments: 8, time: '6h ago' },
    { id: 4, author: 'penelope_penguin', content: 'Nailed my dive today! Perfect form 🏊‍♀️', likes: 34, comments: 7, time: '8h ago' },
    { id: 5, author: 'sammy_sloth', content: 'Finally made it to the other tree. Only took 3 days 😴', likes: 156, comments: 45, time: '12h ago' },
  ];

  const [animals, setAnimals] = useState(initialAnimals);
  const [posts, setPosts] = useState(initialPosts);
  const [newPost, setNewPost] = useState('');
  const [following, setFollowing] = useState(['ella_elephant', 'gary_giraffe']);
  const [likedPosts, setLikedPosts] = useState([]);

  const currentAnimal = animals.find(a => a.id === currentUser);

  const handlePost = () => {
    if (newPost.trim()) {
      const post = {
        id: posts.length + 1,
        author: currentUser,
        content: newPost,
        likes: 0,
        comments: 0,
        time: 'Just now'
      };
      setPosts([post, ...posts]);
      setNewPost('');
    }
  };

  const toggleLike = (postId) => {
    if (likedPosts.includes(postId)) {
      setLikedPosts(likedPosts.filter(id => id !== postId));
      setPosts(posts.map(p => p.id === postId ? {...p, likes: p.likes - 1} : p));
    } else {
      setLikedPosts([...likedPosts, postId]);
      setPosts(posts.map(p => p.id === postId ? {...p, likes: p.likes + 1} : p));
    }
  };

  const toggleFollow = (animalId) => {
    if (following.includes(animalId)) {
      setFollowing(following.filter(id => id !== animalId));
    } else {
      setFollowing([...following, animalId]);
    }
  };

  const getAuthor = (authorId) => animals.find(a => a.id === authorId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <div className="bg-green-600 text-white shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">🌿 WildLife Social</h1>
            <div className="flex items-center gap-2 bg-green-700 px-4 py-2 rounded-full">
              <span className="text-2xl">{currentAnimal.species}</span>
              <span className="font-semibold">{currentAnimal.name}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4 mb-4">
              <div className="text-center">
                <div className="text-6xl mb-2">{currentAnimal.species}</div>
                <h2 className="text-xl font-bold text-gray-800">{currentAnimal.name}</h2>
                <p className="text-gray-600 text-sm mb-4">{currentAnimal.bio}</p>
                <div className="flex justify-around text-center">
                  <div>
                    <div className="font-bold text-lg">{currentAnimal.followers}</div>
                    <div className="text-xs text-gray-600">Followers</div>
                  </div>
                  <div>
                    <div className="font-bold text-lg">{following.length}</div>
                    <div className="text-xs text-gray-600">Following</div>
                  </div>
                </div>
              </div>
            </div>
