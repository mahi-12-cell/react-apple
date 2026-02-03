import { useEffect, useState } from "react";
import "./YoutubeVideos.css";

function YoutubeVideos() {
  const [videos, setVideos] = useState([]);

  const API_KEY = `AIzaSyAYloKbXt693DipiwGi9cjsRiZF8P1Ochk`;

  const CHANNEL_ID = `UCE_M8A5yxnLfW0KghEeajjw`; // Apple channel

  useEffect(() => {
    fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CHANNEL_ID}&maxResults=8&type=video&key=${API_KEY}`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data.items); // ✅ check 8 videos in console
        setVideos(data.items);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="youtube">
      <h2>Apple on YouTube</h2>

      <div className="videos-container">
        {videos.map((video) => {
          return (
            <div className="video-card" key={video.id.videoId}>
              <img
                src={video.snippet.thumbnails.medium.url}
                alt="thumbnail"
              />

              <h3>{video.snippet.title}</h3>

              <p>{video.snippet.description}</p>

              <span>
                {new Date(video.snippet.publishedAt).toDateString()}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default YoutubeVideos;