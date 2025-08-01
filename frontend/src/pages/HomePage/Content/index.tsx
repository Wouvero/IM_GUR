import React, {useState, useRef, useCallback} from "react";
import type {Post as PostType} from "@models/Post";
import usePosts from "@hooks/usePosts.ts";
import Masonry from 'react-masonry-css';
import "./Content.css"
import "./PostItem.css"
import Post from "@components/Post";
import {RiGridFill, RiLayoutMasonryFill, RiPlayCircleFill, RiStopCircleFill} from "react-icons/ri";

const breakpointColumnsObj = {
    default: 4,
    1410: 3,
    1100: 2,
    650: 1
};

const Content = () => {
    const [autoPlay, setAutoPlay] = useState<boolean>(true);
    const [uniform, setUniform] = useState<boolean>(false);

    const [pageNumber, setPageNumber] = useState<number>(1)
    const {isLoading, isError, error, results, hasNextPage} = usePosts({pageNumber})

    //const lastPostRef = useRef<HTMLDivElement | null>(null);
    const observer = useRef<IntersectionObserver | null>(null);

    const lastPostRef = useCallback((node: HTMLDivElement | null) => {
        if (isLoading) return;

        if (observer.current) observer.current.disconnect();

        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasNextPage) {
                //console.log("We are near ending")
                setPageNumber(prev => prev + 1);
            }
        });

        if (node) observer.current.observe(node);
    }, [isLoading, hasNextPage]);

    if (isError) return <p>Error: {error.message || "Unknown error"}</p>

    const content = results.map((post: PostType, i: number) => {
        if (results.length === i + 1) {
            return <Post key={i} post={post} ref={lastPostRef} autoPlay={autoPlay} uniform={uniform}/>
        }
        return <Post key={i} post={post} autoPlay={autoPlay} uniform={uniform}/>
    })

    return (
        <div className="content-wrapper">
            <div className="w-5/6 m-auto pb-10">

                <GalleryControls
                    autoPlay={autoPlay}
                    setAutoPlay={setAutoPlay}
                    uniform={uniform}
                    setUniform={setUniform}
                />

                <Masonry
                    breakpointCols={breakpointColumnsObj}
                    className="my-masonry-grid"
                    columnClassName="my-masonry-grid_column"
                >
                    {content}
                </Masonry>

                {isLoading && <p>Loading more posts...</p>}
            </div>
        </div>
    )
}

export default Content

const GalleryControls = ({
                             autoPlay,
                             setAutoPlay,
                             uniform,
                             setUniform,
                         }: {
    autoPlay: boolean;
    setAutoPlay: React.Dispatch<React.SetStateAction<boolean>>;
    uniform: boolean;
    setUniform: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
    return (
        <div className="cover-change-gallery">
            <div className="dropdown-title"></div>
            <div className="flex gap-2.5">
                <button
                    className="text-white opacity-50"
                    onClick={() => setAutoPlay(prev => !prev)}
                    aria-label={autoPlay ? "Pause slideshow" : "Play slideshow"}
                >
                    {
                        autoPlay
                            ?  <RiStopCircleFill size={25}/>
                            :  <RiPlayCircleFill size={25}/>
                    }
                </button>

                <button
                    className="text-white opacity-50"
                    onClick={() => setUniform(prev => !prev)}
                    aria-label="Toggle uniform grid layout"
                >
                    {
                        uniform
                            ? <RiLayoutMasonryFill size={25}/>
                            : <RiGridFill size={25}/>
                    }
                </button>
            </div>
        </div>
    );
};
