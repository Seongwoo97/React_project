import { useState } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"

function BoardEdit({ posts, setPosts }){

    const { no } = useParams();
    const navigate = useNavigate();

    const post = posts.find((item) => item.no === Number(no));

    if (!post) {
    return(
        <div>

        </div>
    )
}}
export default BoardEdit