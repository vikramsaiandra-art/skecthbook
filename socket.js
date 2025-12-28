const feeds = [
  // 🌍 INTERNATIONAL NEWS
  { url: "https://feeds.bbci.co.uk/news/world/rss.xml", source:"BBC World" },
  { url: "https://rss.cnn.com/rss/edition.rss", source:"CNN International" },
  { url: "https://rss.nytimes.com/services/xml/rss/nyt/World.xml", source:"New York Times World" },
  { url: "https://feeds.skynews.com/feeds/rss/world.xml", source:"Sky News World" },
  { url: "https://www.aljazeera.com/xml/rss/all.xml", source:"Al Jazeera Global" },
  { url: "https://www.reutersagency.com/feed/?best-sectors=world&post_type=best", source:"Reuters World" },
  { url: "https://www.theguardian.com/world/rss", source:"The Guardian World" },
  { url: "https://www.washingtonpost.com/rss/world", source:"Washington Post World" },

  // 🗞 TELUGU NEWS
  { url: "https://telugu.oneindia.com/rss/feeds/telugu-news-fb.xml", source:"Oneindia Telugu" },
  { url: "https://www.thehansindia.com/rss/feed/telangana", source:"Hans India Telangana" },
  { url: "https://www.thehansindia.com/rss/feed/andhra-pradesh", source:"Hans India AP" },
  { url: "https://telugu.nativeplanet.com/rss/feeds/telugu-news-fb.xml", source:"NativePlanet Telugu" },
  { url: "https://telugu.gizbot.com/rss/feeds/telugu-news-fb.xml", source:"Gizbot Telugu" }
];

async function loadNews(){
  const container = document.getElementById("news-container");
  container.innerHTML = "";

  for(const feed of feeds){
    try{
      const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.url)}`);
      const data = await res.json();

      data.items.slice(0,8).forEach(item => {
        const card = document.createElement("div");
        card.className = "news-card";
        card.innerHTML = `
          <h3>${item.title}</h3>
          <p>${new Date(item.pubDate).toLocaleString()}</p>
          <div class="source">${feed.source}</div>
        `;
        card.onclick = () => window.open(item.link, "_blank");
        container.appendChild(card);
      });
    } catch(err){
      console.error("Failed to load:", feed.source);
    }
  }

  if(!container.firstChild){
    container.innerHTML = "⚠ No news loaded. Some feeds may have changed.";
  }
}

loadNews();
