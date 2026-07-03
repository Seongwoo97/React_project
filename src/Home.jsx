import BoardIndex from "./pages/BoardIndex";
import BoardEdit from "./pages/BoardEdit";
import BoardView from "./pages/BoardView";
import BoardWrite from "./pages/BoardWrite";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import mockPosts from "./data/mockPosts";

function Home(){

    const [posts, setPosts] = useState(mockPosts);

    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<BoardIndex posts={posts}/>}/>
                <Route path="/view/:no" element={<BoardView posts= {posts} setPosts={setPosts}/>}/>
                <Route path="/write" element={<BoardWrite posts= {posts} setPosts={setPosts}/>}/>
                <Route path="/edit/:no" element={<BoardEdit posts= {posts} setPosts={setPosts}/>}/>
            </Routes>
        
        </BrowserRouter>
    )
}
export default Home