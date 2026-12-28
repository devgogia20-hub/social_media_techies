import React, { useEffect, useRef, useState } from "react";
import {
  Heart,
  MessageSquare,
  Share2,
  MoreHorizontal,
  Image,
  Video,
  Smile,
  Users,
  TrendingUp,
  Plus,
  Compass,
  MessageCircle,
  User,
  Bookmark
} from "lucide-react";

import "./Home.css";

const stories = [
  { name: "Your Story", image: "https://i.pravatar.cc/100?img=12", own: true },
  { name: "Sarah", image: "https://i.pravatar.cc/100?img=47" },
  { name: "Alex", image: "https://i.pravatar.cc/100?img=13" },
  { name: "Priya", image: "https://i.pravatar.cc/100?img=44" },
  { name: "Rahul", image: "https://i.pravatar.cc/100?img=60" },
  { name: "David", image: "https://i.pravatar.cc/100?img=11" }
];

const posts = [
  {
    id: 1,
    name: "TechVibes",
    username: "@techvibes",
    avatar: "https://i.pravatar.cc/100?img=12",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1000",
    caption: "Dream bigger. Build better. Keep creating. 💜",
    likes: "12.4K",
    comments: "642",
    time: "2 hours ago"
  },
  {
    id: 2,
    name: "Travel Diaries",
    username: "@traveldiaries",
    avatar: "https://i.pravatar.cc/100?img=47",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
    caption: "Sometimes all you need is a beautiful view. ✨",
    likes: "8.7K",
    comments: "420",
    time: "4 hours ago"
  }
];

const suggestions = [
  {
    name: "Music Vibes",
    username: "@musicvibes",
    image: "https://i.pravatar.cc/100?img=49"
  },
  {
    name: "Gaming Zone",
    username: "@gamingzone",
    image: "https://i.pravatar.cc/100?img=68"
  },
  {
    name: "Nature Hub",
    username: "@naturehub",
    image: "https://i.pravatar.cc/100?img=32"
  }
];

