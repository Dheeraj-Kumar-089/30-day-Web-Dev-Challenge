import { getFeed,createPost,likePost,unLikePost } from "../services/post.api";
import { useContext,useEffect} from "react";
import { PostContext } from "../post.context";

export const usePost = () => {

    const context = useContext(PostContext);

    const { loading, setLoading, post, setPost, feed, setFeed } = context;

    const handleGetFeed = async () => {
        setLoading(true);
        const data = await getFeed();
        setFeed(data.posts.reverse());
        setLoading(false);
    }

    const handleCreatePost = async (imageFile,caption) => {
        setLoading(true);            // post create hone me time lagega
        const data = await createPost(imageFile,caption);
        setFeed([data.post,...feed]); // new post + old post
        setLoading(false);
    }

    const handleLike = async (post) => {
                   
        const data = await likePost(post);
        await handleGetFeed()

    }

    const handleUnLike = async (post) => {
                   
        const data = await unLikePost(post);
        await handleGetFeed()
       
    }

    useEffect(()=>{
        handleGetFeed()
    },[])

    return { loading, feed, post, handleGetFeed,handleCreatePost,handleLike,handleUnLike }

};