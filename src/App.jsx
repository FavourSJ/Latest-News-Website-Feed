import { useState } from "react";
import Navbar from "./Components/Navbar";
import NewsBoard from "./Components/NewsBoard";
import NewsItem from "./Components/NewsItem";

const App = () => {
  const [category, setCategory] = useState("general");

  return (
    <div>
      <Navbar setCategory={setCategory} />
      <NewsBoard category={category} />

      {/* Test NewsItem with props so it renders properly */}
      <NewsItem
        title="Breaking News: React App Fixed!"
        description="Your NewsItem component now renders safely without crashing when props are missing."
        src="https://via.placeholder.com/300x200"
        url="https://example.com"
      />
    </div>
  );
};

export default App;