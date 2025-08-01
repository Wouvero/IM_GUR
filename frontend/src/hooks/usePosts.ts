import {useEffect, useState} from "react";
import {getPosts} from "@api/posts.ts";
import type {Post} from "@models/Post.ts";
import useAuth from "@hooks/useAuth.ts";

const PAGE_COUNT = 25
const PAGE_POPULATE = "*"

const usePosts = ({ pageNumber = 1 }: {pageNumber: number}) => {
    const {auth} = useAuth()
    const [results, setResults] = useState<Post[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [isError, setIsError] = useState(false)
    const [error, setError] = useState<{message?: string}>({})
    const [hasNextPage, setHasNextPage] = useState(false)


    useEffect(() => {
        setIsLoading(true)
        setIsError(false)
        setError({})

        const controller = new AbortController()
        const {signal} = controller

        getPosts(pageNumber, PAGE_COUNT, PAGE_POPULATE, auth.accessToken, signal)
            .then(response => {
                const { page: currentPage, pageCount } = response.meta.pagination;

                setResults(prev => [...prev, ...response.data])
                setHasNextPage(currentPage < pageCount)
                setIsLoading(false)
            })
            .catch(e => {
                setIsLoading(false)
                if (signal.aborted) return
                setIsError(true)
                setError({message: e.message})
            })

        return () => controller.abort()
    }, [pageNumber]);

    return { isLoading, isError, error, results, hasNextPage }
}

export default usePosts