function HomePage({ onCreate }) {
  const [likedPosts, setLikedPosts] = useState([]);
  const [feedPosts, setFeedPosts] = useState(posts);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreLock = useRef(false);

  // Demo-only pagination: replace this with your API request when the backend is ready.
  useEffect(() => {
    const sentinelElements = document.querySelectorAll(".infinite-scroll-trigger");

    if (!sentinelElements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const isSentinelVisible = entries.some((entry) => entry.isIntersecting);

        if (!isSentinelVisible || loadMoreLock.current || isLoadingMore) return;

        loadMoreLock.current = true;
        setIsLoadingMore(true);

        // Simulate a short network request and append another batch of demo posts.
        window.setTimeout(() => {
          setFeedPosts((currentPosts) => {
            const nextId = currentPosts.length + 1;
            const nextBatch = Array.from({ length: 4 }, (_, index) => {
              const template = posts[(nextId + index - 1) % posts.length];

              return {
                ...template,
                id: nextId + index,
                time: "Just now",
                caption: `${template.caption} · More from the VYBE community.`,
              };
            });

            return [...currentPosts, ...nextBatch];
          });

          setIsLoadingMore(false);
          loadMoreLock.current = false;
        }, 700);
      },
      { root: null, rootMargin: "350px 0px", threshold: 0 }
    );

    sentinelElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [feedPosts.length, isLoadingMore]);

  const toggleLike = (id) => {
    setLikedPosts((previous) =>
      previous.includes(id)
        ? previous.filter((postId) => postId !== id)
        : [...previous, id]
    );
  };

  const handleCreate = () => {
    if (onCreate) onCreate();
  };

  return (
    <div className="home-page">

      {/* DESKTOP FEED */}

      <main className="home-feed">

        {/* STORIES */}

        <section className="home-stories">
          {stories.map((story) => (
            <div className="home-story" key={story.name}>
              <div className={story.own ? "story-own" : "story-ring"}>
                <img src={story.image} alt={story.name} />

                {story.own && <span>+</span>}
              </div>

              <small>{story.name}</small>
            </div>
          ))}
        </section>

        {/* POST COMPOSER */}

        <section className="home-composer">

          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Your profile"
          />

          <input placeholder="What's on your mind?" />

          <div className="composer-actions">
            <button type="button">
              <Image size={18} />
              Photo
            </button>

            <button type="button">
              <Video size={18} />
              Video
            </button>

            <button type="button">
              <Smile size={18} />
              Feeling
            </button>

            <button
              type="button"
              className="composer-post"
              onClick={handleCreate}
            >
              Post
            </button>
          </div>

        </section>

        {/* POSTS */}

        {feedPosts.map((post) => (
          <article className="home-post" key={post.id}>

            <div className="post-header">

              <img src={post.avatar} alt={post.name} />

              <div className="post-user">
                <strong>
                  {post.name}
                  <span> ✓</span>
                </strong>

                <small>
                  {post.time} · {post.username}
                </small>
              </div>

              <button type="button" className="post-more" aria-label={`More options for ${post.name} post`}>
                <MoreHorizontal />
              </button>

            </div>

            <p className="post-caption">{post.caption}</p>

            <img
              className="post-image"
              src={post.image}
              alt="Post"
            />

            <div className="post-actions">

              <button
                type="button"
                aria-label={likedPosts.includes(post.id) ? "Unlike post" : "Like post"}
                className={
                  likedPosts.includes(post.id) ? "liked" : ""
                }
                onClick={() => toggleLike(post.id)}
              >
                <Heart
                  size={20}
                  fill={
                    likedPosts.includes(post.id)
                      ? "currentColor"
                      : "none"
                  }
                />

                {likedPosts.includes(post.id)
                  ? "Liked"
                  : post.likes}
              </button>

              <button type="button">
                <MessageSquare size={20} />
                {post.comments}
              </button>

              <button type="button">
                <Share2 size={20} />
                Share
              </button>

              <button type="button" className="save-post" aria-label="Save post">
                <Bookmark size={20} />
              </button>

            </div>

          </article>
        ))}

        <div className="infinite-scroll-trigger" aria-hidden="true" />
        {isLoadingMore && (
          <div className="feed-loading" role="status" aria-live="polite">
            <span className="feed-spinner" />
            <span>Loading more posts...</span>
          </div>
        )}

      </main>

      {/* DESKTOP RIGHT WIDGETS */}

      <aside className="home-widgets">

        {/* PROFILE WIDGET */}

        <section className="widget">

          <h3>Your Profile</h3>

          <div className="widget-profile">
            <img
              src="https://i.pravatar.cc/100?img=12"
              alt="Profile"
            />

            <div>
              <strong>DG viewers</strong>
              <small>@dgviewers</small>
            </div>
          </div>

          <div className="profile-stats">
            <div>
              <strong>245</strong>
              <small>Posts</small>
            </div>

            <div>
              <strong>12.5K</strong>
              <small>Followers</small>
            </div>

            <div>
              <strong>890</strong>
              <small>Following</small>
            </div>
          </div>

          <button className="edit-profile">
            Edit Profile
          </button>

        </section>

        {/* TRENDING WIDGET */}

        <section className="widget">

          <div className="widget-heading">
            <h3>Trending Topics</h3>
            <TrendingUp size={18} />
          </div>

          {[
            ["#VYBEFamily", "248K posts"],
            ["#TechTrends", "123K posts"],
            ["#GoodVibes", "97K posts"],
            ["#AIRevolution", "86K posts"]
          ].map(([tag, count]) => (
            <div className="trend-item" key={tag}>
              <strong>{tag}</strong>
              <small>{count}</small>
            </div>
          ))}

        </section>

        {/* SUGGESTED USERS */}

        <section className="widget">

          <div className="widget-heading">
            <h3>Who to Follow</h3>
            <button type="button">See all</button>
          </div>

          {suggestions.map((person) => (
            <div className="suggestion" key={person.name}>

              <img src={person.image} alt={person.name} />

              <div>
                <strong>{person.name}</strong>
                <small>{person.username}</small>
              </div>

              <button type="button">Follow</button>

            </div>
          ))}

        </section>

      </aside>

      {/* PHONE AND TABLET DASHBOARD */}

      <section className="phone-dashboard">

        {/* WELCOME */}

        <div className="mobile-welcome">

          <div>
            <small>Welcome back 👋</small>
            <h2>DG viewers 💜</h2>
            <p>Here's what's happening today.</p>
          </div>

          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Profile"
          />

        </div>

        {/* STATISTICS */}

        <div className="mobile-stats">

          <div>
            <Users />
            <strong>12.5K</strong>
            <small>Followers</small>
          </div>

          <div>
            <Heart />
            <strong>24.8K</strong>
            <small>Likes</small>
          </div>

          <div>
            <TrendingUp />
            <strong>890</strong>
            <small>Following</small>
          </div>

        </div>

        {/* QUICK ACTIONS */}

        <section className="mobile-quick-actions">

          <h3>Quick Actions</h3>

          <div className="quick-action-list">

            <button type="button" onClick={handleCreate}>
              <Plus />
              <span>Create</span>
            </button>

            <button type="button">
              <Compass />
              <span>Explore</span>
            </button>

            <button type="button">
              <MessageCircle />
              <span>Message</span>
            </button>

            <button type="button">
              <User />
              <span>Profile</span>
            </button>

          </div>

        </section>

        {/* STORIES */}

        <section className="mobile-stories">

          <div className="mobile-section-heading">
            <h3>Stories</h3>
            <button type="button">See all</button>
          </div>

          <div className="mobile-story-list">

            {stories.map((story) => (
              <div className="home-story" key={story.name}>

                <div className={story.own ? "story-own" : "story-ring"}>
                  <img src={story.image} alt={story.name} />

                  {story.own && <span>+</span>}
                </div>

                <small>{story.name}</small>

              </div>
            ))}

          </div>

        </section>

        {/* RECENT POSTS */}

        <section className="mobile-activity">

          <div className="mobile-section-heading">
            <h3>Recent Posts</h3>
            <button type="button">See all</button>
          </div>

          {feedPosts.map((post) => (
            <article className="home-post" key={post.id}>

              <div className="post-header">

                <img src={post.avatar} alt={post.name} />

                <div className="post-user">
                  <strong>{post.name}</strong>
                  <small>{post.time}</small>
                </div>

                <button
                  type="button"
                  className="post-more"
                  aria-label={`More options for ${post.name} post`}
                >
                  <MoreHorizontal />
                </button>

              </div>

              <p className="post-caption">{post.caption}</p>

              <img
                className="post-image"
                src={post.image}
                alt="Post"
              />

              <div className="post-actions">

                <button
                  type="button"
                  aria-label={likedPosts.includes(post.id) ? "Unlike post" : "Like post"}
                  className={
                    likedPosts.includes(post.id) ? "liked" : ""
                  }
                  onClick={() => toggleLike(post.id)}
                >
                  <Heart size={19} />
                  {post.likes}
                </button>

                <button type="button">
                  <MessageSquare size={19} />
                  {post.comments}
                </button>

                <button type="button">
                  <Share2 size={19} />
                </button>

              </div>

            </article>
          ))}

          <div className="infinite-scroll-trigger" aria-hidden="true" />
          {isLoadingMore && (
            <div className="feed-loading" role="status" aria-live="polite">
              <span className="feed-spinner" />
              <span>Loading more posts...</span>
            </div>
          )}

        </section>

      </section>

    </div>
  );
}

export default HomePage;
