
import React, { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Link as LinkIcon,
  CalendarDays,
  MoreHorizontal,
  Grid3X3,
  Image,
  Heart,
  MessageCircle,
  Edit,
  Camera
} from "lucide-react";

import "./Profile.css";

// Initial profile posts
const initialPosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
    likes: "1.2K",
    comments: "84"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800",
    likes: "856",
    comments: "42"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
    likes: "2.1K",
    comments: "120"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800",
    likes: "967",
    comments: "63"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800",
    likes: "745",
    comments: "31"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800",
    likes: "1.5K",
    comments: "97"
  }
];

// Images used for demo posts
const postImages = initialPosts.map((post) => post.image);

// Maximum number of additional demo batches
const MAX_EXTRA_BATCHES = 4;

// Generate the next batch of posts
const createMorePosts = (batchNumber) => {
  return Array.from({ length: 6 }, (_, index) => {
    const postNumber = batchNumber * 6 + index + 1;

    return {
      id: postNumber,
      image: postImages[(postNumber - 1) % postImages.length],
      likes: `${Math.floor(Math.random() * 900) + 100}`,
      comments: `${Math.floor(Math.random() * 100) + 10}`
    };
  });
};

function Profile() {
  const [activeTab, setActiveTab] = useState("Posts");
  const [isFollowing, setIsFollowing] = useState(false);
  const [posts, setPosts] = useState(initialPosts);
  const [isLoading, setIsLoading] = useState(false);

  // Reference to the bottom loading element
  const observerRef = useRef(null);

  // Prevent multiple requests at the same time
  const loadingRef = useRef(false);

  // Keep track of loaded batches
  const batchRef = useRef(0);

  // =====================================
  // INTERSECTION OBSERVER
  // =====================================

  useEffect(() => {
    const currentElement = observerRef.current;

    if (!currentElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (
          entry.isIntersecting &&
          !loadingRef.current &&
          batchRef.current < MAX_EXTRA_BATCHES
        ) {
          loadingRef.current = true;
          setIsLoading(true);
        }
      },
      {
        root: null,
        rootMargin: "300px",
        threshold: 0
      }
    );

    observer.observe(currentElement);

    return () => {
      observer.disconnect();
    };
  }, []);

  // =====================================
  // SIMULATE LOADING MORE POSTS
  // =====================================

  useEffect(() => {
    if (!isLoading) return;

    const timer = setTimeout(() => {
      const nextBatch = batchRef.current + 1;

      const newPosts = createMorePosts(nextBatch);

      setPosts((previousPosts) => [
        ...previousPosts,
        ...newPosts
      ]);

      batchRef.current = nextBatch;

      loadingRef.current = false;
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isLoading]);

  const hasMorePosts = batchRef.current < MAX_EXTRA_BATCHES;

  return (
    <div className="profile-page">

      {/* Profile Cover */}
      <div className="profile-cover">
        <img
          src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600"
          alt="Profile cover"
        />

        <button className="cover-edit-btn">
          <Camera size={17} />
          <span>Edit cover</span>
        </button>
      </div>

      {/* Profile Main Section */}
      <div className="profile-main">

        {/* Profile Header */}
        <div className="profile-header">

          <div className="profile-avatar-wrapper">
            <img
              className="profile-avatar"
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400"
              alt="Profile"
            />

            <button
              className="avatar-edit-btn"
              aria-label="Edit profile photo"
            >
              <Camera size={15} />
            </button>
          </div>

          <div className="profile-heading">

            <div className="profile-name-section">
              <div>
                <h1>DG viewers</h1>
                <p className="profile-username">@dg_viewers</p>
              </div>

              <button
                className="profile-more-btn"
                aria-label="More options"
              >
                <MoreHorizontal size={22} />
              </button>
            </div>

            <p className="profile-bio">
              Exploring the world, capturing moments and sharing experiences.
              Welcome to my VYBE!
            </p>

            <div className="profile-details">
              <span>
                <MapPin size={15} />
                India
              </span>

              <a
                href="https://example.com"
                target="_blank"
                rel="noreferrer"
              >
                <LinkIcon size={15} />
                mywebsite.com
              </a>

              <span>
                <CalendarDays size={15} />
                Joined December 2026
              </span>
            </div>

            <div className="profile-actions">
              <button
                className={`follow-btn ${isFollowing ? "following" : ""}`}
                onClick={() => setIsFollowing(!isFollowing)}
              >
                {isFollowing ? "Following" : "Follow"}
              </button>

              <button className="edit-profile-btn">
                <Edit size={16} />
                Edit Profile
              </button>
            </div>

          </div>
        </div>

        {/* Profile Statistics */}
        <div className="profile-stats">
          <div className="stat-item">
            <strong>245</strong>
            <span>Posts</span>
          </div>

          <div className="stat-item">
            <strong>12.5K</strong>
            <span>Followers</span>
          </div>

          <div className="stat-item">
            <strong>890</strong>
            <span>Following</span>
          </div>
        </div>

        {/* Profile Content */}
        <div className="profile-content">

          {/* Posts and Tabs */}
          <section className="profile-feed">

            <div className="profile-tabs">
              <button
                className={activeTab === "Posts" ? "active" : ""}
                onClick={() => setActiveTab("Posts")}
              >
                <Grid3X3 size={18} />
                Posts
              </button>

              <button
                className={activeTab === "Media" ? "active" : ""}
                onClick={() => setActiveTab("Media")}
              >
                <Image size={18} />
                Media
              </button>
            </div>

            {(activeTab === "Posts" || activeTab === "Media") && (
              <>
                <div className="profile-post-grid">
                  {posts.map((post) => (
                    <div className="profile-post" key={post.id}>
                      <img
                        src={post.image}
                        alt={`Post ${post.id}`}
                        loading="lazy"
                      />

                      <div className="post-overlay">
                        <span>
                          <Heart size={18} fill="currentColor" />
                          {post.likes}
                        </span>

                        <span>
                          <MessageCircle size={18} fill="currentColor" />
                          {post.comments}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Intersection Observer Target */}
                <div
                  ref={observerRef}
                  className="profile-load-more"
                >
                  {isLoading && (
                    <div className="profile-loading">
                      <span className="profile-spinner"></span>
                      Loading more posts...
                    </div>
                  )}

                  {!hasMorePosts && !isLoading && (
                    <p className="profile-end-message">
                      You've reached the end of the posts.
                    </p>
                  )}
                </div>
              </>
            )}

          </section>

          {/* About Sidebar */}
          <aside className="profile-about">

            <div className="about-card">
              <h3>About</h3>

              <p>
                A creative mind who loves photography, travelling,
                technology and connecting with people.
              </p>

              <div className="about-info">
                <span>
                  <MapPin size={17} />
                  India
                </span>

                <span>
                  <CalendarDays size={17} />
                  Joined December 2026
                </span>

                <span>
                  <LinkIcon size={17} />
                  mywebsite.com
                </span>
              </div>
            </div>

            <div className="about-card">
              <h3>Profile Highlights</h3>

              <div className="highlight-list">
                <div className="highlight-item">
                  <div className="highlight-icon">📸</div>
                  <span>Photography</span>
                </div>

                <div className="highlight-item">
                  <div className="highlight-icon">🌍</div>
                  <span>Travel</span>
                </div>

                <div className="highlight-item">
                  <div className="highlight-icon">💻</div>
                  <span>Technology</span>
                </div>
              </div>
            </div>

          </aside>
        </div>

      </div>
    </div>
  );
}

export default Profile;
